import type { Context as CordisContext } from "@deepseek-ai/cordis";
import React, { useCallback, useId, useMemo } from "react";
import { composeReply } from "../../shared/logic/reply";
import { AppBlockView, SpecBlockView } from "../../client/live-ui";
import { GalleryScreen } from "../../client/gallery";
import { clearQueue, setQueued, useReplyQueue } from "../../client/reply-queue";
import { GenUiSettingsScreen } from "../../client/settings";
import { fetchGenUiSettings, Icon, subscribeGenUiSettings, ToastOverlay } from "../client/compat/paseo-shim";
import { Pressable, StyleSheet, Text, View } from "../client/compat/rn-web";
import { useDshTheme } from "../client/compat/theme";
import { fileAddressFor } from "./file-address";

export { fileAddressFor };
export const name = "@liuxing7954/dsh-plugin-genui";
export const inject = ["slots"];

function hashPrefix(text: string): string {
  let h = 2166136261;
  const limit = Math.min(text.length, 256);
  for (let i = 0; i < limit; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

let activeAudio: HTMLAudioElement | null = null;

function createWebAudioPlayer(): (dataUrl: string) => Promise<void> {
  return async (uri: string) => {
    try {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio.src = "";
        activeAudio = null;
      }
      const audio = new Audio(uri);
      activeAudio = audio;
      audio.onended = () => {
        if (activeAudio === audio) activeAudio = null;
      };
      audio.onerror = () => {
        if (activeAudio === audio) activeAudio = null;
      };
      await audio.play();
    } catch {
      // ignore playback failure
    }
  };
}

const playWebAudio = createWebAudioPlayer();

// Crisp text on macOS: avoid the fuzzy subpixel look inside our own surfaces.
const CRISP_TEXT: React.CSSProperties = {
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
  textRendering: "optimizeLegibility",
};

interface SessionControllerLike {
  binding?: (sessionId: string) => {
    session?: {
      getSnapshot?: () => { header?: { cwd?: string } };
      prompt?: (
        content: { type: "text"; text: string }[],
        mode: "queue" | "steer",
      ) => Promise<unknown>;
    };
  };
  list?: {
    getSnapshot?: () => {
      byId?: Record<string, { cwd?: string }>;
    };
  };
}

interface SidebarRightLike {
  openResource?: (address: string, options?: { params?: { line?: number } }) => void;
}

function safeSoftInject<T>(ctx: any, serviceName: string, setter: (svc: T | undefined) => void): void {
  try {
    const existing = ctx.get?.(serviceName) as T | undefined;
    if (existing !== undefined) setter(existing);
  } catch {
    // ignore uninjected lookup
  }
  if (typeof ctx.inject !== "function") return;
  try {
    ctx.inject([serviceName], (scope: any) => {
      const resolved = (scope?.[serviceName] ?? scope?.get?.(serviceName)) as T | undefined;
      setter(resolved);
      return () => setter(undefined);
    });
  } catch {
    // optional client service
  }
}

export function apply(ctx: CordisContext): void {
  const anyCtx = ctx as any;

  let sessionsSvc: SessionControllerLike | undefined;
  let sidebarRightSvc: SidebarRightLike | undefined;

  safeSoftInject<SessionControllerLike>(anyCtx, "sessions", (svc) => {
    sessionsSvc = svc;
  });
  safeSoftInject<SidebarRightLike>(anyCtx, "sidebarRight", (svc) => {
    sidebarRightSvc = svc;
  });

  const sendPromptToSession = async (sessionId: string, text: string): Promise<void> => {
    const binding = sessionsSvc?.binding?.(sessionId);
    if (binding?.session?.prompt) {
      // DSH defines `steer` as interrupting the running turn. A card's Send is
      // a user message like any other: queue it when a turn is in flight and
      // let the host place it in the transcript when the session is idle.
      await binding.session.prompt([{ type: "text", text }], "queue");
    }
  };

  const openFileInSession = (sessionId: string, filePath: string, line?: number): boolean => {
    if (!sidebarRightSvc?.openResource) return false;
    const binding = sessionsSvc?.binding?.(sessionId);
    const snapCwd = binding?.session?.getSnapshot?.()?.header?.cwd;
    const listCwd = sessionsSvc?.list?.getSnapshot?.()?.byId?.[sessionId]?.cwd;
    const cwd = snapCwd ?? listCwd;
    const address = fileAddressFor(sessionId, cwd, filePath);
    sidebarRightSvc.openResource(address, line !== undefined ? { params: { line } } : undefined);
    return true;
  };

  // 1. Markdown fences: ```ui and ```app
  function UiFenceLayer(props: {
    lang: string;
    code: string;
    streaming?: boolean;
    sessionId?: string;
    meta?: unknown;
    sendPrompt?: (text: string) => Promise<void>;
    openWorkspaceFile?: (path: string, line?: number) => boolean;
  }) {
    const theme = useDshTheme();
    const fallbackId = useId();
    const agentId = props.sessionId ?? "default";
    const metaKey =
      props.meta && typeof props.meta === "object" && "key" in (props.meta as Record<string, unknown>)
        ? String((props.meta as Record<string, unknown>).key)
        : undefined;
    const stateKey = useMemo(
      () => `dsh.genui:${agentId}:${metaKey ?? fallbackId}:${hashPrefix(props.code.slice(0, 120))}`,
      [agentId, metaKey, fallbackId],
    );

    const send = useCallback(
      async (text: string) => {
        if (props.sendPrompt) await props.sendPrompt(text);
        else await sendPromptToSession(agentId, text);
      },
      [agentId, props.sendPrompt],
    );

    const openFile = useCallback(
      (filePath: string, line?: number): boolean => {
        if (props.openWorkspaceFile) return props.openWorkspaceFile(filePath, line);
        return openFileInSession(agentId, filePath, line);
      },
      [agentId, props.openWorkspaceFile],
    );

    return (
      <SpecBlockView
        code={props.code}
        complete={!props.streaming}
        stateKey={stateKey}
        scope={{ agentId }}
        send={send}
        openFile={openFile}
        playAudio={playWebAudio}
        theme={theme}
        compact={false}
        platform="web"
      />
    );
  }

  function AppFenceLayer(props: { code: string; streaming?: boolean }) {
    const theme = useDshTheme();
    return <AppBlockView html={props.code} complete={!props.streaming} theme={theme} />;
  }

  anyCtx.slots.inject("conversation.chat.markdown.fence", () => {
    const offUi = anyCtx.slots.register(
      {
        name: "conversation.chat.markdown.fence",
        key: "ui",
        id: "@liuxing7954/dsh-plugin-genui/fence/ui",
        inject: (sessionId: string) => ({
          sessionId,
          sendPrompt: (text: string) => sendPromptToSession(sessionId, text),
          openWorkspaceFile: (p: string, line?: number) => openFileInSession(sessionId, p, line),
        }),
      },
      UiFenceLayer,
    );
    const offApp = anyCtx.slots.register(
      {
        name: "conversation.chat.markdown.fence",
        key: "app",
        id: "@liuxing7954/dsh-plugin-genui/fence/app",
      },
      AppFenceLayer,
    );
    return () => {
      offUi?.();
      offApp?.();
    };
  });

  // 2. render_ui tool call presentation
  function RenderUiToolView(props: {
    phase: "preparing" | "start" | "result";
    callId: string;
    sessionId?: string;
    block: any;
    openFile?: (path: string, options?: { line?: number }) => void;
    sendPrompt?: (text: string) => Promise<void>;
    openWorkspaceFile?: (path: string, line?: number) => boolean;
  }) {
    const theme = useDshTheme();
    const agentId = props.sessionId ?? "default";

    const send = useCallback(
      async (text: string) => {
        if (props.sendPrompt) await props.sendPrompt(text);
        else await sendPromptToSession(agentId, text);
      },
      [agentId, props.sendPrompt],
    );

    const openFile = useCallback(
      (filePath: string, line?: number): boolean => {
        if (props.openFile) {
          props.openFile(filePath, line !== undefined ? { line } : undefined);
          return true;
        }
        if (props.openWorkspaceFile) return props.openWorkspaceFile(filePath, line);
        return openFileInSession(agentId, filePath, line);
      },
      [agentId, props.openFile, props.openWorkspaceFile],
    );

    const block = props.block ?? {};
    let answer = "";
    let spec = "";

    if (props.phase === "result" && !block.isError && block.meta && typeof block.meta === "object") {
      const meta = block.meta as { answer?: unknown; spec?: unknown };
      if (typeof meta.answer === "string") answer = meta.answer;
      if (typeof meta.spec === "string") spec = meta.spec;
    }

    if (!answer && typeof block.args?.text === "function") {
      answer = block.args.text("answer") ?? "";
    }
    if (!spec && typeof block.args?.text === "function") {
      spec = block.args.text("spec") ?? "";
    }

    if ((!answer || !spec) && (typeof block.argsRaw === "string" || typeof block.call?.argsRaw === "string")) {
      try {
        const parsed = JSON.parse(block.argsRaw ?? block.call?.argsRaw) as {
          answer?: unknown;
          spec?: unknown;
        };
        if (!answer && typeof parsed?.answer === "string") answer = parsed.answer;
        if (!spec && typeof parsed?.spec === "string") spec = parsed.spec;
      } catch {
        // partial JSON while streaming
      }
    }

    if (props.phase === "preparing" || props.phase === "start") {
      return (
        <View style={{ gap: 6, paddingVertical: 4, ...CRISP_TEXT }}>
          {answer ? (
            <Text style={{ color: theme.colors.foreground, fontSize: 13.5, lineHeight: 20 }}>
              {answer}
            </Text>
          ) : null}
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>
            正在生成交互式 UI…
          </Text>
        </View>
      );
    }

    if (block.isError) {
      const textBlock = Array.isArray(block.content)
        ? block.content.find((c: any) => c?.type === "text" && typeof c.text === "string")?.text
        : undefined;
      const errText =
        (typeof block.error?.message === "string" && block.error.message) ||
        textBlock ||
        "交互式 UI 校验失败。";
      return (
        <View
          style={{
            paddingHorizontal: 10,
            paddingVertical: 8,
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface1,
            ...CRISP_TEXT,
          }}
        >
          <Text style={{ color: theme.colors.statusDanger, fontSize: 12 }}>{errText}</Text>
        </View>
      );
    }

    return (
      <View style={{ gap: 8 }}>
        {answer ? (
          <Text style={{ color: theme.colors.foreground, fontSize: 14, lineHeight: 21 }}>
            {answer}
          </Text>
        ) : null}
        {spec ? (
          <SpecBlockView
            code={spec}
            complete={true}
            stateKey={`dsh.genui.tool:${agentId}:${props.callId}`}
            scope={{ agentId }}
            send={send}
            openFile={openFile}
            playAudio={playWebAudio}
            theme={theme}
            compact={false}
            platform="web"
          />
        ) : null}
      </View>
    );
  }

  anyCtx.slots.inject("tool.call.toolview", () =>
    anyCtx.slots.register(
      {
        name: "tool.call.toolview",
        key: "render_ui",
        id: "@liuxing7954/dsh-plugin-genui/tool/render_ui",
        inject: (sessionId: string) => ({
          sessionId,
          sendPrompt: (text: string) => sendPromptToSession(sessionId, text),
          openWorkspaceFile: (p: string, line?: number) => openFileInSession(sessionId, p, line),
        }),
      },
      RenderUiToolView,
    ),
  );

  // 3. /genui-demo command output view
  function GenUiDemoCommandView(props: {
    sessionId?: string;
    node?: {
      commandId?: string;
      seq?: number;
      outcome?: { kind?: string; text?: string } | null;
    };
    sendPrompt?: (text: string) => Promise<void>;
    openWorkspaceFile?: (path: string, line?: number) => boolean;
  }) {
    const theme = useDshTheme();
    const agentId = props.sessionId ?? "default";
    const rawText = props.node?.outcome?.text ?? "";

    const demoPayload = useMemo(() => {
      if (!rawText) return null;
      try {
        const parsed = JSON.parse(rawText) as { __genuiDemo?: unknown; name?: unknown; code?: unknown };
        if (parsed && parsed.__genuiDemo === true && typeof parsed.code === "string") {
          return {
            name: typeof parsed.name === "string" ? parsed.name : "Demo",
            code: parsed.code,
          };
        }
      } catch {
        // plain command output
      }
      return null;
    }, [rawText]);

    const send = useCallback(
      async (text: string) => {
        if (props.sendPrompt) await props.sendPrompt(text);
        else await sendPromptToSession(agentId, text);
      },
      [agentId, props.sendPrompt],
    );

    const openFile = useCallback(
      (filePath: string, line?: number): boolean => {
        if (props.openWorkspaceFile) return props.openWorkspaceFile(filePath, line);
        return openFileInSession(agentId, filePath, line);
      },
      [agentId, props.openWorkspaceFile],
    );

    if (!demoPayload) {
      return rawText ? (
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12.5 }}>{rawText}</Text>
      ) : null;
    }

    return (
      <SpecBlockView
        code={demoPayload.code}
        complete={true}
        stateKey={`dsh.genui.demo:${agentId}:${props.node?.commandId ?? props.node?.seq ?? demoPayload.name}`}
        scope="gallery"
        send={send}
        openFile={openFile}
        playAudio={playWebAudio}
        theme={theme}
        compact={false}
        platform="web"
        footerLabel={`demo/${demoPayload.name}`}
        queueAgentId={agentId}
      />
    );
  }

  anyCtx.slots.inject("conversation.chat.commandview", () =>
    anyCtx.slots.register(
      {
        name: "conversation.chat.commandview",
        key: "genui-demo",
        id: "@liuxing7954/dsh-plugin-genui/command/genui-demo",
        inject: (sessionId: string) => ({
          sessionId,
          sendPrompt: (text: string) => sendPromptToSession(sessionId, text),
          openWorkspaceFile: (p: string, line?: number) => openFileInSession(sessionId, p, line),
        }),
      },
      GenUiDemoCommandView,
    ),
  );

  // 4. Reply queue dock above the session composer
  function ReplyQueueDock(props: {
    sessionId?: string;
    sendPrompt?: (text: string) => Promise<void>;
  }) {
    const theme = useDshTheme();
    const agentId = props.sessionId ?? null;
    const queue = useReplyQueue(agentId);

    if (!agentId || queue.length === 0) return null;

    return (
      <View
        style={{
          marginHorizontal: 8,
          marginBottom: 6,
          padding: 10,
          borderRadius: 10,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface1,
          gap: 8,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "600" }}>
            待发送回复片段（{queue.length}）
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                const text = composeReply(queue.map((item) => item.text), null);
                if (!text) return;
                const dispatch = props.sendPrompt
                  ? props.sendPrompt(text)
                  : sendPromptToSession(agentId, text);
                void dispatch.then(() => clearQueue(agentId));
              }}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 7,
                backgroundColor: theme.colors.accent,
              }}
            >
              <Text style={{ color: theme.colors.accentForeground, fontSize: 11.5, fontWeight: "600" }}>
                立即发送
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => clearQueue(agentId)}
              style={{
                paddingHorizontal: 9,
                paddingVertical: 4,
                borderRadius: 7,
                backgroundColor: theme.colors.surface2,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.border,
              }}
            >
              <Text style={{ color: theme.colors.foreground, fontSize: 11.5, fontWeight: "500" }}>
                清空
              </Text>
            </Pressable>
          </View>
        </View>
        {queue.map((item) => (
          <View
            key={item.id}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 6,
              backgroundColor: theme.colors.surface2,
            }}
          >
            <Text style={{ color: theme.colors.foreground, fontSize: 12, flex: 1 }} numberOfLines={2}>
              {item.text}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="移除"
              onPress={() => setQueued(agentId, item.id, null)}
            >
              <Icon name="Trash2" size={13} color={theme.colors.foregroundMuted} />
            </Pressable>
          </View>
        ))}
      </View>
    );
  }

  anyCtx.slots.inject("conversation.input.dock", () =>
    anyCtx.slots.register(
      {
        name: "conversation.input.dock",
        id: "genui-reply-queue",
        order: 25,
        inject: (sessionId: string) => ({
          sessionId,
          sendPrompt: (text: string) => sendPromptToSession(sessionId, text),
        }),
      },
      ReplyQueueDock,
    ),
  );

  // 5. Sidebar panel entry & full Gen-UI Gallery main view
  function GalleryPanelIcon({ size = 16 }: { size?: number; active?: boolean }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }

  function GalleryMainPanel() {
    const theme = useDshTheme();
    return (
      <div
        style={{
          height: "100%",
          width: "100%",
          overflowY: "auto",
          backgroundColor: theme.colors.surface0,
          ...CRISP_TEXT,
        }}
      >
        <GalleryScreen
          theme={theme}
          layout={{ compact: false, platform: "web" }}
          params={{}}
          playAudio={playWebAudio}
        />
      </div>
    );
  }

  anyCtx.slots.inject("sidebar.panellist", () => {
    let disposeSidebarEntry: (() => void) | undefined;

    const syncSidebarEntry = (visible: boolean) => {
      if (visible) {
        if (!disposeSidebarEntry) {
          const off = anyCtx.slots.register(
            {
              name: "sidebar.panellist",
              id: "genui-gallery",
              order: 30,
              label: () => "Gen-UI 组件画廊",
            },
            GalleryPanelIcon,
          );
          disposeSidebarEntry = typeof off === "function" ? off : () => undefined;
        }
        return;
      }
      if (disposeSidebarEntry) {
        const prev = disposeSidebarEntry;
        disposeSidebarEntry = undefined;
        try {
          prev();
        } catch {
          // ignore dispose failure
        }
      }
    };

    syncSidebarEntry(true);
    const unsubscribeSettings = subscribeGenUiSettings((settings) => {
      syncSidebarEntry(settings.sidebarItem !== false);
    });
    void fetchGenUiSettings()
      .then((settings) => syncSidebarEntry(settings.sidebarItem !== false))
      .catch(() => undefined);

    return () => {
      unsubscribeSettings();
      syncSidebarEntry(false);
    };
  });

  anyCtx.slots.inject("main", () =>
    anyCtx.slots.register(
      {
        name: "main",
        key: "genui-gallery",
        id: "@liuxing7954/dsh-plugin-genui/main/gallery",
      },
      GalleryMainPanel,
    ),
  );

  // 6. Plugin manager settings configuration view
  function BundleConfigView(props: { view?: "page" | "summary" }) {
    const theme = useDshTheme();
    if (props.view === "summary") {
      return (
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12.5 }}>
          在对话中内联渲染交互式图表、表格、流程图、计划与表单，支持自动指令注入、失败自动修复与联网检索配置。
        </Text>
      );
    }
    return (
      <div style={{ padding: 4, ...CRISP_TEXT }}>
        <GenUiSettingsScreen theme={theme} layout={{ compact: false, platform: "web" }} />
      </div>
    );
  }

  anyCtx.slots.inject("plugins.bundle.config", () =>
    anyCtx.slots.register(
      {
        name: "plugins.bundle.config",
        key: "@liuxing7954/dsh-plugin-genui",
        id: "@liuxing7954/dsh-plugin-genui/config",
      },
      BundleConfigView,
    ),
  );

  // 7. Global toast overlay
  anyCtx.slots.inject("shell.overlay", () =>
    anyCtx.slots.register(
      {
        name: "shell.overlay",
        id: "@liuxing7954/dsh-plugin-genui/toast",
      },
      ToastOverlay,
    ),
  );

  // 8. Client-side slash command: /genui-gallery
  try {
    anyCtx.inject(["commandUi", "layout"], (scope: any) =>
      scope.commandUi?.register?.({
        name: "genui-gallery",
        label: () => "Gen-UI 组件画廊",
        description: () => "浏览全部交互式 UI 组件与实时示例",
        available: () => true,
        ui: {
          kind: "action",
          run: () => {
            scope.layout?.selectPanel?.("genui-gallery");
          },
        },
      }),
    );
  } catch {
    // optional commandUi / layout
  }
}
