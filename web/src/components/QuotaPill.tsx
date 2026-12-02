import React, { useEffect, useMemo, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import type { HarnessQuota, QuotaWindow } from "../types";
import { HARNESS_LABELS } from "../lib/workspaces";
import { FloatingPopover } from "./FloatingPopover";

export interface QuotaPillProps {
  harness: string;
  quotas: Record<string, HarnessQuota>;
  preferPopoverSide?: "top" | "bottom";
  onOpenChange?: (open: boolean) => void;
  onRefresh?: () => Promise<void> | void;
}

export function formatCompactTokens(n?: number): string {
  const v = Number(n || 0);
  if (!Number.isFinite(v) || v <= 0) return "0";
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(Math.round(v));
}

function formatResetEta(resetsAt?: number): string {
  if (!resetsAt || resetsAt <= 0) return "";
  const diffSec = resetsAt - Math.floor(Date.now() / 1000);
  if (diffSec <= 0) return "Reset ready";
  const mins = Math.ceil(diffSec / 60);
  if (mins < 60) return `${mins}m left`;
  const hrs = Math.floor(mins / 60);
  const remM = mins % 60;
  if (hrs < 24) return remM > 0 ? `${hrs}h ${remM}m left` : `${hrs}h left`;
  const days = Math.floor(hrs / 24);
  const remH = hrs % 24;
  return remH > 0 ? `${days}d ${remH}h left` : `${days}d left`;
}

function healthColor(pct?: number): string {
  if (pct == null || Number.isNaN(pct)) return "var(--ok)";
  if (pct >= 50) return "var(--ok)";
  if (pct >= 15) return "var(--warn)";
  return "var(--err)";
}

export function formatQuotaShortSummary(q?: HarnessQuota): string {
  if (!q) return "";
  const pRem = q.primary_window?.remaining_percent;
  const sRem = q.secondary_window?.remaining_percent;
  if (pRem != null) {
    const parts = [`5h ${Math.round(pRem)}%`];
    if (sRem != null) parts.push(`周 ${Math.round(sRem)}%`);
    return parts.join(" · ");
  }
  if (q.balance_text) {
    return `${q.balance_text} · 5h ${formatCompactTokens(q.tokens_5h)}`;
  }
  if (q.tokens_5h > 0 || q.tokens_7d > 0) {
    return `5h ${formatCompactTokens(q.tokens_5h)} · 周 ${formatCompactTokens(q.tokens_7d)}`;
  }
  return "Ready";
}

function WindowBarRow({
  title,
  win,
  tokensFallback,
}: {
  title: string;
  win?: QuotaWindow;
  tokensFallback: number;
}) {
  const rem = win?.remaining_percent;
  const hasPct = rem != null && !Number.isNaN(rem);
  const clamped = hasPct ? Math.max(0, Math.min(100, rem!)) : 100;
  const tok = win?.tokens ?? tokensFallback;
  const eta = formatResetEta(win?.resets_at);
  const barColor = hasPct ? healthColor(clamped) : "var(--accent)";

  return (
    <div className="qp-win-row">
      <div className="qp-win-top">
        <span className="qp-win-title">{title}</span>
        <span className="qp-win-val mono">
          {hasPct ? `${Math.round(clamped)}% left` : `${formatCompactTokens(tok)} tok`}
          {eta ? ` · ${eta}` : ""}
        </span>
      </div>
      <div className="qp-track" aria-hidden="true">
        <div
          className="qp-fill"
          style={{
            width: hasPct ? `${clamped}%` : tok > 0 ? "100%" : "0%",
            background: barColor,
            opacity: hasPct ? 1 : 0.45,
          }}
        />
      </div>
    </div>
  );
}

export const QuotaPill: React.FC<QuotaPillProps> = ({
  harness,
  quotas,
  preferPopoverSide = "top",
  onOpenChange,
  onRefresh,
}) => {
  const [open, setOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const activeQuota = quotas[harness];
  const allList = useMemo(() => Object.values(quotas), [quotas]);

  useEffect(() => {
    onOpenChange?.(open);
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (btnRef.current?.contains(target) || target?.closest?.('[data-reins-owner="quota-pill"]')) {
        return;
      }
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!activeQuota && allList.length === 0) {
    return null;
  }

  const pRem = activeQuota?.primary_window?.remaining_percent;
  const sRem = activeQuota?.secondary_window?.remaining_percent;
  const minRem =
    pRem != null && sRem != null ? Math.min(pRem, sRem) : pRem != null ? pRem : sRem;
  const dotColor = healthColor(minRem);

  const tpsText =
    activeQuota?.last_tok_per_sec && activeQuota.last_tok_per_sec > 0
      ? `${Math.round(activeQuota.last_tok_per_sec)} tok/s`
      : "— tok/s";

  const ctxPct =
    activeQuota?.context_limit && activeQuota.context_limit > 0 && activeQuota.context_used
      ? Math.min(100, Math.round((activeQuota.context_used / activeQuota.context_limit) * 100))
      : null;

  return (
    <div className="qp-wrap">
      <button
        ref={btnRef}
        type="button"
        className={`qp-trigger ${open ? "open" : ""}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
        title="View remaining quota, rolling windows, context pressure, and token throughput"
      >
        <span className="qp-dot" style={{ background: dotColor }} aria-hidden="true" />
        {pRem != null ? (
          <>
            <span className="qp-metric">
              5h <strong>{Math.round(pRem)}%</strong>
            </span>
            {sRem != null && (
              <span className="qp-metric">
                周 <strong>{Math.round(sRem)}%</strong>
              </span>
            )}
          </>
        ) : activeQuota?.balance_text ? (
          <>
            <span className="qp-metric">
              余额 <strong>{activeQuota.balance_text}</strong>
            </span>
            <span className="qp-metric">
              5h <strong>{formatCompactTokens(activeQuota.tokens_5h)}</strong>
            </span>
          </>
        ) : (
          <>
            <span className="qp-metric">
              5h <strong>{formatCompactTokens(activeQuota?.tokens_5h)}</strong>
            </span>
            <span className="qp-metric">
              周 <strong>{formatCompactTokens(activeQuota?.tokens_7d)}</strong>
            </span>
          </>
        )}
        <span className="qp-sep" aria-hidden="true" />
        <span className="qp-tps mono">{tpsText}</span>
      </button>

      {open && activeQuota && (
        <FloatingPopover
          anchorRef={btnRef}
          owner="quota-pill"
          preferSide={preferPopoverSide}
          align="start"
          className="qp-popover"
          role="dialog"
          ariaLabel="Remaining quota and token usage"
        >
          <div className="qp-head">
            <div className="qp-head-left">
              <span className="qp-title">{HARNESS_LABELS[harness] || harness} Quota</span>
              <span className="qp-src-badge">
                {activeQuota.plan_type || activeQuota.source}
              </span>
            </div>
            {onRefresh && (
              <button
                type="button"
                className={`qp-refresh ${refreshing ? "spinning" : ""}`}
                aria-label="Refresh quota"
                title="Refresh live quota"
                onClick={async () => {
                  if (refreshing) return;
                  setRefreshing(true);
                  try {
                    await onRefresh();
                  } finally {
                    setRefreshing(false);
                  }
                }}
              >
                <RefreshCw size={12} />
              </button>
            )}
          </div>

          <div className="qp-section">
            <WindowBarRow
              title="5h Window"
              win={activeQuota.primary_window}
              tokensFallback={activeQuota.tokens_5h}
            />
            <WindowBarRow
              title="Weekly (周)"
              win={activeQuota.secondary_window}
              tokensFallback={activeQuota.tokens_7d}
            />
          </div>

          {(activeQuota.balance_text || (activeQuota.context_limit && activeQuota.context_limit > 0)) && (
            <div className="qp-kv-list">
              {activeQuota.balance_text && (
                <div className="qp-kv">
                  <span className="qp-kv-lbl">Remaining Balance</span>
                  <span className="qp-kv-val mono">{activeQuota.balance_text}</span>
                </div>
              )}
              {activeQuota.context_limit && activeQuota.context_limit > 0 ? (
                <div className="qp-kv">
                  <span className="qp-kv-lbl">Active Context</span>
                  <span className="qp-kv-val mono">
                    {formatCompactTokens(activeQuota.context_used)} / {formatCompactTokens(activeQuota.context_limit)}
                    {ctxPct != null ? ` (${ctxPct}%)` : ""}
                  </span>
                </div>
              ) : null}
              <div className="qp-kv">
                <span className="qp-kv-lbl">Throughput</span>
                <span className="qp-kv-val mono">{tpsText}</span>
              </div>
            </div>
          )}

          {allList.length > 1 && (
            <div className="qp-all">
              <div className="qp-all-title">All Harnesses</div>
              {allList.map((item) => {
                const isCur = item.harness === harness;
                return (
                  <div key={item.harness} className={`qp-all-row ${isCur ? "active" : ""}`}>
                    <span className="qp-all-name">{HARNESS_LABELS[item.harness] || item.harness}</span>
                    <span className="qp-all-val mono">{formatQuotaShortSummary(item)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </FloatingPopover>
      )}

      <style>{`
        .qp-wrap {
          position: relative;
          display: inline-flex;
          max-width: 100%;
        }
        .qp-trigger {
          height: 28px;
          padding: 0 9px;
          border-radius: 999px;
          border: 1px solid var(--line);
          background: var(--surface-2);
          color: var(--text-2);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11.5px;
          white-space: nowrap;
          cursor: pointer;
          transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
        }
        .qp-trigger:hover,
        .qp-trigger.open {
          background: var(--surface-hover);
          border-color: var(--line-strong);
          color: var(--text);
        }
        .qp-dot {
          width: 6.5px;
          height: 6.5px;
          border-radius: 999px;
          flex-shrink: 0;
        }
        .qp-metric {
          color: var(--text-2);
          font-variant-numeric: tabular-nums;
        }
        .qp-metric strong {
          color: var(--text);
          font-weight: 600;
        }
        .qp-sep {
          width: 1px;
          height: 11px;
          background: var(--line-strong);
          flex-shrink: 0;
        }
        .qp-tps {
          font-size: 11px;
          color: var(--muted);
          font-variant-numeric: tabular-nums;
        }
        .qp-popover {
          width: 316px;
          max-width: calc(100vw - 24px);
          background: var(--surface);
          border: 1px solid var(--line-strong);
          border-radius: 14px;
          box-shadow: var(--shadow-popover);
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          overflow-y: auto;
        }
        .qp-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .qp-head-left {
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
        }
        .qp-title {
          font-size: 12.5px;
          font-weight: 600;
          color: var(--text);
        }
        .qp-src-badge {
          font-size: 10px;
          padding: 1px 6px;
          border-radius: 999px;
          border: 1px solid var(--line);
          background: var(--surface-2);
          color: var(--muted);
          font-weight: 500;
        }
        .qp-refresh {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          border: 1px solid var(--line);
          background: var(--surface-2);
          color: var(--text-2);
          display: inline-grid;
          place-items: center;
          cursor: pointer;
        }
        .qp-refresh:hover {
          background: var(--surface-hover);
          color: var(--text);
        }
        .qp-refresh.spinning svg {
          animation: qp-spin 0.8s linear infinite;
        }
        @keyframes qp-spin {
          to { transform: rotate(360deg); }
        }
        .qp-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .qp-win-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .qp-win-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11.5px;
        }
        .qp-win-title {
          color: var(--text-2);
          font-weight: 550;
        }
        .qp-win-val {
          color: var(--text);
          font-size: 11px;
        }
        .qp-track {
          height: 5px;
          border-radius: 999px;
          background: var(--surface-2);
          overflow: hidden;
        }
        .qp-fill {
          height: 100%;
          border-radius: 999px;
          transition: width 220ms ease;
        }
        .qp-kv-list {
          border-top: 1px solid var(--line);
          padding-top: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .qp-kv {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11.5px;
        }
        .qp-kv-lbl {
          color: var(--muted);
        }
        .qp-kv-val {
          color: var(--text);
          font-size: 11px;
        }
        .qp-all {
          border-top: 1px solid var(--line);
          padding-top: 8px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .qp-all-title {
          font-size: 10.5px;
          font-weight: 600;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-bottom: 2px;
        }
        .qp-all-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 3px 6px;
          border-radius: 6px;
          font-size: 11.5px;
          color: var(--text-2);
        }
        .qp-all-row.active {
          background: var(--surface-2);
          color: var(--text);
          font-weight: 550;
        }
        .qp-all-val {
          font-size: 10.5px;
          color: var(--muted);
        }
      `}</style>
    </div>
  );
};
