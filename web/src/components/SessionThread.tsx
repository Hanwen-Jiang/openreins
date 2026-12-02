import React, { useEffect, useMemo, useState } from "react";
import { FileEdit, FileText, GitCompare, Globe, Paperclip, Search, Terminal, Wrench } from "lucide-react";
import type { ActiveRun, QuestionItem, TranscriptEvent } from "../types";
import { MarkdownContent } from "../lib/markdown";
import { HARNESS_LABELS } from "../lib/workspaces";
import { AgentHandoff, type Handoff, type HandoffAgent, type HandoffTask } from "./ui/agent-handoff-clean";
import { ApprovalCard, type ApprovalDetail, type ApprovalRisk } from "./ui/approval-card-clean";
import { Avatar } from "./ui/avatar-clean";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { DecisionCard, type Decision, type DecisionAnswer } from "./ui/decision-card-clean";
import { MessageActions } from "./ui/message-actions-clean";
import { Skeleton } from "./ui/shimmer-loader";
import { ThinkingLoader } from "./ui/thinking-loader-clean";
import { ThinkingState, type ThinkingStep } from "./ui/thinking-state-clean";
import { ToolCallCard, ToolCallGroup, type ToolCallStatus } from "./ui/tool-call-card-clean";

interface Props {
  events: TranscriptEvent[];
  loading?: boolean;
  isRunning?: boolean;
  showThinking?: boolean;
  activeRun?: ActiveRun | null;
  currentHarness?: string;
  hasTargetSession?: boolean;
  hasMoreHistory?: boolean;
  totalEvents?: number;
  loadingOlder?: boolean;
  onLoadOlder?: () => Promise<void> | void;
  onApprove: (
    approvalId: string,
    approved: boolean,
    note?: string,
    answers?: Record<string, string>
  ) => Promise<void> | void;
  onTriggerReview?: (reviewerHarness?: string) => Promise<void> | void;
  onSelectRun?: (runId: string) => void;
}

type MergedTool = TranscriptEvent & {
  parsedArgs?: Record<string, unknown> | string;
  mergedOutput?: unknown;
  parsedError?: string;
};

type Segment =
  | { type: "event"; event: TranscriptEvent }
  | { type: "tool_group"; tools: MergedTool[] }
  | { type: "thinking_group"; steps: ThinkingStep[] };

