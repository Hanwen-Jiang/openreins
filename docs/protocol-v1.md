# Reins Wire Protocol v1

`Reins Wire Protocol v1` defines the isomorphic HTTP + WebSocket JSON-RPC 2.0 contract shared between the Cloudflare Cloud Hub (`hub-cloudflare`), the self-hosted Go Hub (`internal/hub`), the React 19 Workbench (`web`), and the Host Bridge Daemon (`reins`).

## 1. Security & Privacy Invariants

1. **Outbound WSS Only**: The host daemon initiates an outbound `wss://` (or local `ws://`) connection to `/api/ws/host?host_id=<id>` authenticated with `Authorization: Bearer <host_secret>`.
2. **Zero Content Persistence on Cloud Relay**: The cloud control plane stores only user/host metadata, SHA-256 secret hashes, pairing requests, and entry-point state in D1 / Durable Object metadata. Source code, file contents, Git diffs, and terminal PTY output pass exclusively in-flight through WebSocket frames.
3. **Host-Side Enforcement**: All `roots` authorization (`rw` vs `ro`), `EvalSymlinks` containment checks, sensitive credential blocking, and `allow_pty` toggles are enforced authoritatively by the host daemon.

## 2. Control Plane HTTP Endpoints

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Hub liveness, mode (`cloud` \| `local`), protocol version |
| `GET` | `/api/auth/me` | Optional | Current session identity & available auth modes |
| `POST` | `/api/auth/login` | Public | Exchange `access_key` for signed JWT session cookie/token |
| `POST` | `/api/auth/logout` | User | Clear session cookie |
| `GET` | `/api/auth/oauth/:provider/start` | Public | Start `github` or `google` OAuth2 PKCE/state flow |
| `GET` | `/api/auth/oauth/:provider/callback` | Public | Complete OAuth2 login and set session cookie |
| `POST` | `/api/pair/request` | Public | Host creates a 6-digit pairing code (10-min TTL) + `poll_token` |
| `POST` | `/api/pair/claim` | User | User claims 6-digit code, names host, generates `host_secret` |
| `POST` | `/api/pair/poll` | Host (`poll_token`) | Host polls until claimed and retrieves `host_id` + `host_secret` |
| `GET` | `/api/hosts` | User | List user's paired hosts with live online status from `HostRelayDO` |
| `PATCH` | `/api/hosts/:id` | User | Rename host |
| `DELETE` | `/api/hosts/:id` | User | Revoke and remove host |
| `GET` | `/api/entries/schemas` | User | List supported Entry Point schemas (`feishu`, `webhook`, `telegram`, `slack`) |
| `GET` | `/api/entries` | User | List configured Entry Point connections (secrets redacted) |
| `POST` | `/api/entries` | User | Create Entry Point connection (disabled by default) |
| `PATCH` | `/api/entries/:id` | User | Update config/routing/enabled state |
| `DELETE` | `/api/entries/:id` | User | Delete Entry Point connection |
| `POST` | `/api/entries/:id/rotate-secret` | User | Rotate write-only webhook secret (returned once) |
| `GET` | `/api/entries/:id/triggers` | User | Inspect recent triggers & deliveries |
| `POST` | `/api/entries/:id/deliveries/:delivery_id/replay` | User | Replay a failed/dead-letter delivery |
| `POST` | `/api/entries/:id/simulate` | User | Dry-run routing & Card 2.0 preview |
| `POST` | `/api/hooks/feishu/:entry_id` | Feishu Signed | Cloud HTTPS Webhook ingress for Feishu events & card actions |
| `POST` | `/api/hooks/entry/:entry_id` | Bearer Token | Generic Webhook / Telegram / Slack ingress |

## 3. WebSocket Relay & JSON-RPC 2.0 Framing

- Host connection: `GET /api/ws/host?host_id=<id>` (`Upgrade: websocket`, `Authorization: Bearer <host_secret>`)
- Client connection: `GET /api/ws/client?host_id=<id>` (`Upgrade: websocket`, JWT cookie or `Authorization: Bearer <jwt>` or `?token=<jwt>`)

### Envelope

- **Request**: `{"jsonrpc":"2.0","id":"<req_id>","method":"<namespace.action>","params":{...}}`
- **Response**: `{"jsonrpc":"2.0","id":"<req_id>","result":{...}}` or `{"jsonrpc":"2.0","id":"<req_id>","error":{"code":-32003,"message":"..."}}`
- **Notification**: `{"jsonrpc":"2.0","method":"<event>","params":{...}}`

Relay multiplexing: When forwarding a client request to the host, the relay tags `id` as `<client_id>::<orig_id>` and unwraps it back to `<orig_id>` for that specific client connection upon receiving the host response. Notifications from the host are broadcast to all attached authenticated clients (with `pty.output` / `pty.exit` scoped to `client_id` when specified).

### Standard Error Codes

| Code | Name | Meaning |
| --- | --- | --- |
| `-32600` | `InvalidRequest` | Malformed JSON-RPC request |
| `-32601` | `MethodNotFound` | Unknown RPC method |
| `-32602` | `InvalidParams` | Invalid or missing parameters |
| `-32001` | `HostOffline` | Target host is not connected |
| `-32002` | `ReadOnlyRoot` | Write/Git mutate attempted on a `ro` root |
| `-32003` | `PathEscape` | Path or symlink resolved outside authorized root |
| `-32004` | `SensitiveFile` | Access to `.env`/key/credential file blocked by policy |
| `-32005` | `PTYDisabled` | Web PTY disabled on host (`allow_pty=false`) |
| `-32006` | `Conflict` | Optimistic SHA-256 mismatch on `fs.write` |
| `-32007` | `ScopeUnavailable` | Requested execution scope (`wsl` / `windows`) unavailable |
| `-32008` | `HarnessError` | Harness adapter execution or discovery failure |

### RPC Methods

- **Host & Roots**: `host.info`, `host.set_policy`, `roots.list`, `roots.upsert`, `roots.remove`
- **Filesystem**: `fs.list`, `fs.search`, `fs.read`, `fs.write`, `fs.download`, `fs.mkdir`, `fs.delete`, `fs.rename`
- **Git**: `git.status`, `git.diff`, `git.log`, `git.stage`, `git.unstage`, `git.discard`, `git.commit`
- **PTY**: `pty.open`, `pty.input`, `pty.resize`, `pty.close`
- **Telemetry**: `telemetry.snapshot`
- **Harnesses**: `harness.probe`, `harness.sessions`, `harness.transcript`, `harness.run`, `harness.approve`, `harness.cancel`, `harness.handoff`
- **Entries**: `entry.dispatch`, `entry.sync`

### Push Notifications

- `relay.host_status` `{ online, last_seen_at, host_info }`
- `telemetry.tick` `{ cpu_pct, mem_used_mb, mem_total_mb, gpus, compute_apps, timestamp }`
- `pty.output` `{ session_id, client_id, data_b64 }`
- `pty.exit` `{ session_id, client_id, exit_code, error }`
- `roots.changed` `{ roots }`
- `harness.event` `{ run_id, session_id, harness, kind, ... }`
