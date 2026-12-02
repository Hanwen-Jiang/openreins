import React, { useMemo, useState } from "react";
import { FileEdit, FileText, GitCompare, Globe, Search, Terminal, Wrench } from "lucide-react";
import type { ActiveRun, TranscriptEvent } from "../types";
import { MarkdownContent } from "../lib/markdown";
import { ApprovalCard, type ApprovalDetail, type ApprovalRisk } from "./ui/approval-card-clean";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { MessageActions } from "./ui/message-actions-clean";
import { Skeleton } from "./ui/shimmer-loader";
import { ThinkingLoader } from "./ui/thinking-loader-clean";
import { ToolCallCard, ToolCallGroup, type ToolCallStatus } from "./ui/tool-call-card-clean";

interface Props {
  events: TranscriptEvent[];
  loading?: boolean;
  isRunning?: boolean;
  showThinking?: boolean;
  activeRun?: ActiveRun | null;
  currentHarness?: string;
  hasTargetSession?: boolean;
  onApprove: (
    approvalId: string,
    approved: boolean,
    note?: string,
    answers?: Record<string, string>
  ) => Promise<void> | void;
  onTriggerReview?: (reviewerHarness?: string) => Promise<void> | void;
  onApplyReviewFix?: (extraNote?: string) => Promise<void> | void;
  onDismissReview?: () => Promise<void> | void;
  onSelectRun?: (runId: string) => void;
}

type MergedTool = TranscriptEvent & {
  parsedArgs?: Record<string, unknown> | string;
  mergedOutput?: unknown;
  parsedError?: string;
};

type Segment =
  | { type: "event"; event: TranscriptEvent }
  | { type: "tool_group"; tools: MergedTool[] };

