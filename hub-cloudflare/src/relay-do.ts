import { DurableObject } from "cloudflare:workers";

interface WSAttachment {
  role: "host" | "client";
  clientId?: string;
}

interface Envelope {
  jsonrpc: "2.0";
  id?: string | number | null;
  method?: string;
  params?: unknown;
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
}

export class HostRelayDO extends DurableObject<Env> {
  private serverPending = new Map<
    string,
    { resolve: (v: unknown) => void; reject: (e: Error) => void; timer: ReturnType<typeof setTimeout> }
  >();

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      // Only lightweight connection metadata (host_info / last_seen); ZERO source code or file content.
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS meta (
          k TEXT PRIMARY KEY,
          v TEXT NOT NULL
        )
      `);
    });
  }

  private getMeta(key: string): string | null {
    const rows = this.ctx.storage.sql.exec<{ v: string }>("SELECT v FROM meta WHERE k = ?", key).toArray();
    return rows.length > 0 ? rows[0].v : null;
  }

  private setMeta(key: string, value: string): void {
    this.ctx.storage.sql.exec(
      "INSERT INTO meta (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v",
      key,
      value
    );
  }

  private getHostSocket(): WebSocket | null {
    const list = this.ctx.getWebSockets("host");
    return list.length > 0 ? list[0] : null;
  }

  async getStatus(): Promise<{ online: boolean; lastSeenAt: number; hostInfoJson: string | null }> {
    const hostWs = this.getHostSocket();
    const rawInfo = this.getMeta("host_info");
    const rawSeen = this.getMeta("last_seen");
    return {
      online: hostWs !== null,
      lastSeenAt: rawSeen ? Number(rawSeen) : 0,
      hostInfoJson: rawInfo,
    };
  }

  async disconnectHost(): Promise<void> {
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.close(1000, "host revoked");
      } catch {
        // ignore
      }
    }
  }

  async dispatchRequest(method: string, paramsJson: string, timeoutMs = 15000): Promise<string> {
    const hostWs = this.getHostSocket();
    if (!hostWs) {
      throw new Error("Host is offline");
    }
    let parsedParams: unknown = {};
    if (paramsJson) {
      try {
        parsedParams = JSON.parse(paramsJson);
      } catch {
        parsedParams = {};
      }
    }
    const reqId = `srv_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
    const result = await new Promise<unknown>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.serverPending.delete(reqId);
        reject(new Error(`Host RPC timeout: ${method}`));
      }, timeoutMs);
      this.serverPending.set(reqId, { resolve, reject, timer });
      hostWs.send(
        JSON.stringify({
          jsonrpc: "2.0",
          id: reqId,
          method,
          params: parsedParams,
        })
      );
    });
    return JSON.stringify(result ?? {});
  }

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return new Response("Expected WebSocket upgrade", { status: 426 });
    }
    const url = new URL(request.url);
    const role = url.searchParams.get("role") === "host" ? "host" : "client";

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    if (role === "host") {
      // Close any superseded host connection cleanly
      for (const old of this.ctx.getWebSockets("host")) {
        try {
          old.close(1008, "superseded by new host connection");
        } catch {
          // ignore
        }
      }
      const attachment: WSAttachment = { role: "host" };
      this.ctx.acceptWebSocket(server, ["host"]);
      server.serializeAttachment(attachment);
      this.setMeta("last_seen", String(Math.floor(Date.now() / 1000)));
      this.broadcastStatus(true);
    } else {
      const clientId = `cli_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
      const attachment: WSAttachment = { role: "client", clientId };
      this.ctx.acceptWebSocket(server, ["client", `client:${clientId}`]);
      server.serializeAttachment(attachment);
      const st = await this.getStatus();
      const hostInfo = st.hostInfoJson ? safeParseJSON(st.hostInfoJson) : null;
      server.send(
        JSON.stringify({
          jsonrpc: "2.0",
          method: "relay.host_status",
          params: { online: st.online, host_info: hostInfo },
        })
      );
    }

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const text = typeof message === "string" ? message : new TextDecoder().decode(message);
    let env: Envelope;
    try {
      env = JSON.parse(text) as Envelope;
    } catch {
      return;
    }

    const att = (ws.deserializeAttachment() as WSAttachment | null) ?? { role: "client" };
    if (att.role === "host") {
      this.setMeta("last_seen", String(Math.floor(Date.now() / 1000)));
      if (env.method === "host.hello" && env.params) {
        this.setMeta("host_info", JSON.stringify(env.params));
        this.broadcastStatus(true, env.params);
        const hostId = (env.params as { host_id?: string }).host_id;
        if (hostId) {
          this.ctx.waitUntil(this.resyncFeishuConnections(ws, hostId));
        }
      }

      // Response from host -> route to target browser client or serverPending
      if (!env.method && env.id !== undefined && env.id !== null) {
        const rawId = String(env.id);
        if (rawId.startsWith("srv_")) {
          const pending = this.serverPending.get(rawId);
          if (pending) {
            clearTimeout(pending.timer);
            this.serverPending.delete(rawId);
            if (env.error) {
              pending.reject(new Error(env.error.message || "Host RPC error"));
            } else {
              pending.resolve(env.result);
            }
          }
          return;
        }
        const sep = rawId.indexOf("::");
        if (sep > 0) {
          const targetClientId = rawId.slice(0, sep);
          const origIdRaw = rawId.slice(sep + 2);
          let restoredId: string | number = origIdRaw;
          try {
            restoredId = JSON.parse(origIdRaw) as string | number;
          } catch {
            // keep string
          }
          const outbound: Envelope = { ...env, id: restoredId };
          const targets = this.ctx.getWebSockets(`client:${targetClientId}`);
          for (const t of targets) {
            try {
              t.send(JSON.stringify(outbound));
            } catch {
              // ignore
            }
          }
        }
        return;
      }

      // Notification from host -> scoped client or broadcast to all clients
      if (env.method) {
        const paramsObj = (env.params && typeof env.params === "object" ? env.params : {}) as Record<string, unknown>;
        const targetClient = typeof paramsObj.client_id === "string" ? paramsObj.client_id : "";
        const targets = targetClient
          ? this.ctx.getWebSockets(`client:${targetClient}`)
          : this.ctx.getWebSockets("client");
        for (const t of targets) {
          try {
            t.send(text);
          } catch {
            // ignore
          }
        }
      }
      return;
    }

    // Message from browser client -> forward request to host with clientId prefix
    if (!env.method || env.id === undefined || env.id === null) {
      return;
    }
    const hostWs = this.getHostSocket();
    if (!hostWs) {
      ws.send(
        JSON.stringify({
          jsonrpc: "2.0",
          id: env.id,
          error: { code: -32001, message: "host is offline" },
        })
      );
      return;
    }
    const clientId = att.clientId || "cli_unknown";
    const taggedEnv: Envelope = {
      ...env,
      id: `${clientId}::${JSON.stringify(env.id)}`,
    };
    hostWs.send(JSON.stringify(taggedEnv));
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    const att = ws.deserializeAttachment() as WSAttachment | null;
    if (att?.role === "host") {
      // Only broadcast offline if no replacement host socket is active
      if (this.getHostSocket() === null) {
        this.broadcastStatus(false);
      }
    } else if (att?.role === "client" && att.clientId) {
      const hostWs = this.getHostSocket();
      if (hostWs) {
        try {
          hostWs.send(
            JSON.stringify({
              jsonrpc: "2.0",
              method: "relay.client_disconnected",
              params: { client_id: att.clientId },
            })
          );
        } catch {
          // ignore
        }
      }
    }
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    await this.webSocketClose(ws);
  }

  private broadcastStatus(online: boolean, explicitInfo?: unknown): void {
    let hostInfo = explicitInfo;
    if (hostInfo === undefined) {
      const raw = this.getMeta("host_info");
      if (raw) {
        try {
          hostInfo = JSON.parse(raw);
        } catch {
          hostInfo = null;
        }
      }
    }
    const msg = JSON.stringify({
      jsonrpc: "2.0",
      method: "relay.host_status",
      params: { online, host_info: hostInfo ?? null },
    });
    for (const c of this.ctx.getWebSockets("client")) {
      try {
        c.send(msg);
      } catch {
        // ignore
      }
    }
  }

  private async resyncFeishuConnections(ws: WebSocket, hostId: string): Promise<void> {
    try {
      const rows = await this.env.DB.prepare(
        "SELECT id, root_id, scope, harness, model, config_json FROM entry_connections WHERE host_id = ? AND kind = 'feishu' AND enabled = 1",
      )
        .bind(hostId)
        .all<{
          id: string;
          root_id: string | null;
          scope: string | null;
          harness: string | null;
          model: string | null;
          config_json: string | null;
        }>();
      for (const row of rows.results) {
        const cfg = (row.config_json ? safeParseJSON(row.config_json) : null) as {
          app_id?: string;
          app_secret?: string;
          channel_mode?: string;
          allowed_chats?: string;
          living_doc_token?: string;
        } | null;
        if (!cfg || cfg.channel_mode === "webhook" || !cfg.app_id || !cfg.app_secret) {
          continue;
        }
        ws.send(
          JSON.stringify({
            jsonrpc: "2.0",
            id: `srv_sync_${row.id}`,
            method: "entry.feishu_ws_sync",
            params: {
              connection_id: row.id,
              enabled: true,
              app_id: cfg.app_id,
              app_secret: cfg.app_secret,
              root_id: row.root_id || "",
              scope: row.scope || "",
              harness: row.harness || "",
              model: row.model || "",
              allowed_chats: cfg.allowed_chats || "",
              living_doc_token: cfg.living_doc_token || "",
            },
          }),
        );
      }
    } catch {
      // Never fail host.hello on resync lookup error
    }
  }
}

function safeParseJSON(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
