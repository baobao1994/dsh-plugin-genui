import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";
import { agentStorageDir } from "../../server/data-source";
import { createRenderUiTool } from "../../server/render-tool";
import { REPAIR_MARKER } from "../../shared/fallback";
import { createDshHostBridge } from "./host-bridge";
import { fileAddressFor } from "./file-address";
import { allowOwnerRequest, isOriginAllowed } from "./owner-admission";
import { apply, buildRpcHandlers, createApiHandler } from "./server";
import { SettingsStore } from "./settings-store";
import { toCssStyle } from "../client/compat/rn-web";
import { TEXT_INPUT_CSS_DEFAULTS } from "../client/compat/paseo-shim";
import { resolveDshTheme, withDshTokens } from "../client/compat/theme";
import { createWebLookups } from "../../server/web/lookups";
import { refusal, resolveProxyUrl } from "../../server/web/net";
import {
  callGenUiRpc,
  channelLimiter,
  createLimiter,
  FAST_CHANNEL_LIMIT,
  rpcChannel,
  SLOW_CHANNEL_LIMIT,
} from "../client/compat/rpc-client";
import { parseFolders } from "../../shared/settings";

const cleanupDirs: string[] = [];

afterEach(async () => {
  while (cleanupDirs.length > 0) {
    const dir = cleanupDirs.pop()!;
    await rm(dir, { recursive: true, force: true }).catch(() => undefined);
  }
});

function createMockRes() {
  let statusCode = 0;
  let headers: Record<string, string> = {};
  let body = "";
  const res = {
    writeHead(status: number, hdrs?: Record<string, string>) {
      statusCode = status;
      headers = hdrs ?? {};
      return res;
    },
    end(chunk?: string) {
      if (chunk) body += chunk;
      return res;
    },
  } as unknown as ServerResponse;
  return {
    res,
    result: () => ({ status: statusCode, headers, json: body ? JSON.parse(body) : null }),
  };
}

describe("dsh owner-admission & origin checks", () => {
  it("fails closed when connection is absent, throws, returns async, or lacks owner role", () => {
    const req = { headers: {} } as IncomingMessage;

    const r1 = createMockRes();
    expect(allowOwnerRequest(undefined, req, r1.res)).toBe(false);
    expect(r1.result().status).toBe(503);

    const asyncCtx = { connection: { admit: () => Promise.resolve({ peer: { principal: { kind: "owner" } } }) } };
    const r2 = createMockRes();
    expect(allowOwnerRequest(asyncCtx, req, r2.res)).toBe(false);
    expect(r2.result().status).toBe(503);

    const rejectCtx = { connection: { admit: () => ({ rejection: 401 }) } };
    const r3 = createMockRes();
    expect(allowOwnerRequest(rejectCtx, req, r3.res)).toBe(false);
    expect(r3.result().status).toBe(401);

    const guestCtx = { connection: { admit: () => ({ peer: { principal: { kind: "guest" } } }) } };
    const r4 = createMockRes();
    expect(allowOwnerRequest(guestCtx, req, r4.res)).toBe(false);
    expect(r4.result().status).toBe(403);

    const ownerCtx = { connection: { admit: () => ({ peer: { principal: { kind: "owner" } } }) } };
    const r5 = createMockRes();
    expect(allowOwnerRequest(ownerCtx, req, r5.res)).toBe(true);
    expect(r5.result().status).toBe(0);
  });

  it("allows loopback, app:, null, matching Host, and rejects foreign origins", () => {
    expect(isOriginAllowed({ headers: {} } as IncomingMessage)).toBe(true);
    expect(isOriginAllowed({ headers: { origin: "null" } } as IncomingMessage)).toBe(true);
    expect(isOriginAllowed({ headers: { origin: "app://dsh-desktop" } } as IncomingMessage)).toBe(true);
    expect(isOriginAllowed({ headers: { origin: "http://127.0.0.1:4321", host: "127.0.0.1:4321" } } as IncomingMessage)).toBe(true);
    expect(isOriginAllowed({ headers: { origin: "http://localhost:5173", host: "127.0.0.1:4321" } } as IncomingMessage)).toBe(true);
    expect(isOriginAllowed({ headers: { origin: "https://evil.example", host: "127.0.0.1:4321" } } as IncomingMessage)).toBe(false);
  });
});

describe("dsh settings-store", () => {
  it("persists settings to disk and preserves them over defaults", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "dsh-genui-settings-"));
    cleanupDirs.push(dir);
    const settingsFile = path.join(dir, "genui", "settings.json");

    const store = new SettingsStore({ autoInstructions: false }, settingsFile);
    expect(store.read().autoInstructions).toBe(false);
    expect(store.read().autoRepair).toBe(true);

    const saved = store.save({ extraFolders: "~/scratch,/tmp/data", webLookups: false });
    expect(saved.webLookups).toBe(false);
    expect(parseFolders(saved.extraFolders)).toEqual(["~/scratch", "/tmp/data"]);

    const reloaded = new SettingsStore({ autoRepair: true, webLookups: true }, settingsFile);
    expect(reloaded.read().webLookups).toBe(false);
    expect(reloaded.read().extraFolders).toBe("~/scratch,/tmp/data");
  });
});

