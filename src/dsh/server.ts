import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { Context } from "@deepseek-ai/cordis";
import type { z } from "zod";
import {
  agentStorageDir,
  examplesReport,
  listGallery,
  loadAgentAudio,
  loadAgentFile,
  loadAgentImage,
  loadGalleryAudio,
  loadGalleryFile,
  loadGalleryImage,
  readGallerySpec,
  setExtraLoadFolders,
  sketchFontDataUrl,
} from "../../server/data-source";
import {
  createProjectReader,
  readProjectChanges,
  readProjectCommits,
  readProjectEnvironment,
  readProjectEnvironments,
  readProjectPatches,
  readProjectPullRequest,
  readProjectThreads,
} from "../../server/project";
import { createRenderUiTool } from "../../server/render-tool";
import { createWebLookups } from "../../server/web/lookups";
import { parsePullRequestTarget, type ChangesResult, type CommitsResult } from "../../shared/core/project";
import { checkSpec, findFences, REPAIR_MARKER, renderReplyMarkdown, repairRequest } from "../../shared/fallback";
import { buildFullInstructions, GENUI_MARKER } from "../../shared/instructions";
import {
  appendDemoRpc,
  checkUiRpc,
  galleryAudioRpc,
  galleryDataRpc,
  galleryGetRpc,
  galleryImageRpc,
  galleryListRpc,
  loadAudioRpc,
  loadDataRpc,
  loadImageRpc,
  projectChangesRpc,
  projectCommitsRpc,
  projectEnvironmentRpc,
  projectEnvironmentsRpc,
  projectPatchesRpc,
  projectPullRequestRpc,
  projectThreadsRpc,
  renderMarkdownRpc,
  settingsGetRpc,
  settingsSaveRpc,
  sketchFontRpc,
  uiExamplesRpc,
  webGeocodeRpc,
  webImageRpc,
  webSearchRpc,
  webTileRpc,
  type RpcDefinition,
} from "../../shared/rpc";
import { parseFolders, type GenUiSettings } from "../../shared/settings";
import { createDshHostBridge, type BridgeContextLike, type HostBridge } from "./host-bridge";
import { allowOwnerRequest, isOriginAllowed, primeOwnerScope } from "./owner-admission";
import { SettingsStore } from "./settings-store";

export const name = "@liuxing7954/dsh-plugin-genui";
export const inject: string[] = [];

const API_PATH = "/genui/api";
const MAX_BODY_BYTES = 2 * 1024 * 1024;
const MAX_PROJECT_CACHE = 200;
const MAX_REPAIRED_KEYS = 500;

interface GenUiServerContext {
  readonly bridge: HostBridge;
  readonly store: SettingsStore;
  readonly syncSettings: (settings: GenUiSettings) => void;
  readonly lookups: ReturnType<typeof createWebLookups>;
  readonly getAgentsService: () => { get?: (id: string) => any } | undefined;
}

type RpcEntry<TIn extends z.ZodTypeAny = z.ZodTypeAny, TOut extends z.ZodTypeAny = z.ZodTypeAny> = {
  readonly def: RpcDefinition<TIn, TOut>;
  readonly handle: (input: z.infer<TIn>) => Promise<z.infer<TOut>> | z.infer<TOut>;
};

function rememberBounded<K, V>(map: Map<K, V>, key: K, value: V, limit: number): void {
  if (map.has(key)) map.delete(key);
  map.set(key, value);
  while (map.size > limit) {
    const oldest = map.keys().next().value;
    if (oldest === undefined) break;
    map.delete(oldest);
  }
}

function rememberKeyBounded(set: Set<string>, key: string, limit: number): void {
  if (set.has(key)) set.delete(key);
  set.add(key);
  while (set.size > limit) {
    const oldest = set.values().next().value;
    if (oldest === undefined) break;
    set.delete(oldest);
  }
}

