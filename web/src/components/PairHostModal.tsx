import React, { useState } from "react";
import { Laptop, X } from "lucide-react";
import { apiFetch } from "../lib/rpc";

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

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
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
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 15 }}>
            <Laptop size={17} />
            Pair Workstation
          </div>
          <button className="btn ghost icon-only" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div style={{ fontSize: 12.5, color: "var(--text-2)" }}>
          Run the bridge daemon on your workstation to receive a 6-digit one-time pairing code:
          <pre
            className="mono"
            style={{
              margin: "8px 0 0",
              padding: "8px 10px",
              borderRadius: 8,
              background: "var(--surface-2)",
              border: "1px solid var(--line)",
              fontSize: 11.5,
              overflowX: "auto",
            }}
          >
            {`reins up --hub ${window.location.origin}`}
          </pre>
        </div>

        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div>
            <label style={{ fontSize: 12, color: "var(--text-2)", display: "block", marginBottom: 4 }}>
              6-Digit Pairing Code
            </label>
            <input
              className="input mono tabular"
              autoFocus
              maxLength={6}
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{ width: "100%", letterSpacing: "0.2em", fontSize: 16 }}
            />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "var(--text-2)", display: "block", marginBottom: 4 }}>
              Device Label (optional)
            </label>
            <input
              className="input"
              placeholder="e.g. Lab-RTX4080-WSL"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%" }}
            />
          </div>
          {err && <div className="chip err">{err}</div>}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }}>
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? "Binding..." : "Bind Device"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
