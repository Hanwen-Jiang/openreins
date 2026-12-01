import React, { useState } from "react";
import { Activity, Cpu, FolderPlus, HardDrive, MemoryStick, Shield, Trash2 } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { HostInfo, TelemetrySnapshot, WorkspaceRoot } from "../types";
import type { TelemetryPoint } from "../App";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { Select } from "./ui/select-clean";
import { StatCard } from "./ui/stat-card-clean";
import { Switch } from "./ui/switch-clean";
import { Tooltip } from "./ui/tooltip-clean";
import { TrendChart } from "./ui/trend-chart-clean";

interface Props {
  rpc: HostRPCClient | null;
  hostInfo: HostInfo | null;
  telemetry: TelemetrySnapshot | null;
  telemetryHistory: TelemetryPoint[];
  onHostUpdated: (info: HostInfo) => void;
}

export const RootsManager: React.FC<Props> = ({
  rpc,
  hostInfo,
  telemetry,
  telemetryHistory,
  onHostUpdated,
}) => {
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

  const togglePTY = async (next: boolean) => {
    if (!rpc || !hostInfo) return;
    const updated = await rpc.call<HostInfo>("host.set_policy", {
      allow_pty: next,
    });
    onHostUpdated(updated);
  };

  const gpu0 = telemetry?.gpus?.[0];
  const labels = telemetryHistory.length > 0 ? telemetryHistory.map((p) => p.label) : ["now"];
  const cpuValues = telemetryHistory.length > 0 ? telemetryHistory.map((p) => p.cpu) : [telemetry?.cpu_pct ?? 0];
  const vramValues = telemetryHistory.length > 0 ? telemetryHistory.map((p) => p.vram) : [0];
  const ramPct =
    telemetry && telemetry.mem_total_mb > 0
      ? Math.round((telemetry.mem_used_mb / telemetry.mem_total_mb) * 100)
      : 0;

  return (
    <div className="page-scroll">
      <div className="page-container">
        {/* Live Hardware Telemetry Strip (StatCard + TrendChart) */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          <StatCard
            label="Host CPU Load"
            icon={<Cpu size={15} />}
            loading={!telemetry}
            value={telemetry ? `${telemetry.cpu_pct.toFixed(1)}%` : "0%"}
            footer={
              <span className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>
                {hostInfo ? `${hostInfo.os}/${hostInfo.arch}` : "Connecting…"}
              </span>
            }
            chart={
              telemetryHistory.length >= 2 ? (
                <TrendChart
                  variant="sparkline"
                  labels={labels}
                  series={[{ label: "CPU %", values: cpuValues }]}
                />
              ) : undefined
            }
          />

          <StatCard
            label="System Memory"
            icon={<MemoryStick size={15} />}
            loading={!telemetry}
            value={telemetry ? `${ramPct}%` : "0%"}
            footer={
              <span className="mono tabular" style={{ fontSize: 11.5, color: "var(--muted)" }}>
                {telemetry ? `${telemetry.mem_used_mb} / ${telemetry.mem_total_mb} MiB` : "Sampling…"}
              </span>
            }
          />

          {gpu0 && (
            <StatCard
              label={gpu0.name.replace("NVIDIA GeForce ", "")}
              icon={<Activity size={15} />}
              value={`${gpu0.vram_used_mb} MiB`}
              footer={
                <span className="mono tabular" style={{ fontSize: 11.5, color: "var(--muted)" }}>
                  VRAM {gpu0.vram_used_mb}/{gpu0.vram_total_mb}M · Util {gpu0.util_pct}% · {gpu0.temp_c}°C
                </span>
              }
              chart={
                telemetryHistory.length >= 2 ? (
                  <TrendChart
                    variant="sparkline"
                    labels={labels}
                    series={[{ label: "VRAM %", values: vramValues }]}
                  />
                ) : undefined
              }
            />
          )}
        </div>

        {/* Host Security Policy & Scopes */}
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
              <Shield size={16} style={{ color: "var(--accent)" }} />
              Host Security Policy &amp; Scopes
            </div>
            {hostInfo && <Badge tone="neutral">{hostInfo.scopes.length} scopes</Badge>}
          </div>

          <Switch
            placement="end"
            label="Remote Web PTY"
            description="Allow interactive bash / PowerShell terminals inside the browser drawer"
            checked={Boolean(hostInfo?.allow_pty)}
            onChange={(e) => togglePTY(e.target.checked)}
          />

          <div className="scope-chips">
            {(hostInfo?.scopes || []).map((s) => (
              <Badge key={s.name} tone={s.available ? "info" : "neutral"} dot={s.available}>
                [{s.name}] {s.display_name} · {s.home_dir}
              </Badge>
            ))}
          </div>
        </div>

        {/* Authorized Roots */}
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
            <HardDrive size={16} style={{ color: "var(--accent)" }} />
            Authorized Workspace Roots
          </div>

          <form
            onSubmit={addRoot}
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(180px, 2fr) minmax(120px, 1fr) 125px 100px auto",
              gap: 8,
              alignItems: "end",
            }}
          >
            <input
              className="input mono"
              aria-label="Directory path"
              placeholder="Directory path (/mnt/e/workspace or E:\data)"
              value={path}
              onChange={(e) => setPath(e.target.value)}
            />
            <input
              className="input"
              aria-label="Label"
              placeholder="Label (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Select
              aria-label="Scope"
              options={(hostInfo?.scopes || [{ name: "wsl", display_name: "WSL" }]).map((s) => ({
                value: s.name,
                label: `[${s.name}]`,
              }))}
              value={scope}
              onChange={(v) => setScope(v)}
            />
            <Select
              aria-label="Access mode"
              options={[
                { value: "ro", label: "RO" },
                { value: "rw", label: "RW" },
              ]}
              value={mode}
              onChange={(v) => setMode(v as "rw" | "ro")}
            />
            <Button variant="primary" type="submit" loading={busy} disabled={!path.trim()} icon={<FolderPlus size={14} />}>
              Add Root
            </Button>
          </form>

          <Switch
            size="sm"
            label="Allow reading sensitive files (.env / keys) in this root"
            checked={allowSensitive}
            onChange={(e) => setAllowSensitive(e.target.checked)}
          />

          {err && (
            <div>
              <Badge tone="danger">{err}</Badge>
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
                    <Badge tone="neutral">[{r.scope}]</Badge>
                  </td>
                  <td className="mono">{r.path}</td>
                  <td className="mono" style={{ color: "var(--muted)" }}>
                    {r.alt_path || "—"}
                  </td>
                  <td>
                    <Tooltip content="Click to toggle RW / RO">
                      <button
                        type="button"
                        onClick={() => toggleMode(r)}
                        style={{ border: "none", background: "transparent", padding: 0 }}
                      >
                        <Badge tone={r.mode === "rw" ? "success" : "warning"}>
                          {r.mode.toUpperCase()}
                        </Badge>
                      </button>
                    </Tooltip>
                  </td>
                  <td>
                    <Tooltip content="Remove root">
                      <Button
                        variant="destructive"
                        size="sm"
                        aria-label={`Remove ${r.name}`}
                        icon={<Trash2 size={13} />}
                        onClick={() => removeRoot(r.id)}
                      />
                    </Tooltip>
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