async function resolveGalleryTarget(component?: string): Promise<{ name: string; code: string }> {
  const names = await listGallery();
  const wanted = component?.trim().toLowerCase() ?? "";
  let chosen = names.find((n) => n === "Card.ui") ?? names[0] ?? "Card.ui";
  if (wanted) {
    const exact = names.find((n) => n.toLowerCase() === wanted || n.toLowerCase() === `${wanted}.ui`);
    const prefix = names.find((n) => n.toLowerCase().startsWith(wanted));
    if (exact) chosen = exact;
    else if (prefix) chosen = prefix;
  }
  const code = await readGallerySpec(chosen);
  return { name: chosen.replace(/\.ui$/, ""), code };
}

export function buildRpcHandlers(server: GenUiServerContext): Map<string, RpcEntry<any, any>> {
  const { bridge, store, syncSettings, lookups } = server;
  const changesCache = new Map<string, ChangesResult>();
  const commitsCache = new Map<string, CommitsResult>();

  const entries: RpcEntry<any, any>[] = [
    {
      def: loadDataRpc,
      handle: ({ agentId, path, raw }) => loadAgentFile(bridge, agentId, path, { raw }),
    },
    {
      def: loadImageRpc,
      handle: ({ agentId, path }) => loadAgentImage(bridge, agentId, path),
    },
    {
      def: loadAudioRpc,
      handle: ({ agentId, path }) => loadAgentAudio(bridge, agentId, path),
    },
    {
      def: renderMarkdownRpc,
      handle: ({ agentId, text }) =>
        renderReplyMarkdown(
          text,
          (request) => loadAgentFile(bridge, agentId, request.path, request),
          async (query) => {
            const res = await lookups.search(query);
            return res.ok ? res.image : null;
          },
          createProjectReader(bridge, agentId),
        ).then((markdown) => ({ markdown })),
    },
    {
      def: checkUiRpc,
      handle: ({ agentId, spec }) =>
        checkSpec(spec, (request) => loadAgentFile(bridge, agentId, request.path, request)),
    },
    {
      def: uiExamplesRpc,
      handle: ({ components }) => examplesReport(components),
    },
    {
      def: galleryListRpc,
      handle: async () => ({ names: await listGallery() }),
    },
    {
      def: galleryGetRpc,
      handle: async ({ name }) => ({ source: await readGallerySpec(name) }),
    },
    {
      def: galleryDataRpc,
      handle: ({ path, raw }) => loadGalleryFile(path, { raw }),
    },
    {
      def: galleryImageRpc,
      handle: ({ path }) => loadGalleryImage(path),
    },
    {
      def: galleryAudioRpc,
      handle: ({ path }) => loadGalleryAudio(path),
    },
    {
      def: sketchFontRpc,
      handle: async () => ({ dataUrl: await sketchFontDataUrl() }),
    },
    {
      def: webImageRpc,
      handle: ({ url }) => lookups.image(url),
    },
    {
      def: webSearchRpc,
      handle: ({ query }) => lookups.search(query),
    },
    {
      def: webGeocodeRpc,
      handle: ({ name, near }) => lookups.geocode(name, near),
    },
    {
      def: webTileRpc,
      handle: ({ z, x, y }) => lookups.tile(z, x, y),
    },
    {
      def: projectChangesRpc,
      handle: async ({ agentId, target, paths, blockKey, refresh }) => {
        const key = `${agentId}\0${target ?? ""}\0${(paths ?? []).join(",")}\0${blockKey}`;
        if (!refresh && changesCache.has(key)) {
          const cached = changesCache.get(key)!;
          return cached.ok ? { ...cached, stored: true } : cached;
        }
        const fresh = await readProjectChanges(bridge, agentId, target, paths);
        if (fresh.ok) {
          rememberBounded(changesCache, key, fresh, MAX_PROJECT_CACHE);
        }
        return fresh;
      },
    },
    {
      def: projectPatchesRpc,
      handle: ({ agentId, target, paths }) => readProjectPatches(bridge, agentId, target, paths),
    },
    {
      def: projectCommitsRpc,
      handle: async ({ agentId, blockKey, refresh }) => {
        const key = `${agentId}\0${blockKey}`;
        if (!refresh && commitsCache.has(key)) {
          const cached = commitsCache.get(key)!;
          return cached.ok ? { ...cached, stored: true } : cached;
        }
        const fresh = await readProjectCommits(bridge, agentId);
        if (fresh.ok) {
          rememberBounded(commitsCache, key, fresh, MAX_PROJECT_CACHE);
        }
        return fresh;
      },
    },
    {
      def: projectPullRequestRpc,
      handle: ({ agentId, target }) => {
        const parsed = parsePullRequestTarget(target);
        if (!parsed.ok) return { ok: false as const, reason: "invalid" as const, message: parsed.error };
        return readProjectPullRequest(bridge, agentId, parsed.value);
      },
    },
    {
      def: projectThreadsRpc,
      handle: ({ agentId, ids }) => readProjectThreads(bridge, agentId, ids),
    },
    {
      def: projectEnvironmentsRpc,
      handle: ({ agentId }) => readProjectEnvironments(bridge, agentId, true),
    },
    {
      def: projectEnvironmentRpc,
      handle: ({ agentId, environmentId }) =>
        readProjectEnvironment(bridge, agentId, environmentId),
    },
    {
      def: appendDemoRpc,
      handle: async ({ agentId, component }) => {
        const { name, code } = await resolveGalleryTarget(component);
        const agent = server.getAgentsService()?.get?.(agentId);
        if (agent && typeof agent.followup === "function") {
          await agent.followup({
            id: randomUUID(),
            role: "user",
            content: [{ type: "text", text: `${GENUI_MARKER} Show this demo block verbatim:\n\n\`\`\`ui\n${code}\n\`\`\`` }],
            source: { kind: "user" },
          });
          return { appended: true, name };
        }
        return { appended: false, name };
      },
    },
    {
      def: settingsGetRpc,
      handle: () => store.read(),
    },
    {
      def: settingsSaveRpc,
      handle: (patch) => {
        const saved = store.save(patch);
        syncSettings(saved);
        return saved;
      },
    },
  ];

  return new Map(entries.map((entry) => [entry.def.name, entry]));
}

