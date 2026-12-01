import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRightLeft,
  Bot,
  ChevronDown,
  ChevronRight,
  FolderGit2,
  Plus,
  RefreshCw,
  Search,
  Send,
  Square,
} from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type {
  ActiveRun,
  HarnessProbe,
  HostInfo,
  LiveHarnessEvent,
  SessionSummary,
  TranscriptEvent,
  WorkspaceRoot,
} from "../types";
import { SessionThread } from "./SessionThread";
import { HandoffModal } from "./HandoffModal";
import { ModelPicker, type ModelEffort, type PickerModel } from "./ui/model-picker-clean";
import { SegmentedControl } from "./ui/segmented-control-clean";
import { Skeleton } from "./ui/shimmer-loader";

interface Props {
  rpc: HostRPCClient | null;
  hostInfo: HostInfo | null;
}

const HARNESS_LABELS: Record<string, string> = {
  antigravity: "Antigravity",
  "claude-code": "Claude Code",
  codex: "OpenAI Codex",
  dsh: "DeepSeek Harness",
  opencode: "OpenCode",
  codebuddy: "WorkBuddy",
  trae: "Trae",
  qoder: "Qoder",
};

const HARNESS_ORDER = ["antigravity", "claude-code", "codex", "dsh", "codebuddy", "opencode", "trae", "qoder"];

