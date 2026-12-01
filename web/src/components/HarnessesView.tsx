import React, { useEffect, useState } from "react";
import { Bot, RefreshCw } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { HarnessProbe } from "../types";

interface Props {
  rpc: HostRPCClient | null;
}

export const HarnessesView: React.FC<Props> = ({ rpc }) => {
  const [probes, setProbes] = useState<HarnessProbe[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    if (!rpc) return;
    setLoading(true);
    try {
      const res = await rpc.call<{ harnesses: HarnessProbe[] }>("harness.probe", {});
      setProbes(res.harnesses || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, [rpc]);

  return (
    <div className="page-scroll">
      <div className="page-container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 17 }}>Multi-Scope AI Coding Harnesses</h2>
            <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
              Discovered across all execution scopes attached to this host daemon
            </div>
          </div>
          <button className="btn" onClick={refresh} disabled={loading}>
            <RefreshCw size={13} />
            {loading ? "Probing..." : "Re-probe"}
          </button>
        </div>

        <div className="card-grid">
          {probes.map((h) => (
            <div key={h.id} className="card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
                  <Bot size={16} style={{ color: h.installed ? "var(--accent)" : "var(--muted)" }} />
                  {h.name}
                </div>
                <div style={{ display: "flex", gap: 5 }}>
                  <span className="chip mono">Tier {h.tier}</span>
                  {h.running ? (
                    <span className="chip rw">Running</span>
                  ) : h.installed ? (
                    <span className="chip accent">Installed</span>
                  ) : (
                    <span className="chip">Not found</span>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {h.scopes.map((sc, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "6px 8px",
                      borderRadius: 8,
                      background: "var(--surface-2)",
                      border: "1px solid var(--line)",
                      fontSize: 12,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="mono" style={{ fontWeight: 600 }}>
                        [{sc.scope}]
                      </span>
                      <span className="tabular mono" style={{ color: "var(--muted)" }}>
                        {sc.version || "—"} · {sc.session_count} sessions
                      </span>
                    </div>
                    {sc.binary_path && (
                      <div className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 2, wordBreak: "break-all" }}>
                        {sc.binary_path}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="scope-chips">
                {h.capabilities.map((cap) => (
                  <span key={cap} className="chip mono" style={{ fontSize: 10.5 }}>
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
