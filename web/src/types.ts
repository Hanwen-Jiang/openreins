export interface ScopeInfo {
  name: string;
  os: string;
  shell: string;
  home_dir: string;
  distro?: string;
  available: boolean;
  display_name: string;
}

export interface WorkspaceRoot {
  id: string;
  name: string;
  path: string;
  scope: string;
  mode: "rw" | "ro";
  allow_sensitive?: boolean;
  alt_path?: string;
  exists: boolean;
}

export interface HostInfo {
  host_id: string;
  name: string;
  hostname: string;
  os: string;
  arch: string;
  version: string;
  allow_pty: boolean;
  scopes: ScopeInfo[];
  roots: WorkspaceRoot[];
  started_at: string;
}

export interface HostSummary {
  id: string;
  name: string;
  hostname: string;
  os: string;
  arch: string;
  scopes: ScopeInfo[];
  online: boolean;
  last_seen_at: number;
  host_info?: HostInfo | null;
}

export interface GPUStats {
  name: string;
  vram_used_mb: number;
  vram_total_mb: number;
  util_pct: number;
  temp_c: number;
}

export interface GPUProcess {
  pid: number;
  used_mb: number;
  process: string;
}

export interface TelemetrySnapshot {
  cpu_pct: number;
  mem_used_mb: number;
  mem_total_mb: number;
  load_1?: number;
  uptime_sec?: number;
  gpus: GPUStats[];
  compute_apps: GPUProcess[];
  timestamp: number;
}

export interface FileEntry {
  name: string;
  path: string;
  is_dir: boolean;
  size: number;
  mtime: number;
  ext?: string;
  sensitive?: boolean;
}

export interface SearchHit {
  name: string;
  path: string;
  is_dir: boolean;
  size: number;
}

export interface ReadResult {
  path: string;
  name: string;
  kind: "code" | "markdown" | "json" | "csv" | "image" | "pdf" | "binary" | "too_large";
  language?: string;
  mime_type: string;
  size: number;
  mtime: number;
  sha256: string;
  encoding: "utf8" | "base64" | "none";
  content?: string;
  line_count?: number;
  writable: boolean;
}

export interface GitFileChange {
  path: string;
  status: string;
  staged: boolean;
  added: number;
  deleted: number;
}

export interface GitStatus {
  is_repo: boolean;
  repo_root?: string;
  branch: string;
  head: string;
  upstream?: string;
  ahead: number;
  behind: number;
  staged: GitFileChange[];
  unstaged: GitFileChange[];
  untracked: GitFileChange[];
  writable: boolean;
}

export interface HarnessScopeStatus {
  scope: string;
  installed: boolean;
  running?: boolean;
  binary_path?: string;
  version?: string;
  session_count: number;
  note?: string;
}

export interface HarnessProbe {
  id: string;
  name: string;
  tier: number;
  installed: boolean;
  running: boolean;
  scopes: HarnessScopeStatus[];
  capabilities: string[];
}

export interface SessionSummary {
  id: string;
  harness: string;
  scope: string;
  title: string;
  cwd?: string;
  model?: string;
  status: string;
  updated_at: number;
}

export interface QuestionOption {
  label: string;
  description?: string;
}

export interface QuestionItem {
  id?: string;
  header?: string;
  question: string;
  options?: QuestionOption[];
  multi_select?: boolean;
}

export interface TranscriptEvent {
  index: number;
  kind: "user" | "assistant_text" | "thinking_summary" | "tool_call" | "approval_request" | "question_request" | "approval_resolved" | "status" | "error";
  content?: string;
  tool_name?: string;
  tool_id?: string;
  tool_status?: string;
  tool_args?: string;
  tool_output?: string;
  questions?: QuestionItem[];
  approval_id?: string;
  approved?: boolean;
  timestamp?: number;
}

export interface ActiveRun {
  run_id: string;
  harness: string;
  scope: string;
  root_id?: string;
  sub_path?: string;
  session_id: string;
  cwd?: string;
  status: string;
  events: TranscriptEvent[];
  started_at: number;
  pipeline_role?: "" | "writer" | "reviewer" | "fixer";
  auto_review?: boolean;
  reviewer_harness?: string;
  origin_harness?: string;
  origin_session_id?: string;
  origin_scope?: string;
  linked_run_id?: string;
  review_dismissed?: boolean;
}

export interface LiveHarnessEvent {
  run_id: string;
  harness: string;
  scope: string;
  session_id: string;
  cwd?: string;
  status?: string;
  event: TranscriptEvent;
  pipeline_role?: "" | "writer" | "reviewer" | "fixer";
  auto_review?: boolean;
  reviewer_harness?: string;
  origin_harness?: string;
  origin_session_id?: string;
  origin_scope?: string;
  linked_run_id?: string;
  review_dismissed?: boolean;
}

export interface ModelOption {
  id: string;
  label: string;
  description?: string;
  category?: string;
  thinking_model?: string;
  badge?: string;
  speed?: number;
  quality?: number;
  cost?: number;
  default_effort?: string;
  efforts?: string[];
  submodels?: ModelOption[];
}

export interface PermissionOption {
  id: string;
  label: string;
  description: string;
  badge?: string;
  icon: "eye" | "lock" | "shield" | "shield-alert" | string;
}

export interface SlashAction {
  command: string;
  label: string;
  description: string;
}

export interface HarnessCatalog {
  harness: string;
  models: ModelOption[];
  default_model: string;
  default_effort?: string;
  permissions: PermissionOption[];
  default_permission: string;
  actions: SlashAction[];
  locked_scope?: string;
}

export interface PromptAttachment {
  id: string;
  name: string;
  mime_type?: string;
  data_b64?: string;
  preview_url?: string;
  rel_path?: string;
}

export interface QuotaWindow {
  label: string;
  remaining_percent?: number;
  used_percent?: number;
  resets_at?: number;
  window_minutes?: number;
  tokens?: number;
}

export interface HarnessQuota {
  harness: string;
  source: string;
  plan_type?: string;
  primary_window?: QuotaWindow;
  secondary_window?: QuotaWindow;
  balance_text?: string;
  tokens_5h: number;
  tokens_7d: number;
  context_used?: number;
  context_limit?: number;
  last_tok_per_sec?: number;
  updated_at: number;
}