const HARNESS_MODELS: Record<string, PickerModel[]> = {
  antigravity: [
    { id: "pro", name: "Pro", description: "Deep reasoning & code", speed: 3, quality: 5, cost: 4, latencyMs: 1500 },
    { id: "flash", name: "Flash", description: "Fast everyday work", speed: 5, quality: 4, cost: 2, latencyMs: 650 },
    { id: "flash_lite", name: "Flash Lite", description: "Quick checks", speed: 5, quality: 3, cost: 1, latencyMs: 320 },
  ],
  "claude-code": [
    { id: "", name: "Auto", description: "Default profile model" },
    { id: "claude-opus-4-6", name: "Claude Opus 4.6", description: "Hardest architecture", speed: 2, quality: 5, cost: 5, latencyMs: 2100, pricePerM: 25 },
    { id: "claude-sonnet-4-6", name: "Claude Sonnet 4.6", description: "Balanced coding", speed: 4, quality: 4, cost: 3, latencyMs: 900, pricePerM: 15 },
    { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", description: "Fast & light", speed: 5, quality: 3, cost: 1, latencyMs: 400, pricePerM: 4 },
  ],
  codex: [
    { id: "", name: "Auto", description: "Default Codex profile" },
    { id: "gpt-5.3-codex", name: "GPT-5.3 Codex", description: "Flagship coding agent", speed: 3, quality: 5, cost: 4, latencyMs: 1400, pricePerM: 14 },
    { id: "o3", name: "o3", description: "Deep reasoning", speed: 2, quality: 5, cost: 5, latencyMs: 2300, pricePerM: 20 },
    { id: "o4-mini", name: "o4-mini", description: "Fast reasoning", speed: 5, quality: 4, cost: 2, latencyMs: 600, pricePerM: 4.4 },
  ],
  dsh: [
    { id: "", name: "Auto", description: "Default runtime model" },
    { id: "deepseek-reasoner", name: "DeepSeek Reasoner", description: "Deep thinking", speed: 3, quality: 5, cost: 2, latencyMs: 1500, pricePerM: 2.2 },
    { id: "deepseek-chat", name: "DeepSeek Chat", description: "Fast daily coding", speed: 5, quality: 4, cost: 1, latencyMs: 550, pricePerM: 1.1 },
  ],
  opencode: [
    { id: "", name: "Auto", description: "Configured provider" },
    { id: "anthropic/claude-sonnet-4-6", name: "Sonnet 4.6", description: "Balanced coding", speed: 4, quality: 4, cost: 3 },
    { id: "openai/gpt-5.3-codex", name: "GPT-5.3 Codex", description: "Code agent", speed: 3, quality: 5, cost: 4 },
  ],
};

const FALLBACK_MODELS: PickerModel[] = [{ id: "", name: "Auto", description: "Default harness model" }];

interface WorkspaceGroup {
  key: string;
  label: string;
  hint: string;
  rawCwd: string;
  sessions: SessionSummary[];
  latestAt: number;
}

interface HarnessGroup {
  id: string;
  label: string;
  total: number;
  running: boolean;
  workspaces: WorkspaceGroup[];
}

export const HarnessesView: React.FC<Props> = ({ rpc, hostInfo }) => {
  const [probes, setProbes] = useState<HarnessProbe[]>([]);
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [runs, setRuns] = useState<Record<string, ActiveRun>>({});

  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [probesLoading, setProbesLoading] = useState(false);
  const [transcriptLoading, setTranscriptLoading] = useState(false);

  const [query, setQuery] = useState("");
  const [scopeFilter, setScopeFilter] = useState<"all" | "wsl" | "windows">("all");
  const [collapsedHarnesses, setCollapsedHarnesses] = useState<Record<string, boolean>>({});
  const [expandedWorkspaces, setExpandedWorkspaces] = useState<Record<string, boolean>>({});

  const [selectedSession, setSelectedSession] = useState<SessionSummary | null>(null);
  const [selectedRunId, setSelectedRunId] = useState<string>("");
  const [transcript, setTranscript] = useState<TranscriptEvent[]>([]);

  // Composer state
  const [harness, setHarness] = useState("antigravity");
  const [scope, setScope] = useState(hostInfo?.scopes[0]?.name || "wsl");
  const [rootId, setRootId] = useState(hostInfo?.roots[0]?.id || "");
  const [model, setModel] = useState("pro");
  const [thinking, setThinking] = useState(false);
  const [effort, setEffort] = useState<ModelEffort>("medium");
  const [permMode, setPermMode] = useState<"hitl" | "plan" | "auto">("hitl");
  const [prompt, setPrompt] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");
  const [handoffOpen, setHandoffOpen] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (hostInfo?.scopes?.length && !hostInfo.scopes.some((s) => s.name === scope)) {
      setScope(hostInfo.scopes[0].name);
    }
    if (hostInfo?.roots?.length && !hostInfo.roots.some((r) => r.id === rootId)) {
      setRootId(hostInfo.roots[0].id);
    }
  }, [hostInfo]);

  const loadAll = async (forceProbeRefresh = false) => {
    if (!rpc) return;
    setSessionsLoading(true);
    setProbesLoading(true);

    rpc
      .call<{ sessions: SessionSummary[] }>("harness.sessions", { limit: 120 })
      .then((sRes) => setSessions(sRes.sessions || []))
      .catch((ex: any) => setErr(ex.message || "Failed to list sessions"))
      .finally(() => setSessionsLoading(false));

    rpc
      .call<{ runs: ActiveRun[] }>("harness.active_runs", {})
      .then((rRes) => {
        const rMap: Record<string, ActiveRun> = {};
        for (const r of rRes.runs || []) rMap[r.run_id] = r;
        setRuns(rMap);
      })
      .catch(() => {});

    rpc
      .call<{ harnesses: HarnessProbe[] }>("harness.probe", { refresh: forceProbeRefresh })
      .then((pRes) => setProbes(pRes.harnesses || []))
      .catch(() => {})
      .finally(() => setProbesLoading(false));
  };

  useEffect(() => {
    loadAll(false);
  }, [rpc]);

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

  const changeHarness = (nextH: string) => {
    setHarness(nextH);
    const list = HARNESS_MODELS[nextH] || FALLBACK_MODELS;
    if (!list.some((m) => m.id === model)) {
      setModel(list[0]?.id ?? "");
    }
  };

  const openSession = async (s: SessionSummary) => {
    if (!rpc) return;
    setSelectedRunId("");
    setSelectedSession(s);
    changeHarness(s.harness);
    if (s.scope) setScope(s.scope);
    const matchedRoot = matchRootForCWD(s.cwd, hostInfo?.roots || []);
    if (matchedRoot) setRootId(matchedRoot.id);
    setErr("");
    setTranscript([]);
    setTranscriptLoading(true);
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
    } finally {
      setTranscriptLoading(false);
    }
  };

  const startNewInWorkspace = (hId: string, wsRawCwd: string, sampleScope: string) => {
    setSelectedRunId("");
    setSelectedSession(null);
    setTranscript([]);
    changeHarness(hId);
    if (sampleScope) setScope(sampleScope);
    const matchedRoot = matchRootForCWD(wsRawCwd, hostInfo?.roots || []);
    if (matchedRoot) setRootId(matchedRoot.id);
    window.setTimeout(() => textareaRef.current?.focus(), 0);
  };

  const startNewRun = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rpc || !prompt.trim() || submitting) return;
    setErr("");
    setSubmitting(true);
    try {
      let chosenModel = model.trim();
      if (harness === "claude-code" && thinking && !chosenModel) {
        chosenModel = "claude-sonnet-4-6";
      }
      const res = await rpc.call<{ run: ActiveRun }>("harness.run", {
        harness,
        scope,
        root_id: rootId,
        session_id: selectedSession?.harness === harness ? selectedSession.id : "",
        prompt: prompt.trim(),
        model: chosenModel,
        permission_mode: permMode,
      });
      setPrompt("");
      setRuns((prev) => ({ ...prev, [res.run.run_id]: res.run }));
      setSelectedRunId(res.run.run_id);
      setSelectedSession(null);
    } catch (ex: any) {
      setErr(ex.message || "Failed to launch harness run");
    } finally {
      setSubmitting(false);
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
  const isActiveRunning = activeRun ? activeRun.status === "running" || activeRun.status === "waiting_approval" : false;
  const activeRunList = Object.values(runs).sort((a, b) => b.started_at - a.started_at);

  // Scope counts before filtering by scope
  const qLower = query.trim().toLowerCase();
  const queryFiltered = useMemo(() => {
    if (!qLower) return sessions;
    return sessions.filter((s) => {
      const ws = normalizeWorkspace(s.cwd);
      return (
        s.title.toLowerCase().includes(qLower) ||
        s.harness.toLowerCase().includes(qLower) ||
        ws.label.toLowerCase().includes(qLower) ||
        ws.hint.toLowerCase().includes(qLower)
      );
    });
  }, [sessions, qLower]);

  const wslCount = useMemo(() => queryFiltered.filter((s) => s.scope !== "windows").length, [queryFiltered]);
  const winCount = useMemo(() => queryFiltered.filter((s) => s.scope === "windows").length, [queryFiltered]);

  const treeGroups = useMemo<HarnessGroup[]>(() => {
    const filtered = queryFiltered.filter((s) => {
      if (scopeFilter === "wsl") return s.scope !== "windows";
      if (scopeFilter === "windows") return s.scope === "windows";
      return true;
    });

    const byHarness = new Map<string, SessionSummary[]>();
    for (const s of filtered) {
      const list = byHarness.get(s.harness) || [];
      list.push(s);
      byHarness.set(s.harness, list);
    }

    const keys = Array.from(byHarness.keys()).sort((a, b) => {
      const ia = HARNESS_ORDER.indexOf(a);
      const ib = HARNESS_ORDER.indexOf(b);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0) return -1;
      if (ib >= 0) return 1;
      return a.localeCompare(b);
    });

    return keys.map((hId) => {
      const hSessions = byHarness.get(hId) || [];
      const wsMap = new Map<string, WorkspaceGroup>();
      for (const s of hSessions) {
        const norm = normalizeWorkspace(s.cwd);
        const cur = wsMap.get(norm.key);
        if (cur) {
          cur.sessions.push(s);
          if (s.updated_at > cur.latestAt) cur.latestAt = s.updated_at;
        } else {
          wsMap.set(norm.key, {
            key: norm.key,
            label: norm.label,
            hint: norm.hint,
            rawCwd: s.cwd || "",
            sessions: [s],
            latestAt: s.updated_at,
          });
        }
      }
      const workspaces = Array.from(wsMap.values()).sort((a, b) => {
        if (a.key === "__general__") return 1;
        if (b.key === "__general__") return -1;
        return b.latestAt - a.latestAt;
      });
      for (const w of workspaces) {
        w.sessions.sort((a, b) => b.updated_at - a.updated_at);
      }
      const probe = probes.find((p) => p.id === hId);
      return {
        id: hId,
        label: HARNESS_LABELS[hId] || probe?.name || hId,
        total: hSessions.length,
        running: !!probe?.running || hSessions.some((s) => s.status === "running"),
        workspaces,
      };
    });
  }, [queryFiltered, scopeFilter, probes]);

  const currentModels = HARNESS_MODELS[harness] || FALLBACK_MODELS;
  const activeRootObj = (hostInfo?.roots || []).find((r) => r.id === rootId);
  const selectedWs = selectedSession ? normalizeWorkspace(selectedSession.cwd) : null;

  return (
    <div className="workbench-split">
      {/* Left: 3-Level Harness > Workspace > Conversation Tree */}
      <div className="tree-pane" style={{ width: 344, minWidth: 280 }}>
        <div className="tree-header">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontWeight: 650, fontSize: 13 }}>Sessions</span>
              <span className="chip tabular" style={{ fontSize: 10.5, padding: "1px 6px" }}>
                {sessions.length}
              </span>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              <button
                className="btn"
                style={{ height: 26, fontSize: 11.5 }}
                onClick={() => {
                  setSelectedRunId("");
                  setSelectedSession(null);
                  setTranscript([]);
                  window.setTimeout(() => textareaRef.current?.focus(), 0);
                }}
              >
                <Plus size={12} /> New
              </button>
              <button
                className="btn ghost icon-only"
                style={{ height: 26, width: 26 }}
                title="Refresh sessions & harness probes"
                onClick={() => loadAll(true)}
              >
                <RefreshCw size={12} className={sessionsLoading ? "spin" : ""} />
              </button>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <Search
              size={13}
              style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }}
            />
            <input
              className="input"
              aria-label="Filter sessions or workspaces"
              placeholder="Filter title or workspace…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: "100%", height: 29, paddingLeft: 28, fontSize: 12 }}
            />
          </div>

          <SegmentedControl
            aria-label="Filter sessions by scope"
            size="sm"
            fullWidth
            value={scopeFilter}
            onChange={(v) => setScopeFilter(v as "all" | "wsl" | "windows")}
            options={[
              { value: "all", label: "All", count: queryFiltered.length },
              { value: "wsl", label: "WSL", count: wslCount },
              { value: "windows", label: "Win", count: winCount },
            ]}
          />
        </div>

        <div className="tree-scroll">
          {activeRunList.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", padding: "2px 8px 4px" }}>
                Active &amp; Recent Runs
              </div>
              {activeRunList.map((r) => (
                <button
                  key={r.run_id}
                  className={`tree-row ${selectedRunId === r.run_id ? "active" : ""}`}
                  onClick={() => {
                    setSelectedRunId(r.run_id);
                    setSelectedSession(null);
                  }}
                  style={{ flexDirection: "column", alignItems: "flex-start", gap: 3, padding: "7px 9px" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 6, width: "100%" }}>
                    <span className={`status-dot ${r.status === "running" || r.status === "waiting_approval" ? "online" : ""}`} />
                    <span className="mono" style={{ fontSize: 11.5, fontWeight: 600 }}>
                      {HARNESS_LABELS[r.harness] || r.harness}
                    </span>
                    <span className="chip mono" style={{ fontSize: 10, padding: "0 5px", marginLeft: "auto" }}>
                      {r.status}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--text-2)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      width: "100%",
                    }}
                  >
                    {r.events[0]?.content || r.run_id}
                  </div>
                </button>
              ))}
            </div>
          )}

          {sessionsLoading && sessions.length === 0 ? (
            <div aria-busy="true" aria-label="Loading sessions" style={{ padding: "8px 6px", display: "flex", flexDirection: "column", gap: 10 }}>
              {[70, 56, 84, 62, 78, 52].map((w, idx) => (
                <div key={idx} style={{ display: "flex", flexDirection: "column", gap: 6, padding: "4px 4px" }}>
                  <Skeleton width={`${w}%`} height={11} />
                  <Skeleton width="90%" height={9} />
                </div>
              ))}
            </div>
          ) : treeGroups.length === 0 ? (
            <div style={{ padding: 14, fontSize: 12, color: "var(--muted)", textAlign: "center" }}>
              {query ? "No matching sessions or workspaces." : "No sessions discovered yet."}
            </div>
          ) : (
            treeGroups.map((hg) => {
              const hOpen = qLower ? true : !collapsedHarnesses[hg.id];
              return (
                <div key={hg.id} className="session-tree-harness">
                  <button
                    type="button"
                    className="session-tree-harness-btn"
                    aria-expanded={hOpen}
                    onClick={() => setCollapsedHarnesses((p) => ({ ...p, [hg.id]: hOpen }))}
                  >
                    {hOpen ? <ChevronDown size={13} style={{ color: "var(--muted)" }} /> : <ChevronRight size={13} style={{ color: "var(--muted)" }} />}
                    <Bot size={13} style={{ color: "var(--accent)", flexShrink: 0 }} />
                    <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {hg.label}
                    </span>
                    {hg.running && <span className="status-dot online" title="Running" />}
                    <span className="tabular" style={{ fontSize: 11, color: "var(--muted)", fontWeight: 500 }}>
                      {hg.total}
                    </span>
                  </button>

                  {hOpen &&
                    hg.workspaces.map((ws, wsIdx) => {
                      const wsId = `${hg.id}::${ws.key}`;
                      const containsSelected = selectedSession
                        ? ws.sessions.some((s) => s.id === selectedSession.id && s.harness === selectedSession.harness)
                        : false;
                      const defaultOpen = Boolean(qLower) || containsSelected || wsIdx < 2;
                      const wsOpen = expandedWorkspaces[wsId] ?? defaultOpen;

                      return (
                        <div key={wsId}>
                          <div className="session-tree-ws-row">
                            <button
                              type="button"
                              className="session-tree-ws-btn"
                              aria-expanded={wsOpen}
                              title={ws.rawCwd || ws.label}
                              onClick={() => setExpandedWorkspaces((p) => ({ ...p, [wsId]: !wsOpen }))}
                            >
                              {wsOpen ? (
                                <ChevronDown size={12} style={{ color: "var(--muted)", flexShrink: 0 }} />
                              ) : (
                                <ChevronRight size={12} style={{ color: "var(--muted)", flexShrink: 0 }} />
                              )}
                              <FolderGit2 size={12} style={{ color: "var(--muted)", flexShrink: 0 }} />
                              <span style={{ fontWeight: 550, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {ws.label}
                              </span>
                              {ws.hint && (
                                <span
                                  className="mono"
                                  style={{
                                    fontSize: 10.5,
                                    color: "var(--muted)",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    flexShrink: 2,
                                  }}
                                >
                                  {ws.hint}
                                </span>
                              )}
                              <span className="tabular" style={{ marginLeft: "auto", fontSize: 10.5, color: "var(--muted)", flexShrink: 0 }}>
                                {ws.sessions.length}
                              </span>
                            </button>
                            <button
                              type="button"
                              className="btn ghost icon-only"
                              style={{ width: 22, height: 22, flexShrink: 0 }}
                              title={`New ${hg.label} session in ${ws.label}`}
                              onClick={() => startNewInWorkspace(hg.id, ws.rawCwd, ws.sessions[0]?.scope || scope)}
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          {wsOpen &&
                            ws.sessions.map((s) => {
                              const isSel =
                                !selectedRunId &&
                                selectedSession?.id === s.id &&
                                selectedSession?.harness === s.harness;
                              return (
                                <button
                                  type="button"
                                  key={`${s.harness}:${s.id}`}
                                  className={`session-tree-conv ${isSel ? "active" : ""}`}
                                  onClick={() => openSession(s)}
                                >
                                  <div style={{ minWidth: 0, flex: 1 }}>
                                    <div
                                      style={{
                                        fontSize: 12,
                                        lineHeight: 1.4,
                                        color: isSel ? "var(--text)" : "var(--text-2)",
                                        fontWeight: isSel ? 550 : 450,
                                        overflow: "hidden",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                      }}
                                    >
                                      {s.status === "running" && (
                                        <span className="status-dot online" style={{ display: "inline-block", marginRight: 6 }} />
                                      )}
                                      {s.title}
                                    </div>
                                  </div>
                                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2, flexShrink: 0 }}>
                                    <span className="tabular" style={{ fontSize: 10.5, color: "var(--muted)" }}>
                                      {formatRelTime(s.updated_at)}
                                    </span>
                                    <span className="mono" style={{ fontSize: 9.5, color: "var(--muted)" }}>
                                      {s.scope === "windows" ? "win" : s.scope}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                        </div>
                      );
                    })}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right: Thread + AffectUI Composer + Handoff */}
      <div className="editor-pane">
        <div className="pane-toolbar">
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
            <Bot size={15} style={{ color: "var(--accent)", flexShrink: 0 }} />
            <span style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {activeRun
                ? `${HARNESS_LABELS[activeRun.harness] || activeRun.harness} · ${activeRun.run_id}`
                : selectedSession
                  ? `${HARNESS_LABELS[selectedSession.harness] || selectedSession.harness} · ${selectedSession.title}`
                  : "New Parallel Harness Session"}
            </span>
            {selectedWs && selectedWs.label !== "General" && (
              <span className="chip mono" style={{ fontSize: 10.5 }} title={selectedSession?.cwd}>
                {selectedWs.label}
              </span>
            )}
            {selectedSession && (
              <span className="chip mono" style={{ fontSize: 10.5 }}>
                {selectedSession.scope}
              </span>
            )}
            {activeRun && <span className="chip accent mono">{activeRun.status}</span>}
          </div>

          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
            {activeRun && isActiveRunning && (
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

        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px" }}>
          {err && (
            <div className="chip err" style={{ marginBottom: 14 }}>
              {err}
            </div>
          )}

          {displayedEvents.length === 0 && !transcriptLoading ? (
            <div style={{ maxWidth: 800, margin: "10px auto", display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <div style={{ fontWeight: 650, fontSize: 15 }}>Installed Harnesses Across Host Scopes</div>
                <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 2 }}>
                  Pick any conversation in the tree on the left, or choose a harness, workspace root, and model below to start a new parallel run.
                </div>
              </div>

              {probesLoading && probes.length === 0 ? (
                <div className="card-grid" aria-busy="true">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="card" style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                      <Skeleton width="50%" height={14} />
                      <Skeleton width="80%" height={11} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card-grid">
                  {probes.map((h) => (
                    <div
                      key={h.id}
                      className="card"
                      style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10, justifyContent: "space-between" }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                        <span style={{ fontWeight: 600 }}>{h.name}</span>
                        <span className={`chip ${h.installed ? "rw" : ""} mono`}>
                          {h.running ? "Running" : h.installed ? `Tier ${h.tier}` : "Missing"}
                        </span>
                      </div>
                      <div className="scope-chips">
                        {h.scopes.map((sc, i) => (
                          <span key={i} className="chip mono tabular" style={{ fontSize: 10.5 }}>
                            [{sc.scope}] {sc.session_count}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <SessionThread
              events={displayedEvents}
              loading={transcriptLoading}
              isRunning={isActiveRunning}
              onApprove={approveTool}
            />
          )}
        </div>

        {/* AffectUI-styled Composer with ModelPicker & SegmentedControl */}
        <form onSubmit={startNewRun} className="composer-region">
          <div className="composer-shell">
            <textarea
              ref={textareaRef}
              className="composer-textarea"
              rows={2}
              placeholder={
                selectedSession
                  ? `Continue ${HARNESS_LABELS[selectedSession.harness] || selectedSession.harness} session ${selectedSession.id.slice(0, 8)}…`
                  : `Ask ${HARNESS_LABELS[harness] || harness}${activeRootObj ? ` in ${activeRootObj.name}` : ""}…`
              }
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  startNewRun(e);
                }
              }}
            />

            <div className="composer-toolbar">
              <div className="composer-controls">
                <select
                  aria-label="Harness"
                  className="select mono"
                  value={harness}
                  onChange={(e) => changeHarness(e.target.value)}
                  style={{ fontSize: 12 }}
                >
                  {(probes.length > 0
                    ? probes
                    : HARNESS_ORDER.map((id) => ({ id, name: HARNESS_LABELS[id] || id }))
                  ).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Execution scope"
                  className="select mono"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  style={{ fontSize: 12 }}
                >
                  {(hostInfo?.scopes || [{ name: "wsl" }]).map((s) => (
                    <option key={s.name} value={s.name}>
                      [{s.name}]
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Workspace root"
                  className="select mono"
                  value={rootId}
                  onChange={(e) => setRootId(e.target.value)}
                  style={{ fontSize: 12, maxWidth: 190 }}
                >
                  {(hostInfo?.roots || []).map((r) => (
                    <option key={r.id} value={r.id}>
                      [{r.mode.toUpperCase()}] {r.name}
                    </option>
                  ))}
                </select>

                <ModelPicker
                  key={harness}
                  models={currentModels}
                  value={model}
                  onChange={setModel}
                  thinking={thinking}
                  onThinkingChange={setThinking}
                  effort={effort}
                  onEffortChange={setEffort}
                  side="top"
                  align="start"
                />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <SegmentedControl
                  aria-label="Permission mode"
                  size="sm"
                  value={permMode}
                  onChange={(v) => setPermMode(v as "plan" | "hitl" | "auto")}
                  options={[
                    { value: "plan", label: "Plan" },
                    { value: "hitl", label: "HITL" },
                    { value: "auto", label: "Auto" },
                  ]}
                />

                <button
                  className="composer-send"
                  type="submit"
                  aria-label="Run prompt"
                  title="Send (Enter)"
                  disabled={!prompt.trim() || submitting}
                >
                  <Send size={14} />
                </button>
              </div>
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

function normalizeWorkspace(cwd?: string): { key: string; label: string; hint: string } {
  const raw = (cwd || "").trim();
  if (!raw) {
    return { key: "__general__", label: "General", hint: "" };
  }
  let p = raw.replace(/^file:\/\//i, "");
  try {
    p = decodeURIComponent(p);
  } catch {
    // keep raw
  }
  p = p.replace(/\\/g, "/").replace(/\/+$/, "");
  if (/^\/[a-zA-Z]:\//.test(p)) {
    p = p.slice(1);
  }

  // Unify /mnt/<drive>/rest and <Drive>:/rest to the same canonical key
  let canonical = p.toLowerCase();
  let m = p.match(/^\/mnt\/([a-zA-Z])\/(.*)$/);
  if (m) {
    canonical = `drv:${m[1].toLowerCase()}/${m[2].toLowerCase()}`;
  } else if ((m = p.match(/^([a-zA-Z]):\/(.*)$/))) {
    canonical = `drv:${m[1].toLowerCase()}/${m[2].toLowerCase()}`;
  }

  const segs = p.split("/").filter(Boolean);
  const label = segs[segs.length - 1] || p;
  const parentSegs = segs.slice(0, -1);
  const hint = parentSegs.length > 2 ? parentSegs.slice(-2).join("/") : parentSegs.join("/");
  return { key: canonical, label, hint };
}

function matchRootForCWD(cwd: string | undefined, roots: WorkspaceRoot[]): WorkspaceRoot | undefined {
  if (!cwd || roots.length === 0) return undefined;
  const normKey = normalizeWorkspace(cwd).key;
  return roots.find((r) => {
    const rk = normalizeWorkspace(r.path).key;
    const ak = normalizeWorkspace(r.alt_path).key;
    return (
      (rk !== "__general__" && (normKey === rk || normKey.startsWith(rk + "/"))) ||
      (ak !== "__general__" && (normKey === ak || normKey.startsWith(ak + "/")))
    );
  });
}

function formatRelTime(unixSec: number): string {
  if (!unixSec) return "";
  const diff = Math.max(0, Math.floor(Date.now() / 1000) - unixSec);
  if (diff < 60) return "now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  const days = Math.floor(diff / 86400);
  if (days === 1) return "1d";
  if (days < 7) return `${days}d`;
  const d = new Date(unixSec * 1000);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}