describe("dsh HTTP RPC handler & thread storage", () => {
  it("serves owner-authenticated RPCs and enforces auth/origin/validation", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "dsh-genui-http-"));
    cleanupDirs.push(dir);

    const sessionId = `sess_test_${Date.now()}`;
    const storageRoot = agentStorageDir(sessionId);
    cleanupDirs.push(storageRoot);
    await mkdir(storageRoot, { recursive: true });
    await writeFile(path.join(storageRoot, "metrics.json"), JSON.stringify([{ ok: true, v: 42 }]), "utf8");

    const store = new SettingsStore({}, path.join(dir, "settings.json"));
    const lookups = createWebLookups(async () => false, () => false);
    const handlers = buildRpcHandlers({
      bridge: { resolveAgentCwd: async () => dir },
      store,
      syncSettings: () => undefined,
      lookups,
      getAgentsService: () => undefined,
    });

    let allow = false;
    const mockCtx = {
      connection: {
        admit: () =>
          allow
            ? { peer: { principal: { kind: "owner" } } }
            : { rejection: 401 },
      },
    };
    const handler = createApiHandler(mockCtx, handlers);
    const srv = createServer((req, res) => {
      void handler(req, res);
    });
    await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", () => resolve()));

    try {
      const addr = srv.address();
      if (!addr || typeof addr === "string") throw new Error("unexpected server addr");
      const url = `http://127.0.0.1:${addr.port}/genui/api`;

      // 1. Rejects unauthenticated
      const unauth = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ method: "genui.gallery_list", input: {} }),
      });
      expect(unauth.status).toBe(401);

      // 2. Rejects foreign origin
      allow = true;
      const badOrigin = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json", origin: "https://evil.example" },
        body: JSON.stringify({ method: "genui.gallery_list", input: {} }),
      });
      expect(badOrigin.status).toBe(403);

      // 3. Reads gallery list
      const galleryRes = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ method: "genui.gallery_list", input: {} }),
      });
      expect(galleryRes.status).toBe(200);
      const galleryJson = (await galleryRes.json()) as { ok: boolean; data: { names: string[] } };
      expect(galleryJson.ok).toBe(true);
      expect(galleryJson.data.names).toContain("Card.ui");

      // 4. Reads $DSH_THREAD_STORAGE & $BB_THREAD_STORAGE files
      for (const p of ["$DSH_THREAD_STORAGE/metrics.json", "$BB_THREAD_STORAGE/metrics.json"]) {
        const loadRes = await fetch(url, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ method: "genui.load_data", input: { agentId: sessionId, path: p } }),
        });
        expect(loadRes.status).toBe(200);
        const loadJson = (await loadRes.json()) as { ok: boolean; data: { ok: boolean } };
        expect(loadJson.data.ok).toBe(true);
      }

      // 5. Validation & unknown RPC
      const badInput = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ method: "genui.check_ui", input: { agentId: sessionId, spec: "" } }),
      });
      expect(badInput.status).toBe(400);

      const unknownMethod = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ method: "genui.nonexistent", input: {} }),
      });
      expect(unknownMethod.status).toBe(404);
    } finally {
      await new Promise<void>((resolve) => srv.close(() => resolve()));
    }
  });
});