function writeJson(
  res: ServerResponse,
  status: number,
  body: unknown,
  origin?: string,
): void {
  const headers: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers.Vary = "Origin";
  }
  res.writeHead(status, headers);
  res.end(JSON.stringify(body));
}

async function readJsonBody(req: IncomingMessage): Promise<{ ok: true; value: unknown } | { ok: false; status: number; error: string }> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > MAX_BODY_BYTES) {
      return { ok: false, status: 413, error: "Request body too large." };
    }
    chunks.push(buf);
  }
  const text = Buffer.concat(chunks).toString("utf8").trim();
  if (!text) return { ok: false, status: 400, error: "Empty request body." };
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false, status: 400, error: "Invalid JSON request body." };
  }
}

export function createApiHandler(
  ctx: Context | BridgeContextLike,
  handlers: ReadonlyMap<string, RpcEntry<any, any>>,
): (req: IncomingMessage, res: ServerResponse) => Promise<void> {
  return async (req, res) => {
    const originHeader = req.headers.origin;
    const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;

    if (!isOriginAllowed(req)) {
      writeJson(res, 403, { ok: false, error: "Origin not allowed." });
      return;
    }

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        ...(origin ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {}),
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Max-Age": "600",
      });
      res.end();
      return;
    }

    if (!allowOwnerRequest(ctx as any, req, res)) {
      return;
    }

    if (req.method !== "POST") {
      writeJson(res, 405, { ok: false, error: "Method not allowed; use POST." }, origin);
      return;
    }

    const bodyResult = await readJsonBody(req);
    if (!bodyResult.ok) {
      writeJson(res, bodyResult.status, { ok: false, error: bodyResult.error }, origin);
      return;
    }

    const payload = bodyResult.value as { method?: unknown; input?: unknown };
    if (!payload || typeof payload !== "object" || typeof payload.method !== "string") {
      writeJson(res, 400, { ok: false, error: "Missing RPC `method`." }, origin);
      return;
    }

    const entry = handlers.get(payload.method);
    if (!entry) {
      writeJson(res, 404, { ok: false, error: `Unknown RPC method: ${payload.method}` }, origin);
      return;
    }

    const parsedInput = entry.def.input.safeParse(payload.input ?? {});
    if (!parsedInput.success) {
      writeJson(
        res,
        400,
        {
          ok: false,
          error: `Invalid input for ${payload.method}: ${parsedInput.error.issues.map((i: z.ZodIssue) => i.message).join("; ")}`,
        },
        origin,
      );
      return;
    }

    try {
      const result = await entry.handle(parsedInput.data);
      writeJson(res, 200, { ok: true, data: result }, origin);
    } catch (cause) {
      writeJson(
        res,
        500,
        { ok: false, error: cause instanceof Error ? cause.message : String(cause) },
        origin,
      );
    }
  };
}

