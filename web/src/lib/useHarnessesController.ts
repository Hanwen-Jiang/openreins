import { useEffect, useMemo, useRef, useState } from "react";
import type { HostRPCClient } from "./rpc";
import { matchRootForCWD } from "./workspaces";
import type {
  ActiveRun,
  HarnessCatalog,
  HarnessProbe,
  HarnessQuota,
  HostInfo,
  LiveHarnessEvent,
  PromptAttachment,
  SessionSummary,
  TranscriptEvent,
} from "../types";

export interface HarnessesController {
  probes: HarnessProbe[];
  catalogs: HarnessCatalog[];
  quotas: Record<string, HarnessQuota>;
  sessions: SessionSummary[];
  runs: Record<string, ActiveRun>;
  sessionsLoading: boolean;
  probesLoading: boolean;
  transcriptLoading: boolean;
  transcriptHasMore: boolean;
  transcriptTotal: number;
  loadingOlder: boolean;
  selectedSession: SessionSummary | null;
  selectedRunId: string;
  activeRun: ActiveRun | null;
  displayedEvents: TranscriptEvent[];
  isActiveRunning: boolean;
  harness: string;
  scope: string;
  rootId: string;
  submitting: boolean;
  err: string;
  setScope: (s: string) => void;
  setRootId: (r: string) => void;
  setErr: (msg: string) => void;
  changeHarness: (h: string) => void;
  loadAll: (forceProbeRefresh?: boolean) => void;
  refreshCatalogs: () => Promise<void>;
  refreshQuotas: (force?: boolean) => Promise<void>;
  openSession: (s: SessionSummary) => Promise<void>;
  loadOlderTranscript: () => Promise<void>;
  openRun: (runId: string) => void;
  startNewThread: (presetHarness?: string, presetRootId?: string, presetScope?: string) => void;
  submitComposerRun: (payload: {
    prompt: string;
    model: string;
    effort: string;
    permissionMode: string;
    attachments: PromptAttachment[];
    autoReview?: boolean;
    reviewerHarness?: string;
  }) => Promise<void>;
  triggerReview: (targetReviewer?: string) => Promise<void>;
  applyReviewFix: (extraNote?: string) => Promise<void>;
  dismissReview: () => Promise<void>;
  approveTool: (
    approvalId: string,
    approved: boolean,
    note?: string,
    answers?: Record<string, string>
  ) => Promise<void>;
  cancelRun: (runId: string) => Promise<void>;
  handoffRun: (payload: {
    target_harness: string;
    target_scope: string;
    root_id: string;
    mode: "review" | "continue";
    instruction: string;
  }) => Promise<void>;
}

