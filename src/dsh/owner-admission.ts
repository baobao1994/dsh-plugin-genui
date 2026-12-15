import type { IncomingMessage, ServerResponse } from "node:http";

export interface AdmissionContext {
  inject?: (deps: string[], callback: (child: any) => void | (() => void)) => void;
  get?: (name: string) => any;
  connection?: OwnerConnection;
}

export interface OwnerConnection {
  admit?: (req: IncomingMessage) => unknown;
}

const ownerScopes = new WeakMap<object, { child?: any }>();

function scopeOf(ctx: AdmissionContext | undefined): any {
  if (!ctx || typeof ctx.inject !== "function") return undefined;
  const cached = ownerScopes.get(ctx);
  if (cached) return cached.child;
  const state: { child?: any } = {};
  ownerScopes.set(ctx, state);
  try {
    ctx.inject(["connection", "connection.authentication"], (child: any) => {
      state.child = child;
      return () => {
        if (state.child === child) state.child = undefined;
      };
    });
  } catch {
    ownerScopes.delete(ctx);
  }
  return state.child;
}

function pickConnection(candidate: any): OwnerConnection | undefined {
  if (!candidate) return undefined;
  try {
    if (typeof candidate.get === "function") {
      const found = candidate.get("connection");
      if (found) return found as OwnerConnection;
    }
  } catch {
    // ignore lookup error
  }
  try {
    if (candidate.connection) return candidate.connection as OwnerConnection;
  } catch {
    // ignore fiber getter error (e.g. cordis 4.2 uninjected property proxy)
  }
  return undefined;
}

function ownerConnection(ctx: AdmissionContext | undefined): OwnerConnection | undefined {
  const scoped = pickConnection(scopeOf(ctx));
  if (scoped !== undefined) return scoped;
  return pickConnection(ctx);
}

function rejectJson(response: ServerResponse, status: number, error: string): false {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify({ ok: false, error }));
  return false;
}

/**
 * Prime the injected scope at mount so the first privileged request resolves
 * `connection.authentication` cleanly instead of failing once and succeeding later.
 */
export function primeOwnerScope(ctx: AdmissionContext | undefined): void {
  scopeOf(ctx);
}

/**
 * Keep privileged HTTP operations behind the DSH Host's authenticated owner Peer.
 */
export function allowOwnerRequest(
  ctx: AdmissionContext | undefined,
  request: IncomingMessage,
  response: ServerResponse,
): boolean {
  try {
    const connection = ownerConnection(ctx);
    if (!connection || typeof connection.admit !== "function") {
      return rejectJson(response, 503, "Host owner authentication is unavailable.");
    }
    const admission = connection.admit(request) as any;
    if (typeof admission?.then === "function") {
      Promise.resolve(admission).catch(() => {});
      return rejectJson(response, 503, "Host owner authentication is unavailable.");
    }
    if (!admission || typeof admission !== "object") {
      return rejectJson(response, 503, "Host owner authentication is unavailable.");
    }
    if ("rejection" in admission) {
      const status = admission.rejection;
      return rejectJson(
        response,
        status === 401 || status === 403 ? status : 503,
        "Host owner authentication required.",
      );
    }
    if (!admission.peer?.principal || typeof admission.peer.principal.kind !== "string") {
      return rejectJson(response, 503, "Host owner authentication is unavailable.");
    }
    if (admission.peer.principal.kind !== "owner") {
      return rejectJson(response, 403, "Host owner access required.");
    }
  } catch {
    return rejectJson(response, 503, "Host owner authentication is unavailable.");
  }
  return true;
}

/**
 * Restrict browser-originated requests to loopback, Electron `app:`, `null`, or matching `Host`.
 */
export function isOriginAllowed(request: IncomingMessage): boolean {
  const originHeader = request.headers.origin;
  const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  if (!origin) return true;
  if (origin === "null") return true;

  let parsed: URL;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }

  if (parsed.protocol === "app:") return true;

  const hostHeader = request.headers.host;
  const expectedHost = Array.isArray(hostHeader) ? hostHeader[0] : hostHeader;
  if (expectedHost && parsed.host.toLowerCase() === expectedHost.toLowerCase()) {
    return true;
  }

  const hostname = parsed.hostname.toLowerCase();
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname === "[::1]"
  );
}