export const SessionThread: React.FC<Props> = ({
  events,
  loading = false,
  isRunning = false,
  showThinking = true,
  activeRun,
  currentHarness,
  hasTargetSession = false,
  hasMoreHistory = false,
  totalEvents = 0,
  loadingOlder = false,
  onLoadOlder,
  onApprove,
  onTriggerReview,
  onSelectRun,
}) => {
  // All hooks must remain unconditional above every early return (React Rules of Hooks).
  const segments = useMemo(() => buildSegments(events), [events]);
  const [pipeBusy, setPipeBusy] = useState(false);

  const effHarness = activeRun?.harness || currentHarness || "antigravity";
  const defaultReviewer = effHarness === "codex" ? "claude-code" : "codex";
  const isPipelineStage =
    Boolean(activeRun?.pipeline_role) &&
    (activeRun?.pipeline_role !== "writer" || Boolean(activeRun?.auto_review));
  const canTriggerManualReview =
    Boolean(onTriggerReview) &&
    !isRunning &&
    events.length > 0 &&
    activeRun?.pipeline_role !== "reviewer" &&
    (activeRun?.status === "completed" || (!activeRun && hasTargetSession));

  const pipelineRelay = useMemo(() => {
    if (!isPipelineStage || !activeRun) return null;
    const writerH =
      activeRun.origin_harness ||
      (activeRun.pipeline_role === "writer" ? activeRun.harness : "antigravity");
    const reviewerH =
      activeRun.reviewer_harness ||
      (activeRun.pipeline_role === "reviewer"
        ? activeRun.harness
        : writerH === "codex"
          ? "claude-code"
          : "codex");

    const agents: HandoffAgent[] = [
      {
        id: "writer",
        name: HARNESS_LABELS[writerH] || writerH,
        model: "Writer",
        avatar: <Avatar kind="agent" size={20} seed={writerH} />,
        description: "Implements changes",
      },
      {
        id: "reviewer",
        name: HARNESS_LABELS[reviewerH] || reviewerH,
        model: "Reviewer",
        avatar: <Avatar kind="agent" size={20} seed={reviewerH} />,
        description: "Read-only diff review",
      },
    ];
    const handoffs: Handoff[] = [
      {
        id: `ho_${activeRun.run_id}`,
        from: "writer",
        to: "reviewer",
        task: "Cross-harness verification",
        items: [
          { id: "diff", label: "Git diff & touched files", kind: "file" },
          { id: "sess", label: activeRun.origin_session_id ? `Session #${activeRun.origin_session_id.slice(0, 8)}` : "Conversation context", kind: "source" },
        ],
      },
    ];
    const tasks: HandoffTask[] = [
      {
        id: activeRun.run_id,
        title: "Cross-harness verification",
        status: activeRun.status === "error" ? "warning" : activeRun.status === "completed" ? "done" : "working",
        agent: activeRun.pipeline_role === "reviewer" ? "reviewer" : "writer",
        note: activeRun.status,
      },
    ];
    return { agents, handoffs, tasks };
  }, [isPipelineStage, activeRun]);

  if (loading && events.length === 0) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading conversation"
        style={{ maxWidth: 740, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 18 }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Skeleton width="42%" height={38} radius={14} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Skeleton width="88%" height={14} />
          <Skeleton width="76%" height={14} />
          <Skeleton width="64%" height={14} />
        </div>
        <Skeleton width="100%" height={42} radius={10} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Skeleton width="92%" height={14} />
          <Skeleton width="70%" height={14} />
        </div>
      </div>
    );
  }

  const lastSeg = segments[segments.length - 1];
  const hasRunningTool =
    lastSeg?.type === "tool_group" && lastSeg.tools.some((t) => t.tool_status === "running");
  const waitingApproval =
    lastSeg?.type === "event" &&
    (lastSeg.event.kind === "approval_request" || lastSeg.event.kind === "question_request");
  const shouldShowThinking = showThinking && isRunning && !hasRunningTool && !waitingApproval;

  return (
    <div style={{ maxWidth: 740, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 18 }}>
      {hasMoreHistory && onLoadOlder && (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button
            size="sm"
            variant="secondary"
            loading={loadingOlder}
            onClick={() => onLoadOlder()}
          >
            Load earlier messages ({events.length} of {totalEvents || "…"} shown)
          </Button>
        </div>
      )}

      {!loading && events.length === 0 && (
        <div style={{ textAlign: "center", padding: "36px 12px", fontSize: 13, color: "var(--muted)" }}>
          No messages recorded in this session yet. Send a prompt below to continue.
        </div>
      )}

      {pipelineRelay && activeRun && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <AgentHandoff
            agents={pipelineRelay.agents}
            handoffs={pipelineRelay.handoffs}
            tasks={pipelineRelay.tasks}
          />
          {activeRun.linked_run_id && onSelectRun && (
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Button size="sm" variant="secondary" onClick={() => onSelectRun(activeRun.linked_run_id!)}>
                {activeRun.pipeline_role === "writer"
                  ? "Open Stage 2 Review"
                  : activeRun.pipeline_role === "reviewer"
                    ? "Open Fix Run"
                    : "Open Linked Run"}
              </Button>
            </div>
          )}
        </div>
      )}

      {segments.map((seg, i) => {
        if (seg.type === "thinking_group") {
          const isLastThinking = isRunning && i === segments.length - 1;
          return (
            <ThinkingState
              key={`th_${i}`}
              steps={seg.steps}
              stepMs={isLastThinking ? 900 : 0}
              doneLabel="Thought process"
              collapseOnDone={!isLastThinking}
            />
          );
        }

        if (seg.type === "tool_group") {
          if (seg.tools.length === 1) {
            const t = seg.tools[0];
            return renderToolCallCard(t, `tc_${t.tool_id || i}`);
          }
          const anyRunning = seg.tools.some((t) => t.tool_status === "running");
          const anyError = seg.tools.some((t) => t.tool_status === "error");
          return (
            <ToolCallGroup
              key={`tg_${i}`}
              label={buildGroupLabel(seg.tools)}
              runningLabel="Working…"
              defaultOpen={anyRunning || anyError}
            >
              {seg.tools.map((t, ti) => renderToolCallCard(t, `${t.tool_id || ti}`))}
            </ToolCallGroup>
          );
        }

        const ev = seg.event;
        if (ev.kind === "user") {
          const parsed = parseUserBubbleContent(ev.content || "");
          return (
            <div key={`u_${ev.index}_${i}`} style={{ display: "flex", justifyContent: "flex-end" }}>
              <div className="user-bubble">
                {parsed.attachments.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 6,
                      marginBottom: parsed.body ? 8 : 0,
                    }}
                  >
                    {parsed.attachments.map((att, idx) => (
                      <span
                        key={`${att}_${idx}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          padding: "3px 8px",
                          borderRadius: 8,
                          background: "rgba(255, 255, 255, 0.14)",
                          border: "1px solid rgba(255, 255, 255, 0.2)",
                          fontSize: 11.5,
                          lineHeight: 1.35,
                          maxWidth: 260,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                        title={att}
                      >
                        <Paperclip size={11} style={{ flexShrink: 0, opacity: 0.85 }} />
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{att}</span>
                      </span>
                    ))}
                  </div>
                )}
                {parsed.body}
              </div>
            </div>
          );
        }

        if (ev.kind === "approval_request") {
          return (
            <ThreadApproval
              key={ev.approval_id || `apr_${i}`}
              event={ev}
              events={events}
              onApprove={onApprove}
            />
          );
        }

        if (ev.kind === "question_request") {
          const resolved = events.find(
            (e) => e.kind === "approval_resolved" && e.approval_id === ev.approval_id
          );
          const qs = ev.questions || [];
          return (
            <div
              key={ev.approval_id || `q_${i}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 12.5,
                color: "var(--muted)",
                padding: "4px 2px",
              }}
            >
              <Badge tone={resolved ? (resolved.approved === false ? "neutral" : "success") : "warning"}>
                {resolved ? (resolved.approved === false ? "Skipped" : "Answered") : "Waiting in Decision Card"}
              </Badge>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {qs[0]?.question || "Clarifying question"}
                {resolved?.content ? ` — ${resolved.content}` : ""}
              </span>
            </div>
          );
        }

        if (ev.kind === "approval_resolved") {
          return null;
        }

        if (ev.kind === "error") {
          return (
            <div key={`err_${i}`} style={{ alignSelf: "flex-start", maxWidth: "100%" }}>
              <Badge tone="danger" style={{ whiteSpace: "pre-wrap", padding: "6px 10px", height: "auto" }}>
                {ev.content}
              </Badge>
            </div>
          );
        }

        if (ev.kind === "status") {
          return (
            <div key={`st_${i}`} style={{ fontSize: 12, color: "var(--muted)" }}>
              {ev.content}
            </div>
          );
        }

        const text = ev.content || "";
        const isLastAssistant = isRunning && i === segments.length - 1;
        return (
          <div key={`a_${ev.index}_${i}`} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{ paddingTop: 3, flexShrink: 0 }}>
              <Avatar
                kind="agent"
                size={24}
                seed={effHarness}
                name={HARNESS_LABELS[effHarness] || effHarness}
                working={isLastAssistant}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
              <MarkdownContent content={text} />
              <MessageActions text={text} actions={["copy"]} />
            </div>
          </div>
        );
      })}

      {shouldShowThinking && (
        <div style={{ paddingLeft: 36 }}>
          <ThinkingLoader phases={["Thinking", "Working…"]} size="sm" variant="pill" />
        </div>
      )}

      {activeRun?.pipeline_role === "reviewer" &&
        activeRun.status === "completed" &&
        activeRun.linked_run_id && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, paddingTop: 6 }}>
            <span style={{ fontSize: 12.5, color: "var(--muted)" }}>
              ✓ Review findings handed off to <strong>{activeRun.origin_harness || "writer"}</strong>
            </span>
            {onSelectRun && (
              <Button size="sm" variant="secondary" onClick={() => onSelectRun(activeRun.linked_run_id!)}>
                View Fix Run
              </Button>
            )}
          </div>
        )}

      {canTriggerManualReview && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            paddingTop: 10,
            borderTop: "1px solid var(--line)",
          }}
        >
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Cross-harness verification</span>
          <Button
            size="sm"
            variant="secondary"
            icon={<GitCompare size={13} />}
            loading={pipeBusy}
            onClick={async () => {
              if (!onTriggerReview) return;
              setPipeBusy(true);
              try {
                await onTriggerReview(defaultReviewer);
              } finally {
                setPipeBusy(false);
              }
            }}
          >
            Review Changes with {defaultReviewer === "claude-code" ? "Claude Code" : "Codex"}
          </Button>
        </div>
      )}
    </div>
  );
};

