import React, { useEffect, useState } from "react";
import { Copy, Eye, KeyRound, Play, Plus, RefreshCw, RotateCcw, Trash2, Webhook, X } from "lucide-react";
import { apiFetch } from "../lib/rpc";
import type { HostInfo, HostSummary } from "../types";
import { SetupGuide, type SetupGroup } from "./ui/setup-guide-clean";

interface EntryField {
  name: string;
  label: string;
  type: "text" | "password" | "select" | "number" | "boolean" | "textarea";
  required?: boolean;
  secret?: boolean;
  default?: unknown;
  options?: string[];
  min?: number;
  max?: number;
  placeholder?: string;
  help?: string;
}

interface EntrySchema {
  name: string;
  label: string;
  description: string;
  supports_ws: boolean;
  fields: EntryField[];
}

interface EntryConnection {
  id: string;
  kind: string;
  name: string;
  enabled: boolean;
  host_id: string;
  root_id: string;
  scope: string;
  harness: string;
  model: string;
  config: Record<string, unknown>;
  webhook_url?: string;
  runs_per_hour: number;
}

interface Props {
  hosts: HostSummary[];
  activeHostId: string;
  hostInfo: HostInfo | null;
}

const FEISHU_SETUP_GROUPS: SetupGroup[] = [
  {
    id: "feishu-app",
    title: "1. Create a dedicated Feishu App (open.feishu.cn/app)",
    tasks: [
      { id: "new-app", label: "Create a separate Self-Built App for OpenReins (do not reuse High-Order's running App ID)" },
      { id: "bot-cap", label: "Enable Bot capability & add im:message permissions" },
    ],
  },
  {
    id: "feishu-ws",
    title: "2. Enable Outbound WebSocket Long Connection",
    tasks: [
      { id: "ws-events", label: "In Events & Callbacks, switch both Event & Callback mode to Long Connection (长连接)" },
      { id: "ws-subs", label: "Subscribe to im.message.receive_v1 & card.action.trigger, then publish a version" },
    ],
  },
  {
    id: "feishu-bind",
    title: "3. Connect & Enable in OpenReins",
    tasks: [
      { id: "fill-creds", label: "Paste App ID (cli_...) + App Secret below; leave optional fields blank to start" },
      { id: "toggle-on", label: "Click Create Connection, then click Disabled -> Enabled in the table below" },
    ],
  },
];

