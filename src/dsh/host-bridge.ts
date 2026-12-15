export interface HostAgentInfo {
  readonly id: string;
  readonly title: string | null;
  readonly cwd: string | null;
  readonly workspaceId: string | null;
  readonly parentId: string | null;
  readonly status: string;
  readonly needsInput: boolean;
  readonly archived: boolean;
  readonly provider: string;
  readonly model: string | null;
  readonly reasoning: string | null;
  readonly updatedAt: number;
}

export interface HostWorkspaceInfo {
  readonly id: string;
  readonly title: string | null;
  readonly workspaceDirectory: string | null;
  readonly projectId: string;
  readonly workspaceKind: string;
  readonly projectKind: string;
  readonly archivingAt: string | null;
}

export interface HostBridge {
  resolveAgentCwd(agentId: string): Promise<string | null>;
  listAgents?(): Promise<readonly HostAgentInfo[]>;
  readLastAssistantText?(agentId: string): Promise<string | null>;
  listWorkspaces?(): Promise<readonly HostWorkspaceInfo[]>;
}

interface SessionEventLike {
  readonly type?: string;
  readonly data?: {
    readonly message?: {
      readonly role?: string;
      readonly content?: readonly { readonly type?: string; readonly text?: string }[];
      readonly source?: { readonly provider?: string; readonly model?: string };
    };
  };
}

interface SessionLike {
  readonly id?: string;
  readonly header?: {
    readonly id?: string;
    readonly cwd?: string;
    readonly title?: string;
    readonly parentSession?: string;
    readonly createdAt?: number | string;
    readonly updatedAt?: number | string;
  };
  snapshotEvents?: () => readonly SessionEventLike[];
}

interface SessionSummaryLike {
  readonly id?: string;
  readonly cwd?: string;
  readonly title?: string;
  readonly parentSession?: string;
  readonly archived?: boolean;
  readonly updatedAt?: number | string;
  readonly createdAt?: number | string;
}

interface SessionsServiceLike {
  get?: (id: string) => SessionLike | undefined;
  open?: (id: string) => Promise<SessionLike | undefined>;
  list?: () => Promise<readonly SessionSummaryLike[]> | readonly SessionSummaryLike[];
}

interface SessionHandleLike {
  readonly id?: string;
  readonly header?: SessionLike["header"];
  read?: (offset?: number, length?: number) => Promise<{ readonly events?: readonly SessionEventLike[] }>;
  close?: () => Promise<void>;
}

interface SessionPersistenceSnapshotLike {
  readonly header?: SessionLike["header"];
}

interface SessionPersistenceServiceLike {
  open?: (id: string, access: "read" | "write") => Promise<SessionHandleLike | undefined>;
  list?: () => Promise<readonly SessionPersistenceSnapshotLike[]> | readonly SessionPersistenceSnapshotLike[];
}

interface AgentLike {
  readonly status?: string;
  readonly state?: string;
  readonly model?: string;
  readonly provider?: string;
  readonly thinkingOptionId?: string;
  readonly requiresAttention?: boolean;
  readonly attentionReason?: string;
}

interface AgentsServiceLike {
  get?: (id: string) => AgentLike | undefined;
}

interface WorkspacesServiceLike {
  list?: () => Promise<unknown> | unknown;
}

export interface BridgeContextLike {
  inject?: (deps: string[], callback: (child: any) => void | (() => void)) => void;
  get?: (name: string) => unknown;
}

function softBind<T>(ctx: BridgeContextLike, serviceName: string, setter: (svc: T | undefined) => void): void {
  try {
    const immediate = ctx.get?.(serviceName) as T | undefined;
    if (immediate !== undefined) setter(immediate);
  } catch {
    // ignore before inject
  }
  if (typeof ctx.inject !== "function") return;
  try {
    ctx.inject([serviceName], (child: any) => {
      const resolved = (child?.[serviceName] ?? child?.get?.(serviceName)) as T | undefined;
      setter(resolved);
      return () => setter(undefined);
    });
  } catch {
    // optional service may never exist in some DSH profiles
  }
}

function extractTextFromEvents(events: readonly SessionEventLike[]): {
  text: string | null;
  provider: string | null;
  model: string | null;
} {
  for (let i = events.length - 1; i >= 0; i--) {
    const ev = events[i];
    if (!ev || ev.type !== "assistant/message") continue;
    const msg = ev.data?.message;
    if (!msg) continue;
    const blocks = Array.isArray(msg.content) ? msg.content : [];
    const text = blocks
      .filter((b) => b?.type === "text" && typeof b.text === "string")
      .map((b) => b.text as string)
      .join("\n")
      .trim();
    return {
      text: text || null,
      provider: typeof msg.source?.provider === "string" ? msg.source.provider : null,
      model: typeof msg.source?.model === "string" ? msg.source.model : null,
    };
  }
  return { text: null, provider: null, model: null };
}