describe("dsh render_ui tool & Cordis apply() wiring", () => {
  it("validates specs using exec.agent.session.id and rejects broken/actions-only specs", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "dsh-genui-tool-"));
    cleanupDirs.push(dir);
    await writeFile(path.join(dir, "rows.json"), JSON.stringify([{ k: "a", v: 1 }]), "utf8");

    const tool = createRenderUiTool({ resolveAgentCwd: async () => dir });

    const okResult = await tool.execute(
      { answer: "Here is your card.", spec: 'rows = Load("rows.json")\nCard("Summary", [Text("Loaded"), Table(["k", "v"], rows)])' },
      { agent: { session: { id: "sess_tool_1" } } },
    );
    expect(okResult.shown).toBe(true);

    await expect(
      tool.execute(
        { answer: "Buttons only", spec: 'Card("Pick", [Button("A"), Button("B")])' },
        { agent: { session: { id: "sess_tool_1" } } },
      ),
    ).rejects.toThrow(/only buttons/i);

    await expect(
      tool.execute(
        { answer: "Broken", spec: 'UnknownWidget("x")' },
        { agent: { session: { id: "sess_tool_1" } } },
      ),
    ).rejects.toThrow(/Nothing was shown/i);
  });

  it("registers DSH services, commands, and auto-repair through apply()", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "dsh-genui-apply-"));
    cleanupDirs.push(dir);

    const registeredEnv: any[] = [];
    const registeredPrompts: any[] = [];
    const registeredTools: any[] = [];
    const registeredCommands = new Map<string, any>();
    const registeredRoutes: any[] = [];
    const listeners = new Map<string, ((...args: any[]) => any)[]>();
    const followups: any[] = [];
    const steers: any[] = [];

    const mockAgent = {
      session: { id: "sess_apply_1" },
      followup: async (msg: unknown) => {
        followups.push(msg);
      },
      steer: (msg: unknown) => {
        steers.push(msg);
      },
    };

    const mockCtx: any = {
      connection: { admit: () => ({ peer: { principal: { kind: "owner" } } }) },
      shellEnv: { register: (entry: any) => { registeredEnv.push(entry); } },
      systemPrompt: { section: (sec: any) => { registeredPrompts.push(sec); } },
      tools: { register: (def: any, opts: any) => { registeredTools.push({ def, opts }); } },
      sessions: {},
      agents: { get: (id: string) => (id === "sess_apply_1" ? mockAgent : undefined) },
      commands: { register: (cmd: any) => { registeredCommands.set(cmd.name, cmd); } },
      webServer: { register: (route: any) => { registeredRoutes.push(route); } },
      get: (name: string) => mockCtx[name],
      on: (event: string, fn: (...args: any[]) => any) => {
        const list = listeners.get(event) ?? [];
        list.push(fn);
        listeners.set(event, list);
      },
      inject: (_deps: string[], cb: (scope: any) => any) => {
        cb(mockCtx);
      },
    };

    const prevHome = process.env.DSH_HOME;
    process.env.DSH_HOME = dir;
    try {
      apply(mockCtx, { autoInstructions: true, autoRepair: true, webLookups: false, extraFolders: "" });

      expect(registeredEnv).toHaveLength(1);
      const resolvedEnv = registeredEnv[0].resolve({ agent: { session: { id: "sess_apply_1" } } });
      expect(resolvedEnv.DSH_THREAD_STORAGE).toContain("sess_apply_1");
      cleanupDirs.push(resolvedEnv.DSH_THREAD_STORAGE);

      expect(registeredPrompts).toHaveLength(1);
      expect(registeredPrompts[0].interpolate).toBe(false);
      expect(registeredPrompts[0].text()).toContain("Inline UI reference");

      expect(registeredTools[0].def.name).toBe("render_ui");
      const preExec = listeners.get("tools/pre-execute")?.[0];
      expect(preExec).toBeTypeOf("function");
      expect(await preExec!({ name: "render_ui" }, async () => ({ kind: "ask" }))).toEqual({ kind: "allow" });
      expect(await preExec!({ name: "bash" }, async () => ({ kind: "ask" }))).toEqual({ kind: "ask" });

      expect(registeredRoutes.map((r) => r.path)).toContain("/genui/api");

      const demoCmd = registeredCommands.get("genui-demo");
      const demoRes = await demoCmd.handler({ rawInput: "Card", agent: mockAgent });
      expect(demoRes.kind).toBe("success");
      const parsedDemo = JSON.parse(demoRes.text);
      expect(parsedDemo.__genuiDemo).toBe(true);
      expect(parsedDemo.code).toContain("Card(");

      // Test turn/end auto-repair
      const onSessionEvent = listeners.get("session/event")?.[0];
      const fakeSession = {
        id: "sess_apply_1",
        header: {},
        snapshotEvents: () => [
          { type: "user/message", data: { message: { content: [{ type: "text", text: "draw something" }] } } },
          {
            type: "assistant/message",
            data: { message: { id: "m1", content: [{ type: "text", text: "```ui\nBogusCard(\"oops\")\n```" }] } },
          },
        ],
      };
      await onSessionEvent!(fakeSession, { type: "turn/end", data: { reason: { kind: "completed" } } });
      expect(followups).toHaveLength(1);
      expect(followups[0].content[0].text.startsWith(REPAIR_MARKER)).toBe(true);

      // Re-firing same turn/end does not duplicate followup
      await onSessionEvent!(fakeSession, { type: "turn/end", data: { reason: { kind: "completed" } } });
      expect(followups).toHaveLength(1);

      // Same-turn feedback: at agent/turn-stopping, steer the repair into this turn.
      const onStopping = listeners.get("agent/turn-stopping")?.[0];
      expect(onStopping).toBeTypeOf("function");
      const stoppingSession = {
        id: "sess_apply_1",
        header: {},
        snapshotEvents: () => [
          { type: "user/message", data: { message: { content: [{ type: "text", text: "draw more" }] } } },
          {
            type: "assistant/message",
            data: { message: { id: "m2", content: [{ type: "text", text: "```ui\nBogusCard(\"oops again\")\n```" }] } },
          },
        ],
      };
      await onStopping!({ agent: { session: stoppingSession, steer: mockAgent.steer }, turn: 7, signal: new AbortController().signal });
      expect(steers).toHaveLength(1);
      expect(steers[0].content[0].text.startsWith(REPAIR_MARKER)).toBe(true);

      // The same stopping boundary must not steer the same block twice.
      await onStopping!({ agent: { session: stoppingSession, steer: mockAgent.steer }, turn: 7, signal: new AbortController().signal });
      expect(steers).toHaveLength(1);

      // An aborted turn is left alone.
      const aborted = new AbortController();
      aborted.abort();
      await onStopping!({
        agent: { session: { ...stoppingSession, id: "sess_aborted" }, steer: mockAgent.steer },
        turn: 8,
        signal: aborted.signal,
      });
      expect(steers).toHaveLength(1);
    } finally {
      if (prevHome === undefined) delete process.env.DSH_HOME;
      else process.env.DSH_HOME = prevHome;
    }
  });
});

