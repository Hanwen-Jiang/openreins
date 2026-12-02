import React, { useMemo, useState } from "react";
import { FileCode2, FolderSearch, GitCommit, Globe, Terminal } from "lucide-react";
import type { ActiveRun, HarnessCatalog, HarnessProbe, HarnessQuota, SessionSummary } from "../types";
import { HARNESS_LABELS, HARNESS_ORDER } from "../lib/workspaces";
import { formatQuotaShortSummary } from "./QuotaPill";
import {
  AgentFleet,
  type FleetAction,
  type FleetAgent,
  type FleetAgentStatus,
  type FleetStep,
} from "./ui/agent-fleet-clean";
import { AgentHandoff, type Handoff, type HandoffAgent, type HandoffTask } from "./ui/agent-handoff-clean";
import { AgentInbox, type AgentTask } from "./ui/agent-inbox-clean";
import { AutonomyDial, type AgentAction, type AutonomyLevel } from "./ui/autonomy-dial-clean";
import { Avatar } from "./ui/avatar-clean";
import { Button } from "./ui/button-clean";

interface Props {
  probes: HarnessProbe[];
  catalogs: HarnessCatalog[];
  quotas?: Record<string, HarnessQuota>;
  runs: Record<string, ActiveRun>;
  sessions: SessionSummary[];
  activeHarness: string;
  onOpenRun: (runId: string) => void;
  onOpenSession: (session: SessionSummary) => void;
  onApprove: (approvalId: string, approved: boolean) => void;
  onSelectHarness: (harness: string) => void;
  onRefresh: () => void;
}

const AUTONOMY_ACTIONS: AgentAction[] = [
  { id: "read", label: "Read files & inspect repository", detail: "Authorized workspace roots", risk: "safe", icon: <FolderSearch size={15} /> },
  { id: "edit", label: "Modify workspace files & patches", detail: "Write-enabled folders", risk: "risky", icon: <FileCode2 size={15} /> },
  { id: "shell", label: "Execute terminal & build commands", detail: "Host shell runtime", risk: "risky", icon: <Terminal size={15} /> },
  { id: "web", label: "Fetch remote docs & search web", detail: "Outbound network tools", risk: "safe", icon: <Globe size={15} /> },
  { id: "git", label: "Commit changes & run deploy scripts", detail: "Version control & production", risk: "destructive", icon: <GitCommit size={15} /> },
];