/** Docked affectUI DecisionCard rendered above AgentComposer for HILOOP questions & Stage-2 Review decisions. */
export const SessionDecisionDock: React.FC<{
  events: TranscriptEvent[];
  activeRun: ActiveRun | null;
  currentHarness: string;
  onApprove: (
    approvalId: string,
    approved: boolean,
    note?: string,
    answers?: Record<string, string>
  ) => Promise<void> | void;
  onApplyReviewFix?: (extraNote?: string) => Promise<void> | void;
  onDismissReview?: () => Promise<void> | void;
}> = ({
  events,
  activeRun,
  currentHarness,
  onApprove,
  onApplyReviewFix,
  onDismissReview,
}) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [partialAnswers, setPartialAnswers] = useState<Record<string, string>>({});
  const [dismissedIds, setDismissedIds] = useState<Record<string, boolean>>({});

  const pendingQuestionEvent = useMemo(() => {
    const resolved = new Set(
      events.filter((e) => e.kind === "approval_resolved" && e.approval_id).map((e) => e.approval_id!)
    );
    return events.find(
      (e) =>
        e.kind === "question_request" &&
        e.approval_id &&
        !resolved.has(e.approval_id) &&
        !dismissedIds[e.approval_id]
    );
  }, [events, dismissedIds]);

  useEffect(() => {
    setQuestionIndex(0);
    setPartialAnswers({});
  }, [pendingQuestionEvent?.approval_id]);

  const reviewNeedsDecision =
    Boolean(activeRun) &&
    activeRun?.pipeline_role === "reviewer" &&
    activeRun?.status === "completed" &&
    !activeRun?.review_dismissed &&
    !activeRun?.linked_run_id;

  const decisions: Decision[] = useMemo(() => {
    const list: Decision[] = [];
    if (pendingQuestionEvent && pendingQuestionEvent.questions && pendingQuestionEvent.questions.length > 0) {
      const qs: QuestionItem[] = pendingQuestionEvent.questions;
      const curQ = qs[Math.min(questionIndex, qs.length - 1)];
      const optRows = (curQ.options || []).slice(0, 5).map((opt, idx) => {
        const cleanTitle = opt.label.replace(/^\(Recommended\)\s*/i, "").trim();
        const isRec =
          /^\(Recommended\)/i.test(opt.label) || idx === 0 && qs.length === 1 && /recommended/i.test(opt.label);
        return {
          id: opt.label,
          title: cleanTitle || opt.label,
          summary: opt.description,
          recommended: isRec,
        };
      });
      list.push({
        id: `q:${pendingQuestionEvent.approval_id}:${questionIndex}`,
        task: curQ.header || (qs.length > 1 ? `Question ${questionIndex + 1} of ${qs.length}` : HARNESS_LABELS[currentHarness] || currentHarness),
        question: curQ.question,
        kind: "decision",
        options: optRows,
      });
    } else if (reviewNeedsDecision && activeRun) {
      const targetName = HARNESS_LABELS[activeRun.origin_harness || ""] || activeRun.origin_harness || "writer";
      list.push({
        id: `rev:${activeRun.run_id}`,
        task: `Stage 2 Review · ${targetName}`,
        question: `Review finished. Hand findings back to ${targetName} for 1-click repair?`,
        kind: "decision",
        options: [
          {
            id: "fix",
            title: `Fix with ${targetName}`,
            summary: `Resume ${targetName} and resolve review findings`,
            recommended: true,
          },
          {
            id: "dismiss",
            title: "Dismiss review",
            summary: "Accept current code without another automated edit pass",
          },
        ],
      });
    }
    return list;
  }, [pendingQuestionEvent, questionIndex, currentHarness, reviewNeedsDecision, activeRun]);

  if (decisions.length === 0) return null;

  const handleDecide = async (id: string, answer: DecisionAnswer) => {
    if (id.startsWith("q:") && pendingQuestionEvent?.approval_id && pendingQuestionEvent.questions) {
      const qs = pendingQuestionEvent.questions;
      const chosenText =
        typeof answer === "string"
          ? answer
          : answer.option || answer.text || qs[questionIndex]?.options?.[0]?.label || "";
      const nextAnswers = { ...partialAnswers, [String(questionIndex)]: chosenText };
      if (questionIndex + 1 < qs.length) {
        setPartialAnswers(nextAnswers);
        setQuestionIndex((idx) => idx + 1);
        return;
      }
      const approvalId = pendingQuestionEvent.approval_id;
      setDismissedIds((prev) => ({ ...prev, [approvalId]: true }));
      const note = Object.values(nextAnswers).filter(Boolean).join(" · ");
      await onApprove(approvalId, true, note || undefined, nextAnswers);
      return;
    }

    if (id.startsWith("rev:")) {
      if (typeof answer === "object" && answer.option === "dismiss") {
        await onDismissReview?.();
        return;
      }
      const note = typeof answer === "object" && answer.text ? answer.text : undefined;
      await onApplyReviewFix?.(note);
    }
  };

  return (
    <div style={{ maxWidth: 740, width: "100%", margin: "0 auto", padding: "0 24px 6px" }}>
      <DecisionCard decisions={decisions} onDecide={handleDecide} />
    </div>
  );
};

