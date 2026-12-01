import React, { useState } from "react";
import { ArrowRightLeft, X } from "lucide-react";
import type { HarnessProbe, ScopeInfo, WorkspaceRoot } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
  sourceHarness: string;
  sourceSessionId: string;
  sourceScope: string;
  harnesses: HarnessProbe[];
  scopes: ScopeInfo[];
  roots: WorkspaceRoot[];
  defaultRootId: string;
  onSubmit: (payload: {
    target_harness: string;
    target_scope: string;
    root_id: string;
    mode: "review" | "continue";
    instruction: string;
  }) => Promise<void>;
}

export const HandoffModal: React.FC<Props> = ({
  open,
  onClose,
  sourceHarness,
  sourceSessionId,
  sourceScope,
  harnesses,
  scopes,
  roots,
  defaultRootId,
  onSubmit,
}) => {
  const candidates = harnesses.filter((h) => h.id !== sourceHarness && h.installed);
  const [targetHarness, setTargetHarness] = useState(candidates[0]?.id || "codex");
  const [targetScope, setTargetScope] = useState(scopes[0]?.name || "wsl");
  const [rootId, setRootId] = useState(defaultRootId || roots[0]?.id || "");
  const [mode, setMode] = useState<"review" | "continue">("review");
  const [instruction, setInstruction] = useState("Review recent changes and verify edge cases.");
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await onSubmit({
        target_harness: targetHarness,
        target_scope: targetScope,
        root_id: rootId,
        mode,
        instruction,
      });
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 15 }}>
            <ArrowRightLeft size={16} style={{ color: "var(--accent)" }} />
            Cross-Harness Handoff
          </div>
          <button className="btn ghost icon-only" onClick={onClose}>
            <X size={15} />
          </button>
        </div>

        <div style={{ fontSize: 12.5, color: "var(--text-2)" }}>
          Packages recent conversation digest from{" "}
          <span className="chip mono">{sourceHarness}</span> ({sourceSessionId.slice(0, 8)} · {sourceScope}) plus live
          Git status &amp; unified diff into the target harness.
        </div>

        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div>
              <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>
                Target Harness
              </label>
              <select className="select" style={{ width: "100%" }} value={targetHarness} onChange={(e) => setTargetHarness(e.target.value)}>
                {harnesses.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} {h.installed ? "" : "(not detected)"}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>
                Target Scope
              </label>
              <select className="select mono" style={{ width: "100%" }} value={targetScope} onChange={(e) => setTargetScope(e.target.value)}>
                {scopes.map((s) => (
                  <option key={s.name} value={s.name}>
                    [{s.name}]
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 130px", gap: 8 }}>
            <div>
              <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>
                Workspace Root (Git diff source)
              </label>
              <select className="select mono" style={{ width: "100%" }} value={rootId} onChange={(e) => setRootId(e.target.value)}>
                {roots.map((r) => (
                  <option key={r.id} value={r.id}>
                    [{r.mode.toUpperCase()}] {r.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>
                Mode
              </label>
              <select className="select" style={{ width: "100%" }} value={mode} onChange={(e) => setMode(e.target.value as "review" | "continue")}>
                <option value="review">Review</option>
                <option value="continue">Continue</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>
              Handoff Instruction
            </label>
            <textarea
              className="textarea"
              rows={3}
              style={{ width: "100%", resize: "vertical" }}
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn primary" disabled={busy}>
              <ArrowRightLeft size={13} />
              {busy ? "Launching..." : "Start Handoff Run"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