export const SessionThread: React.FC<Props> = ({
  events,
  loading = false,
  isRunning = false,
  showThinking = true,
  activeRun,
  currentHarness,
  hasTargetSession = false,
  onApprove,
  onTriggerReview,
  onApplyReviewFix,
  onDismissReview,
  onSelectRun,
}) => {
  const segments = useMemo(() => buildSegments(events), [events]);
  const [fixNote, setFixNote] = useState("");
  const [pipeBusy, setPipeBusy] = useState(false);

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

  return (
    <div style={{ maxWidth: 740, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
      {isPipelineStage && activeRun && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            padding: "8px 12px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: "var(--surface)",
            fontSize: 12.5,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <Badge
              tone={
                activeRun.pipeline_role === "reviewer"
                  ? "info"
                  : activeRun.pipeline_role === "fixer"
                    ? "warning"
                    : "success"
              }
            >
              {activeRun.pipeline_role === "writer"
                ? `Stage 1/2 · ${activeRun.harness}`
                : activeRun.pipeline_role === "reviewer"
                  ? `Stage 2/2 · Review (${activeRun.harness})`
                  : `Fixing · ${activeRun.harness}`}
            </Badge>
            <span style={{ color: "var(--muted)" }}>
              {activeRun.pipeline_role === "writer" && activeRun.reviewer_harness
                ? `Auto-review paired with ${activeRun.reviewer_harness}`
                : activeRun.origin_harness
                  ? `From ${activeRun.origin_harness}${activeRun.origin_session_id ? ` #${activeRun.origin_session_id.slice(0, 8)}` : ""}`
                  : ""}
            </span>
          </div>
          {activeRun.linked_run_id && onSelectRun && (
            <Button size="sm" variant="secondary" onClick={() => onSelectRun(activeRun.linked_run_id!)}>
              {activeRun.pipeline_role === "writer"
                ? "View Stage 2 Review"
                : activeRun.pipeline_role === "reviewer"
                  ? "View Fix Run"
                  : "Open Linked Run"}
            </Button>
          )}
        </div>
      )}

      {segments.map((seg, i) => {
        if (seg.type === "tool_group") {
          if (seg.tools.length === 1) {
            const t = seg.tools[0];
            return <ToolRow key={`tc_${t.tool_id || i}`} tool={t} />;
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
              {seg.tools.map((t, ti) => (
                <ToolRow key={`${t.tool_id || ti}`} tool={t} />
              ))}
            </ToolCallGroup>
          );
        }

        const ev = seg.event;
        if (ev.kind === "user") {
          return (
            <div key={`u_${ev.index}_${i}`} style={{ display: "flex", justifyContent: "flex-end" }}>
              <div className="user-bubble">{ev.content}</div>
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
          return (
            <ThreadQuestion
              key={ev.approval_id || `q_${i}`}
              event={ev}
              events={events}
              onApprove={onApprove}
            />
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
        return (
          <div key={`a_${ev.index}_${i}`} data-ui-message style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <MarkdownContent content={text} />
            <MessageActions text={text} actions={["copy"]} />
          </div>
        );
      })}

      {shouldShowThinking && (
        <div>
          <ThinkingLoader phases={["Running agent", "Streaming output"]} size="sm" variant="pill" />
        </div>
      )}

      {activeRun?.pipeline_role === "reviewer" && activeRun.status === "completed" && (
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: 12,
            background: "var(--surface)",
            padding: "12px 14px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {activeRun.linked_run_id ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <span style={{ fontSize: 12.5, color: "var(--text)" }}>
                ✓ Sent findings to <strong>{activeRun.origin_harness || "writer"}</strong> for fixing
              </span>
              {onSelectRun && (
                <Button size="sm" variant="secondary" onClick={() => onSelectRun(activeRun.linked_run_id!)}>
                  View Fix Run
                </Button>
              )}
            </div>
          ) : activeRun.review_dismissed ? (
            <div style={{ fontSize: 12.5, color: "var(--muted)" }}>Review dismissed / accepted</div>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Badge tone="warning">Review Complete · Decision Required</Badge>
                <span style={{ fontSize: 12.5, color: "var(--muted)" }}>
                  Target: {activeRun.origin_harness || "writer"}{" "}
                  {activeRun.origin_session_id ? `#${activeRun.origin_session_id.slice(0, 8)}` : ""}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <input
                  type="text"
                  value={fixNote}
                  onChange={(e) => setFixNote(e.target.value)}
                  placeholder="Optional fix note (e.g. fix P1 findings only)…"
                  style={{
                    flex: "1 1 220px",
                    height: 32,
                    padding: "0 10px",
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                    background: "var(--canvas, var(--page))",
                    color: "var(--text)",
                    fontSize: 12.5,
                  }}
                />
                {onApplyReviewFix && activeRun.origin_harness && (
                  <Button
                    size="sm"
                    variant="primary"
                    loading={pipeBusy}
                    onClick={async () => {
                      setPipeBusy(true);
                      try {
                        await onApplyReviewFix(fixNote.trim() || undefined);
                      } finally {
                        setPipeBusy(false);
                      }
                    }}
                  >
                    Fix with {activeRun.origin_harness}
                  </Button>
                )}
                {onDismissReview && (
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={pipeBusy}
                    onClick={async () => {
                      setPipeBusy(true);
                      try {
                        await onDismissReview();
                      } finally {
                        setPipeBusy(false);
                      }
                    }}
                  >
                    Dismiss
                  </Button>
                )}
              </div>
            </>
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
            paddingTop: 8,
            borderTop: "1px solid var(--border)",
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

const ToolRow: React.FC<{ tool: MergedTool }> = ({ tool }) => {
  const status = toToolStatus(tool.tool_status);
  const name = tool.tool_name || "tool";
  const summary = summarizeToolCall(name, tool.parsedArgs, status);
  return (
    <ToolCallCard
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
};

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

const ThreadQuestion: React.FC<{
  event: TranscriptEvent;
  events: TranscriptEvent[];
  onApprove: (
    approvalId: string,
    approved: boolean,
    note?: string,
    answers?: Record<string, string>
  ) => Promise<void> | void;
}> = ({ event, events, onApprove }) => {
  const resolved = events.find(
    (e) => e.kind === "approval_resolved" && e.approval_id === event.approval_id
  );
  const questions = event.questions || [];
  const [selected, setSelected] = useState<Record<number, string[]>>({});
  const [customNote, setCustomNote] = useState("");
  const [localDone, setLocalDone] = useState<"submitted" | "skipped" | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const doneState = resolved
    ? resolved.approved === false
      ? "skipped"
      : "submitted"
    : localDone;

  const toggleOption = (qIdx: number, label: string, multi?: boolean) => {
    if (doneState) return;
    setSelected((prev) => {
      const cur = prev[qIdx] || [];
      if (!multi) {
        return { ...prev, [qIdx]: [label] };
      }
      const next = cur.includes(label) ? cur.filter((x) => x !== label) : [...cur, label];
      return { ...prev, [qIdx]: next };
    });
  };

  const handleSubmit = async (approved: boolean) => {
    if (!event.approval_id || submitting) return;
    setSubmitting(true);
    try {
      const answers: Record<string, string> = {};
      if (approved) {
        questions.forEach((q, qi) => {
          const picked = selected[qi] || [];
          if (picked.length > 0) {
            answers[String(qi)] = picked.join(", ");
          } else if (customNote.trim()) {
            answers[String(qi)] = customNote.trim();
          } else if (q.options && q.options.length > 0) {
            answers[String(qi)] = q.options[0].label;
          }
        });
      }
      const noteText =
        customNote.trim() ||
        Object.values(answers)
          .filter(Boolean)
          .join(" · ");
      setLocalDone(approved ? "submitted" : "skipped");
      await onApprove(event.approval_id, approved, noteText || undefined, approved ? answers : undefined);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: 12,
        background: "var(--surface)",
        padding: "14px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Badge tone={doneState === "submitted" ? "success" : doneState === "skipped" ? "neutral" : "warning"}>
            {doneState === "submitted" ? "Answered" : doneState === "skipped" ? "Skipped" : "Clarifying Question"}
          </Badge>
          <span style={{ fontSize: 12.5, color: "var(--muted)" }}>
            {event.tool_name || "HILOOP Question"} · {questions.length} {questions.length === 1 ? "item" : "items"}
          </span>
        </div>
      </div>

      {questions.map((q, qi) => {
        const picked = selected[qi] || [];
        return (
          <div key={qi} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text)" }}>
              {questions.length > 1 ? `${qi + 1}. ` : ""}
              {q.header ? `${q.header}: ` : ""}
              {q.question}
            </div>
            {q.options && q.options.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {q.options.map((opt, oi) => {
                  const active = picked.includes(opt.label);
                  return (
                    <Button
                      key={oi}
                      size="sm"
                      variant={active ? "primary" : "secondary"}
                      disabled={Boolean(doneState)}
                      onClick={() => toggleOption(qi, opt.label, q.multi_select)}
                      title={opt.description || opt.label}
                    >
                      {opt.label}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {doneState && resolved?.content ? (
        <div style={{ fontSize: 12.5, color: "var(--muted)", whiteSpace: "pre-wrap" }}>{resolved.content}</div>
      ) : !doneState ? (
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <input
            type="text"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            placeholder="Optional custom answer or clarification…"
            style={{
              flex: "1 1 220px",
              height: 32,
              padding: "0 10px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "var(--canvas, var(--page))",
              color: "var(--text)",
              fontSize: 12.5,
            }}
          />
          <Button size="sm" variant="primary" loading={submitting} onClick={() => handleSubmit(true)}>
            Submit Answer
          </Button>
          <Button size="sm" variant="ghost" disabled={submitting} onClick={() => handleSubmit(false)}>
            Skip
          </Button>
        </div>
      ) : null}
    </div>
  );
};

function buildSegments(events: TranscriptEvent[]): Segment[] {
  const segments: Segment[] = [];
  const toolIndexByID = new Map<string, MergedTool>();
  let lastToolRef: MergedTool | null = null;

  for (const ev of events) {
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

    if (ev.kind === "thinking_summary") {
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