function renderToolCallCard(tool: MergedTool, key: string) {
  const status = toToolStatus(tool.tool_status);
  const name = tool.tool_name || "tool";
  const summary = summarizeToolCall(name, tool.parsedArgs, status);
  return (
    <ToolCallCard
      key={key}
      name={name}
      summary={summary}
      icon={pickToolIcon(name)}
      status={status}
      args={tool.parsedArgs}
      result={tool.mergedOutput}
      error={tool.parsedError}
      startedAt={status === "running" && tool.timestamp ? tool.timestamp * 1000 : undefined}
    />
  );
}

const ThreadApproval: React.FC<{
  event: TranscriptEvent;
  events: TranscriptEvent[];
  onApprove: (approvalId: string, approved: boolean) => Promise<void> | void;
}> = ({ event, events, onApprove }) => {
  const resolved = events.find(
    (e) => e.kind === "approval_resolved" && e.approval_id === event.approval_id
  );
  const [localDecision, setLocalDecision] = useState<boolean | null>(null);
  const decided = resolved?.approved !== undefined ? resolved.approved : localDecision;
  const status = decided === null ? "pending" : decided ? "approved" : "denied";

  const parsed = parseLooseArgs(event.tool_args);
  const details: ApprovalDetail[] = [];
  if (parsed && typeof parsed === "object") {
    for (const [k, v] of Object.entries(parsed).slice(0, 5)) {
      details.push({
        label: k,
        value: typeof v === "string" ? v : JSON.stringify(v),
      });
    }
  } else if (typeof parsed === "string" && parsed) {
    details.push({ label: "Arguments", value: parsed });
  }

  const toolName = event.tool_name || "tool";
  const risk: ApprovalRisk = /bash|exec|command|shell|delete|remove|write|rm/i.test(toolName)
    ? "high"
    : "medium";

  return (
    <ApprovalCard
      title={`Approve ${toolName}`}
      description={summarizeToolCall(toolName, parsed, "running")}
      risk={risk}
      details={details.length > 0 ? details : undefined}
      status={status}
      allowAlways={false}
      actions="card"
      label="Human approval required"
      onApprove={async () => {
        if (!event.approval_id) return;
        setLocalDecision(true);
        await onApprove(event.approval_id, true);
      }}
      onDeny={async () => {
        if (!event.approval_id) return;
        setLocalDecision(false);
        await onApprove(event.approval_id, false);
      }}
    />
  );
};

