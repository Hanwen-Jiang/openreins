import React, { useState } from "react";
import { apiFetch } from "../lib/rpc";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { CodeBlock } from "./ui/code-block-clean";
import { Dialog } from "./ui/dialog-clean";

interface Props {
  open: boolean;
  onClose: () => void;
  onPaired: (hostId: string) => void;
}

export const PairHostModal: React.FC<Props> = ({ open, onClose, onPaired }) => {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const cleaned = code.replace(/\s+/g, "");
    if (!/^\d{6}$/.test(cleaned)) {
      setErr("Enter the 6-digit numeric pairing code shown by `reins up`.");
      return;
    }
    setLoading(true);
    setErr("");
    try {
      const res = await apiFetch<{ host: { id: string } }>("/api/pair/claim", {
        method: "POST",
        body: JSON.stringify({ code: cleaned, name: name.trim() || undefined }),
      });
      setCode("");
      setName("");
      onPaired(res.host.id);
      onClose();
    } catch (ex: any) {
      setErr(ex.message || "Pairing failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title="Pair Workstation"
      description="Run the OpenReins bridge daemon on your workstation to receive a 6-digit one-time pairing code."
      footer={
        <>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="pair-host-form" variant="primary" loading={loading}>
            Bind Device
          </Button>
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <CodeBlock
          language="bash"
          filename="Terminal"
          code={`reins up --hub ${window.location.origin}`}
        />

        <form id="pair-host-form" onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label htmlFor="pair-code-input" style={{ fontSize: 12, color: "var(--text-2)", display: "block", marginBottom: 5 }}>
              6-Digit Pairing Code
            </label>
            <input
              id="pair-code-input"
              className="input mono tabular"
              autoFocus
              maxLength={6}
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{ width: "100%", letterSpacing: "0.22em", fontSize: 16, height: 38 }}
            />
          </div>
          <div>
            <label htmlFor="pair-name-input" style={{ fontSize: 12, color: "var(--text-2)", display: "block", marginBottom: 5 }}>
              Device Label <span style={{ color: "var(--muted)" }}>(optional)</span>
            </label>
            <input
              id="pair-name-input"
              className="input"
              placeholder="e.g. Lab-RTX4080-WSL"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%" }}
            />
          </div>
          {err && (
            <div>
              <Badge tone="danger">{err}</Badge>
            </div>
          )}
        </form>
      </div>
    </Dialog>
  );
};
