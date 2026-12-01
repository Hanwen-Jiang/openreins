import React, { useState } from "react";
import { Cpu, FolderPlus, HardDrive, Shield, Trash2 } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { HostInfo, TelemetrySnapshot, WorkspaceRoot } from "../types";

interface Props {
  rpc: HostRPCClient | null;
  hostInfo: HostInfo | null;
  telemetry: TelemetrySnapshot | null;
  onHostUpdated: (info: HostInfo) => void;
}

export const RootsManager: React.FC<Props> = ({ rpc, hostInfo, telemetry, onHostUpdated }) => {
  const [path, setPath] = useState("");
  const [name, setName] = useState("");
  const [scope, setScope] = useState(hostInfo?.scopes[0]?.name || "wsl");
  const [mode, setMode] = useState<"rw" | "ro">("ro");
  const [allowSensitive, setAllowSensitive] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const addRoot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rpc || !path.trim()) return;
    setBusy(true);
    setErr("");
    try {
      const res = await rpc.call<{ roots: WorkspaceRoot[] }>("roots.upsert", {
        path: path.trim(),
        name: name.trim(),
        scope,
        mode,
        allow_sensitive: allowSensitive,
      });
      if (hostInfo) {
        onHostUpdated({ ...hostInfo, roots: res.roots });
      }
      setPath("");
      setName("");
    } catch (ex: any) {
      setErr(ex.message || "Failed to add workspace root");
    } finally {
      setBusy(false);
    }
  };

  const toggleMode = async (r: WorkspaceRoot) => {
    if (!rpc || !hostInfo) return;
    const nextMode = r.mode === "rw" ? "ro" : "rw";
    const res = await rpc.call<{ roots: WorkspaceRoot[] }>("roots.upsert", {
      ...r,
      mode: nextMode,
    });
    onHostUpdated({ ...hostInfo, roots: res.roots });
  };

  const removeRoot = async (id: string) => {
    if (!rpc || !hostInfo) return;
    const res = await rpc.call<{ roots: WorkspaceRoot[] }>("roots.remove", { id });
    onHostUpdated({ ...hostInfo, roots: res.roots });
  };

  const togglePTY = async () => {
    if (!rpc || !hostInfo) return;
    const updated = await rpc.call<HostInfo>("host.set_policy", {
      allow_pty: !hostInfo.allow_pty,
    });
    onHostUpdated(updated);
  };

  return (
    <div className="page-scroll">
      <div className="page-container">
        <div className="card-grid">
          <div className="card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
                <Cpu size={16} style={{ color: "var(--accent)" }} />
                Host Compute &amp; Telemetry
              </div>
              <span className="chip mono">{hostInfo?.os}/{hostInfo?.arch}</span>
            </div>
            {telemetry ? (
              <div className="tabular mono" style={{ fontSize: 12.5, display: "flex", flexDirection: "column", gap: 6 }}>
                <div>CPU Load: {telemetry.cpu_pct.toFixed(1)}%</div>
                <div>
                  RAM: {telemetry.mem_used_mb} / {telemetry.mem_total_mb} MiB
                </div>
                {telemetry.gpus.map((g, idx) => (
                  <div key={idx} style={{ paddingTop: 6, borderTop: "1px solid var(--line)" }}>
                    <div>{g.name}</div>
                    <div style={{ color: "var(--text-2)" }}>
                      VRAM {g.vram_used_mb}/{g.vram_total_mb} MiB · Util {g.util_pct}% · {g.temp_c}°C
                    </div>
                  </div>
                ))}
                {telemetry.compute_apps.length > 0 && (
                  <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
                    GPU Processes:{" "}
                    {telemetry.compute_apps.map((a) => `${a.process}(${a.pid}:${a.used_mb}M)`).join(", ")}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ color: "var(--muted)", fontSize: 12 }}>Waiting for telemetry tick...</div>
            )}
          </div>

          <div className="card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
                <Shield size={16} style={{ color: "var(--accent)" }} />
                Host Security Policy &amp; Scopes
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontWeight: 550 }}>Remote Web PTY</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>
                    Allow interactive bash / PowerShell terminals in browser
                  </div>
                </div>
                <button className={`btn ${hostInfo?.allow_pty ? "primary" : ""}`} onClick={togglePTY}>
                  {hostInfo?.allow_pty ? "Enabled" : "Disabled"}
                </button>
              </div>
              <div className="scope-chips">
                {(hostInfo?.scopes || []).map((s) => (
                  <span key={s.name} className="chip mono">
                    [{s.name}] {s.display_name} · {s.home_dir}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, marginBottom: 12 }}>
            <HardDrive size={16} style={{ color: "var(--accent)" }} />
            Authorized Workspace Roots
          </div>

          <form onSubmit={addRoot} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 110px 90px auto", gap: 8, marginBottom: 14 }}>
            <input
              className="input mono"
              placeholder="Directory path (/mnt/e/workspace or E:\data)"
              value={path}
              onChange={(e) => setPath(e.target.value)}
            />
            <input
              className="input"
              placeholder="Label (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <select className="select mono" value={scope} onChange={(e) => setScope(e.target.value)}>
              {(hostInfo?.scopes || []).map((s) => (
                <option key={s.name} value={s.name}>
                  [{s.name}]
                </option>
              ))}
            </select>
            <select className="select mono" value={mode} onChange={(e) => setMode(e.target.value as "rw" | "ro")}>
              <option value="ro">ro</option>
              <option value="rw">rw</option>
            </select>
            <button className="btn primary" type="submit" disabled={busy || !path.trim()}>
              <FolderPlus size={14} /> Add Root
            </button>
          </form>

          <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-2)", marginBottom: 12 }}>
            <input type="checkbox" checked={allowSensitive} onChange={(e) => setAllowSensitive(e.target.checked)} />
            Allow reading sensitive files (.env / keys) in this root (disabled by default)
          </label>

          {err && (
            <div className="chip err" style={{ marginBottom: 10 }}>
              {err}
            </div>
          )}

          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Scope</th>
                <th>Primary Path</th>
                <th>Counterpart Path</th>
                <th>Mode</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {(hostInfo?.roots || []).map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 550 }}>{r.name}</td>
                  <td>
                    <span className="chip mono">[{r.scope}]</span>
                  </td>
                  <td className="mono">{r.path}</td>
                  <td className="mono" style={{ color: "var(--muted)" }}>
                    {r.alt_path || "—"}
                  </td>
                  <td>
                    <button
                      className={`chip ${r.mode === "rw" ? "rw" : "ro"} mono`}
                      onClick={() => toggleMode(r)}
                      title="Click to toggle rw/ro"
                      style={{ cursor: "pointer" }}
                    >
                      {r.mode.toUpperCase()}
                    </button>
                  </td>
                  <td>
                    <button className="btn danger icon-only" onClick={() => removeRoot(r.id)} title="Remove root">
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