function collectAssistantReply(events: readonly any[]): {
  key: string | null;
  messages: string[];
} {
  let lastUserIdx = -1;
  for (let i = events.length - 1; i >= 0; i--) {
    if (events[i]?.type === "user/message") {
      lastUserIdx = i;
      break;
    }
  }
  if (lastUserIdx >= 0) {
    const userMsg = events[lastUserIdx]?.data?.message;
    const userBlocks = Array.isArray(userMsg?.content) ? userMsg.content : [];
    for (const block of userBlocks) {
      if (block?.type === "text" && typeof block.text === "string" && block.text.trimStart().startsWith(REPAIR_MARKER)) {
        return { key: null, messages: [] };
      }
    }
  }

  const messages: string[] = [];
  let lastId = "";
  let totalLen = 0;
  for (let i = lastUserIdx + 1; i < events.length; i++) {
    const ev = events[i];
    if (ev?.type !== "assistant/message") continue;
    const msg = ev.data?.message;
    if (!msg) continue;
    lastId = typeof msg.id === "string" ? msg.id : String(i);
    const blocks = Array.isArray(msg.content) ? msg.content : [];
    const msgParts: string[] = [];
    for (const block of blocks) {
      if (block?.type === "text" && typeof block.text === "string" && block.text.length > 0) {
        msgParts.push(block.text);
      }
    }
    if (msgParts.length > 0) {
      const joined = msgParts.join("\n\n");
      messages.push(joined);
      totalLen += joined.length;
    }
  }
  return {
    key: lastId && messages.length > 0 ? `${lastId}:${totalLen}` : null,
    messages,
  };
}

