import type { WorkspaceRoot } from "../types";

export const HARNESS_LABELS: Record<string, string> = {
  antigravity: "Antigravity",
  "claude-code": "Claude Code",
  codex: "OpenAI Codex",
  dsh: "DeepSeek Harness",
  opencode: "OpenCode",
  codebuddy: "WorkBuddy",
  trae: "Trae",
  qoder: "Qoder",
};

export const HARNESS_ORDER = [
  "antigravity",
  "claude-code",
  "codex",
  "dsh",
  "codebuddy",
  "opencode",
  "trae",
  "qoder",
];

export function normalizeWorkspace(cwd?: string): {
  key: string;
  label: string;
  hint: string;
} {
  const raw = (cwd || "").trim();
  if (!raw) {
    return { key: "__general__", label: "General", hint: "" };
  }
  let p = raw.replace(/^file:\/\//i, "");
  try {
    p = decodeURIComponent(p);
  } catch {
    // keep raw
  }
  p = p.replace(/\\/g, "/").replace(/\/+$/, "");
  if (/^\/[a-zA-Z]:\//.test(p)) {
    p = p.slice(1);
  }

  let canonical = p.toLowerCase();
  let m = p.match(/^\/mnt\/([a-zA-Z])\/(.*)$/);
  if (m) {
    canonical = `drv:${m[1].toLowerCase()}/${m[2].toLowerCase()}`;
  } else if ((m = p.match(/^([a-zA-Z]):\/(.*)$/))) {
    canonical = `drv:${m[1].toLowerCase()}/${m[2].toLowerCase()}`;
  }

  const segs = p.split("/").filter(Boolean);
  const label = segs[segs.length - 1] || p;
  const parentSegs = segs.slice(0, -1);
  const hint =
    parentSegs.length > 2 ? parentSegs.slice(-2).join("/") : parentSegs.join("/");
  return { key: canonical, label, hint };
}

export function matchRootForCWD(
  cwd: string | undefined,
  roots: WorkspaceRoot[]
): WorkspaceRoot | undefined {
  if (!cwd || roots.length === 0) return undefined;
  const normKey = normalizeWorkspace(cwd).key;
  return roots.find((r) => {
    const rk = normalizeWorkspace(r.path).key;
    const ak = normalizeWorkspace(r.alt_path).key;
    return (
      (rk !== "__general__" && (normKey === rk || normKey.startsWith(rk + "/"))) ||
      (ak !== "__general__" && (normKey === ak || normKey.startsWith(ak + "/")))
    );
  });
}

export function formatRelTime(unixSec: number): string {
  if (!unixSec) return "";
  const diff = Math.max(0, Math.floor(Date.now() / 1000) - unixSec);
  if (diff < 60) return "now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  const days = Math.floor(diff / 86400);
  if (days === 1) return "1d";
  if (days < 7) return `${days}d`;
  const d = new Date(unixSec * 1000);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}
