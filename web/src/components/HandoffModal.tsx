import React, { useEffect, useState } from "react";
import type { HarnessProbe, ScopeInfo, WorkspaceRoot } from "../types";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { Dialog } from "./ui/dialog-clean";
import { SegmentedControl } from "./ui/segmented-control-clean";
import { Select } from "./ui/select-clean";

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

  useEffect(() => {
    if (defaultRootId) setRootId(defaultRootId);
  }, [defaultRootId]);

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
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

  const harnessOptions = harnesses.map((h) => ({
    value: h.id,
    label: h.name,
    description: h.installed ? `Tier ${h.tier}` : "Not detected on host",
  }));

  const scopeOptions = scopes.map((s) => ({
    value: s.name,
    label: s.display_name || s.name,
    description: s.os,
  }));

  const rootOptions = roots.map((r) => ({
    value: r.id,
    label: r.name,
    description: `${r.mode.toUpperCase()} · ${r.path}`,
  }));

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title="Cross-Harness Handoff"
      description={
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          Transfers context &amp; live Git diff from <Badge tone="purple">{sourceHarness}</Badge>
          <span className="mono">{sourceSessionId.slice(0, 8)}</span>
          <Badge>{sourceScope}</Badge>
        </span>
      }
      footer={
        <>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="handoff-form" variant="primary" loading={busy}>
            Run Handoff
          </Button>
        </>
      }
    >
      <form id="handoff-form" onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Select
            label="Target Harness"
            options={harnessOptions}
            value={targetHarness}
            onChange={(val) => setTargetHarness(val)}
          />
          <Select
            label="Target Scope"
            options={scopeOptions}
            value={targetScope}
            onChange={(val) => setTargetScope(val)}
          />
        </div>

        <Select
          label="Workspace Root"
          options={rootOptions}
          value={rootId}
          onChange={(val) => setRootId(val)}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-2)" }}>Handoff Mode</span>
          <SegmentedControl
            aria-label="Handoff Mode"
            value={mode}
            onChange={(v) => setMode(v)}
            options={[
              { value: "review", label: "Review & Critique" },
              { value: "continue", label: "Continue Coding" },
            ]}
          />
        </div>

        <div>
          <label htmlFor="handoff-instruction" style={{ fontSize: 12, color: "var(--text-2)", display: "block", marginBottom: 5 }}>
            Instruction
          </label>
          <textarea
            id="handoff-instruction"
            className="textarea"
            rows={3}
            style={{ width: "100%", resize: "vertical" }}
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
          />
        </div>
      </form>
    </Dialog>
  );
};
