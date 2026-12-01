import React, { useMemo, useState } from "react";
import { FileEdit, FileText, Globe, Search, Terminal, Wrench } from "lucide-react";
import type { TranscriptEvent } from "../types";
import { MarkdownContent } from "../lib/markdown";
import { ApprovalCard, type ApprovalDetail, type ApprovalRisk } from "./ui/approval-card-clean";
import { MessageActions } from "./ui/message-actions-clean";
import { Skeleton } from "./ui/shimmer-loader";
import { ThinkingLoader } from "./ui/thinking-loader-clean";
import { ToolCallCard, ToolCallGroup, type ToolCallStatus } from "./ui/tool-call-card-clean";

interface Props {
  events: TranscriptEvent[];
  loading?: boolean;
  isRunning?: boolean;
  onApprove: (approvalId: string, approved: boolean) => Promise<void> | void;
}

type MergedTool = TranscriptEvent & {
  parsedArgs?: Record<string, unknown> | string;
  mergedOutput?: unknown;
  parsedError?: string;
};

type Segment =
  | { type: "event"; event: TranscriptEvent }
  | { type: "tool_group"; tools: MergedTool[] };

export const SessionThread: React.FC<Props> = ({ events, loading = false, isRunning = false, onApprove }) => {
  const segments = useMemo(() => buildSegments(events), [events]);

  if (loading && events.length === 0) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading conversation"
        style={{ maxWidth: 800, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 18 }}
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
  const waitingApproval = lastSeg?.type === "event" && lastSeg.event.kind === "approval_request";
  const showThinkingLoader = isRunning && !hasRunningTool && !waitingApproval;

  return (
    <div style={{ maxWidth: 800, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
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
              runningLabel="Using tools…"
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

        if (ev.kind === "approval_resolved") {
          return null;
        }

        if (ev.kind === "error") {
          return (
            <div
              key={`err_${i}`}
              className="chip err"
              style={{ alignSelf: "flex-start", padding: "8px 12px", whiteSpace: "pre-wrap", fontSize: 12.5 }}
            >
              {ev.content}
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

      {showThinkingLoader && (
        <div>
          <ThinkingLoader phases={["Running agent", "Streaming output"]} size="sm" variant="pill" />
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

    lastToolRef = null;
    segments.push({ type: "event", event: ev });
  }

  return segments;
}

function parseLooseArgs(raw?: string): Record<string, unknown> | string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "null" || trimmed === "{}") return undefined;
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed === null) return undefined;
    if (typeof parsed === "object" && !Array.isArray(parsed)) {
      // Unwrap compact double-quoted string fields if any slipped through
      const clean: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === "string" && v.startsWith('"') && v.endsWith('"') && v.length >= 2) {
          try {
            clean[k] = JSON.parse(v);
            continue;
          } catch {
            // keep original string
          }
        }
        clean[k] = v;
      }
      return Object.keys(clean).length > 0 ? clean : undefined;
    }
    return trimmed;
  } catch {
    return trimmed;
  }
}

function parseLooseValue(raw?: string): unknown {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "null") return undefined;
  if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return trimmed;
    }
  }
  return trimmed;
}

function toToolStatus(raw?: string): ToolCallStatus {
  if (raw === "running") return "running";
  if (raw === "error") return "error";
  return "success";
}

function pickToolIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("read") || n.includes("view") || n.includes("list")) return <FileText size={14} />;
  if (n.includes("write") || n.includes("edit") || n.includes("replace") || n.includes("filechange"))
    return <FileEdit size={14} />;
  if (n.includes("cmd") || n.includes("command") || n.includes("bash") || n.includes("shell"))
    return <Terminal size={14} />;
  if (n.includes("search") || n.includes("grep") || n.includes("find") || n.includes("glob"))
    return <Search size={14} />;
  if (n.includes("web") || n.includes("fetch") || n.includes("http")) return <Globe size={14} />;
  return <Wrench size={14} />;
}

function shortPath(p: unknown): string {
  if (typeof p !== "string" || !p) return "";
  const norm = p.replace(/\\/g, "/");
  const parts = norm.split("/").filter(Boolean);
  if (parts.length <= 2) return parts.join("/");
  return parts.slice(-2).join("/");
}

function summarizeToolCall(
  name: string,
  args: Record<string, unknown> | string | undefined,
  status: ToolCallStatus
): string {
  const n = name.toLowerCase();
  const obj = typeof args === "object" && args !== null ? args : null;
  const running = status === "running";

  if (obj) {
    const filePath = obj.Path ?? obj.path ?? obj.file_path ?? obj.AbsolutePath ?? obj.TargetFile;
    if (n.includes("read") || n.includes("view_file")) {
      const target = shortPath(filePath);
      if (target) return `${running ? "Reading" : "Read"} ${target}`;
    }
    if (n.includes("write") || n.includes("edit") || n.includes("replace") || n.includes("filechange")) {
      const target = shortPath(filePath);
      if (target) return `${running ? "Editing" : "Edited"} ${target}`;
    }
    if (n.includes("command") || n.includes("bash") || n.includes("shell")) {
      const cmd = obj.CommandLine ?? obj.command ?? obj.cmd;
      if (typeof cmd === "string" && cmd.trim()) {
        const oneLine = cmd.trim().replace(/\s+/g, " ");
        return `$ ${oneLine.length > 68 ? oneLine.slice(0, 68) + "…" : oneLine}`;
      }
    }
    if (n.includes("search") || n.includes("grep") || n.includes("glob") || n.includes("find")) {
      const q = obj.query ?? obj.Query ?? obj.pattern ?? obj.Pattern ?? obj.PatternName;
      if (typeof q === "string" && q.trim()) {
        return `${running ? "Searching" : "Searched"} “${q.trim().slice(0, 48)}”`;
      }
    }
    const firstStr = Object.values(obj).find((v) => typeof v === "string" && v.trim().length > 0) as string | undefined;
    if (firstStr) {
      const compact = firstStr.trim().replace(/\s+/g, " ");
      return compact.length > 64 ? compact.slice(0, 64) + "…" : compact;
    }
  } else if (typeof args === "string" && args.trim()) {
    const compact = args.trim().replace(/\s+/g, " ");
    return compact.length > 64 ? compact.slice(0, 64) + "…" : compact;
  }

  return running ? `Running ${name}` : name;
}

function buildGroupLabel(tools: MergedTool[]): string {
  const counts = new Map<string, number>();
  for (const t of tools) {
    const k = t.tool_name || "tool";
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  const summaryParts = Array.from(counts.entries())
    .slice(0, 3)
    .map(([k, cnt]) => (cnt > 1 ? `${k} ×${cnt}` : k));
  const suffix = counts.size > 3 ? ` +${counts.size - 3}` : "";
  return `Used ${tools.length} tools · ${summaryParts.join(", ")}${suffix}`;
}