export function apply(ctx: Context, config: unknown): void {
  const anyCtx = ctx as any;
  primeOwnerScope(anyCtx);

  const store = new SettingsStore(config);
  const bridge = createDshHostBridge(anyCtx);
  let toolsScope: { tools?: { register?: (def: unknown) => (() => void) | void } } | undefined;
  let disposeRenderTool: (() => void) | undefined;
  const renderTool = createRenderUiTool(bridge);

  const reconcileRenderTool = (enabled: boolean) => {
    if (enabled && toolsScope?.tools?.register) {
      if (!disposeRenderTool) {
        const dispose = toolsScope.tools.register(renderTool);
        disposeRenderTool = typeof dispose === "function" ? dispose : () => undefined;
      }
      return;
    }
    if (disposeRenderTool) {
      const prev = disposeRenderTool;
      disposeRenderTool = undefined;
      try {
        prev();
      } catch {
        // ignore dispose error
      }
    }
  };

  const syncSettings = (s: GenUiSettings) => {
    setExtraLoadFolders(parseFolders(s.extraFolders));
    reconcileRenderTool(s.autoInstructions);
  };
  syncSettings(store.read());

  const lookups = createWebLookups(
    async () => store.read().webLookups,
    () => store.read().webLookups,
  );

  let latestAgentsSvc: { get?: (id: string) => any } | undefined;

  const handlers = buildRpcHandlers({
    bridge,
    store,
    syncSettings,
    lookups,
    getAgentsService: () => {
      if (latestAgentsSvc) return latestAgentsSvc;
      try {
        return anyCtx.get?.("agents");
      } catch {
        return undefined;
      }
    },
  });

  // 1. Expose DSH_THREAD_STORAGE per session
  try {
    anyCtx.inject(["shellEnv"], (scope: any) => {
      const dispose = scope.shellEnv?.register?.({
        name: "@liuxing7954/dsh-plugin-genui",
        variables: {
          DSH_THREAD_STORAGE: {
            description:
              "本会话的临时目录，供交互式 UI 的 Load()、Image() 与 Audio() 读取。",
          },
        },
        resolve(exec: { sessionId?: string; agent?: { session?: { id?: string } } }) {
          const sessionId = exec?.agent?.session?.id ?? exec?.sessionId ?? "default";
          const dir = agentStorageDir(sessionId);
          try {
            mkdirSync(dir, { recursive: true });
          } catch {
            // ignore mkdir error
          }
          return { DSH_THREAD_STORAGE: dir };
        },
      });
      return typeof dispose === "function" ? dispose : undefined;
    });
  } catch {
    // optional shellEnv
  }

  // 2. Inject Inline UI instructions into system prompt (never interpolate spec syntax)
  try {
    anyCtx.inject(["systemPrompt"], (scope: any) => {
      const dispose = scope.systemPrompt?.section?.({
        name: "genui:instructions",
        order: 4500,
        interpolate: false,
        text: () => {
          const s = store.read();
          if (!s.autoInstructions) return "";
          return buildFullInstructions(s.webLookups, parseFolders(s.extraFolders));
        },
      });
      return typeof dispose === "function" ? dispose : undefined;
    });
  } catch {
    // optional systemPrompt
  }

  // 3. Register render_ui tool + allow without confirmation prompt.
  // DSH 0.3 removed the 2nd `{ when }` argument from `tools.register(tool)`,
  // so toggle registration directly whenever `autoInstructions` changes.
  try {
    anyCtx.inject(["tools"], (scope: any) => {
      toolsScope = scope;
      reconcileRenderTool(store.read().autoInstructions);
      const disposeHook = scope.on?.(
        "tools/pre-execute",
        async (exec: { name?: string }, next: () => Promise<unknown>) => {
          if (exec?.name === "render_ui") {
            return { kind: "allow" };
          }
          return next();
        },
      );
      return () => {
        if (toolsScope === scope) toolsScope = undefined;
        reconcileRenderTool(false);
        if (typeof disposeHook === "function") disposeHook();
      };
    });
  } catch {
    // optional tools
  }

  // 4. Auto-repair broken ```ui blocks: steer diagnostics at turn-stopping
  // (same turn), with the turn/end follow-up as the cross-turn fallback.
  const repairedKeys = new Set<string>();
  const repairedSameTurn = new Set<string>();
  const repairPromptFor = async (
    sessionId: string,
    events: unknown,
  ): Promise<{ key: string; prompt: string } | null> => {
    if (!Array.isArray(events) || events.length === 0) return null;
    const { key, messages } = collectAssistantReply(events);
    if (!key || messages.length === 0) return null;
    const hasClosedUiBlock = messages.some(
      (msg) => findFences(msg.split("\n")).filter((f) => f.language === "ui" && f.closed).length > 0,
    );
    if (!hasClosedUiBlock) return null;
    const prompt = await repairRequest(messages, (request) =>
      loadAgentFile(bridge, sessionId, request.path, request),
    );
    return prompt ? { key, prompt } : null;
  };
  try {
    anyCtx.inject(["sessions", "agents"], (scope: any) => {
      latestAgentsSvc = scope.agents;
      const disposeListener = scope.on?.(
        "session/event",
        async (session: any, event: any) => {
          const settings = store.read();
          if (!settings.autoInstructions || !settings.autoRepair) return;
          if (event?.type !== "turn/end") return;
          if (event?.data?.reason?.kind !== "completed") return;
          if (!session?.id || session?.header?.parentSession) return;

          const found = await repairPromptFor(session.id, session.snapshotEvents?.());
          if (!found) return;
          const dedupeKey = `${session.id}:${found.key}`;
          if (repairedKeys.has(dedupeKey)) return;

          rememberKeyBounded(repairedKeys, dedupeKey, MAX_REPAIRED_KEYS);
          const agent = scope.agents?.get?.(session.id);
          if (!agent || typeof agent.followup !== "function") return;
          await agent.followup({
            id: randomUUID(),
            role: "user",
            content: [{ type: "text", text: found.prompt }],
            source: { kind: "user" },
          });
        },
      );
      // `agent/turn-stopping` is awaited before the turn settles: steering here
      // makes the model repair its fence inside the same turn instead of
      // ending the turn and waiting for a follow-up turn.
      const disposeStopping = scope.on?.(
        "agent/turn-stopping",
        async (payload: any) => {
          const settings = store.read();
          if (!settings.autoInstructions || !settings.autoRepair) return;
          const agent = payload?.agent;
          const session = agent?.session;
          if (!agent || !session?.id || session?.header?.parentSession) return;
          if (payload?.signal?.aborted) return;

          const found = await repairPromptFor(session.id, session.snapshotEvents?.());
          if (!found) return;

          const turnKey = `${session.id}:${payload?.turn ?? "?"}:${found.key}`;
          if (repairedSameTurn.has(turnKey)) return;
          rememberKeyBounded(repairedSameTurn, turnKey, MAX_REPAIRED_KEYS);
          try {
            agent.steer?.({
              id: randomUUID(),
              role: "user",
              content: [{ type: "text", text: found.prompt }],
              source: { kind: "user" },
            });
          } catch {
            // A turn that closed while the diagnosis was loading is left alone.
          }
        },
      );
      return () => {
        if (latestAgentsSvc === scope.agents) latestAgentsSvc = undefined;
        if (typeof disposeListener === "function") disposeListener();
        if (typeof disposeStopping === "function") disposeStopping();
      };
    });
  } catch {
    // optional sessions/agents
  }

  // 5. Slash commands: /genui and /genui-demo
  try {
    anyCtx.inject(["commands"], (scope: any) => {
      const disposeGenui = scope.commands?.register?.({
        name: "genui",
        description: "向当前智能体发送交互式 UI 格式规范（可附带提示词）",
        input: { hint: "[可选提示词]" },
        handler: async (invocation: any) => {
          const s = store.read();
          const instructions = buildFullInstructions(s.webLookups, parseFolders(s.extraFolders));
          const extraPrompt = typeof invocation?.rawInput === "string" ? invocation.rawInput.trim() : "";
          const text = extraPrompt
            ? `${GENUI_MARKER}\n\n${instructions}\n\n${extraPrompt}`
            : `${GENUI_MARKER}\n\n${instructions}\n\nReply briefly to confirm you are ready to answer with \`\`\`ui blocks.`;
          if (!invocation?.agent || typeof invocation.agent.followup !== "function") {
            return { kind: "error" as const, text: "当前没有可用的智能体会话。" };
          }
          await invocation.agent.followup({
            id: randomUUID(),
            role: "user",
            content: [{ type: "text", text }],
            source: { kind: "user" },
          });
          return {
            kind: "success" as const,
            text: extraPrompt
              ? "已发送交互式 UI 指令，并附带你的提示词。"
              : "已向智能体发送交互式 UI 指令。",
          };
        },
      });

      const disposeDemo = scope.commands?.register?.({
        name: "genui-demo",
        description: "在对话中直接渲染一个实时交互式 UI 画廊示例",
        input: { hint: "[组件名]" },
        handler: async (invocation: any) => {
          try {
            const rawInput = typeof invocation?.rawInput === "string" ? invocation.rawInput.trim() : "";
            const { name: demoName, code } = await resolveGalleryTarget(rawInput || undefined);
            return {
              kind: "success" as const,
              text: JSON.stringify({ __genuiDemo: true, name: demoName, code }),
            };
          } catch (cause) {
            return {
              kind: "error" as const,
              text: cause instanceof Error ? cause.message : String(cause),
            };
          }
        },
      });

      return () => {
        if (typeof disposeGenui === "function") disposeGenui();
        if (typeof disposeDemo === "function") disposeDemo();
      };
    });
  } catch {
    // optional commands
  }

  // 6. Authenticated owner HTTP API at /genui/api
  try {
    anyCtx.inject(["webServer"], (scope: any) => {
      const apiHandler = createApiHandler(anyCtx, handlers);
      const disposeRoute = scope.webServer?.register?.({
        kind: "exact",
        path: API_PATH,
        handler: apiHandler,
      });
      return typeof disposeRoute === "function" ? disposeRoute : undefined;
    });
  } catch {
    // optional webServer
  }
}
