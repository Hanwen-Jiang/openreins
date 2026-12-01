import {
  extractBearerOrCookie,
  issueJWT,
  randomHex,
  randomSixDigits,
  SESSION_COOKIE,
  sha256Hex,
  timingSafeEqualStrings,
  verifyJWT,
  type UserClaims,
} from "./auth";
import { handleEntriesAPI } from "./entries";
import { HostRelayDO } from "./relay-do";

export { HostRelayDO };

interface HostRow {
  id: string;
  user_id: string;
  name: string;
  hostname: string | null;
  os: string | null;
  arch: string | null;
  scopes_json: string | null;
  secret_hash: string;
  last_seen_at: number;
  created_at: number;
}

interface PairRow {
  id: string;
  code: string;
  poll_token_hash: string;
  hostname: string | null;
  os: string | null;
  arch: string | null;
  scopes_json: string | null;
  version: string | null;
  status: string;
  claimed_by: string | null;
  host_id: string | null;
  host_name: string | null;
  issued_secret: string | null;
  expires_at: number;
  created_at: number;
}

function jsonResp(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    ...extraHeaders,
  });
  return new Response(JSON.stringify(data), { status, headers });
}

function errResp(status: number, message: string): Response {
  return jsonResp({ error: message }, status);
}

function availableOAuthProviders(env: Env): string[] {
  const list: string[] = [];
  const e = env as unknown as Record<string, string | undefined>;
  if (e.GITHUB_CLIENT_ID && e.GITHUB_CLIENT_SECRET) list.push("github");
  if (e.GOOGLE_CLIENT_ID && e.GOOGLE_CLIENT_SECRET) list.push("google");
  return list;
}