describe("dsh client helpers", () => {
  it("formats dsh-resource file addresses accurately", () => {
    expect(fileAddressFor("s1", "/repo/proj", "src/app.ts")).toBe(
      "dsh-resource://file/session/s1/src/app.ts",
    );
    expect(fileAddressFor("s1", "/repo/proj", "/repo/proj/src/app.ts")).toBe(
      "dsh-resource://file/session/s1/src/app.ts",
    );
    expect(fileAddressFor("s1", "/repo/proj", "/tmp/out.txt")).toBe(
      "dsh-resource://file/session/s1//tmp/out.txt",
    );
  });
});

describe("rn-web toCssStyle", () => {
  it("expands a single-sided border into four longhands without a shorthand", () => {
    const css = toCssStyle({ borderTopWidth: 1, borderTopColor: "#e4e4e7" }) as Record<string, unknown>;

    expect(css.borderTopWidth).toBe(1);
    expect(css.borderRightWidth).toBe(0);
    expect(css.borderBottomWidth).toBe(0);
    expect(css.borderLeftWidth).toBe(0);
    expect(css.borderStyle).toBe("solid");
    expect(css.borderTopColor).toBe("#e4e4e7");
    expect(css).not.toHaveProperty("borderWidth");
    expect(css).not.toHaveProperty("borderColor");
  });

  it("keeps untouched sides at 0px when only one side has a width", () => {
    const css = toCssStyle({ borderLeftWidth: 1, borderColor: "#2F3534" }) as Record<string, unknown>;

    expect(css.borderLeftWidth).toBe(1);
    expect(css.borderTopWidth).toBe(0);
    expect(css.borderRightWidth).toBe(0);
    expect(css.borderBottomWidth).toBe(0);
    expect(css.borderTopColor).toBe("#2F3534");
    expect(css.borderColor).toBeUndefined();
  });

  it("keeps an explicit zero border invisible", () => {
    const css = toCssStyle({ borderWidth: 0, borderColor: "#e4e4e7" }) as Record<string, unknown>;

    expect(css.borderTopWidth).toBe(0);
    expect(css.borderRightWidth).toBe(0);
    expect(css.borderBottomWidth).toBe(0);
    expect(css.borderLeftWidth).toBe(0);
    expect(css.borderWidth).toBeUndefined();
  });

  it("zeroes every TextInput border longhand when no border width is passed", () => {
    const css = toCssStyle(undefined, TEXT_INPUT_CSS_DEFAULTS) as Record<string, unknown>;

    expect(css.borderTopWidth).toBe(0);
    expect(css.borderRightWidth).toBe(0);
    expect(css.borderBottomWidth).toBe(0);
    expect(css.borderLeftWidth).toBe(0);
    expect(css.borderStyle).toBe("solid");
    expect(css.borderTopColor).toBe("transparent");
    expect(css.borderRightColor).toBe("transparent");
    expect(css.borderBottomColor).toBe("transparent");
    expect(css.borderLeftColor).toBe("transparent");
    expect(css).not.toHaveProperty("border");
    expect(css).not.toHaveProperty("borderWidth");
  });

  it("lets an explicit borderWidth override all four TextInput longhands", () => {
    const css = toCssStyle(
      { borderWidth: 1, borderColor: "#e4e4e7" },
      TEXT_INPUT_CSS_DEFAULTS,
    ) as Record<string, unknown>;

    for (const side of ["Top", "Right", "Bottom", "Left"]) {
      expect(css[`border${side}Width`]).toBe(1);
      expect(css[`border${side}Color`]).toBe("#e4e4e7");
    }
    expect(css.borderStyle).toBe("solid");
    expect(css).not.toHaveProperty("border");
    expect(css).not.toHaveProperty("borderWidth");
    expect(css).not.toHaveProperty("borderColor");
  });

  it("maps monospace and RN transform arrays to CSS", () => {
    const css = toCssStyle({
      fontFamily: "monospace",
      transform: [{ rotate: "-2deg" }, { scale: 1.1 }, { translateX: 4 }],
      textDecorationLine: "underline",
    }) as Record<string, unknown>;

    expect(String(css.fontFamily)).toContain("var(--ds-font-family-code");
    expect(String(css.fontFamily)).toContain("ui-monospace");
    expect(css.transform).toBe("rotate(-2deg) scale(1.1) translateX(4px)");
    expect(css.textDecorationLine).toBe("underline");
    expect(css.textUnderlineOffset).toBe("2px");
  });
});