export const AgentFleetView: React.FC<Props> = ({
  probes,
  catalogs,
  quotas,
  runs,
  sessions,
  activeHarness,
  onOpenRun,
  onOpenSession,
  onApprove,
  onSelectHarness,
  onRefresh,
}) => {
  const [dialLevel, setDialLevel] = useState<AutonomyLevel>(1);

  const runList = useMemo(
    () => Object.values(runs).sort((a, b) => b.started_at - a.started_at),
    [runs]
  );

  // Build affectUI AgentFleet tree grouped by installed AI coding harness
  const fleetAgents: FleetAgent[] = useMemo(() => {
    const orderedProbes = [...probes].sort((a, b) => {
      const ia = HARNESS_ORDER.indexOf(a.id);
      const ib = HARNESS_ORDER.indexOf(b.id);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0) return -1;
      if (ib >= 0) return 1;
      return a.name.localeCompare(b.name);
    });

    return orderedProbes
      .filter((p) => p.installed)
      .map((p) => {
        const hRuns = runList.filter((r) => r.harness === p.id);
        const hSessions = sessions.filter((s) => s.harness === p.id).slice(0, 5);
        const cat = catalogs.find((c) => c.harness === p.id);

        const waitingRun = hRuns.find((r) => r.status === "waiting_approval");
        const runningCount = hRuns.filter((r) => r.status === "running").length;
        const failedRun = hRuns.find((r) => r.status === "error");

        let status: FleetAgentStatus = "queued";
        if (waitingRun) status = "waiting";
        else if (runningCount > 0 || p.running) status = "running";
        else if (failedRun) status = "failed";
        else if (hRuns.length > 0 || hSessions.length > 0) status = "done";

        const childRuns: FleetAgent[] = hRuns.slice(0, 6).map((r) => {
          const steps: FleetStep[] = r.events
            .filter((e) => e.kind === "tool_call" && e.tool_name && e.tool_name !== "tool_result" && e.tool_name !== "tool_output")
            .slice(-6)
            .map((e) => ({
              title: e.tool_name || "Tool call",
              status: e.tool_status === "error" ? "failed" : e.tool_status === "success" ? "done" : "running",
            }));
          const pendingReq = findPendingApproval(r);
          const firstUser = r.events.find((e) => e.kind === "user")?.content;
          const errEv = r.events.find((e) => e.kind === "error")?.content;
          const rStatus: FleetAgentStatus =
            r.status === "waiting_approval"
              ? "waiting"
              : r.status === "running"
                ? "running"
                : r.status === "error"
                  ? "failed"
                  : r.status === "cancelled"
                    ? "stopped"
                    : "done";

          return {
            id: `run:${r.run_id}`,
            name: r.pipeline_role === "reviewer" ? "Reviewer" : r.pipeline_role === "fixer" ? "Fixer" : `${r.scope} run`,
            task: firstUser ? firstUser.slice(0, 72) : `Run ${r.run_id}`,
            model: r.scope,
            status: rStatus,
            steps: steps.length > 0 ? steps : undefined,
            ask: pendingReq ? `Approve ${pendingReq.tool_name || "action"}: ${(pendingReq.tool_args || "").slice(0, 120)}` : undefined,
            error: errEv,
            started: r.started_at ? r.started_at * 1000 : undefined,
          };
        });

        const coveredSessionIds = new Set(hRuns.map((r) => r.session_id).filter(Boolean));
        const childSessions: FleetAgent[] = hSessions
          .filter((s) => !coveredSessionIds.has(s.id))
          .slice(0, Math.max(0, 5 - childRuns.length))
          .map((s) => ({
            id: `sess:${s.harness}:${s.id}`,
            name: s.scope,
            task: s.title || s.id.slice(0, 8),
            status: s.status === "running" ? "running" : "done",
            started: s.updated_at ? s.updated_at * 1000 : undefined,
            ended: s.status === "running" ? undefined : s.updated_at ? s.updated_at * 1000 : undefined,
          }));

        const children = [...childRuns, ...childSessions];
        const summaryTask =
          runningCount > 0
            ? `${runningCount} active run${runningCount > 1 ? "s" : ""} executing`
            : hSessions[0]?.title || `Ready · ${cat?.default_model || "profile default"}`;

        const qShort = formatQuotaShortSummary(quotas?.[p.id]);
        const baseModel = cat?.default_model || `Tier ${p.tier}`;
        const modelLabel = qShort && qShort !== "Ready" ? `${baseModel} · ${qShort}` : baseModel;

        return {
          id: p.id,
          name: HARNESS_LABELS[p.id] || p.name,
          model: modelLabel,
          avatar: <Avatar kind="agent" size={24} seed={p.id} working={status === "running"} />,
          task: summaryTask,
          status,
          children: children.length > 0 ? children : undefined,
        };
      });
  }, [probes, catalogs, quotas, runList, sessions]);

  // Build affectUI AgentInbox tasks from runs & recent sessions
  const inboxTasks: AgentTask[] = useMemo(() => {
    const tasks: AgentTask[] = runList.map((r) => {
      const firstUser = r.events.find((e) => e.kind === "user")?.content;
      const errEv = r.events.find((e) => e.kind === "error")?.content;
      const toolCount = r.events.filter((e) => e.kind === "tool_call").length;
      const steps = r.events
        .filter((e) => e.kind === "tool_call" || e.kind === "status" || e.kind === "approval_request")
        .slice(-4)
        .map((e) => ({
          label: e.tool_name || e.content || e.kind,
        }));
      const status: AgentTask["status"] =
        r.status === "waiting_approval"
          ? "waiting"
          : r.status === "error"
            ? "failed"
            : r.status === "completed" || r.status === "cancelled"
              ? "done"
              : "running";

      return {
        id: r.run_id,
        title: firstUser ? firstUser.slice(0, 68) : `${HARNESS_LABELS[r.harness] || r.harness} · ${r.run_id}`,
        description: errEv || (r.pipeline_role ? `Pipeline ${r.pipeline_role} stage (${r.scope})` : `Workspace session #${r.session_id.slice(0, 8)}`),
        agent: HARNESS_LABELS[r.harness] || r.harness,
        status,
        startedAt: r.started_at ? r.started_at * 1000 : undefined,
        tools: toolCount,
        steps,
      };
    });

    return tasks;
  }, [runList]);

  // Build Cross-Harness Pipeline Handoff visualization
  const handoffModel = useMemo(() => {
    const pipelineRun = runList.find((r) => r.pipeline_role || r.auto_review || r.linked_run_id);
    const writerH = pipelineRun?.origin_harness || (pipelineRun?.pipeline_role === "writer" ? pipelineRun.harness : "antigravity");
    const reviewerH = pipelineRun?.reviewer_harness || (pipelineRun?.pipeline_role === "reviewer" ? pipelineRun.harness : writerH === "codex" ? "claude-code" : "codex");
    const fixerH = writerH;

    const agents: HandoffAgent[] = [
      {
        id: "writer",
        name: `Writer · ${HARNESS_LABELS[writerH] || writerH}`,
        model: catalogs.find((c) => c.harness === writerH)?.default_model || writerH,
        avatar: <Avatar kind="agent" size={24} seed={writerH} working={pipelineRun?.pipeline_role === "writer" && pipelineRun.status === "running"} />,
        description: "Implements requested code & workspace edits",
      },
      {
        id: "reviewer",
        name: `Reviewer · ${HARNESS_LABELS[reviewerH] || reviewerH}`,
        model: catalogs.find((c) => c.harness === reviewerH)?.default_model || reviewerH,
        avatar: <Avatar kind="agent" size={24} seed={reviewerH} working={pipelineRun?.pipeline_role === "reviewer" && pipelineRun.status === "running"} />,
        description: "Independent read-only audit on git diff",
      },
      {
        id: "fixer",
        name: `Fixer · ${HARNESS_LABELS[fixerH] || fixerH}`,
        model: "Resume Writer",
        avatar: <Avatar kind="agent" size={24} seed={`${fixerH}_fix`} working={pipelineRun?.pipeline_role === "fixer" && pipelineRun.status === "running"} />,
        description: "Applies approved review fixes in original session",
      },
    ];

    const latestTitle =
      pipelineRun?.events.find((e) => e.kind === "user")?.content?.slice(0, 48) ||
      "Cross-harness Write → Review → Fix";

    const handoffs: Handoff[] = [
      {
        id: `ho_${pipelineRun?.run_id || "ready"}_1`,
        from: "writer",
        to: "reviewer",
        task: latestTitle,
        items: [
          { id: "diff", label: "Uncommitted Git diff", kind: "file" },
          { id: "ctx", label: "Original session transcript", kind: "source" },
        ],
      },
      {
        id: `ho_${pipelineRun?.run_id || "ready"}_2`,
        from: "reviewer",
        to: "fixer",
        task: latestTitle,
        items: [
          { id: "findings", label: "Read-only review findings", kind: "decision" },
          { id: "notes", label: "Optional human steer note", kind: "note" },
        ],
      },
    ];

    const tasks: HandoffTask[] = pipelineRun
      ? [
          {
            id: pipelineRun.run_id,
            title: latestTitle,
            status:
              pipelineRun.status === "completed"
                ? "done"
                : pipelineRun.status === "error"
                  ? "warning"
                  : "working",
            agent: pipelineRun.pipeline_role === "reviewer" ? "reviewer" : pipelineRun.pipeline_role === "fixer" ? "fixer" : "writer",
            note: `${HARNESS_LABELS[pipelineRun.harness] || pipelineRun.harness} · ${pipelineRun.status}`,
          },
        ]
      : [
          {
            id: "pipeline-ready",
            title: latestTitle,
            status: "todo",
            note: "Use Auto-Review in Assistant or /pipeline",
          },
        ];

    return { agents, handoffs, tasks };
  }, [runList, catalogs]);

  const handleFleetSelect = (agent: FleetAgent) => {
    if (agent.id.startsWith("run:")) {
      onOpenRun(agent.id.slice("run:".length));
      return;
    }
    if (agent.id.startsWith("sess:")) {
      const rest = agent.id.slice("sess:".length);
      const sep = rest.indexOf(":");
      const h = rest.slice(0, sep);
      const sid = rest.slice(sep + 1);
      const found = sessions.find((s) => s.harness === h && s.id === sid);
      if (found) onOpenSession(found);
      return;
    }
    onSelectHarness(agent.id);
  };

  const handleFleetResolve = (agent: FleetAgent, action: FleetAction) => {
    if (!agent.id.startsWith("run:")) return;
    const rid = agent.id.slice("run:".length);
    const run = runs[rid];
    if (!run) return;
    const pending = findPendingApproval(run);
    if (pending?.approval_id) {
      onApprove(pending.approval_id, action === "approve");
    }
  };

  return (
    <div className="page-scroll">
      <div className="page-container" style={{ gap: 28 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 620, letterSpacing: "-0.015em" }}>
              Agent Mission Control
            </h2>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--muted)" }}>
              Live multi-harness fleet, pending human decisions, and cross-harness Write → Review pipelines.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={onRefresh}>
            Refresh telemetry
          </Button>
        </div>

        {/* 1. affectUI Agent Fleet */}
        <AgentFleet
          title="Installed Harnesses"
          agents={fleetAgents}
          onSelect={handleFleetSelect}
          onResolve={handleFleetResolve}
        />

        {/* 2. affectUI Agent Inbox (Board / List) */}
        <AgentInbox
          title="Run Queue"
          tasks={inboxTasks}
          defaultView="board"
          onOpen={(t) => onOpenRun(t.id)}
          onApprove={(t) => {
            const run = runs[t.id];
            const req = run ? findPendingApproval(run) : undefined;
            if (req?.approval_id) onApprove(req.approval_id, true);
          }}
          onReject={(t) => {
            const run = runs[t.id];
            const req = run ? findPendingApproval(run) : undefined;
            if (req?.approval_id) onApprove(req.approval_id, false);
          }}
        />

        {/* 3. affectUI Cross-Harness Agent Handoff + Autonomy Dial */}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.35fr) minmax(300px, 1fr)", gap: 18, alignItems: "start" }}>
          <AgentHandoff
            agents={handoffModel.agents}
            handoffs={handoffModel.handoffs}
            tasks={handoffModel.tasks}
          />
          <AutonomyDial
            title={`${HARNESS_LABELS[activeHarness] || activeHarness} Guardrails`}
            subtitle="Preview which tool categories execute automatically vs pause for remote HITL."
            actions={AUTONOMY_ACTIONS}
            level={dialLevel}
            onLevelChange={setDialLevel}
          />
        </div>
      </div>
    </div>
  );
};

function findPendingApproval(run: ActiveRun) {
  const resolved = new Set(
    run.events
      .filter((e) => e.kind === "approval_resolved" && e.approval_id)
      .map((e) => e.approval_id!)
  );
  return run.events.find(
    (e) =>
      (e.kind === "approval_request" || e.kind === "question_request") &&
      e.approval_id &&
      !resolved.has(e.approval_id)
  );
}
