import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRightLeft,
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  RefreshCw,
  Search,
  Square,
} from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type {
  ActiveRun,
  HarnessCatalog,
  HarnessProbe,
  HostInfo,
  LiveHarnessEvent,
  PromptAttachment,
  SessionSummary,
  TranscriptEvent,
  WorkspaceRoot,
} from "../types";
import { AgentComposer } from "./AgentComposer";
import { SessionThread } from "./SessionThread";
import { HandoffModal } from "./HandoffModal";
import { AgentMonitor, type AgentRunState, type AgentRunStep, type AgentStepKind } from "./ui/agent-monitor-clean";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { EmptyState } from "./ui/empty-state-clean";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./ui/resizable-clean";
import { Skeleton } from "./ui/shimmer-loader";
import { Tooltip } from "./ui/tooltip-clean";

interface Props {
  rpc: HostRPCClient | null;
  hostInfo: HostInfo | null;
  queuedPrompt?: { id: number; text: string } | null;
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

export const HarnessesView: React.FC<Props> = ({ rpc, hostInfo, queuedPrompt }) => {
  const [probes, setProbes] = useState<HarnessProbe[]>([]);
  const [catalogs, setCatalogs] = useState<HarnessCatalog[]>([]);
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [runs, setRuns] = useState<Record<string, ActiveRun>>({});

  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [probesLoading, setProbesLoading] = useState(false);
  const [transcriptLoading, setTranscriptLoading] = useState(false);

  const [query, setQuery] = useState("");
  const [searchVisible, setSearchVisible] = useState(false);
  const [scopeFilter, setScopeFilter] = useState<"all" | "wsl" | "windows">("all");
  const [railOpen, setRailOpen] = useState<boolean>(() => localStorage.getItem("reins_chat_rail_open") !== "0");
  const [railSizes, setRailSizes] = useState<number[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("reins_chat_rail_sizes") || "");
      if (Array.isArray(parsed) && parsed.length === 2 && parsed[0] > 0 && parsed[1] > 0) return parsed;
    } catch {
      // default
    }
    return [25, 75];
  });
  const [collapsedHarnesses, setCollapsedHarnesses] = useState<Record<string, boolean>>({});
  const [expandedWorkspaces, setExpandedWorkspaces] = useState<Record<string, boolean>>({});

  useEffect(() => {
    localStorage.setItem("reins_chat_rail_open", railOpen ? "1" : "0");
  }, [railOpen]);

  const [selectedSession, setSelectedSession] = useState<SessionSummary | null>(null);
  const [selectedRunId, setSelectedRunId] = useState<string>("");
  const selectedRunIdRef = useRef("");
  selectedRunIdRef.current = selectedRunId;
  const runsRef = useRef<Record<string, ActiveRun>>({});
  runsRef.current = runs;
  const [transcript, setTranscript] = useState<TranscriptEvent[]>([]);

  const [harness, setHarness] = useState("antigravity");
  const [scope, setScope] = useState(hostInfo?.scopes[0]?.name || "wsl");
  const [rootId, setRootId] = useState(hostInfo?.roots[0]?.id || "");
  const [submitting, setSubmitting] = useState(false);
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
      .call<{ catalogs: HarnessCatalog[] }>("harness.catalog", {})
      .then((cRes) => setCatalogs(cRes.catalogs || []))
      .catch(() => {});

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
        const curSelId = selectedRunIdRef.current;
        const curSelRun = curSelId ? runsRef.current[curSelId] : undefined;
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
              pipeline_role: ev.pipeline_role ?? cur.pipeline_role,
              auto_review: ev.auto_review ?? cur.auto_review,
              reviewer_harness: ev.reviewer_harness ?? cur.reviewer_harness,
              origin_harness: ev.origin_harness ?? cur.origin_harness,
              origin_session_id: ev.origin_session_id ?? cur.origin_session_id,
              origin_scope: ev.origin_scope ?? cur.origin_scope,
              linked_run_id: ev.linked_run_id || cur.linked_run_id,
              review_dismissed: ev.review_dismissed ?? cur.review_dismissed,
            },
          };
        });
        if (
          ev.pipeline_role === "reviewer" &&
          ev.run_id !== curSelId &&
          curSelRun &&
          (curSelRun.linked_run_id === ev.run_id ||
            (ev.origin_session_id && curSelRun.session_id === ev.origin_session_id))
        ) {
          setSelectedRunId(ev.run_id);
        }
      }
    });
  }, [rpc]);

  const changeHarness = (nextH: string) => {
    setHarness(nextH);
    const cat = catalogs.find((c) => c.harness === nextH);
    if (cat?.locked_scope) {
      setScope(cat.locked_scope);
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
  };

  const submitComposerRun = async (payload: {
    prompt: string;
    model: string;
    effort: string;
    permissionMode: string;
    attachments: PromptAttachment[];
    autoReview?: boolean;
    reviewerHarness?: string;
  }) => {
    if (!rpc) return;
    setErr("");
    setSubmitting(true);
    try {
      const res = await rpc.call<{ run: ActiveRun }>("harness.run", {
        harness,
        scope,
        root_id: rootId,
        session_id: selectedSession?.harness === harness ? selectedSession.id : "",
        prompt: payload.prompt,
        model: payload.model,
        effort: payload.effort,
        permission_mode: payload.permissionMode,
        auto_review: payload.autoReview,
        reviewer_harness: payload.reviewerHarness,
        attachments: payload.attachments.map((a) => ({
          name: a.name,
          mime_type: a.mime_type,
          data_b64: a.data_b64,
          rel_path: a.rel_path,
        })),
      });
      setRuns((prev) => ({ ...prev, [res.run.run_id]: res.run }));
      setSelectedRunId(res.run.run_id);
      setSelectedSession(null);
    } catch (ex: any) {
      setErr(ex.message || "Failed to launch harness run");
    } finally {
      setSubmitting(false);
    }
  };

  const triggerReview = async (targetReviewer?: string) => {
    if (!rpc) return;
    const srcRun = selectedRunId ? runs[selectedRunId] : null;
    const srcHarness = srcRun?.harness || selectedSession?.harness;
    const srcSessionID = srcRun?.session_id || selectedSession?.id;
    const srcScope = srcRun?.scope || selectedSession?.scope || scope;
    const srcRoot = srcRun?.root_id || rootId;
    if (!srcHarness || !srcSessionID) return;
    const revH = targetReviewer || (srcHarness === "codex" ? "claude-code" : "codex");
    setErr("");
    try {
      const res = await rpc.call<{ run: ActiveRun }>("harness.handoff", {
        source_harness: srcHarness,
        source_session_id: srcSessionID,
        source_scope: srcScope,
        target_harness: revH,
        target_scope: scope,
        root_id: srcRoot,
        mode: "review",
        origin_harness: srcHarness,
        origin_session_id: srcSessionID,
        origin_scope: srcScope,
      });
      setRuns((prev) => ({ ...prev, [res.run.run_id]: res.run }));
      setSelectedRunId(res.run.run_id);
      setSelectedSession(null);
    } catch (ex: any) {
      setErr(ex.message || "Failed to trigger cross-harness review");
    }
  };

  const applyReviewFix = async (extraNote?: string) => {
    if (!rpc || !activeRun) return;
    setErr("");
    try {
      const res = await rpc.call<{ run: ActiveRun }>("harness.apply_review_fix", {
        review_run_id: activeRun.run_id,
        writer_harness: activeRun.origin_harness,
        writer_session_id: activeRun.origin_session_id,
        writer_scope: activeRun.origin_scope,
        root_id: activeRun.root_id || rootId,
        extra_note: extraNote,
      });
      setRuns((prev) => ({ ...prev, [res.run.run_id]: res.run }));
      setSelectedRunId(res.run.run_id);
      setSelectedSession(null);
    } catch (ex: any) {
      setErr(ex.message || "Failed to send review feedback for fixing");
    }
  };

  const dismissReview = async () => {
    if (!rpc || !activeRun) return;
    await rpc.call("harness.dismiss_review", { review_run_id: activeRun.run_id }).catch(() => {});
    setRuns((prev) => {
      const cur = prev[activeRun.run_id];
      if (!cur) return prev;
      return { ...prev, [activeRun.run_id]: { ...cur, review_dismissed: true } };
    });
  };

  const approveTool = async (
    approvalId: string,
    approved: boolean,
    note?: string,
    answers?: Record<string, string>
  ) => {
    if (!rpc) return;
    await rpc.call("harness.approve", { approval_id: approvalId, approved, note, answers }).catch(() => {});
  };

  const cancelRun = async (runId: string) => {
    if (!rpc) return;
    await rpc.call("harness.cancel", { run_id: runId }).catch(() => {});
  };

  const activeRun = selectedRunId ? runs[selectedRunId] : null;
  const displayedEvents = activeRun ? activeRun.events : transcript;
  const isActiveRunning = activeRun ? activeRun.status === "running" || activeRun.status === "waiting_approval" : false;
  const activeRunList = Object.values(runs).sort((a, b) => b.started_at - a.started_at);

  const monitorInfo = useMemo(() => (activeRun ? buildMonitorProps(activeRun) : null), [activeRun]);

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

  const selectedWs = selectedSession ? normalizeWorkspace(selectedSession.cwd) : null;
  const hasMultipleScopes = wslCount > 0 && winCount > 0;

  return (
    <div className="workbench-split">
      <ResizablePanelGroup
        key={railOpen ? "open" : "closed"}
        direction="horizontal"
        onLayout={(sizes) => {
          if (railOpen && sizes.length === 2 && sizes[0] > 0 && sizes[1] > 0) {
            setRailSizes(sizes);
            localStorage.setItem("reins_chat_rail_sizes", JSON.stringify(sizes));
          }
        }}
      >
        {railOpen && (
          <>
            <ResizablePanel defaultSize={railSizes[0]} minSize={17} maxSize={42} collapsible style={{ overflow: "hidden" }}>
              {/* Left: Calm Antigravity-Style Conversations Rail */}
              <div className="tree-pane">
                <div className="rail-top">
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button
                      type="button"
                      className="rail-new-btn"
                      onClick={() => {
                        setSelectedRunId("");
                        setSelectedSession(null);
                        setTranscript([]);
                      }}
                    >
                      <Plus size={14} style={{ color: "var(--muted)", flexShrink: 0 }} />
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        New Conversation
                      </span>
                    </button>
                    <Tooltip content="Search sessions" side="bottom">
                      <button
                        type="button"
                        className="btn ghost icon-only"
                        style={{ width: 30, height: 30 }}
                        aria-label="Toggle session search"
                        aria-pressed={searchVisible}
                        onClick={() => setSearchVisible((v) => !v)}
                      >
                        <Search size={14} />
                      </button>
                    </Tooltip>
                    <Tooltip content="Refresh sessions & probes" side="bottom">
                      <button
                        type="button"
                        className="btn ghost icon-only"
                        style={{ width: 30, height: 30 }}
                        aria-label="Refresh sessions"
                        onClick={() => loadAll(true)}
                      >
                        <RefreshCw size={13} className={sessionsLoading ? "spin" : ""} />
                      </button>
                    </Tooltip>
                  </div>

                  {(searchVisible || query !== "") && (
                    <div style={{ position: "relative" }}>
                      <Search
                        size={13}
                        style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }}
                      />
                      <input
                        className="input"
                        autoFocus
                        aria-label="Filter sessions or workspaces"
                        placeholder="Filter title or project…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ width: "100%", height: 29, paddingLeft: 28, fontSize: 12 }}
                      />
                    </div>
                  )}

                  {(hasMultipleScopes || scopeFilter !== "all") && (
                    <div className="rail-scope-pills" role="group" aria-label="Filter sessions by scope">
                      <button
                        type="button"
                        className={`rail-scope-pill ${scopeFilter === "all" ? "active" : ""}`}
                        onClick={() => setScopeFilter("all")}
                      >
                        All <span className="tabular">{queryFiltered.length}</span>
                      </button>
                      <button
                        type="button"
                        className={`rail-scope-pill ${scopeFilter === "wsl" ? "active" : ""}`}
                        onClick={() => setScopeFilter("wsl")}
                      >
                        WSL <span className="tabular">{wslCount}</span>
                      </button>
                      <button
                        type="button"
                        className={`rail-scope-pill ${scopeFilter === "windows" ? "active" : ""}`}
                        onClick={() => setScopeFilter("windows")}
                      >
                        Win <span className="tabular">{winCount}</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="tree-scroll" style={{ paddingTop: 2 }}>
                  {activeRunList.length > 0 && (
                    <div style={{ marginBottom: 8 }}>
                      <div className="rail-section-hdr" style={{ cursor: "default" }}>
                        <span>Live Runs</span>
                        <span className="tabular" style={{ marginLeft: "auto" }}>{activeRunList.length}</span>
                      </div>
                      {activeRunList.map((r) => {
                        const live = r.status === "running" || r.status === "waiting_approval";
                        const isSel = selectedRunId === r.run_id;
                        return (
                          <button
                            type="button"
                            key={r.run_id}
                            className={`rail-conv-row ${isSel ? "active" : ""}`}
                            title={r.events[0]?.content || r.run_id}
                            onClick={() => {
                              setSelectedRunId(r.run_id);
                              setSelectedSession(null);
                            }}
                          >
                            <span style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                              <span className={`status-dot ${live ? "online" : ""}`} />
                              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {r.events[0]?.content || `${HARNESS_LABELS[r.harness] || r.harness} · ${r.run_id}`}
                              </span>
                            </span>
                            <span className="tabular" style={{ fontSize: 11, color: "var(--muted)", flexShrink: 0 }}>
                              {r.status === "completed" ? "done" : r.status}
                            </span>
                          </button>
                        );
                      })}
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
                    <EmptyState
                      bare
                      title={query ? "No matches" : "No sessions yet"}
                      text={query ? "Try another keyword or clear filters." : "Start a new conversation below."}
                    />
                  ) : (
                    treeGroups.map((hg) => {
                      const hOpen = qLower ? true : !collapsedHarnesses[hg.id];
                      return (
                        <div key={hg.id} style={{ marginBottom: 4 }}>
                          <button
                            type="button"
                            className="rail-section-hdr"
                            aria-expanded={hOpen}
                            onClick={() => setCollapsedHarnesses((p) => ({ ...p, [hg.id]: hOpen }))}
                          >
                            {hOpen ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {hg.label}
                            </span>
                            {hg.running && <span className="status-dot online" title="Running" />}
                            <span className="tabular" style={{ marginLeft: "auto" }}>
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
                                  <div className="rail-ws-row">
                                    <button
                                      type="button"
                                      className="rail-ws-btn"
                                      aria-expanded={wsOpen}
                                      title={ws.rawCwd || ws.label}
                                      onClick={() => setExpandedWorkspaces((p) => ({ ...p, [wsId]: !wsOpen }))}
                                    >
                                      {wsOpen ? (
                                        <FolderOpen size={13} style={{ color: "var(--muted)", flexShrink: 0 }} />
                                      ) : (
                                        <Folder size={13} style={{ color: "var(--muted)", flexShrink: 0 }} />
                                      )}
                                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                        {ws.label}
                                      </span>
                                      <span className="tabular" style={{ marginLeft: "auto", fontSize: 11, color: "var(--muted)", fontWeight: 400, flexShrink: 0 }}>
                                        {ws.sessions.length}
                                      </span>
                                    </button>
                                    <Tooltip content={`New ${hg.label} chat in ${ws.label}`}>
                                      <button
                                        type="button"
                                        className="btn ghost icon-only rail-ws-add"
                                        style={{ width: 22, height: 22, flexShrink: 0 }}
                                        aria-label={`New ${hg.label} session in ${ws.label}`}
                                        onClick={() => startNewInWorkspace(hg.id, ws.rawCwd, ws.sessions[0]?.scope || scope)}
                                      >
                                        <Plus size={12} />
                                      </button>
                                    </Tooltip>
                                  </div>

                                  {wsOpen && (
                                    <div className="rail-conv-group">
                                      {ws.sessions.map((s) => {
                                        const isSel =
                                          !selectedRunId &&
                                          selectedSession?.id === s.id &&
                                          selectedSession?.harness === s.harness;
                                        return (
                                          <button
                                            type="button"
                                            key={`${s.harness}:${s.id}`}
                                            className={`rail-conv-row ${isSel ? "active" : ""}`}
                                            title={`${s.title} (${s.scope})`}
                                            onClick={() => openSession(s)}
                                          >
                                            <span style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                                              {s.status === "running" && <span className="status-dot online" />}
                                              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                                {s.title}
                                              </span>
                                            </span>
                                            <span className="tabular" style={{ fontSize: 11, color: "var(--muted)", fontWeight: 400, flexShrink: 0 }}>
                                              {formatRelTime(s.updated_at)}
                                            </span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize conversations sidebar" />
          </>
        )}

        <ResizablePanel defaultSize={railOpen ? railSizes[1] : 100} minSize={45} style={{ overflow: "hidden" }}>
          {/* Right: Thread + Live AgentMonitor + Floating Composer + Handoff */}
          <div className="editor-pane">
            <div className="pane-toolbar">
              <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                <Tooltip content={railOpen ? "Collapse conversations sidebar" : "Expand conversations sidebar"} side="bottom">
                  <button
                    type="button"
                    className="btn ghost icon-only"
                    style={{ width: 26, height: 26, flexShrink: 0 }}
                    aria-label={railOpen ? "Collapse conversations sidebar" : "Expand conversations sidebar"}
                    onClick={() => setRailOpen((v) => !v)}
                  >
                    {railOpen ? <PanelLeftClose size={14} /> : <PanelLeftOpen size={14} />}
                  </button>
                </Tooltip>
                <span style={{ fontWeight: 600, fontSize: 13.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {activeRun
                    ? `${HARNESS_LABELS[activeRun.harness] || activeRun.harness} · ${activeRun.run_id}`
                    : selectedSession
                      ? selectedSession.title
                      : "New Conversation"}
                </span>
            {selectedWs && selectedWs.label !== "General" && (
              <Badge tone="neutral" title={selectedSession?.cwd}>
                {selectedWs.label}
              </Badge>
            )}
            {selectedSession && <Badge tone="neutral">{selectedSession.scope}</Badge>}
            {activeRun && (
              <Badge tone={runStatusTone(activeRun.status)} live={isActiveRunning} dot={!isActiveRunning}>
                {activeRun.status}
              </Badge>
            )}
          </div>

          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
            {activeRun && isActiveRunning && (
              <Button variant="destructive" size="sm" icon={<Square size={12} />} onClick={() => cancelRun(activeRun.run_id)}>
                Stop
              </Button>
            )}
            {(selectedSession || activeRun) && (
              <Button variant="secondary" size="sm" icon={<ArrowRightLeft size={13} />} onClick={() => setHandoffOpen(true)}>
                Handoff
              </Button>
            )}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px" }}>
          {err && (
            <div style={{ marginBottom: 14 }}>
              <Badge tone="danger">{err}</Badge>
            </div>
          )}

          {monitorInfo && (
            <div style={{ maxWidth: 740, margin: "0 auto 18px" }}>
              <AgentMonitor
                state={monitorInfo.state}
                agent={{ name: HARNESS_LABELS[activeRun!.harness] || activeRun!.harness, role: activeRun!.scope }}
                since={activeRun!.started_at ? activeRun!.started_at * 1000 : undefined}
                steps={monitorInfo.steps}
                ask={monitorInfo.pending ? { title: `Approve ${monitorInfo.pending.tool_name || "tool"}`, command: monitorInfo.pending.tool_args } : undefined}
                defaultFolded={monitorInfo.state === "finished"}
                onCancel={isActiveRunning ? () => cancelRun(activeRun!.run_id) : undefined}
                onAllow={
                  monitorInfo.pending?.approval_id
                    ? () => approveTool(monitorInfo.pending!.approval_id!, true)
                    : undefined
                }
                onDecline={
                  monitorInfo.pending?.approval_id
                    ? () => approveTool(monitorInfo.pending!.approval_id!, false)
                    : undefined
                }
              />
            </div>
          )}

          {displayedEvents.length === 0 && !transcriptLoading ? (
            <div style={{ maxWidth: 740, margin: "18px auto", display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <div style={{ fontWeight: 650, fontSize: 16, letterSpacing: "-0.015em" }}>
                  AI Coding Harnesses
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
                  Pick any conversation on the left, or click a harness below to start a parallel session across WSL or Windows.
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
                  {probes.map((h) => {
                    const selected = harness === h.id;
                    return (
                      <button
                        type="button"
                        key={h.id}
                        className="card"
                        onClick={() => changeHarness(h.id)}
                        style={{
                          padding: 14,
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                          justifyContent: "space-between",
                          textAlign: "left",
                          borderColor: selected ? "var(--accent)" : undefined,
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, width: "100%" }}>
                          <span style={{ fontWeight: 600, fontSize: 13.5 }}>{h.name}</span>
                          <Badge tone={h.running ? "info" : h.installed ? "success" : "neutral"} live={h.running}>
                            {h.running ? "Running" : h.installed ? `Tier ${h.tier}` : "Missing"}
                          </Badge>
                        </div>
                        <div className="scope-chips">
                          {h.scopes.map((sc, i) => (
                            <Badge key={i} tone="neutral">
                              [{sc.scope}] {sc.session_count}
                            </Badge>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <SessionThread
              events={displayedEvents}
              loading={transcriptLoading}
              isRunning={isActiveRunning}
              showThinking={!monitorInfo}
              activeRun={activeRun}
              currentHarness={activeRun?.harness || selectedSession?.harness || harness}
              hasTargetSession={Boolean(selectedSession)}
              onApprove={approveTool}
              onTriggerReview={triggerReview}
              onApplyReviewFix={applyReviewFix}
              onDismissReview={dismissReview}
              onSelectRun={(rid) => {
                setSelectedSession(null);
                setSelectedRunId(rid);
              }}
            />
          )}
        </div>

        <AgentComposer
          rpc={rpc}
          catalogs={catalogs}
          probes={probes}
          harness={harness}
          scope={scope}
          rootId={rootId}
          scopes={hostInfo?.scopes || [{ name: "wsl", os: "linux", shell: "/bin/bash", home_dir: "", available: true, display_name: "WSL" }]}
          roots={hostInfo?.roots || []}
          selectedSession={selectedSession}
          isRunning={isActiveRunning}
          submitting={submitting}
          prefillPrompt={queuedPrompt}
          onChangeHarness={changeHarness}
          onChangeScope={setScope}
          onChangeRoot={setRootId}
          onSubmitRun={submitComposerRun}
          onCancelRun={() => activeRun && cancelRun(activeRun.run_id)}
        />
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>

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

function runStatusTone(status: string): "info" | "warning" | "success" | "danger" | "neutral" {
  switch (status) {
    case "running":
      return "info";
    case "waiting_approval":
      return "warning";
    case "completed":
      return "success";
    case "error":
      return "danger";
    default:
      return "neutral";
  }
}

function buildMonitorProps(run: ActiveRun): {
  state: AgentRunState;
  steps: AgentRunStep[];
  pending?: TranscriptEvent;
} {
  let state: AgentRunState = "running";
  if (run.status === "waiting_approval") state = "waiting";
  else if (run.status === "completed") state = "finished";
  else if (run.status === "error") state = "failed";
  else if (run.status === "cancelled") state = "cancelled";

  const steps: AgentRunStep[] = [];
  let pending: TranscriptEvent | undefined;
  const resolvedIds = new Set(
    run.events.filter((e) => e.kind === "approval_resolved" && e.approval_id).map((e) => e.approval_id!)
  );

  for (const ev of run.events) {
    if (ev.kind === "tool_call") {
      const n = ev.tool_name || "tool";
      if (n.toLowerCase() === "tool_result" || n.toLowerCase() === "tool_output") continue;
      let kind: AgentStepKind = "run";
      if (/read|view|open|list/i.test(n)) kind = "read";
      else if (/find|grep|search/i.test(n)) kind = "search";
      else if (/edit|write|patch/i.test(n)) kind = "edit";
      else if (/web|fetch|browser|tavily/i.test(n)) kind = "web";

      const st = ev.tool_status === "error" ? "failed" : ev.tool_status === "success" ? "done" : "running";
      steps.push({
        id: ev.tool_id || `step_${ev.index}`,
        label: n,
        kind,
        tool: n,
        detail: ev.tool_args,
        output: ev.tool_output,
        state: st,
        since: ev.timestamp ? ev.timestamp * 1000 : undefined,
      });
    } else if (ev.kind === "approval_request" && ev.approval_id && !resolvedIds.has(ev.approval_id)) {
      pending = ev;
    }
  }

  return { state, steps, pending };
}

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