describe("dsh theme palette", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns the exact Paseo light palette with no document", () => {
    const theme = resolveDshTheme();
    expect(theme.mode).toBe("light");
    expect(theme.colors.accent).toBe("#20744A");
    expect(theme.colors.surface1).toBe("#fafafa");
    expect(theme.colors.border).toBe("#e4e4e7");
    expect(theme.colors.surface0).toBe("#ffffff");
    expect(theme.colors.foreground).toBe("#1a1a1e");
  });

  it("switches to the Paseo dark palette when body carries data-ds-dark-theme", () => {
    const body = {
      hasAttribute: (n: string) => n === "data-ds-dark-theme",
      getAttribute: () => null,
    };
    vi.stubGlobal("document", { documentElement: { hasAttribute: () => false, getAttribute: () => null }, body });
    vi.stubGlobal("getComputedStyle", () => ({
      getPropertyValue: () => "",
      backgroundColor: "rgb(255, 255, 255)",
    }));

    const theme = resolveDshTheme();
    expect(theme.mode).toBe("dark");
    expect(theme.colors.surface0).toBe("#181B1A");
    expect(theme.colors.surface1).toBe("#1E2120");
    expect(theme.colors.accent).toBe("#239956");
    expect(theme.colors.border).toBe("#2F3534");

    vi.unstubAllGlobals();
    expect(resolveDshTheme().mode).toBe("light");
  });

  it("adopts the host's --dsw-alias tokens for surfaces, text and accent", () => {
    const lightTokens: Record<string, string> = {
      "--dsw-alias-bg-base": "#ffffff",
      "--dsw-alias-bg-layer-1": "#fff",
      "--dsw-alias-card-fill": "#fafafa",
      "--dsw-alias-border-l2": "#0000001a",
      "--dsw-alias-label-primary": "#0f1115",
      "--dsw-alias-label-secondary": "#61666b",
      "--dsw-alias-button-primary-fill": "#0f1115",
      "--dsw-alias-label-primary-foreground": "#fff",
    };
    const light = withDshTokens("light", (name) => lightTokens[name] ?? "");
    expect(light.surface0).toBe("#ffffff");
    expect(light.surface2).toBe("#fafafa");
    expect(light.border).toBe("#0000001a");
    expect(light.foreground).toBe("#0f1115");
    expect(light.foregroundMuted).toBe("#61666b");
    expect(light.accent).toBe("#0f1115");
    expect(light.accentForeground).toBe("#fff");
    // With no token the original palette survives (Paseo/isolated hosts).
    expect(withDshTokens("light", () => "").accent).toBe("#20744A");

    const darkTokens: Record<string, string> = {
      "--dsw-alias-bg-base": "#151517",
      "--dsw-alias-bg-layer-1": "#232324",
      "--dsw-alias-bg-layer-2": "#2c2c2e",
      "--dsw-alias-border-l2": "#ffffff1f",
      "--dsw-alias-label-primary": "#f9fafb",
      "--dsw-alias-label-secondary": "#cfd3d6",
      "--dsw-alias-button-primary-fill": "#f9fafb",
      "--dsw-alias-label-primary-foreground": "#0f1115",
    };
    const dark = withDshTokens("dark", (name) => darkTokens[name] ?? "");
    expect(dark.surface0).toBe("#151517");
    expect(dark.surface2).toBe("#2c2c2e");
    expect(dark.accent).toBe("#f9fafb");
    expect(dark.accentForeground).toBe("#0f1115");
    expect(dark.statusSuccess).toBe("#6cb17b");
  });
});

