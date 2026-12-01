-- OpenReins D1 schema: metadata, auth/pairing, and entry-point state only.
-- ZERO source code or file contents are stored in D1.

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT,
  name TEXT NOT NULL,
  provider TEXT NOT NULL,
  provider_sub TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS pair_requests (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  poll_token_hash TEXT NOT NULL,
  hostname TEXT,
  os TEXT,
  arch TEXT,
  scopes_json TEXT,
  version TEXT,
  status TEXT NOT NULL,
  claimed_by TEXT,
  host_id TEXT,
  host_name TEXT,
  issued_secret TEXT,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_pair_code_status ON pair_requests(code, status);

CREATE TABLE IF NOT EXISTS hosts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  hostname TEXT,
  os TEXT,
  arch TEXT,
  scopes_json TEXT,
  secret_hash TEXT NOT NULL,
  last_seen_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_hosts_user ON hosts(user_id);

CREATE TABLE IF NOT EXISTS entry_connections (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 0,
  host_id TEXT NOT NULL,
  root_id TEXT,
  scope TEXT,
  harness TEXT,
  model TEXT,
  config_json TEXT NOT NULL,
  secret_hash TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_entry_conn_user ON entry_connections(user_id);

CREATE TABLE IF NOT EXISTS entry_triggers (
  id TEXT PRIMARY KEY,
  connection_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  dedup_key TEXT NOT NULL,
  state TEXT NOT NULL,
  reason TEXT,
  session_id TEXT,
  source_ref TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_entry_trig_dedup ON entry_triggers(connection_id, dedup_key);

CREATE TABLE IF NOT EXISTS entry_deliveries (
  id TEXT PRIMARY KEY,
  connection_id TEXT NOT NULL,
  trigger_id TEXT NOT NULL,
  phase TEXT NOT NULL,
  state TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  receipt TEXT,
  last_error TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_entry_deliv_conn ON entry_deliveries(connection_id);
