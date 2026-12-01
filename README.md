# OpenReins (`reins`)

Universal Online Remote Control Plane & Multi-Scope Host Bridge for AI Coding Harnesses.

OpenReins turns any workstation (Windows + WSL2, macOS, or Linux) into a securely reachable, browser-controlled and IM-controlled engineering workspace without requiring a public IP or inbound port forwarding.

## Highlights

- **Dual-Mode Isomorphic Hub**:
  - **Cloud Hub**: Cloudflare Workers + SQLite Hibernatable Durable Objects (`HostRelayDO`) + D1 (`openreins-db`), deployed at `https://reins.nsnzd.com`. Zero source code or file contents are persisted on the cloud relay.
  - **Self-Hosted / Local Single-Binary Hub**: `reins hub --listen :7890` or `reins up --local :7890`, embedding the exact same React 19 Workbench and `Reins Wire Protocol v1`.
- **Single-Daemon Multi-Scope Bridge**:
  - On **Windows + WSL2**, a single `reins` process automatically discovers both `[wsl]` and `[windows]` scopes, translates paths bidirectionally (`/mnt/e/...` <-> `E:\...` <-> `\\wsl.localhost\...`), probes harnesses on both sides, and exposes dual-scope Web PTY terminals.
  - Pure static Go binary (`CGO_ENABLED=0`) for `linux/amd64`, `windows/amd64`, and `darwin/arm64`.
- **Strict Sandboxed Workspace Roots**:
  - Per-root `rw` (read-write) or `ro` (strict read-only) enforcement.
  - Mandatory `filepath.EvalSymlinks` boundary check preventing path traversal and symlink escapes.
  - Default blocking of `.env`, private keys, and credential files unless explicitly allowed.
- **Full Harness Takeover & Cross-Harness Handoff**:
  - Tier-1: **Antigravity**, **Claude Code**, **OpenAI Codex**, **DeepSeek Harness (`dsh`)**
  - Tier-2: **OpenCode**, **WorkBuddy (`codebuddy`)**, **Trae**, **Qoder**
  - Remote Human-in-the-Loop (HITL) tool approval, parallel sessions in the same workspace, and 1-click context + Git diff Handoff across harnesses.
- **Schema-Driven Entry Points & Feishu Card 2.0**:
  - Configurable `Kind + Sink` entry points with dual-channel Feishu support (outbound WebSocket long-connection or cloud HTTPS Webhook), Card JSON 2.0 safe chunking, quote-reply / `#index` continuation, and interactive HITL approval buttons.

## Quickstart

### 1. Connect to Cloud Hub (`https://reins.nsnzd.com`)

```bash
reins up --hub https://reins.nsnzd.com --name "Lab-RTX4080-WSL" \
  --root "/mnt/e/workspace:rw" \
  --root "/mnt/f/datasets:ro"
```

Enter the 6-digit pairing code shown in your terminal inside the OpenReins Web Workbench to bind the host.

### 2. Local Loopback Mode (Zero Config)

```bash
reins up --local :7890 --root "/mnt/e/workspace:rw"
```

## License

Apache-2.0 — see [LICENSE](LICENSE).