describe("rpc-client dual-channel limiter", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

  it("caps concurrency at the limit and runs queued work in order", async () => {
    const limiter = createLimiter(2);
    expect(limiter.limit).toBe(2);
    const started: number[] = [];
    const releases: Array<() => void> = [];
    let active = 0;
    let peak = 0;

    const tasks = [0, 1, 2, 3].map((index) =>
      limiter.run(async () => {
        started.push(index);
        active += 1;
        peak = Math.max(peak, active);
        await new Promise<void>((resolve) => releases.push(resolve));
        active -= 1;
        return index;
      }),
    );
    const all = Promise.all(tasks);

    await tick();
    expect(started).toEqual([0, 1]);
    expect(peak).toBe(2);
    expect(limiter.active).toBe(2);
    expect(limiter.waiting).toBe(2);

    releases.shift()!();
    await tick();
    expect(started).toEqual([0, 1, 2]);
    releases.shift()!();
    await tick();
    expect(started).toEqual([0, 1, 2, 3]);
    expect(peak).toBe(2);

    while (releases.length > 0) {
      releases.shift()!();
      await tick();
    }
    await expect(all).resolves.toEqual([0, 1, 2, 3]);
    expect(limiter.active).toBe(0);
    expect(limiter.waiting).toBe(0);
  });

  it("drops a queued task on abort without ever running it", async () => {
    const limiter = createLimiter(1);
    let release: (() => void) | null = null;
    const first = limiter.run(async () => {
      await new Promise<void>((resolve) => {
        release = resolve;
      });
      return "first";
    });
    await tick();

    const controller = new AbortController();
    let ran = false;
    const queued = limiter.run(async () => {
      ran = true;
      return "queued";
    }, controller.signal);
    expect(limiter.waiting).toBe(1);

    controller.abort();
    await expect(queued).rejects.toMatchObject({ name: "AbortError" });
    expect(ran).toBe(false);
    expect(limiter.waiting).toBe(0);

    release!();
    await expect(first).resolves.toBe("first");
    expect(limiter.active).toBe(0);
  });

  it("aborts the task signal of an in-flight call", async () => {
    const limiter = createLimiter(1);
    const controller = new AbortController();
    let seen: AbortSignal | null = null;
    const running = limiter.run(
      (signal) =>
        new Promise<string>((_resolve, reject) => {
          seen = signal;
          signal.addEventListener("abort", () => {
            const error = new Error("aborted by caller");
            error.name = "AbortError";
            reject(error);
          });
        }),
      controller.signal,
    );
    await tick();
    expect(seen).not.toBeNull();

    controller.abort();
    await expect(running).rejects.toMatchObject({ name: "AbortError" });
    expect(seen!.aborted).toBe(true);
    expect(limiter.active).toBe(0);
  });

  it("classifies web_* RPCs as slow and keeps local RPCs on the fast channel", () => {
    expect(rpcChannel("genui.web_tile")).toBe("slow");
    expect(rpcChannel("genui.web_search")).toBe("slow");
    expect(rpcChannel("genui.web_geocode")).toBe("slow");
    expect(rpcChannel("genui.web_image")).toBe("slow");
    expect(rpcChannel("genui.gallery_get")).toBe("fast");
    expect(rpcChannel("genui.gallery_list")).toBe("fast");
    expect(rpcChannel("genui.settings_get")).toBe("fast");
    expect(channelLimiter("genui.web_tile").limit).toBe(2);
    expect(channelLimiter("genui.gallery_get").limit).toBe(4);
    expect(SLOW_CHANNEL_LIMIT).toBe(2);
    expect(FAST_CHANNEL_LIMIT).toBe(4);
  });

  it("runs at most two genui.web_* calls while genui.gallery_get still resolves", async () => {
    const inFlight: Array<{ method: string; resolve: (body: unknown) => void }> = [];
    let slowActive = 0;
    let slowPeak = 0;
    let fastActive = 0;
    let fastPeak = 0;

    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, init: RequestInit) => {
        const method = (JSON.parse(String(init.body)) as { method: string }).method;
        const slow = method.startsWith("genui.web_");
        if (slow) {
          slowActive += 1;
          slowPeak = Math.max(slowPeak, slowActive);
        } else {
          fastActive += 1;
          fastPeak = Math.max(fastPeak, fastActive);
        }
        return new Promise<Response>((resolve) => {
          let settled = false;
          inFlight.push({
            method,
            resolve: (body) => {
              if (settled) return;
              settled = true;
              if (slow) slowActive -= 1;
              else fastActive -= 1;
              resolve(new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } }));
            },
          });
        });
      }),
    );

    const tiles = Array.from({ length: 6 }, (_unused, index) =>
      callGenUiRpc<{ z: number; x: number; y: number }, { ok: boolean }>("genui.web_tile", { z: 14, x: index, y: 1 }),
    );
    const locals = [
      callGenUiRpc<Record<string, never>, { source: string }>("genui.gallery_get", { name: "Card.ui" }),
      callGenUiRpc<Record<string, never>, { names: string[] }>("genui.gallery_list", {}),
    ];

    await tick();
    expect(inFlight.filter((entry) => entry.method === "genui.web_tile")).toHaveLength(2);
    expect(inFlight.filter((entry) => entry.method.startsWith("genui.gallery"))).toHaveLength(2);
    expect(slowPeak).toBe(2);
    expect(fastPeak).toBe(2);

    for (const entry of inFlight.filter((item) => item.method.startsWith("genui.gallery"))) {
      entry.resolve({ ok: true, data: { source: "Card(\"x\", [])", names: ["Card.ui"] } });
    }
    await expect(Promise.all(locals)).resolves.toHaveLength(2);

    // A finished local call frees a fast slot without touching the slow pair.
    expect(slowActive).toBe(2);

    const drained = Promise.all(tiles);
    for (let round = 0; round < 20; round += 1) {
      while (inFlight.length > 0) {
        inFlight.shift()!.resolve({ ok: true, data: { ok: true } });
      }
      await tick();
    }
    await expect(drained).resolves.toHaveLength(6);
    expect(slowPeak).toBe(2);
    expect(slowActive).toBe(0);
    expect(fastActive).toBe(0);
  });

  it("cancels a queued genui.web_* call before fetch is made", async () => {
    const bodies: string[] = [];
    const pending: Array<(body: unknown) => void> = [];
    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, init: RequestInit) => {
        bodies.push(String(init.body));
        return new Promise<Response>((resolve) => {
          pending.push((body) =>
            resolve(new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } })),
          );
        });
      }),
    );

    const controller = new AbortController();
    const calls = [
      callGenUiRpc("genui.web_tile", { z: 1, x: 1, y: 1 }),
      callGenUiRpc("genui.web_tile", { z: 1, x: 2, y: 1 }),
      callGenUiRpc("genui.web_tile", { z: 1, x: 3, y: 1 }),
      callGenUiRpc("genui.web_tile", { z: 1, x: 4, y: 1 }, { signal: controller.signal }),
    ];
    await tick();
    expect(bodies).toHaveLength(2);

    controller.abort();
    await expect(calls[3]).rejects.toMatchObject({ name: "AbortError" });
    expect(bodies).toHaveLength(2);

    pending[0]({ ok: true, data: { ok: true } });
    await tick();
    expect(bodies).toHaveLength(3);
    expect(bodies.some((body) => body.includes('"x":4'))).toBe(false);
    pending[1]({ ok: true, data: { ok: true } });
    pending[2]({ ok: true, data: { ok: true } });
    await expect(Promise.all(calls.slice(0, 3))).resolves.toHaveLength(3);
  });
});