function buildSegments(events: TranscriptEvent[]): Segment[] {
  const segments: Segment[] = [];
  const toolIndexByID = new Map<string, MergedTool>();
  let lastToolRef: MergedTool | null = null;

  for (const ev of events) {
    if (ev.kind === "thinking_summary") {
      const txt = (ev.content || "").trim();
      if (!txt) continue;
      const step: ThinkingStep = { kind: "step", label: txt.split("\n")[0].slice(0, 120) };
      const prev = segments[segments.length - 1];
      if (prev && prev.type === "thinking_group") {
        prev.steps.push(step);
      } else {
        segments.push({ type: "thinking_group", steps: [step] });
      }
      continue;
    }

    if (ev.kind === "tool_call") {
      const nameLower = (ev.tool_name || "").toLowerCase();
      if (nameLower === "tool_result" || nameLower === "tool_output") {
        const target = (ev.tool_id && toolIndexByID.get(ev.tool_id)) || lastToolRef;
        const outVal = parseLooseValue(ev.tool_output || ev.content);
        if (target && outVal !== undefined) {
          target.mergedOutput = outVal;
          if (ev.tool_status === "error") {
            target.tool_status = "error";
            target.parsedError = typeof outVal === "string" ? outVal : JSON.stringify(outVal);
          } else if (target.tool_status === "running") {
            target.tool_status = "success";
          }
          continue;
        }
      }

      const parsedArgs = parseLooseArgs(ev.tool_args);
      const mergedOut = parseLooseValue(ev.tool_output);
      const item: MergedTool = {
        ...ev,
        parsedArgs,
        mergedOutput: mergedOut,
        parsedError: ev.tool_status === "error" && typeof mergedOut === "string" ? mergedOut : undefined,
      };
      if (ev.tool_id) {
        toolIndexByID.set(ev.tool_id, item);
      }
      lastToolRef = item;

      const prev = segments[segments.length - 1];
      if (prev && prev.type === "tool_group") {
        prev.tools.push(item);
      } else {
        segments.push({ type: "tool_group", tools: [item] });
      }
      continue;
    }

    segments.push({ type: "event", event: ev });
  }

  return segments;
}

