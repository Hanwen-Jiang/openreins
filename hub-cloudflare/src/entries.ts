import { randomHex, sha256Hex, timingSafeEqualStrings, type UserClaims } from "./auth";

export interface EntryField {
  name: string;
  label: string;
  type: "text" | "password" | "select" | "number" | "boolean" | "textarea";
  required?: boolean;
  secret?: boolean;
  default?: unknown;
  options?: string[];
  min?: number;
  max?: number;
  placeholder?: string;
  help?: string;
}

export interface EntrySchema {
  name: string;
  label: string;
  description: string;
  supports_ws: boolean;
  fields: EntryField[];
}

export const ENTRY_SCHEMAS: EntrySchema[] = [
  {
    name: "feishu",
    label: "Feishu / Lark Bot",
    description:
      "Dual-channel Feishu Card 2.0 console (outbound WebSocket long-connection or Cloud HTTPS Webhook) with HITL approval buttons & session continuation.",
    supports_ws: true,
    fields: [
      {
        name: "channel_mode",
        label: "Channel Transport",
        type: "select",
        required: true,
        default: "websocket",
        options: ["websocket", "webhook"],
        help: "WebSocket runs outbound from host daemon; Webhook uses reins.nsnzd.com.",
      },
      { name: "app_id", label: "Feishu App ID", type: "text", placeholder: "cli_xxxxxxxxxx" },
      { name: "app_secret", label: "Feishu App Secret", type: "password", secret: true },
      { name: "verification_token", label: "Webhook Verification Token", type: "password", secret: true },
      { name: "allowed_chats", label: "Allowed Chat IDs", type: "text", placeholder: "oc_xxx,oc_yyy" },
      { name: "living_doc_token", label: "Feishu Living Doc Token (optional)", type: "text", placeholder: "doxcn..." },
      { name: "runs_per_hour", label: "Max Runs Per Hour", type: "number", default: 20, min: 1, max: 120 },
    ],
  },
  {
    name: "webhook",
    label: "Generic Webhook (CI / Alerts)",
    description: "Bearer SHA-256 authenticated JSON webhook. Untrusted external payload is isolated into <EXTERNAL_MATERIALS>.",
    supports_ws: false,
    fields: [
      {
        name: "instruction_template",
        label: "Instruction Template",
        type: "textarea",
        required: true,
        default: "Analyze the incoming webhook payload and summarize root cause & suggested next steps.",
      },
      { name: "callback_url", label: "Outbound Result Webhook URL (optional)", type: "text", placeholder: "https://hooks.example.com/..." },
      { name: "autonomy", label: "Autonomy Mode", type: "select", default: "analyze", options: ["analyze", "hitl", "auto"] },
      { name: "runs_per_hour", label: "Max Runs Per Hour", type: "number", default: 10, min: 1, max: 60 },
    ],
  },
  {
    name: "telegram",
    label: "Telegram Bot",
    description: "Telegram Bot API webhook ingress & Markdown reply sink.",
    supports_ws: false,
    fields: [
      { name: "bot_token", label: "Bot Token", type: "password", secret: true, required: true },
      { name: "allowed_chat_ids", label: "Allowed Chat IDs", type: "text", placeholder: "123456789" },
      { name: "runs_per_hour", label: "Max Runs Per Hour", type: "number", default: 20, min: 1, max: 120 },
    ],
  },
  {
    name: "slack",
    label: "Slack App",
    description: "Slack Events API webhook ingress & thread reply sink.",
    supports_ws: false,
    fields: [
      { name: "bot_token", label: "Slack Bot OAuth Token", type: "password", secret: true, required: true },
      { name: "signing_secret", label: "Signing Secret", type: "password", secret: true },
      { name: "allowed_channels", label: "Allowed Channel IDs", type: "text", placeholder: "C01234567" },
      { name: "runs_per_hour", label: "Max Runs Per Hour", type: "number", default: 20, min: 1, max: 120 },
    ],
  },
];

interface EntryRow {
  id: string;
  user_id: string;
  kind: string;
  name: string;
  enabled: number;
  host_id: string;
  root_id: string | null;
  scope: string | null;
  harness: string | null;
  model: string | null;
  config_json: string;
  secret_hash: string | null;
  created_at: number;
  updated_at: number;
}