function parseTimestamp(value: number | string | undefined): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return Date.now();
}

export function createDshHostBridge(ctx: BridgeContextLike): HostBridge {
  let sessionsSvc: SessionsServiceLike | undefined;
  let sessionPersistenceSvc: SessionPersistenceServiceLike | undefined;
  let agentsSvc: AgentsServiceLike | undefined;
  let workspacesSvc: WorkspacesServiceLike | undefined;

  softBind<SessionsServiceLike>(ctx, "sessions", (svc) => {
    sessionsSvc = svc;
  });
  softBind<SessionPersistenceServiceLike>(ctx, "sessionPersistence", (svc) => {
    sessionPersistenceSvc = svc;
  });
  softBind<AgentsServiceLike>(ctx, "agents", (svc) => {
    agentsSvc = svc;
  });
  softBind<WorkspacesServiceLike>(ctx, "workspaces", (svc) => {
    workspacesSvc = svc;
  });

  const getSessions = (): SessionsServiceLike | undefined => {
    if (sessionsSvc) return sessionsSvc;
    try {
      return ctx.get?.("sessions") as SessionsServiceLike | undefined;
    } catch {
      return undefined;
    }
  };

  const getSessionPersistence = (): SessionPersistenceServiceLike | undefined => {
    if (sessionPersistenceSvc) return sessionPersistenceSvc;
    try {
      return ctx.get?.("sessionPersistence") as SessionPersistenceServiceLike | undefined;
    } catch {
      return undefined;
    }
  };

  const getAgents = (): AgentsServiceLike | undefined => {
    if (agentsSvc) return agentsSvc;
    try {
      return ctx.get?.("agents") as AgentsServiceLike | undefined;
    } catch {
      return undefined;
    }
  };

  const getWorkspaces = (): WorkspacesServiceLike | undefined => {
    if (workspacesSvc) return workspacesSvc;
    try {
      return ctx.get?.("workspaces") as WorkspacesServiceLike | undefined;
    } catch {
      return undefined;
    }
  };

  const openOrGetSession = async (sessionId: string): Promise<SessionLike | undefined> => {
    const sessions = getSessions();
    if (!sessions) return undefined;
    const live = sessions.get?.(sessionId);
    if (live) return live;
    if (typeof sessions.open === "function") {
      try {
        return await sessions.open(sessionId);
      } catch {
        return undefined;
      }
    }
    return undefined;
  };

  const readPersistedSession = async <T>(
    sessionId: string,
    reader: (handle: SessionHandleLike) => Promise<T> | T,
  ): Promise<T | undefined> => {
    const persistence = getSessionPersistence();
    if (!persistence || typeof persistence.open !== "function") return undefined;
    let handle: SessionHandleLike | undefined;
    try {
      handle = await persistence.open(sessionId, "read");
      if (!handle) return undefined;
      return await reader(handle);
    } catch {
      return undefined;
    } finally {
      if (handle && typeof handle.close === "function") {
        await handle.close().catch(() => undefined);
      }
    }
  };

  return {
    async resolveAgentCwd(agentId: string): Promise<string | null> {
      if (!agentId || agentId.startsWith("__")) return null;
      const sessions = getSessions();

      if (sessions) {
        const live = sessions.get?.(agentId);
        if (live?.header?.cwd) return live.header.cwd;

        if (typeof sessions.list === "function") {
          try {
            const listed = await sessions.list();
            if (Array.isArray(listed)) {
              for (const item of listed as readonly (SessionLike & SessionSummaryLike)[]) {
                const id = item?.id ?? item?.header?.id;
                if (id === agentId) {
                  const cwd = item?.header?.cwd ?? item?.cwd;
                  if (cwd) return cwd;
                }
              }
            }
          } catch {
            // ignore list error
          }
        }

        const opened = await openOrGetSession(agentId);
        if (opened?.header?.cwd) return opened.header.cwd;
      }

      const persistedCwd = await readPersistedSession(agentId, (handle) => handle.header?.cwd ?? null);
      return persistedCwd ?? null;
    },

    async listAgents(): Promise<readonly HostAgentInfo[]> {
      const sessions = getSessions();
      const persistence = getSessionPersistence();
      const agents = getAgents();
      if (!sessions?.list && !persistence?.list) return [];

      try {
        const rawItems: Array<SessionLike & SessionSummaryLike> = [];
        const seenIds = new Set<string>();

        if (typeof sessions?.list === "function") {
          const listed = await sessions.list();
          if (Array.isArray(listed)) {
            for (const item of listed as readonly (SessionLike & SessionSummaryLike)[]) {
              const id = item?.id ?? item?.header?.id;
              if (!id || seenIds.has(id)) continue;
              seenIds.add(id);
              rawItems.push(item);
            }
          }
        }

        if (typeof persistence?.list === "function") {
          try {
            const stored = await persistence.list();
            if (Array.isArray(stored)) {
              for (const snap of stored) {
                const id = snap?.header?.id;
                if (!id || seenIds.has(id)) continue;
                seenIds.add(id);
                rawItems.push({ id, header: snap.header });
              }
            }
          } catch {
            // ignore persistence list error
          }
        }

        const results: HostAgentInfo[] = [];

        for (const rawItem of rawItems) {
          const hdr = rawItem?.header;
          const id = rawItem?.id ?? hdr?.id;
          if (!id) continue;
          const liveAgent = agents?.get?.(id);
          const liveSession = sessions?.get?.(id) ?? (typeof rawItem?.snapshotEvents === "function" ? rawItem : undefined);
          const events = liveSession?.snapshotEvents?.() ?? [];
          const fromEvents = events.length > 0 ? extractTextFromEvents(events) : { provider: null, model: null };
          const cwd = hdr?.cwd ?? rawItem.cwd ?? null;

          const rawStatus =
            (typeof liveAgent?.status === "string" && liveAgent.status) ||
            (typeof liveAgent?.state === "string" && liveAgent.state) ||
            "idle";

          results.push({
            id,
            title: hdr?.title ?? rawItem.title ?? null,
            cwd,
            workspaceId: cwd,
            parentId: hdr?.parentSession ?? rawItem.parentSession ?? null,
            status: rawStatus,
            needsInput: Boolean(liveAgent?.requiresAttention) && liveAgent?.attentionReason === "permission",
            archived: Boolean(rawItem.archived),
            provider: liveAgent?.provider ?? fromEvents.provider ?? "deepseek",
            model: liveAgent?.model ?? fromEvents.model ?? null,
            reasoning: liveAgent?.thinkingOptionId ?? null,
            updatedAt: parseTimestamp(hdr?.updatedAt ?? hdr?.createdAt ?? rawItem.updatedAt ?? rawItem.createdAt),
          });
        }

        return results;
      } catch {
        return [];
      }
    },

    async readLastAssistantText(agentId: string): Promise<string | null> {
      const session = await openOrGetSession(agentId);
      if (session?.snapshotEvents) {
        try {
          const events = session.snapshotEvents();
          return extractTextFromEvents(events).text;
        } catch {
          return null;
        }
      }
      const persistedText = await readPersistedSession(agentId, async (handle) => {
        if (typeof handle.read !== "function") return null;
        const slice = await handle.read();
        const events = Array.isArray(slice?.events) ? slice.events : [];
        return extractTextFromEvents(events).text;
      });
      return persistedText ?? null;
    },

    async listWorkspaces(): Promise<readonly HostWorkspaceInfo[]> {
      const workspaces = getWorkspaces();
      if (!workspaces?.list) return [];
      try {
        const raw = await workspaces.list();
        const entries = Array.isArray(raw)
          ? raw
          : raw && typeof raw === "object" && Array.isArray((raw as { entries?: unknown }).entries)
            ? ((raw as { entries: unknown[] }).entries)
            : [];
        return entries
          .filter((w): w is Record<string, any> => Boolean(w && typeof w === "object" && typeof (w as any).id === "string"))
          .map((w) => ({
            id: w.id as string,
            title: typeof w.title === "string" ? w.title : null,
            workspaceDirectory: typeof w.workspaceDirectory === "string" ? w.workspaceDirectory : typeof w.cwd === "string" ? w.cwd : null,
            projectId: typeof w.projectId === "string" ? w.projectId : (w.workspaceDirectory ?? w.id),
            workspaceKind: typeof w.workspaceKind === "string" ? w.workspaceKind : "checkout",
            projectKind: typeof w.projectKind === "string" ? w.projectKind : "git",
            archivingAt: typeof w.archivingAt === "string" ? w.archivingAt : null,
          }));
      } catch {
        return [];
      }
    },
  };
}
