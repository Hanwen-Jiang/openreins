import React, { useEffect, useState } from "react";
import { GitBranch, Minus, Plus, RefreshCw, RotateCcw } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { GitFileChange, GitStatus } from "../types";

interface Props {
  rpc: HostRPCClient | null;
  rootId: string;
  subPath: string;
}

export const GitPanel: React.FC<Props> = ({ rpc, rootId, subPath }) => {
  const [status, setStatus] = useState<GitStatus | null>(null);
  const [selected, setSelected] = useState<{ path: string; staged: boolean } | null>(null);
  const [diffText, setDiffText] = useState("");
  const [commitMsg, setCommitMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [discardTarget, setDiscardTarget] = useState<GitFileChange | null>(null);

  const loadStatus = async () => {
    if (!rpc || !rootId) return;
    setLoading(true);
    setErr("");
    try {
      const st = await rpc.call<GitStatus>("git.status", { root_id: rootId, sub_path: subPath });
      setStatus(st);
    } catch (ex: any) {
      setErr(ex.message || "Failed to load git status");
      setStatus(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setSelected(null);
    setDiffText("");
    loadStatus();
  }, [rpc, rootId, subPath]);

  const openDiff = async (filePath: string, staged: boolean) => {
    if (!rpc) return;
    setSelected({ path: filePath, staged });
    try {
      const res = await rpc.call<{ diff: string }>("git.diff", {
        root_id: rootId,
        sub_path: subPath,
        file_path: filePath,
        staged,
      });
      setDiffText(res.diff || "(no diff output)");
    } catch (ex: any) {
      setDiffText(ex.message || "Failed to load diff");
    }
  };

  const stageFile = async (p: string) => {
    if (!rpc) return;
    await rpc.call("git.stage", { root_id: rootId, sub_path: subPath, paths: [p] });
    await loadStatus();
  };

  const unstageFile = async (p: string) => {
    if (!rpc) return;
    await rpc.call("git.unstage", { root_id: rootId, sub_path: subPath, paths: [p] });
    await loadStatus();
  };

  const confirmDiscard = async () => {
    if (!rpc || !discardTarget) return;
    await rpc.call("git.discard", {
      root_id: rootId,
      sub_path: subPath,
      file_path: discardTarget.path,
      untracked: discardTarget.status === "?",
    });
    setDiscardTarget(null);
    setDiffText("");
    await loadStatus();
  };

  const handleCommit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rpc || !commitMsg.trim()) return;
    try {
      await rpc.call("git.commit", { root_id: rootId, sub_path: subPath, message: commitMsg.trim() });
      setCommitMsg("");
      setDiffText("");
      await loadStatus();
    } catch (ex: any) {
      setErr(ex.message || "Commit failed");
    }
  };

  return (
    <div className="git-pane">
      <div className="pane-toolbar">
        <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
          <GitBranch size={14} style={{ color: "var(--accent)" }} />
          <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>
            {status?.is_repo ? status.branch || "HEAD" : "Git"}
          </span>
          {status?.is_repo && (status.ahead > 0 || status.behind > 0) && (
            <span className="chip tabular mono">
              ↑{status.ahead} ↓{status.behind}
            </span>
          )}
        </div>
        <button className="btn ghost icon-only" onClick={loadStatus} title="Refresh Git status">
          <RefreshCw size={13} />
        </button>
      </div>

      {err && (
        <div style={{ padding: 10 }}>
          <div className="chip err">{err}</div>
        </div>
      )}

      {!status?.is_repo ? (
        <div style={{ padding: 14, fontSize: 12.5, color: "var(--muted)" }}>
          {loading ? "Inspecting repository..." : "Current folder is not inside a Git repository."}
        </div>
      ) : (
        <>
          <div style={{ overflowY: "auto", maxHeight: "48%", borderBottom: "1px solid var(--line)", padding: 8 }}>
            <FileGroup
              title="Staged"
              files={status.staged}
              writable={status.writable}
              selected={selected}
              onSelect={(f) => openDiff(f.path, true)}
              actionIcon={<Minus size={12} />}
              actionTitle="Unstage"
              onAction={(f) => unstageFile(f.path)}
            />
            <FileGroup
              title="Unstaged"
              files={status.unstaged}
              writable={status.writable}
              selected={selected}
              onSelect={(f) => openDiff(f.path, false)}
              actionIcon={<Plus size={12} />}
              actionTitle="Stage"
              onAction={(f) => stageFile(f.path)}
              onDiscard={(f) => setDiscardTarget(f)}
            />
            <FileGroup
              title="Untracked"
              files={status.untracked}
              writable={status.writable}
              selected={selected}
              onSelect={(f) => openDiff(f.path, false)}
              actionIcon={<Plus size={12} />}
              actionTitle="Stage"
              onAction={(f) => stageFile(f.path)}
              onDiscard={(f) => setDiscardTarget(f)}
            />

            {status.staged.length === 0 && status.unstaged.length === 0 && status.untracked.length === 0 && (
              <div style={{ padding: 8, fontSize: 12, color: "var(--muted)" }}>Working tree clean.</div>
            )}
          </div>

          <form onSubmit={handleCommit} style={{ padding: 8, borderBottom: "1px solid var(--line)", display: "flex", gap: 6 }}>
            <input
              className="input"
              placeholder={status.writable ? "Commit staged changes..." : "Read-only root"}
              disabled={!status.writable}
              value={commitMsg}
              onChange={(e) => setCommitMsg(e.target.value)}
              style={{ flex: 1, height: 30, fontSize: 12 }}
            />
            <button className="btn primary" type="submit" disabled={!status.writable || !commitMsg.trim() || status.staged.length === 0}>
              Commit
            </button>
          </form>

          <div className="diff-view">
            {diffText ? (
              diffText.split("\n").map((ln, idx) => {
                let cls = "diff-line";
                if (ln.startsWith("+") && !ln.startsWith("+++")) cls += " add";
                else if (ln.startsWith("-") && !ln.startsWith("---")) cls += " del";
                else if (ln.startsWith("@@")) cls += " hunk";
                return (
                  <div key={idx} className={cls}>
                    {ln || " "}
                  </div>
                );
              })
            ) : (
              <div style={{ padding: 12, color: "var(--muted)", fontFamily: "var(--font-sans)", fontSize: 12 }}>
                Click a changed file above to inspect unified diff.
              </div>
            )}
          </div>
        </>
      )}

      {discardTarget && (
        <div className="modal-backdrop" onClick={() => setDiscardTarget(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ fontWeight: 650, fontSize: 15 }}>Discard changes?</div>
            <div style={{ fontSize: 12.5, color: "var(--text-2)" }}>
              This will permanently discard local changes to{" "}
              <span className="mono">{discardTarget.path}</span>.
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button className="btn" onClick={() => setDiscardTarget(null)}>
                Cancel
              </button>
              <button className="btn danger" onClick={confirmDiscard}>
                Discard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const FileGroup: React.FC<{
  title: string;
  files: GitFileChange[];
  writable: boolean;
  selected: { path: string; staged: boolean } | null;
  onSelect: (f: GitFileChange) => void;
  actionIcon: React.ReactNode;
  actionTitle: string;
  onAction: (f: GitFileChange) => void;
  onDiscard?: (f: GitFileChange) => void;
}> = ({ title, files, writable, selected, onSelect, actionIcon, actionTitle, onAction, onDiscard }) => {
  if (files.length === 0) return null;
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", padding: "2px 6px" }}>
        {title} <span className="tabular">({files.length})</span>
      </div>
      {files.map((f) => {
        const isSel = selected?.path === f.path && selected?.staged === f.staged;
        return (
          <div
            key={`${title}:${f.path}`}
            className={`tree-row ${isSel ? "active" : ""}`}
            style={{ justifyContent: "space-between", padding: "3px 6px" }}
          >
            <button
              type="button"
              onClick={() => onSelect(f)}
              style={{
                flex: 1,
                border: "none",
                background: "transparent",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: 6,
                minWidth: 0,
              }}
            >
              <span className="chip mono" style={{ padding: "0 4px", fontSize: 10 }}>
                {f.status}
              </span>
              <span className="mono" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 12 }}>
                {f.path}
              </span>
            </button>
            {writable && (
              <div style={{ display: "flex", gap: 2 }}>
                <button
                  type="button"
                  className="btn ghost icon-only"
                  style={{ width: 22, height: 22 }}
                  title={actionTitle}
                  onClick={() => onAction(f)}
                >
                  {actionIcon}
                </button>
                {onDiscard && (
                  <button
                    type="button"
                    className="btn ghost icon-only"
                    style={{ width: 22, height: 22, color: "var(--err)" }}
                    title="Discard"
                    onClick={() => onDiscard(f)}
                  >
                    <RotateCcw size={11} />
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
