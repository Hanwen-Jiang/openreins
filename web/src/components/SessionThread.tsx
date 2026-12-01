import React, { useState } from "react";
import { Check, ChevronDown, ChevronRight, ShieldAlert, Wrench, X } from "lucide-react";
import type { TranscriptEvent } from "../types";

interface Props {
  events: TranscriptEvent[];
  onApprove: (approvalId: string, approved: boolean) => void;
}

type Segment =
  | { type: "event"; event: TranscriptEvent }
  | { type: "tool_group"; tools: TranscriptEvent[] };

export const SessionThread: React.FC<Props> = ({ events, onApprove }) => {
  // Group consecutive tool_call events per coding-agent/DESIGN.md
  const segments: Segment[] = [];
  for (const ev of events) {
    if (ev.kind === "tool_call") {
      const last = segments[segments.length - 1];
      if (last && last.type === "tool_group") {
        last.tools.push(ev);
      } else {
        segments.push({ type: "tool_group", tools: [ev] });
      }
    } else {
      segments.push({ type: "event", event: ev });
    }
  }

  return (
    <div style={{ maxWidth: 800, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
      {segments.map((seg, i) => {
        if (seg.type === "tool_group") {
          return <ToolGroupCard key={`tg_${i}`} tools={seg.tools} />;
        }
        const ev = seg.event;
        if (ev.kind === "user") {
          return (
            <div key={i} style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  maxWidth: "82%",
                  background: "var(--surface-2)",
                  border: "1px solid var(--line)",
                  borderRadius: 16,
                  padding: "9px 14px",
                  whiteSpace: "pre-wrap",
                  fontSize: 13.5,
                }}
              >
                {ev.content}
              </div>
            </div>
          );
        }
        if (ev.kind === "approval_request") {
          return <ApprovalPromptCard key={ev.approval_id || i} event={ev} events={events} onApprove={onApprove} />;
        }
        if (ev.kind === "approval_resolved") {
          return null;
        }
        if (ev.kind === "error") {
          return (
            <div key={i} className="chip err" style={{ alignSelf: "flex-start", padding: "6px 10px", whiteSpace: "pre-wrap" }}>
              {ev.content}
            </div>
          );
        }
        if (ev.kind === "status") {
          return (
            <div key={i} style={{ fontSize: 12, color: "var(--muted)" }}>
              {ev.content}
            </div>
          );
        }
        return (
          <div key={i} style={{ fontSize: 14, lineHeight: 1.75, whiteSpace: "pre-wrap", color: "var(--text)" }}>
            {ev.content}
          </div>
        );
      })}
    </div>
  );
};

const ToolGroupCard: React.FC<{ tools: TranscriptEvent[] }> = ({ tools }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <div
      style={{
        border: "1px solid var(--line)",
        borderRadius: 12,
        background: "var(--surface)",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "6px 12px", fontSize: 11.5, color: "var(--muted)", borderBottom: "1px solid var(--line)" }}>
        Activity · <span className="tabular">{tools.length}</span> tool {tools.length === 1 ? "call" : "calls"}
      </div>
      {tools.map((t, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx} style={{ borderTop: idx > 0 ? "1px solid var(--line)" : undefined }}>
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 12px",
                background: "transparent",
                border: "none",
                textAlign: "left",
                fontSize: 12,
              }}
            >
              {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
              <Wrench size={12} style={{ color: t.tool_status === "running" ? "var(--accent)" : "var(--muted)" }} />
              <span className="mono" style={{ fontWeight: 600 }}>
                {t.tool_name || "tool"}
              </span>
              <span className="mono" style={{ color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>
                {t.tool_args || t.tool_output || ""}
              </span>
            </button>
            {isOpen && (
              <div style={{ padding: "6px 12px 10px", background: "var(--page)", fontSize: 11.5 }}>
                {t.tool_args && (
                  <pre className="mono" style={{ margin: 0, whiteSpace: "pre-wrap", color: "var(--text-2)" }}>
                    {t.tool_args}
                  </pre>
                )}
                {t.tool_output && (
                  <pre className="mono" style={{ margin: "6px 0 0", whiteSpace: "pre-wrap", color: "var(--muted)" }}>
                    {t.tool_output}
                  </pre>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const ApprovalPromptCard: React.FC<{
  event: TranscriptEvent;
  events: TranscriptEvent[];
  onApprove: (approvalId: string, approved: boolean) => void;
}> = ({ event, events, onApprove }) => {
  const resolved = events.find(
    (e) => e.kind === "approval_resolved" && e.approval_id === event.approval_id
  );
  const [localDecision, setLocalDecision] = useState<boolean | null>(null);
  const decided = resolved?.approved !== undefined ? resolved.approved : localDecision;

  const decide = (ok: boolean) => {
    if (!event.approval_id) return;
    setLocalDecision(ok);
    onApprove(event.approval_id, ok);
  };

  return (
    <div
      className="card"
      style={{
        borderColor: decided === null ? "var(--warn)" : "var(--line)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 13 }}>
          <ShieldAlert size={16} style={{ color: decided === null ? "var(--warn)" : "var(--muted)" }} />
          Tool Permission Request · <span className="mono">{event.tool_name}</span>
        </div>
        {decided !== null && (
          <span className={`chip ${decided ? "rw" : "err"}`}>
            {decided ? "Approved" : "Denied"}
          </span>
        )}
      </div>
      {event.tool_args && (
        <pre
          className="mono"
          style={{
            margin: 0,
            padding: 8,
            borderRadius: 8,
            background: "var(--page)",
            border: "1px solid var(--line)",
            fontSize: 11.5,
            whiteSpace: "pre-wrap",
            maxHeight: 160,
            overflow: "auto",
          }}
        >
          {event.tool_args}
        </pre>
      )}
      {decided === null && (
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn primary" onClick={() => decide(true)}>
            <Check size={13} /> Approve
          </button>
          <button className="btn danger" onClick={() => decide(false)}>
            <X size={13} /> Deny
          </button>
        </div>
      )}
    </div>
  );
};
