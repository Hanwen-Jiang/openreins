import React, { useEffect, useState } from "react";
import { Copy, Eye, KeyRound, Play, Plus, RefreshCw, RotateCcw, Trash2, Webhook, X } from "lucide-react";
import { apiFetch } from "../lib/rpc";
import type { HostInfo, HostSummary } from "../types";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { CodeBlock } from "./ui/code-block-clean";
import { Dialog } from "./ui/dialog-clean";
import { EmptyState } from "./ui/empty-state-clean";
import { Select } from "./ui/select-clean";
import { SetupGuide, type SetupGroup } from "./ui/setup-guide-clean";
import { Switch } from "./ui/switch-clean";
import { Tooltip } from "./ui/tooltip-clean";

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
      { id: "new-app", label: "Create a separate Self-Built App for OpenReins (avoid sharing an App ID already bridged elsewhere)" },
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
      { id: "toggle-on", label: "Click Create Connection, then flip the status switch to Enabled in Configured Connections" },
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
  const [simText, setSimText] = useState("/reins help");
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
        setCreatedNote("Feishu connection created (Disabled). Enable its switch in the table below to start the outbound WebSocket.");
      } else {
        setCreatedNote("Connection created (Disabled). Enable it below when ready.");
      }
      await loadAll();
    } catch (ex: any) {
      setErr(ex.message || "Failed to create entry");
    }
  };

  const toggleEnabled = async (c: EntryConnection, next: boolean) => {
    await apiFetch(`/api/entries/${c.id}`, {
      method: "PATCH",
      body: JSON.stringify({ enabled: next }),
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
          <Button variant="secondary" size="sm" icon={<RefreshCw size={13} />} onClick={loadAll}>
            Refresh
          </Button>
        </div>

        {err && <Badge tone="danger">{err}</Badge>}
        {createdNote && <Badge tone="success">{createdNote}</Badge>}

        {/* Create Connection from Schema */}
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
            <Plus size={15} style={{ color: "var(--accent)" }} />
            New Entry Point Connection
          </div>

          <form onSubmit={createEntry} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              <Select
                label="Provider Kind"
                options={schemas.map((s) => ({ value: s.name, label: s.label }))}
                value={selectedKind}
                onChange={(v) => setSelectedKind(v)}
              />
              <div>
                <label style={{ fontSize: 12, color: "var(--text-2)", display: "block", marginBottom: 4 }}>
                  Connection Name
                </label>
                <input
                  className="input"
                  style={{ width: "100%" }}
                  placeholder="e.g. Lab Feishu Console"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <Select
                label="Target Workstation"
                options={hosts.map((h) => ({
                  value: h.id,
                  label: h.name,
                  description: h.online ? "Online" : "Offline",
                }))}
                value={hostId}
                onChange={(v) => setHostId(v)}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              <Select
                label="Default Root"
                options={[
                  { value: "", label: "(First host root)" },
                  ...(hostInfo?.roots || []).map((r) => ({
                    value: r.id,
                    label: `[${r.mode.toUpperCase()}] ${r.name}`,
                    description: r.path,
                  })),
                ]}
                value={rootId}
                onChange={(v) => setRootId(v)}
              />
              <Select
                label="Default Scope"
                options={(hostInfo?.scopes || [{ name: "wsl", display_name: "WSL" }]).map((s) => ({
                  value: s.name,
                  label: `[${s.name}]`,
                }))}
                value={scope}
                onChange={(v) => setScope(v)}
              />
              <Select
                label="Default Harness"
                options={[
                  { value: "antigravity", label: "Antigravity" },
                  { value: "claude-code", label: "Claude Code" },
                  { value: "codex", label: "OpenAI Codex" },
                  { value: "dsh", label: "DeepSeek Harness" },
                  { value: "opencode", label: "OpenCode" },
                  { value: "codebuddy", label: "WorkBuddy" },
                ]}
                value={harness}
                onChange={(v) => setHarness(v)}
              />
            </div>

            {currentSchema && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 12, paddingTop: 10, borderTop: "1px solid var(--line)" }}>
                {currentSchema.fields
                  .filter((f) => !(selectedKind === "feishu" && f.name === "verification_token" && configDraft.channel_mode !== "webhook"))
                  .map((f) => (
                    <div key={f.name}>
                      {f.type === "select" ? (
                        <Select
                          label={`${f.label}${f.required ? " *" : ""}`}
                          hint={f.help}
                          options={(f.options || []).map((o) => ({ value: o, label: o }))}
                          value={String(configDraft[f.name] ?? f.default ?? "")}
                          onChange={(val) => setConfigDraft((p) => ({ ...p, [f.name]: val }))}
                        />
                      ) : (
                        <>
                          <label style={{ fontSize: 12, color: "var(--text-2)", display: "block", marginBottom: 4 }}>
                            {f.label} {f.required ? "*" : ""}
                          </label>
                          {f.type === "textarea" ? (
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
                          {f.help && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 3 }}>{f.help}</div>}
                        </>
                      )}
                    </div>
                  ))}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Button variant="primary" type="submit" disabled={!name.trim() || !hostId}>
                Create Connection
              </Button>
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
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, marginBottom: 12 }}>
            <Webhook size={16} style={{ color: "var(--accent)" }} />
            Configured Connections
            <Badge count={entries.length} tone="neutral" />
          </div>
          {entries.length === 0 ? (
            <EmptyState
              bare
              title="No entry points created yet"
              text="Add a Feishu bot or Webhook trigger above to dispatch tasks remotely."
            />
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Kind</th>
                  <th>Route</th>
                  <th>Transport / Endpoint</th>
                  <th>Enabled</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 550 }}>{c.name}</td>
                    <td>
                      <Badge tone="neutral">{c.kind}</Badge>
                    </td>
                    <td className="mono" style={{ fontSize: 11.5 }}>
                      {c.harness || "antigravity"} · [{c.scope || "wsl"}]
                    </td>
                    <td
                      className="mono"
                      style={{
                        fontSize: 11.5,
                        color: "var(--muted)",
                        maxWidth: 260,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {c.kind === "feishu" && c.config?.channel_mode !== "webhook"
                        ? "WebSocket Outbound"
                        : c.webhook_url}
                    </td>
                    <td>
                      <Switch
                        size="sm"
                        aria-label={`Toggle ${c.name}`}
                        checked={c.enabled}
                        onChange={(e) => toggleEnabled(c, e.target.checked)}
                      />
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <Tooltip content="Inspect & Simulate">
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={`Inspect ${c.name}`}
                            icon={<Eye size={13} />}
                            onClick={() => openInspector(c)}
                          />
                        </Tooltip>
                        {c.kind !== "feishu" && (
                          <Tooltip content="Rotate Webhook Bearer Secret">
                            <Button
                              variant="ghost"
                              size="sm"
                              aria-label={`Rotate secret for ${c.name}`}
                              icon={<KeyRound size={13} />}
                              onClick={() => rotateSecret(c.id)}
                            />
                          </Tooltip>
                        )}
                        <Tooltip content="Delete connection">
                          <Button
                            variant="destructive"
                            size="sm"
                            aria-label={`Delete ${c.name}`}
                            icon={<Trash2 size={13} />}
                            onClick={() => deleteEntry(c.id)}
                          />
                        </Tooltip>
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
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
                Inspector · {inspectEntry.name}
                <Badge tone="neutral">{inspectEntry.kind}</Badge>
              </div>
              <Button variant="ghost" size="sm" aria-label="Close inspector" icon={<X size={15} />} onClick={() => setInspectEntry(null)} />
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <input className="input mono" style={{ flex: 1 }} value={simText} onChange={(e) => setSimText(e.target.value)} />
              <Button variant="primary" size="sm" icon={<Play size={13} />} onClick={runSimulate}>
                Simulate &amp; Preview Card 2.0
              </Button>
            </div>

            {simResult && (
              <CodeBlock
                language="json"
                filename="Simulated Dispatch & Card 2.0 Payload"
                code={JSON.stringify(simResult, null, 2)}
                maxHeight={260}
              />
            )}

            <div style={{ fontSize: 12, fontWeight: 600 }}>
              Recent Triggers ({triggers.length}) &amp; Deliveries ({deliveries.length})
            </div>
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
                        <Badge tone="neutral">{t.state}</Badge>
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
                        <Badge tone="neutral">{d.state}</Badge>
                      </td>
                      <td>
                        <Button variant="secondary" size="sm" icon={<RotateCcw size={11} />} onClick={() => replayDelivery(inspectEntry.id, d.id)}>
                          Replay
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(oneTimeSecret)}
        onOpenChange={(next) => {
          if (!next) setOneTimeSecret("");
        }}
        title="One-Time Webhook Bearer Secret"
        description="Copy this secret now. For security, it will never be shown again."
        footer={
          <Button variant="primary" onClick={() => setOneTimeSecret("")}>
            Done
          </Button>
        }
      >
        <div style={{ display: "flex", gap: 8 }}>
          <input className="input mono" readOnly value={oneTimeSecret} style={{ flex: 1 }} />
          <Button
            variant="secondary"
            icon={<Copy size={13} />}
            onClick={() => navigator.clipboard?.writeText(oneTimeSecret)}
          >
            Copy
          </Button>
        </div>
      </Dialog>
    </div>
  );
};