export function useHarnessesController(
  rpc: HostRPCClient | null,
  hostInfo: HostInfo | null
): HarnessesController {
  const [probes, setProbes] = useState<HarnessProbe[]>([]);
  const [catalogs, setCatalogs] = useState<HarnessCatalog[]>([]);
  const [quotas, setQuotas] = useState<Record<string, HarnessQuota>>({});
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [runs, setRuns] = useState<Record<string, ActiveRun>>({});

  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [probesLoading, setProbesLoading] = useState(false);
  const [transcriptLoading, setTranscriptLoading] = useState(false);
  const [transcriptHasMore, setTranscriptHasMore] = useState(false);
  const [transcriptTotal, setTranscriptTotal] = useState(0);
  const [transcriptNextBefore, setTranscriptNextBefore] = useState(0);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const transcriptReqSeq = useRef(0);

  const [selectedSession, setSelectedSession] = useState<SessionSummary | null>(null);
  const selectedSessionRef = useRef<SessionSummary | null>(null);
  selectedSessionRef.current = selectedSession;
  const [selectedRunId, setSelectedRunId] = useState<string>("");
  const selectedRunIdRef = useRef("");
  selectedRunIdRef.current = selectedRunId;
  const runsRef = useRef<Record<string, ActiveRun>>({});
  runsRef.current = runs;
  const sessionsRef = useRef<SessionSummary[]>([]);
  sessionsRef.current = sessions;
  const [settledRuns, setSettledRuns] = useState<Record<string, boolean>>({});
  const [transcript, setTranscript] = useState<TranscriptEvent[]>([]);

  const [harness, setHarness] = useState("antigravity");
  const [scope, setScope] = useState(hostInfo?.scopes[0]?.name || "wsl");
  const [rootId, setRootId] = useState(hostInfo?.roots[0]?.id || "");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (hostInfo?.scopes?.length && !hostInfo.scopes.some((s) => s.name === scope)) {
      setScope(hostInfo.scopes[0].name);
    }
    if (hostInfo?.roots?.length && !hostInfo.roots.some((r) => r.id === rootId)) {
      setRootId(hostInfo.roots[0].id);
    }
  }, [hostInfo]);

  const applyQuotaList = (items?: HarnessQuota[]) => {
    if (!items || items.length === 0) return;
    const map: Record<string, HarnessQuota> = {};
    for (const q of items) map[q.harness] = q;
    setQuotas(map);
  };

  const refreshQuotas = async (force = false, overrideHarness?: string, overrideSessionId?: string) => {
    if (!rpc) return;
    try {
      const qRes = await rpc.call<{ quotas: HarnessQuota[] }>("harness.quota", {
        harness: overrideHarness ?? harness,
        session_id: overrideSessionId ?? (selectedSession?.id || ""),
        refresh: force,
      });
      applyQuotaList(qRes?.quotas);
    } catch {
      // ignore transient quota probe failure
    }
  };

  const loadAll = (forceProbeRefresh = false) => {
    if (!rpc) return;
    setSessionsLoading(true);
    setProbesLoading(true);

    rpc
      .call<{ sessions: SessionSummary[] }>("harness.sessions", { limit: 120 })
      .then((sRes) => setSessions(sRes.sessions || []))
      .catch((ex: any) => setErr(ex.message || "Failed to list sessions"))
      .finally(() => setSessionsLoading(false));

    rpc
      .call<{ catalogs: HarnessCatalog[] }>("harness.catalog", { refresh: forceProbeRefresh })
      .then((cRes) => setCatalogs(cRes.catalogs || []))
      .catch(() => {});

    rpc
      .call<{ quotas: HarnessQuota[] }>("harness.quota", { refresh: forceProbeRefresh })
      .then((qRes) => applyQuotaList(qRes.quotas))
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

  const loadAllRef = useRef(loadAll);
  loadAllRef.current = loadAll;

  useEffect(() => {
    setSelectedSession(null);
    setSelectedRunId("");
    setTranscript([]);
    setRuns({});
    setSettledRuns({});
    loadAll(false);
    if (!rpc) return;
    const unsubConn = rpc.onConnectionChange((connected) => {
      if (connected) {
        loadAllRef.current(false);
      }
    });
    const quotaTimer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void refreshQuotas(false);
      }
    }, 60_000);
    const sessionsTimer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      rpc
        .call<{ sessions: SessionSummary[] }>("harness.sessions", { limit: 120 })
        .then((sRes) => {
          const list = sRes.sessions || [];
          setSessions(list);
          const curSess = selectedSessionRef.current;
          if (curSess?.id) {
            const updated = list.find((s) => s.harness === curSess.harness && s.id === curSess.id);
            if (updated) {
              setSelectedSession(updated);
            }
          }
        })
        .catch(() => {});
    }, 10_000);
    return () => {
      unsubConn();
      window.clearInterval(quotaTimer);
      window.clearInterval(sessionsTimer);
    };
  }, [rpc]);

  useEffect(() => {
    if (!rpc) return;
    let debouncedRefresh: number | null = null;
    const unsubNotif = rpc.onNotification((n) => {
      if (n.method === "relay.host_status" && n.params?.online) {
        loadAllRef.current(false);
        return;
      }
      if (n.method === "harness.event") {
        const ev = n.params as LiveHarnessEvent;
        const curSelId = selectedRunIdRef.current;
        const curSelRun = curSelId ? runsRef.current[curSelId] : undefined;
        const curSelSess = selectedSessionRef.current;
        setRuns((prev) => {
          const cur = prev[ev.run_id] || {
            run_id: ev.run_id,
            harness: ev.harness,
            scope: ev.scope,
            session_id: ev.session_id,
            cwd: ev.cwd,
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
              cwd: ev.cwd || cur.cwd,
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

        // Live-upsert any active session (from Web, Feishu, or IDE) into sidebar sessions
        if (ev.session_id) {
          const liveStatus = ev.status === "running" || ev.status === "waiting_approval" ? "running" : "idle";
          const nowUnix = Math.floor(Date.now() / 1000);
          const knownBefore = sessionsRef.current.some((s) => s.harness === ev.harness && s.id === ev.session_id);
          const promptTitle =
            ev.event?.kind === "user" && ev.event?.content
              ? ev.event.content.slice(0, 64)
              : runsRef.current[ev.run_id]?.events.find((x) => x.kind === "user")?.content?.slice(0, 64) || "";
          const bound: SessionSummary = {
            id: ev.session_id,
            harness: ev.harness,
            scope: ev.scope,
            cwd: ev.cwd,
            title: promptTitle || `${ev.harness} · ${ev.session_id.slice(0, 8)}`,
            updated_at: nowUnix,
            status: liveStatus,
          };

          if (ev.run_id === curSelId && (!curSelSess || !curSelSess.id)) {
            setSelectedSession(bound);
          } else if (curSelSess && curSelSess.harness === ev.harness && curSelSess.id === ev.session_id) {
            setSelectedSession((prev) =>
              prev ? { ...prev, status: liveStatus, updated_at: nowUnix, cwd: prev.cwd || ev.cwd } : prev
            );
          }

          setSessions((prev) => {
            const idx = prev.findIndex((s) => s.harness === ev.harness && s.id === ev.session_id);
            if (idx >= 0) {
              const cur = prev[idx];
              const next = [...prev];
              next[idx] = {
                ...cur,
                status: liveStatus,
                updated_at: nowUnix,
                cwd: cur.cwd || ev.cwd,
              };
              return next;
            }
            return [bound, ...prev];
          });

          if (!knownBefore && ev.pipeline_role !== "reviewer") {
            if (debouncedRefresh !== null) window.clearTimeout(debouncedRefresh);
            debouncedRefresh = window.setTimeout(() => {
              debouncedRefresh = null;
              rpc
                .call<{ sessions: SessionSummary[] }>("harness.sessions", { limit: 120 })
                .then((sRes) => setSessions(sRes.sessions || []))
                .catch(() => {});
            }, 800);
          }
        }

        if (
          ev.pipeline_role === "reviewer" &&
          ev.run_id !== curSelId &&
          curSelRun &&
          (curSelRun.linked_run_id === ev.run_id ||
            (ev.origin_session_id && curSelRun.session_id === ev.origin_session_id))
        ) {
          setSelectedRunId(ev.run_id);
        }

        if (ev.status === "completed" || ev.status === "error" || ev.status === "cancelled") {
          if (ev.status === "completed") {
            void refreshQuotas(true, ev.harness, ev.session_id);
          }
          rpc
            .call<{ sessions: SessionSummary[] }>("harness.sessions", { limit: 120 })
            .then((sRes) => {
              const list = sRes.sessions || [];
              setSessions(list);
              const targetSess = selectedSessionRef.current;
              const sid = ev.session_id || targetSess?.id;
              if (sid) {
                const updated = list.find((s) => s.harness === ev.harness && s.id === sid);
                if (updated && targetSess?.harness === updated.harness && targetSess?.id === updated.id) {
                  setSelectedSession(updated);
                }
              }
            })
            .catch(() => {});

          const viewingRunOrSess =
            ev.run_id === selectedRunIdRef.current ||
            (ev.session_id &&
              selectedSessionRef.current?.harness === ev.harness &&
              selectedSessionRef.current?.id === ev.session_id);
          if (ev.session_id && viewingRunOrSess) {
            const seq = ++transcriptReqSeq.current;
            rpc
              .call<{
                events: TranscriptEvent[];
                total?: number;
                has_more?: boolean;
                next_before?: number;
              }>("harness.transcript", {
                harness: ev.harness,
                scope: ev.scope,
                session_id: ev.session_id,
                limit: 220,
              })
              .then((res) => {
                if (seq !== transcriptReqSeq.current) return;
                const evs = res.events || [];
                if (evs.length > 0) {
                  setTranscript(evs);
                  setTranscriptHasMore(Boolean(res.has_more));
                  setTranscriptTotal(res.total ?? evs.length);
                  setTranscriptNextBefore(res.next_before ?? 0);
                  setSettledRuns((prev) => ({ ...prev, [ev.run_id]: true }));
                }
              })
              .catch(() => {});
          }
        }
      }
    });
    return () => {
      unsubNotif();
      if (debouncedRefresh !== null) window.clearTimeout(debouncedRefresh);
    };
  }, [rpc]);

  const refreshCatalogs = async () => {
    if (!rpc) return;
    try {
      const cRes = await rpc.call<{ catalogs: HarnessCatalog[] }>("harness.catalog", { refresh: true });
      if (cRes?.catalogs?.length) {
        setCatalogs(cRes.catalogs);
      }
    } catch {
      // ignore transient refresh failure
    }
  };

  const changeHarness = (nextH: string) => {
    setHarness(nextH);
    const cat = catalogs.find((c) => c.harness === nextH);
    if (cat?.locked_scope) {
      setScope(cat.locked_scope);
    }
  };

  const openSession = async (s: SessionSummary) => {
    if (!rpc) return;
    const seq = ++transcriptReqSeq.current;
    const liveMatch = Object.values(runsRef.current)
      .filter(
        (r) =>
          r.harness === s.harness &&
          r.session_id === s.id &&
          (r.status === "running" || r.status === "waiting_approval")
      )
      .sort((a, b) => (b.started_at || 0) - (a.started_at || 0))[0];
    setSelectedRunId(liveMatch ? liveMatch.run_id : "");
    setSelectedSession(s);
    changeHarness(s.harness);
    if (s.scope) setScope(s.scope);
    const matchedRoot = matchRootForCWD(s.cwd, hostInfo?.roots || []);
    if (matchedRoot) setRootId(matchedRoot.id);
    setErr("");
    setTranscript([]);
    setTranscriptHasMore(false);
    setTranscriptTotal(0);
    setTranscriptNextBefore(0);
    setLoadingOlder(false);
    setTranscriptLoading(true);
    try {
      const res = await rpc.call<{
        events: TranscriptEvent[];
        total?: number;
        has_more?: boolean;
        next_before?: number;
      }>("harness.transcript", {
        harness: s.harness,
        scope: s.scope,
        session_id: s.id,
        limit: 220,
      });
      if (seq !== transcriptReqSeq.current) return;
      const evs = res.events || [];
      setTranscript(evs);
      setTranscriptHasMore(Boolean(res.has_more));
      setTranscriptTotal(res.total ?? evs.length);
      setTranscriptNextBefore(res.next_before ?? 0);
      void refreshQuotas(false, s.harness, s.id);
    } catch (ex: any) {
      if (seq !== transcriptReqSeq.current) return;
      setTranscript([]);
      setErr(ex.message || "Failed to load transcript");
    } finally {
      if (seq === transcriptReqSeq.current) {
        setTranscriptLoading(false);
      }
    }
  };

  const loadOlderTranscript = async () => {
    if (!rpc || !selectedSession || !transcriptHasMore || loadingOlder) return;
    const seq = transcriptReqSeq.current;
    setLoadingOlder(true);
    try {
      const res = await rpc.call<{
        events: TranscriptEvent[];
        total?: number;
        has_more?: boolean;
        next_before?: number;
      }>("harness.transcript", {
        harness: selectedSession.harness,
        scope: selectedSession.scope,
        session_id: selectedSession.id,
        limit: 220,
        before_index: transcriptNextBefore,
      });
      if (seq !== transcriptReqSeq.current) return;
      const older = res.events || [];
      setTranscript((prev) => [...older, ...prev]);
      setTranscriptHasMore(Boolean(res.has_more));
      if (typeof res.total === "number") setTranscriptTotal(res.total);
      setTranscriptNextBefore(res.next_before ?? 0);
    } catch (ex: any) {
      if (seq === transcriptReqSeq.current) {
        setErr(ex.message || "Failed to load earlier messages");
      }
    } finally {
      if (seq === transcriptReqSeq.current) {
        setLoadingOlder(false);
      }
    }
  };

  const openRun = (runId: string) => {
    transcriptReqSeq.current++;
    setTranscriptHasMore(false);
    setTranscriptTotal(0);
    setTranscriptNextBefore(0);
    setLoadingOlder(false);
    setTranscriptLoading(false);
    const r = runs[runId];
    setSelectedSession(null);
    setSelectedRunId(runId);
    setErr("");
    if (r) {
      changeHarness(r.harness);
      if (r.scope) setScope(r.scope);
      if (r.root_id) setRootId(r.root_id);
    }
  };

  const startNewThread = (
    presetHarness?: string,
    presetRootId?: string,
    presetScope?: string
  ) => {
    transcriptReqSeq.current++;
    setTranscriptHasMore(false);
    setTranscriptTotal(0);
    setTranscriptNextBefore(0);
    setLoadingOlder(false);
    setTranscriptLoading(false);
    setSelectedRunId("");
    setSelectedSession(null);
    setTranscript([]);
    setErr("");
    if (presetHarness) changeHarness(presetHarness);
    if (presetRootId) setRootId(presetRootId);
    if (presetScope) setScope(presetScope);
  };

  const activeRun = selectedRunId ? runs[selectedRunId] || null : null;

  const activateRun = (run: ActiveRun) => {
    setRuns((prev) => ({ ...prev, [run.run_id]: run }));
    setSettledRuns((prev) => {
      if (!prev[run.run_id]) return prev;
      const next = { ...prev };
      delete next[run.run_id];
      return next;
    });
    setSelectedRunId(run.run_id);
    const curSess = selectedSessionRef.current;
    if (curSess && (curSess.harness !== run.harness || (run.session_id && curSess.id !== run.session_id))) {
      setSelectedSession(null);
      setTranscript([]);
      setTranscriptHasMore(false);
      setTranscriptTotal(0);
      setTranscriptNextBefore(0);
    }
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
        session_id:
          activeRun?.harness === harness && activeRun.session_id
            ? activeRun.session_id
            : selectedSession?.harness === harness
              ? selectedSession.id
              : "",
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
      activateRun(res.run);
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
      activateRun(res.run);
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
      activateRun(res.run);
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

  const handoffRun = async (payload: {
    target_harness: string;
    target_scope: string;
    root_id: string;
    mode: "review" | "continue";
    instruction: string;
  }) => {
    if (!rpc) return;
    const res = await rpc.call<{ run: ActiveRun }>("harness.handoff", {
      source_harness: activeRun?.harness || selectedSession?.harness || harness,
      source_session_id: activeRun?.session_id || selectedSession?.id || "",
      source_scope: activeRun?.scope || selectedSession?.scope || scope,
      ...payload,
    });
    setRuns((prev) => ({ ...prev, [res.run.run_id]: res.run }));
    setSelectedRunId(res.run.run_id);
    setSelectedSession(null);
  };

  const displayedEvents = useMemo(() => {
    if (!activeRun) return transcript;
    if (settledRuns[activeRun.run_id] && transcript.length > 0) return transcript;
    if (transcript.length === 0) return activeRun.events;
    if (activeRun.events.length === 0) return transcript;
    const firstLiveUser = activeRun.events[0]?.kind === "user" ? activeRun.events[0].content?.trim() : "";
    if (firstLiveUser) {
      const searchStart = Math.max(0, transcript.length - 8);
      for (let i = transcript.length - 1; i >= searchStart; i--) {
        if (transcript[i]?.kind === "user" && transcript[i]?.content?.trim() === firstLiveUser) {
          return [...transcript.slice(0, i), ...activeRun.events];
        }
      }
    }
    return [...transcript, ...activeRun.events];
  }, [activeRun, settledRuns, transcript]);
  useEffect(() => {
    if (!rpc || !selectedSession?.id || selectedSession.status !== "running" || activeRun) {
      return;
    }
    const targetHarness = selectedSession.harness;
    const targetScope = selectedSession.scope;
    const targetId = selectedSession.id;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      rpc
        .call<{
          events: TranscriptEvent[];
          total?: number;
          has_more?: boolean;
          next_before?: number;
        }>("harness.transcript", {
          harness: targetHarness,
          scope: targetScope,
          session_id: targetId,
          limit: 220,
        })
        .then((res) => {
          const cur = selectedSessionRef.current;
          if (!cur || cur.id !== targetId || cur.harness !== targetHarness) return;
          const evs = res.events || [];
          if (evs.length > 0) {
            setTranscript(evs);
            setTranscriptHasMore(Boolean(res.has_more));
            setTranscriptTotal(res.total ?? evs.length);
            setTranscriptNextBefore(res.next_before ?? 0);
          }
        })
        .catch(() => {});
    }, 3500);
    return () => window.clearInterval(timer);
  }, [rpc, selectedSession?.id, selectedSession?.harness, selectedSession?.scope, selectedSession?.status, activeRun]);

  const isActiveRunning = activeRun
    ? activeRun.status === "running" || activeRun.status === "waiting_approval"
    : selectedSession?.status === "running";

  return {
    probes,
    catalogs,
    quotas,
    sessions,
    runs,
    sessionsLoading,
    probesLoading,
    transcriptLoading,
    transcriptHasMore,
    transcriptTotal,
    loadingOlder,
    selectedSession,
    selectedRunId,
    activeRun,
    displayedEvents,
    isActiveRunning,
    harness,
    scope,
    rootId,
    submitting,
    err,
    setScope,
    setRootId,
    setErr,
    changeHarness,
    loadAll,
    refreshCatalogs,
    refreshQuotas,
    openSession,
    loadOlderTranscript,
    openRun,
    startNewThread,
    submitComposerRun,
    triggerReview,
    applyReviewFix,
    dismissReview,
    approveTool,
    cancelRun,
    handoffRun,
  };
}