async function authenticateUser(request: Request, env: Env): Promise<UserClaims | null> {
  const tok = extractBearerOrCookie(request);
  if (!tok) return null;
  return verifyJWT(tok, env.REINS_JWT_SECRET);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/api/health") {
      return jsonResp({
        ok: true,
        mode: "cloud",
        protocol: "v1",
        version: "0.1.0",
        time: new Date().toISOString(),
      });
    }

    if (path === "/api/auth/me") {
      const claims = await authenticateUser(request, env);
      return jsonResp({
        authenticated: claims !== null,
        local_mode: false,
        user: claims,
        oauth: availableOAuthProviders(env),
      });
    }

    if (path === "/api/auth/login" && request.method === "POST") {
      let body: { access_key?: string };
      try {
        body = (await request.json()) as { access_key?: string };
      } catch {
        return errResp(400, "invalid json");
      }
      if (!env.REINS_ACCESS_KEY || !body.access_key) {
        return errResp(401, "invalid access key");
      }
      const ok = await timingSafeEqualStrings(env.REINS_ACCESS_KEY, body.access_key);
      if (!ok) {
        return errResp(401, "invalid access key");
      }
      const claims = { user_id: "owner", name: "Owner", provider: "access_key" };
      const token = await issueJWT(claims, env.REINS_JWT_SECRET);
      return jsonResp({ token, user: claims }, 200, {
        "Set-Cookie": `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`,
      });
    }

    if (path === "/api/auth/logout" && request.method === "POST") {
      return jsonResp({ ok: true }, 200, {
        "Set-Cookie": `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
      });
    }

    if (path.startsWith("/api/auth/oauth/")) {
      return handleOAuth(request, url, env);
    }

    if (path === "/api/pair/request" && request.method === "POST") {
      let body: {
        hostname?: string;
        os?: string;
        arch?: string;
        version?: string;
        scopes?: unknown[];
      };
      try {
        body = (await request.json()) as typeof body;
      } catch {
        return errResp(400, "invalid json");
      }
      const now = Math.floor(Date.now() / 1000);
      const pairId = `pair_${randomHex(8)}`;
      const code = randomSixDigits();
      const pollToken = randomHex(24);
      const pollHash = await sha256Hex(pollToken);
      const expiresAt = now + 600;

      await env.DB.prepare("DELETE FROM pair_requests WHERE expires_at < ?").bind(now).run();
      await env.DB.prepare(
        `INSERT INTO pair_requests (id, code, poll_token_hash, hostname, os, arch, scopes_json, version, status, expires_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`
      )
        .bind(
          pairId,
          code,
          pollHash,
          body.hostname || "workstation",
          body.os || "unknown",
          body.arch || "unknown",
          JSON.stringify(body.scopes || []),
          body.version || "0.1.0",
          expiresAt,
          now
        )
        .run();

      return jsonResp({
        pair_id: pairId,
        code,
        poll_token: pollToken,
        expires_at: expiresAt,
      });
    }

    if (path === "/api/pair/claim" && request.method === "POST") {
      const claims = await authenticateUser(request, env);
      if (!claims) return errResp(401, "unauthorized");
      let body: { code?: string; name?: string };
      try {
        body = (await request.json()) as typeof body;
      } catch {
        return errResp(400, "invalid json");
      }
      const code = (body.code || "").trim();
      const now = Math.floor(Date.now() / 1000);
      const pair = await env.DB.prepare(
        "SELECT * FROM pair_requests WHERE code = ? AND status = 'pending' AND expires_at >= ? LIMIT 1"
      )
        .bind(code, now)
        .first<PairRow>();
      if (!pair) {
        return errResp(400, "invalid or expired pairing code");
      }

      const hostId = `host_${randomHex(8)}`;
      const hostSecret = `reins_hs_${randomHex(24)}`;
      const secretHash = await sha256Hex(hostSecret);
      const hostName = (body.name || "").trim() || pair.hostname || "Workstation";

      await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO hosts (id, user_id, name, hostname, os, arch, scopes_json, secret_hash, last_seen_at, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          hostId,
          claims.user_id,
          hostName,
          pair.hostname,
          pair.os,
          pair.arch,
          pair.scopes_json || "[]",
          secretHash,
          now,
          now
        ),
        env.DB.prepare(
          "UPDATE pair_requests SET status = 'claimed', claimed_by = ?, host_id = ?, host_name = ?, issued_secret = ? WHERE id = ?"
        ).bind(claims.user_id, hostId, hostName, hostSecret, pair.id),
      ]);

      return jsonResp({
        host: {
          id: hostId,
          name: hostName,
          hostname: pair.hostname,
          os: pair.os,
          arch: pair.arch,
          scopes: JSON.parse(pair.scopes_json || "[]"),
        },
      });
    }

    if (path === "/api/pair/poll" && request.method === "POST") {
      let body: { pair_id?: string; poll_token?: string };
      try {
        body = (await request.json()) as typeof body;
      } catch {
        return errResp(400, "invalid json");
      }
      const pair = await env.DB.prepare("SELECT * FROM pair_requests WHERE id = ? LIMIT 1")
        .bind(body.pair_id || "")
        .first<PairRow>();
      if (!pair) return errResp(404, "pair request not found");
      const now = Math.floor(Date.now() / 1000);
      if (now > pair.expires_at) {
        await env.DB.prepare("DELETE FROM pair_requests WHERE id = ?").bind(pair.id).run();
        return errResp(410, "pairing expired");
      }
      const gotHash = await sha256Hex(body.poll_token || "");
      const ok = await timingSafeEqualStrings(gotHash, pair.poll_token_hash);
      if (!ok) return errResp(403, "invalid poll token");

      const secret = pair.issued_secret || "";
      if (pair.status === "claimed" && secret) {
        await env.DB.prepare("UPDATE pair_requests SET issued_secret = '' WHERE id = ?").bind(pair.id).run();
      }
      return jsonResp({
        status: pair.status,
        host_id: pair.host_id || "",
        host_name: pair.host_name || "",
        host_secret: secret,
      });
    }

    if (path === "/api/hosts" && request.method === "GET") {
      const claims = await authenticateUser(request, env);
      if (!claims) return errResp(401, "unauthorized");
      const rows = await env.DB.prepare("SELECT * FROM hosts WHERE user_id = ? ORDER BY created_at DESC")
        .bind(claims.user_id)
        .all<HostRow>();

      const hosts = await Promise.all(
        (rows.results || []).map(async (h) => {
          const stub = env.HOST_RELAY.getByName(h.id);
          const st = await stub.getStatus();
          const baseScopes = safeJSON<unknown[]>(h.scopes_json, []);
          const info = safeJSON<{ scopes?: unknown[] } | null>(st.hostInfoJson, null);
          return {
            id: h.id,
            name: h.name,
            hostname: h.hostname,
            os: h.os,
            arch: h.arch,
            scopes: info?.scopes?.length ? info.scopes : baseScopes,
            online: st.online,
            last_seen_at: st.lastSeenAt || h.last_seen_at,
            host_info: info,
          };
        })
      );
      return jsonResp({ hosts });
    }

    if (path.startsWith("/api/hosts/")) {
      const claims = await authenticateUser(request, env);
      if (!claims) return errResp(401, "unauthorized");
      const hostId = path.slice("/api/hosts/".length);
      if (!hostId || hostId.includes("/")) return errResp(404, "not found");

      if (request.method === "PATCH") {
        let body: { name?: string };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return errResp(400, "invalid json");
        }
        const name = (body.name || "").trim();
        if (!name) return errResp(400, "name is required");
        const res = await env.DB.prepare("UPDATE hosts SET name = ? WHERE id = ? AND user_id = ?")
          .bind(name, hostId, claims.user_id)
          .run();
        if (!res.meta.changes) return errResp(404, "host not found");
        return jsonResp({ ok: true, name });
      }

      if (request.method === "DELETE") {
        const res = await env.DB.prepare("DELETE FROM hosts WHERE id = ? AND user_id = ?")
          .bind(hostId, claims.user_id)
          .run();
        if (!res.meta.changes) return errResp(404, "host not found");
        const stub = env.HOST_RELAY.getByName(hostId);
        await stub.disconnectHost();
        return jsonResp({ ok: true });
      }
      return errResp(405, "method not allowed");
    }

    if (path === "/api/ws/host") {
      const hostId = url.searchParams.get("host_id") || "";
      const authz = request.headers.get("Authorization") || "";
      const secret = authz.startsWith("Bearer ") ? authz.slice(7).trim() : "";
      if (!hostId || !secret) return errResp(401, "missing host credentials");

      const host = await env.DB.prepare("SELECT * FROM hosts WHERE id = ? LIMIT 1").bind(hostId).first<HostRow>();
      if (!host) return errResp(401, "unknown host");
      const gotHash = await sha256Hex(secret);
      const ok = await timingSafeEqualStrings(gotHash, host.secret_hash);
      if (!ok) return errResp(401, "invalid host credentials");

      await env.DB.prepare("UPDATE hosts SET last_seen_at = ? WHERE id = ?")
        .bind(Math.floor(Date.now() / 1000), hostId)
        .run();

      const stub = env.HOST_RELAY.getByName(hostId);
      const fwdUrl = new URL(request.url);
      fwdUrl.searchParams.set("role", "host");
      return stub.fetch(new Request(fwdUrl.toString(), request));
    }

    if (path === "/api/ws/client") {
      const claims = await authenticateUser(request, env);
      if (!claims) return errResp(401, "unauthorized");
      const hostId = url.searchParams.get("host_id") || "";
      const host = await env.DB.prepare("SELECT id FROM hosts WHERE id = ? AND user_id = ? LIMIT 1")
        .bind(hostId, claims.user_id)
        .first<{ id: string }>();
      if (!host) return errResp(404, "host not found");

      const stub = env.HOST_RELAY.getByName(hostId);
      const fwdUrl = new URL(request.url);
      fwdUrl.searchParams.set("role", "client");
      return stub.fetch(new Request(fwdUrl.toString(), request));
    }

    if (path.startsWith("/api/entries") || path.startsWith("/api/hooks/")) {
      const handled = await handleEntriesAPI(request, url, env, authenticateUser);
      if (handled) return handled;
    }

    if (path.startsWith("/api/")) {
      return errResp(404, "api endpoint not found");
    }

    return env.ASSETS.fetch(request);
  },
};

function safeJSON<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function handleOAuth(request: Request, url: URL, env: Env): Promise<Response> {
  const parts = url.pathname.split("/").filter(Boolean); // api, auth, oauth, provider, action
  if (parts.length < 5) return errResp(404, "not found");
  const provider = parts[3];
  const action = parts[4];
  const e = env as unknown as Record<string, string | undefined>;
  const redirectUri = `${url.origin}/api/auth/oauth/${provider}/callback`;

  if (provider === "github" && e.GITHUB_CLIENT_ID && e.GITHUB_CLIENT_SECRET) {
    if (action === "start") {
      const state = randomHex(12);
      const target = `https://github.com/login/oauth/authorize?client_id=${encodeURIComponent(
        e.GITHUB_CLIENT_ID
      )}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=read:user&state=${state}`;
      return Response.redirect(target, 302);
    }
    if (action === "callback") {
      const code = url.searchParams.get("code") || "";
      if (!code) return errResp(400, "missing oauth code");
      const tokRes = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: e.GITHUB_CLIENT_ID,
          client_secret: e.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: redirectUri,
        }),
      });
      const tokData = (await tokRes.json()) as { access_token?: string };
      if (!tokData.access_token) return errResp(401, "oauth token exchange failed");
      const userRes = await fetch("https://api.github.com/user", {
        headers: {
          Authorization: `Bearer ${tokData.access_token}`,
          "User-Agent": "OpenReins-Cloud-Hub",
        },
      });
      const u = (await userRes.json()) as { id: number; login: string; name?: string };
      const uid = `gh_${u.id}`;
      await env.DB.prepare(
        "INSERT INTO users (id, name, provider, provider_sub, created_at) VALUES (?, ?, 'github', ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name"
      )
        .bind(uid, u.name || u.login, String(u.id), Math.floor(Date.now() / 1000))
        .run();
      const jwt = await issueJWT({ user_id: uid, name: u.name || u.login, provider: "github" }, env.REINS_JWT_SECRET);
      return new Response(null, {
        status: 302,
        headers: {
          Location: `${url.origin}/#token=${encodeURIComponent(jwt)}`,
          "Set-Cookie": `${SESSION_COOKIE}=${encodeURIComponent(jwt)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`,
        },
      });
    }
  }

  if (provider === "google" && e.GOOGLE_CLIENT_ID && e.GOOGLE_CLIENT_SECRET) {
    if (action === "start") {
      const state = randomHex(12);
      const target = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(
        e.GOOGLE_CLIENT_ID
      )}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=openid%20email%20profile&state=${state}`;
      return Response.redirect(target, 302);
    }
    if (action === "callback") {
      const code = url.searchParams.get("code") || "";
      if (!code) return errResp(400, "missing oauth code");
      const tokRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: e.GOOGLE_CLIENT_ID,
          client_secret: e.GOOGLE_CLIENT_SECRET,
          code,
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
        }),
      });
      const tokData = (await tokRes.json()) as { access_token?: string };
      if (!tokData.access_token) return errResp(401, "google token exchange failed");
      const uRes = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
        headers: { Authorization: `Bearer ${tokData.access_token}` },
      });
      const u = (await uRes.json()) as { id: string; email?: string; name?: string };
      const uid = `gg_${u.id}`;
      await env.DB.prepare(
        "INSERT INTO users (id, email, name, provider, provider_sub, created_at) VALUES (?, ?, ?, 'google', ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name"
      )
        .bind(uid, u.email || "", u.name || u.email || "Google User", u.id, Math.floor(Date.now() / 1000))
        .run();
      const jwt = await issueJWT({ user_id: uid, name: u.name || u.email || "User", provider: "google" }, env.REINS_JWT_SECRET);
      return new Response(null, {
        status: 302,
        headers: {
          Location: `${url.origin}/#token=${encodeURIComponent(jwt)}`,
          "Set-Cookie": `${SESSION_COOKIE}=${encodeURIComponent(jwt)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`,
        },
      });
    }
  }

  return errResp(404, "oauth provider not configured");
}
