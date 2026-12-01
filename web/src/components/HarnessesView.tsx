import React, { useEffect, useState } from "react";
import { ArrowRightLeft, Bot, Plus, RefreshCw, Send, Square } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { ActiveRun, HarnessProbe, HostInfo, LiveHarnessEvent, SessionSummary, TranscriptEvent } from "../types";
import { SessionThread } from "./SessionThread";
import { HandoffModal } from "./HandoffModal";

interface Props {
  rpc: HostRPCClient | null;
  hostInfo: HostInfo | null;
}

export const HarnessesView: React.FC<Props> = ({ rpc, hostInfo }) => {
  const [probes, setProbes] = useState<HarnessProbe[]>([]);
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [runs, setRuns] = useState<Record<string, ActiveRun>>({});
  const [filterHarness, setFilterHarness] = useState<string>("");

  const [selectedSession, setSelectedSession] = useState<SessionSummary | null>(null);
  const [selectedRunId, setSelectedRunId] = useState<string>("");
  const [transcript, setTranscript] = useState<TranscriptEvent[]>([]);
  const [loading, setLoading] = useState(false);

  // Composer state
  const [harness, setHarness] = useState("claude-code");
  const [scope, setScope] = useState(hostInfo?.scopes[0]?.name || "wsl");
  const [rootId, setRootId] = useState(hostInfo?.roots[0]?.id || "");
  const [model, setModel] = useState("");
  const [permMode, setPermMode] = useState("hitl");
  const [prompt, setPrompt] = useState("");
  const [err, setErr] = useState("");
  const [handoffOpen, setHandoffOpen] = useState(false);

  useEffect(() => {
    if (hostInfo?.scopes?.length && !hostInfo.scopes.some((s) => s.name === scope)) {
      setScope(hostInfo.scopes[0].name);
    }
    if (hostInfo?.roots?.length && !hostInfo.roots.some((r) => r.id === rootId)) {
      setRootId(hostInfo.roots[0].id);
    }
  }, [hostInfo]);

  const loadAll = async () => {
    if (!rpc) return;
    setLoading(true);
    try {
      const [pRes, sRes, rRes] = await Promise.all([
        rpc.call<{ harnesses: HarnessProbe[] }>("harness.probe", {}),
        rpc.call<{ sessions: SessionSummary[] }>("harness.sessions", { harness: filterHarness, limit: 50 }),
        rpc.call<{ runs: ActiveRun[] }>("harness.active_runs", {}),
      ]);
      setProbes(pRes.harnesses || []);
      setSessions(sRes.sessions || []);
      const rMap: Record<string, ActiveRun> = {};
      for (const r of rRes.runs || []) rMap[r.run_id] = r;
      setRuns(rMap);
    } catch (ex: any) {
      setErr(ex.message || "Failed to probe harnesses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [rpc, filterHarness]);

  useEffect(() => {
    if (!rpc) return;
    return rpc.onNotification((n) => {
      if (n.method === "harness.event") {
        const ev = n.params as LiveHarnessEvent;
        setRuns((prev) => {
          const cur = prev[ev.run_id] || {
            run_id: ev.run_id,
            harness: ev.harness,
            scope: ev.scope,
            session_id: ev.session_id,
            status: ev.status || "running",
            events: [],
            started_at: Math.floor(Date.now() / 1000),
          };
          const nextEvents = ev.event?.kind ? [...cur.events, ev.event] : cur.events;
          return {
            ...prev,
            [ev.run_id]: {
              ...cur,
              session_id: ev.session_id || cur.session_id,
              status: ev.status || cur.status,
              events: nextEvents,
            },
          };
        });
      }
    });
  }, [rpc]);

  const openSession = async (s: SessionSummary) => {
    if (!rpc) return;
    setSelectedRunId("");
    setSelectedSession(s);
    setHarness(s.harness);
    setScope(s.scope);
    setErr("");
    try {
      const res = await rpc.call<{ events: TranscriptEvent[] }>("harness.transcript", {
        harness: s.harness,
        scope: s.scope,
        session_id: s.id,
      });
      setTranscript(res.events || []);
    } catch (ex: any) {
      setTranscript([]);
      setErr(ex.message || "Failed to load transcript");
    }
  };

  const startNewRun = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rpc || !prompt.trim()) return;
    setErr("");
    try {
      const res = await rpc.call<{ run: ActiveRun }>("harness.run", {
        harness,
        scope,
        root_id: rootId,
        session_id: selectedSession?.harness === harness ? selectedSession.id : "",
        prompt: prompt.trim(),
        model: model.trim(),
        permission_mode: permMode,
      });
      setPrompt("");
      setRuns((prev) => ({ ...prev, [res.run.run_id]: res.run }));
      setSelectedRunId(res.run.run_id);
      setSelectedSession(null);
    } catch (ex: any) {
      setErr(ex.message || "Failed to launch harness run");
    }
  };

  const approveTool = async (approvalId: string, approved: boolean) => {
    if (!rpc) return;
    await rpc.call("harness.approve", { approval_id: approvalId, approved }).catch(() => {});
  };

  const cancelRun = async (runId: string) => {
    if (!rpc) return;
    await rpc.call("harness.cancel", { run_id: runId }).catch(() => {});
  };

  const activeRun = selectedRunId ? runs[selectedRunId] : null;
  const displayedEvents = activeRun ? activeRun.events : transcript;
  const activeRunList = Object.values(runs).sort((a, b) => b.started_at - a.started_at);

  return (
    <div className="workbench-split">
      {/* Left: Sessions + Active Parallel Runs */}
      <div className="tree-pane" style={{ width: 310, minWidth: 270 }}>
        <div className="tree-header">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Sessions</span>
            <div style={{ display: "flex", gap: 4 }}>
              <button
                className="btn"
                style={{ height: 26, fontSize: 11.5 }}
                onClick={() => {
                  setSelectedRunId("");
                  setSelectedSession(null);
                  setTranscript([]);
                }}
              >
                <Plus size={12} /> New
              </button>
              <button className="btn ghost icon-only" style={{ height: 26, width: 26 }} onClick={loadAll}>
                <RefreshCw size={12} />
              </button>
            </div>
          </div>

          <select
            className="select"
            value={filterHarness}
            onChange={(e) => setFilterHarness(e.target.value)}
            style={{ width: "100%", fontSize: 12 }}
          >
            <option value="">All Harnesses</option>
            {probes.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.installed ? `T${p.tier}` : "missing"})
              </option>
            ))}
          </select>
        </div>

        <div className="tree-scroll">
          {activeRunList.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", padding: "2px 6px" }}>
                Active &amp; Recent Runs ({activeRunList.length})
              </div>
              {activeRunList.map((r) => (
                <button
                  key={r.run_id}
                  className={`tree-row ${selectedRunId === r.run_id ? "active" : ""}`}
                  onClick={() => {
                    setSelectedRunId(r.run_id);
                    setSelectedSession(null);
                  }}
                  style={{ flexDirection: "column", alignItems: "flex-start", gap: 2, padding: "7px 8px" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 6, width: "100%" }}>
                    <span className={`status-dot ${r.status === "running" || r.status === "waiting_approval" ? "online" : ""}`} />
                    <span className="mono" style={{ fontSize: 11.5, fontWeight: 600 }}>
                      {r.harness}
                    </span>
                    <span className="chip mono" style={{ fontSize: 10, padding: "0 5px", marginLeft: "auto" }}>
                      {r.status}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%" }}>
                    {r.events[0]?.content || r.run_id}
                  </div>
                </button>
              ))}
            </div>
          )}

          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", padding: "2px 6px" }}>
            Discovered Sessions ({sessions.length})
          </div>
          {loading && sessions.length === 0 && (
            <div style={{ padding: 10, fontSize: 12, color: "var(--muted)" }}>Scanning host sessions...</div>
          )}
          {sessions.map((s) => {
            const isSel = !selectedRunId && selectedSession?.id === s.id && selectedSession?.harness === s.harness;
            return (
              <button
                key={`${s.harness}:${s.id}`}
                className={`tree-row ${isSel ? "active" : ""}`}
                onClick={() => openSession(s)}
                style={{ flexDirection: "column", alignItems: "flex-start", gap: 2, padding: "7px 8px" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, width: "100%" }}>
                  <span className="chip mono" style={{ fontSize: 10, padding: "0 5px" }}>
                    {s.harness}
                  </span>
                  <span className="chip mono" style={{ fontSize: 10, padding: "0 5px" }}>
                    {s.scope}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%" }}>
                  {s.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Thread + Composer + Handoff */}
      <div className="editor-pane">
        <div className="pane-toolbar">
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
            <Bot size={15} style={{ color: "var(--accent)" }} />
            <span style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {activeRun
                ? `${activeRun.harness} · ${activeRun.run_id}`
                : selectedSession
                  ? `${selectedSession.harness} · ${selectedSession.title}`
                  : "New Parallel Harness Session"}
            </span>
            {activeRun && <span className="chip accent mono">{activeRun.status}</span>}
          </div>

          <div style={{ display: "flex", gap: 6 }}>
            {activeRun && (activeRun.status === "running" || activeRun.status === "waiting_approval") && (
              <button className="btn danger" onClick={() => cancelRun(activeRun.run_id)}>
                <Square size={12} /> Stop
              </button>
            )}
            {(selectedSession || activeRun) && (
              <button className="btn" onClick={() => setHandoffOpen(true)}>
                <ArrowRightLeft size={13} /> Handoff
              </button>
            )}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
          {err && (
            <div className="chip err" style={{ marginBottom: 12 }}>
              {err}
            </div>
          )}
          {displayedEvents.length === 0 ? (
            <div style={{ maxWidth: 780, margin: "20px auto", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Installed Harnesses Across Host Scopes</div>
              <div className="card-grid">
                {probes.map((h) => (
                  <div key={h.id} className="card" style={{ padding: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span style={{ fontWeight: 600 }}>{h.name}</span>
                      <span className={`chip ${h.installed ? "rw" : ""} mono`}>
                        {h.running ? "Running" : h.installed ? `Tier ${h.tier}` : "Missing"}
                      </span>
                    </div>
                    <div className="scope-chips">
                      {h.scopes.map((sc, i) => (
                        <span key={i} className="chip mono" style={{ fontSize: 10.5 }}>
                          [{sc.scope}] {sc.session_count} sessions
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <SessionThread events={displayedEvents} onApprove={approveTool} />
          )}
        </div>

        {/* Composer */}
        <form
          onSubmit={startNewRun}
          style={{
            borderTop: "1px solid var(--line)",
            background: "var(--surface)",
            padding: "10px 16px",
          }}
        >
          <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
              <select className="select mono" value={harness} onChange={(e) => setHarness(e.target.value)} style={{ fontSize: 12 }}>
                {probes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <select className="select mono" value={scope} onChange={(e) => setScope(e.target.value)} style={{ fontSize: 12 }}>
                {(hostInfo?.scopes || []).map((s) => (
                  <option key={s.name} value={s.name}>
                    [{s.name}]
                  </option>
                ))}
              </select>
              <select className="select mono" value={rootId} onChange={(e) => setRootId(e.target.value)} style={{ fontSize: 12, maxWidth: 210 }}>
                {(hostInfo?.roots || []).map((r) => (
                  <option key={r.id} value={r.id}>
                    [{r.mode.toUpperCase()}] {r.name}
                  </option>
                ))}
              </select>
              <select className="select" value={permMode} onChange={(e) => setPermMode(e.target.value)} style={{ fontSize: 12 }}>
                <option value="hitl">HITL Approve</option>
                <option value="plan">Read-only Plan</option>
                <option value="auto">Auto</option>
              </select>
              <input
                className="input mono"
                placeholder="Model (optional)"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                style={{ width: 140, height: 30, fontSize: 12 }}
              />
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <textarea
                className="textarea"
                rows={2}
                placeholder={
                  selectedSession
                    ? `Continue ${selectedSession.harness} session ${selectedSession.id.slice(0, 8)}...`
                    : `Send instruction to ${harness} (runs in parallel)...`
                }
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    startNewRun(e);
                  }
                }}
                style={{ flex: 1, resize: "none" }}
              />
              <button className="btn primary" type="submit" disabled={!prompt.trim()} style={{ height: "auto", padding: "0 14px" }}>
                <Send size={14} /> Run
              </button>
            </div>
          </div>
        </form>
      </div>

      <HandoffModal
        open={handoffOpen}
        onClose={() => setHandoffOpen(false)}
        sourceHarness={activeRun?.harness || selectedSession?.harness || harness}
        sourceSessionId={activeRun?.session_id || selectedSession?.id || ""}
        sourceScope={activeRun?.scope || selectedSession?.scope || scope}
        harnesses={probes}
        scopes={hostInfo?.scopes || []}
        roots={hostInfo?.roots || []}
        defaultRootId={rootId}
        onSubmit={async (payload) => {
          if (!rpc) return;
          const res = await rpc.call<{ run: ActiveRun }>("harness.handoff", {
            source_harness: activeRun?.harness || selectedSession?.harness || harness,
            source_session_id: activeRun?.session_id || selectedSession?.id || "",
            source_scope: activeRun?.scope || selectedSession?.scope || scope,
            ...payload,
          });
          setRuns((prev) => ({ ...prev, [res.run.run_id]: res.run }));
          setSelectedRunId(res.run.run_id);
        }}
      />
    </div>
  );
};