function parseLooseArgs(raw?: string): Record<string, unknown> | string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const obj = JSON.parse(trimmed);
    if (obj && typeof obj === "object" && !Array.isArray(obj)) {
      return obj as Record<string, unknown>;
    }
    return trimmed;
  } catch {
    return trimmed;
  }
}

function parseLooseValue(raw?: string): unknown {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    return JSON.parse(trimmed);
  } catch {
    return trimmed;
  }
}

function toToolStatus(raw?: string): ToolCallStatus {
  if (raw === "error") return "error";
  if (raw === "success") return "success";
  return "running";
}

function pickToolIcon(name: string) {
  const n = name.toLowerCase();
  if (/read|view|open|file|cat/.test(n)) return <FileText size={14} />;
  if (/edit|write|patch|replace/.test(n)) return <FileEdit size={14} />;
  if (/run|cmd|bash|exec|shell|command|terminal/.test(n)) return <Terminal size={14} />;
  if (/find|grep|search|list/.test(n)) return <Search size={14} />;
  if (/web|url|fetch|browser|tavily/.test(n)) return <Globe size={14} />;
  return <Wrench size={14} />;
}

function summarizeToolCall(
  name: string,
  args: Record<string, unknown> | string | undefined,
  status: ToolCallStatus
): string | undefined {
  if (!args) return status === "running" ? undefined : name;
  if (typeof args === "string") {
    return args.length > 72 ? args.slice(0, 69) + "…" : args;
  }
  const keys = ["CommandLine", "command", "cmd", "AbsolutePath", "TargetFile", "Path", "path", "query", "SearchPath", "url"];
  for (const k of keys) {
    const v = args[k];
    if (typeof v === "string" && v.trim()) {
      const s = v.trim();
      return s.length > 72 ? s.slice(0, 69) + "…" : s;
    }
  }
  return undefined;
}

function buildGroupLabel(tools: MergedTool[]): string {
  const n = tools.length;
  const allRead = tools.every((t) => /read|view|list|find|grep|search/i.test(t.tool_name || ""));
  if (allRead) return `Inspected ${n} steps`;
  const allCmd = tools.every((t) => /run|cmd|bash|exec|command|shell/i.test(t.tool_name || ""));
  if (allCmd) return `Ran ${n} commands`;
  return `Worked through ${n} tool calls`;
}

function parseUserBubbleContent(raw: string): { attachments: string[]; body: string } {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("Attached context:\n")) {
    return { attachments: [], body: raw };
  }
  const rest = trimmed.slice("Attached context:\n".length);
  const splitIdx = rest.indexOf("\n\n");
  const headerBlock = splitIdx >= 0 ? rest.slice(0, splitIdx) : rest;
  const body = splitIdx >= 0 ? rest.slice(splitIdx + 2) : "";
  const attachments: string[] = [];
  for (const line of headerBlock.split("\n")) {
    const clean = line.trim().replace(/^-\s*/, "");
    if (!clean) continue;
    // Extract concise filename / label if formatted as `image: /path/to/file` or `/tmp/.../name`
    const backtickMatch = clean.match(/`([^`]+)`/);
    if (backtickMatch?.[1]) {
      attachments.push(backtickMatch[1]);
      continue;
    }
    const colonPath = clean.match(/^[^:]+:\s*(.+)$/);
    const candidate = colonPath?.[1] || clean;
    const parts = candidate.split(/[\\/]/).filter(Boolean);
    attachments.push(parts.length > 0 ? parts[parts.length - 1] : clean);
  }
  return { attachments, body };
}