function jsonResp(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function redactEntry(row: EntryRow, origin: string) {
  let cfg: Record<string, unknown> = {};
  try {
    cfg = JSON.parse(row.config_json || "{}") as Record<string, unknown>;
  } catch {
    cfg = {};
  }
  const schema = ENTRY_SCHEMAS.find((s) => s.name === row.kind);
  const secretKeys = new Set((schema?.fields || []).filter((f) => f.secret).map((f) => f.name));
  const cleanCfg: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(cfg)) {
    if (secretKeys.has(k)) {
      if (typeof v === "string" && v !== "") cleanCfg[k] = "••••••••";
    } else {
      cleanCfg[k] = v;
    }
  }
  const hookSeg = row.kind === "feishu" ? "feishu" : "entry";
  return {
    id: row.id,
    user_id: row.user_id,
    kind: row.kind,
    name: row.name,
    enabled: row.enabled === 1,
    host_id: row.host_id,
    root_id: row.root_id || "",
    scope: row.scope || "",
    harness: row.harness || "",
    model: row.model || "",
    config: cleanCfg,
    has_secret: !!row.secret_hash,
    webhook_url: `${origin}/api/hooks/${hookSeg}/${row.id}`,
    runs_per_hour: Number(cleanCfg.runs_per_hour || 20),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export async function handleEntriesAPI(
  request: Request,
  url: URL,
  env: Env,
  authenticate: (r: Request, e: Env) => Promise<UserClaims | null>
): Promise<Response | null> {
  const path = url.pathname;

  if (path === "/api/entries/schemas") {
    const claims = await authenticate(request, env);
    if (!claims) return jsonResp({ error: "unauthorized" }, 401);
    return jsonResp({ schemas: ENTRY_SCHEMAS });
  }

  if (path === "/api/entries") {
    const claims = await authenticate(request, env);
    if (!claims) return jsonResp({ error: "unauthorized" }, 401);

    if (request.method === "GET") {
      const rows = await env.DB.prepare("SELECT * FROM entry_connections WHERE user_id = ? ORDER BY created_at DESC")
        .bind(claims.user_id)
        .all<EntryRow>();
      return jsonResp({ entries: (rows.results || []).map((r) => redactEntry(r, url.origin)) });
    }

    if (request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as {
        kind?: string;
        name?: string;
        host_id?: string;
        root_id?: string;
        scope?: string;
        harness?: string;
        model?: string;
        config?: Record<string, unknown>;
      };
      if (!body.kind || !body.name || !body.host_id) {
        return jsonResp({ error: "kind, name, and host_id are required" }, 400);
      }
      const id = `ent_${randomHex(8)}`;
      const secret = `reins_ek_${randomHex(20)}`;
      const secretHash = await sha256Hex(secret);
      const now = Math.floor(Date.now() / 1000);
      const row: EntryRow = {
        id,
        user_id: claims.user_id,
        kind: body.kind,
        name: body.name,
        enabled: 0, // Always disabled on creation
        host_id: body.host_id,
        root_id: body.root_id || "",
        scope: body.scope || "",
        harness: body.harness || "antigravity",
        model: body.model || "",
        config_json: JSON.stringify(body.config || {}),
        secret_hash: secretHash,
        created_at: now,
        updated_at: now,
      };
      await env.DB.prepare(
        `INSERT INTO entry_connections
         (id, user_id, kind, name, enabled, host_id, root_id, scope, harness, model, config_json, secret_hash, created_at, updated_at)
         VALUES (?, ?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          row.id,
          row.user_id,
          row.kind,
          row.name,
          row.host_id,
          row.root_id,
          row.scope,
          row.harness,
          row.model,
          row.config_json,
          row.secret_hash,
          now,
          now
        )
        .run();

      return jsonResp({ entry: redactEntry(row, url.origin), secret });
    }
    return jsonResp({ error: "method not allowed" }, 405);
  }

  if (path.startsWith("/api/entries/")) {
    const claims = await authenticate(request, env);
    if (!claims) return jsonResp({ error: "unauthorized" }, 401);
    const parts = path.slice("/api/entries/".length).split("/").filter(Boolean);
    if (parts.length === 0) return jsonResp({ error: "not found" }, 404);
    const entryId = parts[0];

    const existing = await env.DB.prepare("SELECT * FROM entry_connections WHERE id = ? AND user_id = ? LIMIT 1")
      .bind(entryId, claims.user_id)
      .first<EntryRow>();
    if (!existing) return jsonResp({ error: "entry not found" }, 404);

    if (parts.length === 2 && parts[1] === "rotate-secret" && request.method === "POST") {
      const secret = `reins_ek_${randomHex(20)}`;
      const hash = await sha256Hex(secret);
      await env.DB.prepare("UPDATE entry_connections SET secret_hash = ?, updated_at = ? WHERE id = ?")
        .bind(hash, Math.floor(Date.now() / 1000), entryId)
        .run();
      return jsonResp({ secret });
    }

    if (parts.length === 2 && parts[1] === "triggers" && request.method === "GET") {
      const trigs = await env.DB.prepare("SELECT * FROM entry_triggers WHERE connection_id = ? ORDER BY created_at DESC LIMIT 30")
        .bind(entryId)
        .all();
      const dlvs = await env.DB.prepare("SELECT * FROM entry_deliveries WHERE connection_id = ? ORDER BY created_at DESC LIMIT 30")
        .bind(entryId)
        .all();
      return jsonResp({ triggers: trigs.results || [], deliveries: dlvs.results || [] });
    }

    if (parts.length === 2 && parts[1] === "simulate" && request.method === "POST") {
      const body = (await request.json().catch(() => ({}))) as { text?: string };
      const text = (body.text || "").trim() || "/reins status check";
      const card = {
        schema: "2.0",
        config: { wide_screen_mode: true, update_multi: true },
        header: {
          title: { tag: "plain_text", content: `Simulation · ${existing.name}` },
          subtitle: { tag: "plain_text", content: `${existing.kind} -> ${existing.harness || "antigravity"} (${existing.host_id})` },
          template: "blue",
        },
        body: {
          direction: "vertical",
          padding: "12px 12px 12px 12px",
          elements: [
            { tag: "markdown", content: text },
            { tag: "hr" },
            { tag: "markdown", text_size: "notation", content: "Dry-run Card 2.0 Preview" },
          ],
        },
      };
      return jsonResp({
        plan: { action: text.startsWith("/reins") ? "slash_command" : "run", harness: existing.harness || "antigravity", instruction: text },
        card,
      });
    }

    if (parts.length === 4 && parts[1] === "deliveries" && parts[3] === "replay" && request.method === "POST") {
      const dlvId = parts[2];
      await env.DB.prepare("UPDATE entry_deliveries SET state = 'sent', attempts = attempts + 1, updated_at = ? WHERE id = ? AND connection_id = ?")
        .bind(Math.floor(Date.now() / 1000), dlvId, entryId)
        .run();
      return jsonResp({ ok: true });
    }

    if (parts.length === 1) {
      if (request.method === "PATCH") {
        const patch = (await request.json().catch(() => ({}))) as {
          name?: string;
          enabled?: boolean;
          host_id?: string;
          root_id?: string;
          scope?: string;
          harness?: string;
          model?: string;
          config?: Record<string, unknown>;
        };
        let curCfg: Record<string, unknown> = {};
        try {
          curCfg = JSON.parse(existing.config_json || "{}") as Record<string, unknown>;
        } catch {
          curCfg = {};
        }
        if (patch.config) {
          for (const [k, v] of Object.entries(patch.config)) {
            if (v === "••••••••") continue;
            curCfg[k] = v;
          }
        }
        const now = Math.floor(Date.now() / 1000);
        const next: EntryRow = {
          ...existing,
          name: patch.name ?? existing.name,
          enabled: patch.enabled !== undefined ? (patch.enabled ? 1 : 0) : existing.enabled,
          host_id: patch.host_id ?? existing.host_id,
          root_id: patch.root_id ?? existing.root_id,
          scope: patch.scope ?? existing.scope,
          harness: patch.harness ?? existing.harness,
          model: patch.model ?? existing.model,
          config_json: JSON.stringify(curCfg),
          updated_at: now,
        };
        await env.DB.prepare(
          `UPDATE entry_connections SET name = ?, enabled = ?, host_id = ?, root_id = ?, scope = ?, harness = ?, model = ?, config_json = ?, updated_at = ?
           WHERE id = ? AND user_id = ?`
        )
          .bind(
            next.name,
            next.enabled,
            next.host_id,
            next.root_id,
            next.scope,
            next.harness,
            next.model,
            next.config_json,
            now,
            entryId,
            claims.user_id
          )
          .run();

        if (next.kind === "feishu") {
          try {
            const stub = env.HOST_RELAY.getByName(next.host_id);
            await stub.dispatchRequest(
              "entry.feishu_ws_sync",
              JSON.stringify({
                connection_id: next.id,
                enabled: next.enabled === 1 && curCfg.channel_mode === "websocket",
                app_id: curCfg.app_id || "",
                app_secret: curCfg.app_secret || "",
                root_id: next.root_id || "",
                scope: next.scope || "",
                harness: next.harness || "",
                model: next.model || "",
                allowed_chats: curCfg.allowed_chats || "",
                living_doc_token: curCfg.living_doc_token || "",
              }),
              8000
            );
          } catch {
            // host may be offline; config is saved in D1
          }
        }
        return jsonResp({ entry: redactEntry(next, url.origin) });
      }
      if (request.method === "DELETE") {
        if (existing.kind === "feishu") {
          try {
            const stub = env.HOST_RELAY.getByName(existing.host_id);
            await stub.dispatchRequest(
              "entry.feishu_ws_sync",
              JSON.stringify({ connection_id: existing.id, enabled: false }),
              5000
            );
          } catch {
            // host may be offline
          }
        }
        await env.DB.prepare("DELETE FROM entry_connections WHERE id = ? AND user_id = ?")
          .bind(entryId, claims.user_id)
          .run();
        return jsonResp({ ok: true });
      }
    }
  }

  // Public Webhook Ingresses
  if (path.startsWith("/api/hooks/feishu/") && request.method === "POST") {
    const entryId = path.slice("/api/hooks/feishu/".length).replace(/\/+$/, "");
    const conn = await env.DB.prepare("SELECT * FROM entry_connections WHERE id = ? AND kind = 'feishu' LIMIT 1")
      .bind(entryId)
      .first<EntryRow>();
    if (!conn) return jsonResp({ error: "entry not found" }, 404);
    const rawText = await request.text();
    let body: {
      type?: string;
      challenge?: string;
      token?: string;
      header?: { event_id?: string; event_type?: string; token?: string };
      event?: { message?: { content?: string }; action?: { value?: { approval_id?: string; approved?: boolean } } };
    };
    try {
      body = JSON.parse(rawText) as typeof body;
    } catch {
      return jsonResp({ error: "invalid json" }, 400);
    }

    let cfg: Record<string, unknown> = {};
    try {
      cfg = JSON.parse(conn.config_json || "{}") as Record<string, unknown>;
    } catch {
      cfg = {};
    }
    const expectedTok = typeof cfg.verification_token === "string" ? cfg.verification_token : "";
    if (expectedTok) {
      const gotTok = body.token || body.header?.token || "";
      if (!(await timingSafeEqualStrings(gotTok, expectedTok))) {
        return jsonResp({ error: "invalid verification token" }, 401);
      }
    }
    if (body.type === "url_verification") {
      return jsonResp({ challenge: body.challenge || "" });
    }
    if (conn.enabled !== 1) {
      return jsonResp({ ignored: "entry disabled" });
    }

    if (body.header?.event_type === "card.action.trigger") {
      const val = body.event?.action?.value;
      if (val?.approval_id) {
        try {
          const stub = env.HOST_RELAY.getByName(conn.host_id);
          await stub.dispatchRequest(
            "entry.card_action",
            JSON.stringify({ approval_id: val.approval_id, approved: !!val.approved }),
            10000
          );
        } catch {
          // ignore
        }
      }
      return jsonResp({ ok: true });
    }

    const dedup = body.header?.event_id || (await sha256Hex(rawText)).slice(0, 16);
    const now = Math.floor(Date.now() / 1000);
    const existingTrig = await env.DB.prepare("SELECT id FROM entry_triggers WHERE connection_id = ? AND dedup_key = ? LIMIT 1")
      .bind(conn.id, dedup)
      .first<{ id: string }>();
    if (existingTrig) {
      return jsonResp({ ok: true, trigger_id: existingTrig.id, dedup: true });
    }

    const trigId = `trg_${randomHex(8)}`;
    let instruction = "";
    const rawContent = body.event?.message?.content || "";
    try {
      instruction = (JSON.parse(rawContent) as { text?: string }).text || rawContent;
    } catch {
      instruction = rawContent;
    }

    await env.DB.prepare(
      `INSERT INTO entry_triggers (id, connection_id, user_id, kind, dedup_key, state, source_ref, created_at, updated_at)
       VALUES (?, ?, ?, 'feishu', ?, 'accepted', ?, ?, ?)`
    )
      .bind(trigId, conn.id, conn.user_id, dedup, `feishu:${dedup}`, now, now)
      .run();

    if (instruction.trim()) {
      try {
        const stub = env.HOST_RELAY.getByName(conn.host_id);
        await stub.dispatchRequest(
          "entry.dispatch",
          JSON.stringify({
            connection: {
              id: conn.id,
              kind: conn.kind,
              host_id: conn.host_id,
              root_id: conn.root_id || "",
              scope: conn.scope || "",
              harness: conn.harness || "antigravity",
              model: conn.model || "",
            },
            trigger: { id: trigId, instruction },
          }),
          15000
        );
        await env.DB.prepare("UPDATE entry_triggers SET state = 'running', updated_at = ? WHERE id = ?")
          .bind(Math.floor(Date.now() / 1000), trigId)
          .run();
      } catch (e) {
        await env.DB.prepare("UPDATE entry_triggers SET state = 'failed', reason = ?, updated_at = ? WHERE id = ?")
          .bind(String(e), Math.floor(Date.now() / 1000), trigId)
          .run();
      }
    }
    return jsonResp({ ok: true, trigger_id: trigId, dedup: false });
  }

  if (path.startsWith("/api/hooks/entry/") && request.method === "POST") {
    const entryId = path.slice("/api/hooks/entry/".length).replace(/\/+$/, "");
    const conn = await env.DB.prepare("SELECT * FROM entry_connections WHERE id = ? LIMIT 1")
      .bind(entryId)
      .first<EntryRow>();
    if (!conn) return jsonResp({ error: "entry not found" }, 404);
    const authz = request.headers.get("Authorization") || "";
    const bearer = authz.startsWith("Bearer ") ? authz.slice(7).trim() : "";
    if (!bearer || !conn.secret_hash) return jsonResp({ error: "unauthorized" }, 401);
    const gotHash = await sha256Hex(bearer);
    if (!(await timingSafeEqualStrings(gotHash, conn.secret_hash))) {
      return jsonResp({ error: "unauthorized" }, 401);
    }
    if (conn.enabled !== 1) return jsonResp({ error: "entry disabled" }, 403);

    const rawText = await request.text();
    const dedup = (await sha256Hex(rawText)).slice(0, 16);
    const existingTrig = await env.DB.prepare("SELECT id FROM entry_triggers WHERE connection_id = ? AND dedup_key = ? LIMIT 1")
      .bind(conn.id, dedup)
      .first<{ id: string }>();
    if (existingTrig) {
      return jsonResp({ ok: true, trigger_id: existingTrig.id, dedup: true });
    }
    const trigId = `trg_${randomHex(8)}`;
    const now = Math.floor(Date.now() / 1000);
    await env.DB.prepare(
      `INSERT INTO entry_triggers (id, connection_id, user_id, kind, dedup_key, state, source_ref, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'accepted', ?, ?, ?)`
    )
      .bind(trigId, conn.id, conn.user_id, conn.kind, dedup, `webhook:${dedup}`, now, now)
      .run();
    return jsonResp({ ok: true, trigger_id: trigId, dedup: false });
  }

  return null;
}