describe("web net proxy resolution & refusal", () => {
  const openstreetmap = "tile.openstreetmap.org";

  it("reads HTTPS_PROXY / https_proxy / ALL_PROXY and only accepts http(s) proxies", () => {
    expect(resolveProxyUrl(openstreetmap, { HTTPS_PROXY: "http://127.0.0.1:8080" }, "linux")?.href).toBe(
      "http://127.0.0.1:8080/",
    );
    expect(resolveProxyUrl(openstreetmap, { https_proxy: "http://127.0.0.1:8080" }, "linux")?.port).toBe("8080");
    expect(resolveProxyUrl(openstreetmap, { ALL_PROXY: "http://127.0.0.1:7898" }, "linux")?.port).toBe("7898");
    expect(resolveProxyUrl(openstreetmap, { all_proxy: "http://127.0.0.1:7899" }, "linux")?.port).toBe("7899");
    expect(resolveProxyUrl(openstreetmap, { HTTPS_PROXY: "socks5://127.0.0.1:1080" }, "linux")).toBeNull();
    expect(resolveProxyUrl(openstreetmap, { HTTPS_PROXY: "http://proxy.example:8080" }, "win32")?.hostname).toBe(
      "proxy.example",
    );
    expect(resolveProxyUrl(openstreetmap, {}, "linux")).toBeNull();
  });

  it("honours NO_PROXY / no_proxy, including wildcards and local names", () => {
    const env = { HTTPS_PROXY: "http://127.0.0.1:8080" };
    expect(resolveProxyUrl("commons.wikimedia.org", { ...env, NO_PROXY: "wikimedia.org" }, "linux")).toBeNull();
    expect(resolveProxyUrl("photon.komoot.io", { ...env, NO_PROXY: ".komoot.io" }, "linux")).toBeNull();
    expect(resolveProxyUrl("api.example.com", { ...env, no_proxy: "*.example.com" }, "linux")).toBeNull();
    expect(resolveProxyUrl("sub.example.com", { ...env, NO_PROXY: "example.com" }, "linux")).toBeNull();
    expect(resolveProxyUrl("example.com.evil.test", { ...env, NO_PROXY: "example.com" }, "linux")).not.toBeNull();
    expect(resolveProxyUrl("anything.test", { ...env, NO_PROXY: "*" }, "linux")).toBeNull();
    expect(resolveProxyUrl("localhost", env, "linux")).toBeNull();
    expect(resolveProxyUrl("127.0.0.1", env, "linux")).toBeNull();
    expect(resolveProxyUrl("::1", env, "linux")).toBeNull();
    expect(resolveProxyUrl("tile.openstreetmap.org", env, "linux")).not.toBeNull();
  });

  it("still refuses anything that is not public https", () => {
    expect(refusal(new URL("https://tile.openstreetmap.org/14/13619/6951.png"))).toBeNull();
    expect(refusal(new URL("http://tile.openstreetmap.org/14/13619/6951.png"))).toContain("https");
    expect(refusal(new URL("https://user:secret@example.com/"))).toContain("credentials");
    expect(refusal(new URL("https://example.com:8443/"))).toContain("port");
    expect(refusal(new URL("https://127.0.0.1/"))).toContain("public internet");
    expect(refusal(new URL("https://10.0.0.8/"))).toContain("public internet");
    expect(refusal(new URL("https://[::1]/"))).toContain("public internet");
    expect(refusal(new URL("https://[2001:db8::1]/"))).toContain("public internet");
  });
});