export const EntryPointsView: React.FC<Props> = ({ hosts, activeHostId, hostInfo }) => {
  const [schemas, setSchemas] = useState<EntrySchema[]>([]);
  const [entries, setEntries] = useState<EntryConnection[]>([]);
  const [selectedKind, setSelectedKind] = useState("feishu");
  const [name, setName] = useState("");
  const [hostId, setHostId] = useState(activeHostId || hosts[0]?.id || "");
  const [rootId, setRootId] = useState(hostInfo?.roots[0]?.id || "");
  const [scope, setScope] = useState(hostInfo?.scopes[0]?.name || "wsl");
  const [harness, setHarness] = useState("antigravity");
  const [configDraft, setConfigDraft] = useState<Record<string, unknown>>({});

  const [oneTimeSecret, setOneTimeSecret] = useState<string>("");
  const [createdNote, setCreatedNote] = useState<string>("");
  const [inspectEntry, setInspectEntry] = useState<EntryConnection | null>(null);
  const [triggers, setTriggers] = useState<any[]>([]);
  const [deliveries, setDeliveries] = useState<any[]>([]);
  const [simText, setSimText] = useState("/reins #1 summarize git changes");
  const [simResult, setSimResult] = useState<any>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!hostId && (activeHostId || hosts[0]?.id)) {
      setHostId(activeHostId || hosts[0].id);
    }
  }, [activeHostId, hosts]);

  const loadAll = async () => {
    try {
      const [sRes, eRes] = await Promise.all([
        apiFetch<{ schemas: EntrySchema[] }>("/api/entries/schemas"),
        apiFetch<{ entries: EntryConnection[] }>("/api/entries"),
      ]);
      setSchemas(sRes.schemas || []);
      setEntries(eRes.entries || []);
    } catch (ex: any) {
      setErr(ex.message || "Failed to load entry points");
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const currentSchema = schemas.find((s) => s.name === selectedKind) || schemas[0];

  useEffect(() => {
    if (!currentSchema) return;
    const defaults: Record<string, unknown> = {};
    for (const f of currentSchema.fields) {
      if (f.default !== undefined) defaults[f.name] = f.default;
    }
    setConfigDraft(defaults);
  }, [currentSchema?.name]);

  const createEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !hostId) return;
    setErr("");
    try {
      const res = await apiFetch<{ entry: EntryConnection; secret: string }>("/api/entries", {
        method: "POST",
        body: JSON.stringify({
          kind: selectedKind,
          name: name.trim(),
          host_id: hostId,
          root_id: rootId,
          scope,
          harness,
          config: configDraft,
        }),
      });
      setName("");
      if (selectedKind === "webhook") {
        setOneTimeSecret(res.secret);
        setCreatedNote("");
      } else if (selectedKind === "feishu") {
        setCreatedNote("Feishu connection created (Disabled). Click Disabled -> Enabled in the table below to start the host WebSocket.");
      } else {
        setCreatedNote("Connection created (Disabled). Enable it below when ready.");
      }
      await loadAll();
    } catch (ex: any) {
      setErr(ex.message || "Failed to create entry");
    }
  };

  const toggleEnabled = async (c: EntryConnection) => {
    await apiFetch(`/api/entries/${c.id}`, {
      method: "PATCH",
      body: JSON.stringify({ enabled: !c.enabled }),
    });
    await loadAll();
  };

  const rotateSecret = async (id: string) => {
    const res = await apiFetch<{ secret: string }>(`/api/entries/${id}/rotate-secret`, { method: "POST" });
    setOneTimeSecret(res.secret);
  };

  const deleteEntry = async (id: string) => {
    await apiFetch(`/api/entries/${id}`, { method: "DELETE" });
    if (inspectEntry?.id === id) setInspectEntry(null);
    await loadAll();
  };

  const openInspector = async (c: EntryConnection) => {
    setInspectEntry(c);
    setSimResult(null);
    const res = await apiFetch<{ triggers: any[]; deliveries: any[] }>(`/api/entries/${c.id}/triggers`);
    setTriggers(res.triggers || []);
    setDeliveries(res.deliveries || []);
  };

  const runSimulate = async () => {
    if (!inspectEntry) return;
    const res = await apiFetch(`/api/entries/${inspectEntry.id}/simulate`, {
      method: "POST",
      body: JSON.stringify({ text: simText }),
    });
    setSimResult(res);
  };

  const replayDelivery = async (entryId: string, dlvId: string) => {
    await apiFetch(`/api/entries/${entryId}/deliveries/${dlvId}/replay`, { method: "POST" });
    if (inspectEntry) await openInspector(inspectEntry);
  };

  return (
    <div className="page-scroll">
      <div className="page-container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 17 }}>Configurable Entry Points</h2>
            <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
              Schema-driven external triggers (Feishu Card 2.0 WebSocket/Webhook, CI Webhooks, Telegram, Slack)
            </div>
          </div>
          <button className="btn" onClick={loadAll}>
            <RefreshCw size={13} /> Refresh
          </button>
        </div>

        {err && <div className="chip err">{err}</div>}
        {createdNote && <div className="chip rw">{createdNote}</div>}

        {/* Create Connection from Schema */}
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
            <Plus size={15} style={{ color: "var(--accent)" }} />
            New Entry Point Connection (created disabled by default)
          </div>

          <form onSubmit={createEntry} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              <div>
                <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>Provider Kind</label>
                <select className="select" style={{ width: "100%" }} value={selectedKind} onChange={(e) => setSelectedKind(e.target.value)}>
                  {schemas.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>Connection Name</label>
                <input
                  className="input"
                  style={{ width: "100%" }}
                  placeholder="e.g. Lab Feishu Console"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>Target Workstation</label>
                <select className="select" style={{ width: "100%" }} value={hostId} onChange={(e) => setHostId(e.target.value)}>
                  {hosts.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.online ? "online" : "offline"})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              <div>
                <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>Default Root</label>
                <select className="select mono" style={{ width: "100%" }} value={rootId} onChange={(e) => setRootId(e.target.value)}>
                  <option value="">(First host root)</option>
                  {(hostInfo?.roots || []).map((r) => (
                    <option key={r.id} value={r.id}>
                      [{r.mode.toUpperCase()}] {r.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>Default Scope</label>
                <select className="select mono" style={{ width: "100%" }} value={scope} onChange={(e) => setScope(e.target.value)}>
                  {(hostInfo?.scopes || [{ name: "wsl" }]).map((s) => (
                    <option key={s.name} value={s.name}>
                      [{s.name}]
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11.5, color: "var(--muted)", display: "block", marginBottom: 4 }}>Default Harness</label>
                <select className="select mono" style={{ width: "100%" }} value={harness} onChange={(e) => setHarness(e.target.value)}>
                  <option value="antigravity">Antigravity</option>
                  <option value="claude-code">Claude Code</option>
                  <option value="codex">OpenAI Codex</option>
                  <option value="dsh">DeepSeek Harness</option>
                  <option value="opencode">OpenCode</option>
                  <option value="codebuddy">WorkBuddy</option>
                </select>
              </div>
            </div>

            {currentSchema && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10, paddingTop: 6, borderTop: "1px solid var(--line)" }}>
                {currentSchema.fields
                  .filter((f) => !(selectedKind === "feishu" && f.name === "verification_token" && configDraft.channel_mode !== "webhook"))
                  .map((f) => (
                  <div key={f.name}>
                    <label style={{ fontSize: 11.5, color: "var(--text-2)", display: "block", marginBottom: 4 }}>
                      {f.label} {f.required ? "*" : ""}
                    </label>
                    {f.type === "select" ? (
                      <select
                        className="select"
                        style={{ width: "100%" }}
                        value={String(configDraft[f.name] ?? f.default ?? "")}
                        onChange={(e) => setConfigDraft((p) => ({ ...p, [f.name]: e.target.value }))}
                      >
                        {(f.options || []).map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    ) : f.type === "textarea" ? (
                      <textarea
                        className="textarea"
                        rows={2}
                        style={{ width: "100%" }}
                        placeholder={f.placeholder}
                        value={String(configDraft[f.name] ?? "")}
                        onChange={(e) => setConfigDraft((p) => ({ ...p, [f.name]: e.target.value }))}
                      />
                    ) : (
                      <input
                        className="input"
                        style={{ width: "100%" }}
                        type={f.type === "password" ? "password" : f.type === "number" ? "number" : "text"}
                        placeholder={f.placeholder}
                        value={String(configDraft[f.name] ?? "")}
                        onChange={(e) =>
                          setConfigDraft((p) => ({
                            ...p,
                            [f.name]: f.type === "number" ? Number(e.target.value) : e.target.value,
                          }))
                        }
                      />
                    )}
                    {f.help && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{f.help}</div>}
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button className="btn primary" type="submit" disabled={!name.trim() || !hostId}>
                Create Connection
              </button>
            </div>
          </form>
        </div>

        {selectedKind === "feishu" && (
          <SetupGuide
            title="Feishu Bot Setup Guide (WebSocket Recommended)"
            groups={FEISHU_SETUP_GROUPS}
          />
        )}

        {/* Connections Table */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, marginBottom: 10 }}>
            <Webhook size={16} style={{ color: "var(--accent)" }} />
            Configured Connections ({entries.length})
          </div>
          {entries.length === 0 ? (
            <div style={{ color: "var(--muted)", fontSize: 12.5 }}>No entry points created yet.</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Kind</th>
                  <th>Route</th>
                  <th>Webhook URL</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 550 }}>{c.name}</td>
                    <td>
                      <span className="chip mono">{c.kind}</span>
                    </td>
                    <td className="mono" style={{ fontSize: 11.5 }}>
                      {c.harness || "antigravity"} · [{c.scope || "wsl"}]
                    </td>
                    <td className="mono" style={{ fontSize: 11, color: "var(--muted)", maxWidth: 260, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {c.kind === "feishu" && c.config?.channel_mode !== "webhook"
                        ? "WebSocket Outbound (no webhook needed)"
                        : c.webhook_url}
                    </td>
                    <td>
                      <button
                        className={`chip ${c.enabled ? "rw" : ""}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => toggleEnabled(c)}
                      >
                        {c.enabled ? "Enabled" : "Disabled"}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button className="btn icon-only" title="Inspect & Simulate" onClick={() => openInspector(c)}>
                          <Eye size={13} />
                        </button>
                        {c.kind !== "feishu" && (
                          <button className="btn icon-only" title="Rotate Webhook Bearer Secret" onClick={() => rotateSecret(c.id)}>
                            <KeyRound size={13} />
                          </button>
                        )}
                        <button className="btn danger icon-only" title="Delete" onClick={() => deleteEntry(c.id)}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Inspector & Card 2.0 Simulation */}
        {inspectEntry && (
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 600 }}>
                Inspector · {inspectEntry.name} ({inspectEntry.kind})
              </div>
              <button className="btn ghost icon-only" onClick={() => setInspectEntry(null)}>
                <X size={15} />
              </button>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <input className="input mono" style={{ flex: 1 }} value={simText} onChange={(e) => setSimText(e.target.value)} />
              <button className="btn primary" onClick={runSimulate}>
                <Play size={13} /> Simulate &amp; Preview Card 2.0
              </button>
            </div>

            {simResult && (
              <pre className="mono" style={{ margin: 0, padding: 10, borderRadius: 8, background: "var(--page)", border: "1px solid var(--line)", fontSize: 11.5, overflow: "auto", maxHeight: 240 }}>
                {JSON.stringify(simResult, null, 2)}
              </pre>
            )}

            <div style={{ fontSize: 12, fontWeight: 600 }}>Recent Triggers ({triggers.length}) &amp; Deliveries ({deliveries.length})</div>
            {triggers.length === 0 ? (
              <div style={{ fontSize: 12, color: "var(--muted)" }}>No triggers recorded yet.</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Trigger</th>
                    <th>State</th>
                    <th>Source</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {triggers.map((t) => (
                    <tr key={t.id}>
                      <td className="mono">{t.id}</td>
                      <td>
                        <span className="chip mono">{t.state}</span>
                      </td>
                      <td className="mono">{t.source_ref}</td>
                      <td style={{ color: "var(--muted)" }}>{t.reason || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {deliveries.length > 0 && (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Delivery</th>
                    <th>Phase</th>
                    <th>State</th>
                    <th>Replay</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveries.map((d) => (
                    <tr key={d.id}>
                      <td className="mono">{d.id}</td>
                      <td className="mono">{d.phase}</td>
                      <td>
                        <span className="chip mono">{d.state}</span>
                      </td>
                      <td>
                        <button className="btn" style={{ height: 24 }} onClick={() => replayDelivery(inspectEntry.id, d.id)}>
                          <RotateCcw size={11} /> Replay
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      {oneTimeSecret && (
        <div className="modal-backdrop" onClick={() => setOneTimeSecret("")}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ fontWeight: 650, fontSize: 15 }}>One-Time Webhook Bearer Secret</div>
            <div style={{ fontSize: 12.5, color: "var(--text-2)" }}>
              Copy this secret now. For security, it will never be shown again.
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input className="input mono" readOnly value={oneTimeSecret} style={{ flex: 1 }} />
              <button
                className="btn primary"
                onClick={() => navigator.clipboard?.writeText(oneTimeSecret)}
              >
                <Copy size={13} /> Copy
              </button>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button className="btn" onClick={() => setOneTimeSecret("")}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