describe("dsh 0.3 / cordis 4.2 compatibility", () => {
  it("declares engines.dsh compatible with both 0.2.x and 0.3.x (including rc prereleases)", async () => {
    const pkgPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../package.json");
    const raw = await import("node:fs/promises").then((fs) => fs.readFile(pkgPath, "utf8"));
    const pkg = JSON.parse(raw) as { engines?: { dsh?: string }; peerDependencies?: Record<string, string> };
    expect(pkg.engines?.dsh).toBe(">=0.2.1-rc.1 <0.4.0-0");
    expect(pkg.peerDependencies?.["@deepseek-ai/cordis"]).toBe("^4.0.0");
  });

  it("toggles render_ui tool registration via disposer (single-arg tools.register) when autoInstructions changes", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "dsh-genui-03-tool-"));
    cleanupDirs.push(dir);

    let activeTool: any = null;
    const registerArgsCount: number[] = [];
    let routeHandler: ((req: IncomingMessage, res: ServerResponse) => Promise<void>) | undefined;

    const mockCtx: any = {
      connection: { admit: () => ({ peer: { principal: { kind: "owner" } } }) },
      tools: {
        register(...args: any[]) {
          registerArgsCount.push(args.length);
          activeTool = args[0];
          return () => {
            if (activeTool === args[0]) activeTool = null;
          };
        },
      },
      webServer: {
        register: (route: any) => {
          routeHandler = route.handler;
          return () => undefined;
        },
      },
      get: (name: string) => mockCtx[name],
      on: () => () => undefined,
      inject: (_deps: string[], cb: (scope: any) => any) => cb(mockCtx),
    };

    const prevHome = process.env.DSH_HOME;
    process.env.DSH_HOME = dir;
    try {
      apply(mockCtx, { autoInstructions: true, autoRepair: true, webLookups: false, extraFolders: "" });
      expect(registerArgsCount).toEqual([1]);
      expect(activeTool?.name).toBe("render_ui");

      // Turn autoInstructions off through HTTP settings RPC -> tool is unregistered
      const srv = createServer((req, res) => {
        void routeHandler!(req, res);
      });
      await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", () => resolve()));
      try {
        const addr = srv.address();
        if (!addr || typeof addr === "string") throw new Error("unexpected addr");
        const url = `http://127.0.0.1:${addr.port}/genui/api`;

        const offRes = await fetch(url, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ method: "genui.settings_save", input: { autoInstructions: false } }),
        });
        expect(offRes.status).toBe(200);
        expect(activeTool).toBeNull();

        const onRes = await fetch(url, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ method: "genui.settings_save", input: { autoInstructions: true } }),
        });
        expect(onRes.status).toBe(200);
        expect(activeTool?.name).toBe("render_ui");
        expect(registerArgsCount).toEqual([1, 1]);
      } finally {
        await new Promise<void>((resolve) => srv.close(() => resolve()));
      }
    } finally {
      if (prevHome === undefined) delete process.env.DSH_HOME;
      else process.env.DSH_HOME = prevHome;
    }
  });

  it("falls back to 0.3 sessionPersistence for cold sessions and closes read handles", async () => {
    let closedCount = 0;
    const coldHeader = { id: "sess_cold_1", cwd: "/tmp/cold-repo", title: "Cold Thread", createdAt: 1700000000000 };
    const coldEvents = [
      { type: "assistant/message", data: { message: { content: [{ type: "text", text: "Hello from 0.3 persistence" }] } } },
    ];

    const services: Record<string, any> = {
      // DSH 0.3 SessionStore has get() and list() for live sessions, no open()
      sessions: {
        get: (id: string) =>
          id === "sess_live_1"
            ? { id: "sess_live_1", header: { id: "sess_live_1", cwd: "/tmp/live-repo", title: "Live Thread" }, snapshotEvents: () => [] }
            : undefined,
        list: () => [
          { id: "sess_live_1", header: { id: "sess_live_1", cwd: "/tmp/live-repo", title: "Live Thread" }, snapshotEvents: () => [] },
        ],
      },
      sessionPersistence: {
        list: async () => [
          { header: { id: "sess_live_1", cwd: "/tmp/live-repo", title: "Live Thread" } },
          { header: coldHeader },
        ],
        open: async (id: string, access: "read" | "write") => {
          expect(access).toBe("read");
          if (id !== "sess_cold_1") return undefined;
          return {
            id,
            header: coldHeader,
            read: async () => ({ events: coldEvents }),
            close: async () => {
              closedCount += 1;
            },
          };
        },
      },
      agents: { get: () => undefined },
    };

    // Simulate Cordis 4.2 strict proxy: reading uninjected services directly on root throws
    const makeStrictProxy = (injected: Set<string>): any =>
      new Proxy(
        {
          get: (name: string) => services[name],
          inject: (deps: string[], cb: (child: any) => any) => {
            cb(makeStrictProxy(new Set([...injected, ...deps])));
          },
        },
        {
          get(target, prop, receiver) {
            if (prop in target) return Reflect.get(target, prop, receiver);
            if (typeof prop === "string" && injected.has(prop)) return services[prop];
            throw new Error(`cannot get property "${String(prop)}" without inject`);
          },
        },
      );

    const bridge = createDshHostBridge(makeStrictProxy(new Set()));
    expect(await bridge.resolveAgentCwd("sess_live_1")).toBe("/tmp/live-repo");
    expect(await bridge.resolveAgentCwd("sess_cold_1")).toBe("/tmp/cold-repo");
    expect(await bridge.readLastAssistantText!("sess_cold_1")).toBe("Hello from 0.3 persistence");
    expect(closedCount).toBe(2);

    const listed = await bridge.listAgents!();
    expect(listed.map((a) => a.id)).toEqual(["sess_live_1", "sess_cold_1"]);
    expect(listed[1]?.cwd).toBe("/tmp/cold-repo");
  });
});
