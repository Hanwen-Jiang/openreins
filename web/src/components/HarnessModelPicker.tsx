import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Brain,
  Check,
  ChevronDown,
  Layers,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import type { ModelOption } from "../types";
import { FloatingPopover } from "./FloatingPopover";

export interface HarnessModelPickerProps {
  models: ModelOption[];
  value: string;
  effort: string;
  preferPopoverSide?: "top" | "bottom";
  onOpenChange?: (open: boolean) => void;
  onChangeModel: (modelId: string, nextValidEffort: string) => void;
  onChangeEffort: (effort: string) => void;
  onRefreshModels?: () => Promise<void> | void;
}

const EFFORT_META: Record<string, { short: string; label: string; desc: string }> = {
  minimal: { short: "Min", label: "Minimal", desc: "Lowest latency & shallow reasoning" },
  low: { short: "Low", label: "Low", desc: "Fast responses with lighter reasoning" },
  medium: { short: "Med", label: "Medium", desc: "Balanced speed & reasoning depth" },
  high: { short: "High", label: "High", desc: "Deep multi-step reasoning & planning" },
  xhigh: { short: "XHigh", label: "XHigh", desc: "Extra-high compute for hard problems" },
  max: { short: "Max", label: "Max", desc: "Maximum extended thinking budget" },
  ultra: { short: "Ultra", label: "Ultra", desc: "Maximum depth & automatic delegation" },
};

function formatEffort(raw: string, short = false): string {
  const k = raw.trim().toLowerCase();
  const meta = EFFORT_META[k];
  if (meta) return short ? meta.short : meta.label;
  return k ? k.charAt(0).toUpperCase() + k.slice(1) : "";
}

function effortDesc(raw: string): string {
  const k = raw.trim().toLowerCase();
  return EFFORT_META[k]?.desc || "Model reasoning depth tier";
}

function flattenModelOptions(models: ModelOption[]): ModelOption[] {
  const seen = new Set<string>();
  const out: ModelOption[] = [];
  const push = (m: ModelOption) => {
    if (seen.has(m.id)) return;
    seen.add(m.id);
    out.push(m);
  };
  for (const m of models) {
    if (m.submodels && m.submodels.length > 0) {
      m.submodels.forEach(push);
    } else {
      push(m);
    }
  }
  return out;
}

const CUSTOM_EFFORT_TIERS = ["low", "medium", "high", "xhigh", "max", "ultra"];

function buildCustomModelOption(modelId: string, preferredEffort?: string): ModelOption {
  const cur = (preferredEffort || "").trim().toLowerCase();
  return {
    id: modelId,
    label: modelId,
    category: "Custom Model",
    badge: "Custom",
    description: "Custom model ID",
    speed: 4,
    quality: 5,
    cost: 3,
    efforts: CUSTOM_EFFORT_TIERS,
    default_effort: CUSTOM_EFFORT_TIERS.includes(cur) ? cur : "high",
  };
}

export function resolveValidEffort(
  models: ModelOption[],
  modelId: string,
  currentEffort?: string
): string {
  const flat = flattenModelOptions(models);
  const found = flat.find((m) => m.id === modelId);
  const opt = found || (modelId.trim() ? buildCustomModelOption(modelId, currentEffort) : flat[0]);
  const efforts = opt?.efforts ?? [];
  if (efforts.length === 0) return "";
  const cur = (currentEffort || "").trim().toLowerCase();
  if (cur && efforts.includes(cur)) return cur;
  if (opt.default_effort && efforts.includes(opt.default_effort)) {
    return opt.default_effort;
  }
  return efforts[0];
}

function fallbackMeta(m: ModelOption): {
  desc: string;
  speed: number;
  quality: number;
  cost: number;
} {
  const s = (m.id + " " + m.label).toLowerCase();
  if (m.description && m.speed && m.quality && m.cost) {
    return {
      desc: m.description,
      speed: m.speed,
      quality: m.quality,
      cost: m.cost,
    };
  }
  if (!m.id || m.id === "auto") {
    return { desc: m.description || "Host profile default", speed: 4, quality: 4, cost: 3 };
  }
  if (s.includes("lite")) {
    return { desc: m.description || "Ultra-fast lightweight edits", speed: 5, quality: 3, cost: 1 };
  }
  if (s.includes("flash") || s.includes("haiku") || s.includes("mini")) {
    return { desc: m.description || "High-speed daily iteration", speed: 5, quality: 4, cost: 2 };
  }
  if (s.includes("opus") || s.includes("astra") || s.includes("neon")) {
    return { desc: m.description || "Frontier deep reasoning", speed: 3, quality: 5, cost: 5 };
  }
  return {
    desc: m.description || "Balanced coding & reasoning model",
    speed: m.speed || 4,
    quality: m.quality || 4,
    cost: m.cost || 3,
  };
}

function isOrchestratorModel(m: ModelOption): boolean {
  return (
    m.id.includes("orchestrator") ||
    (m.category || "").toLowerCase().includes("orchestrator")
  );
}

function effortCapabilitySummary(m: ModelOption): string {
  const effs = m.efforts ?? [];
  if (isOrchestratorModel(m)) return "Auto 2-Phase";
  if (effs.length === 0) return "Fixed tier";
  if (effs.length === 1) return formatEffort(effs[0]);
  return `${formatEffort(effs[0], true)}–${formatEffort(effs[effs.length - 1], true)} (${effs.length})`;
}

function StrengthMeter({ label, level }: { label: string; level: number }) {
  const clamped = Math.max(0, Math.min(5, Math.round(level)));
  return (
    <span
      className="hmp-meter"
      aria-label={`${label} ${clamped} of 5`}
      title={`${label}: ${clamped}/5`}
    >
      <span className="hmp-meter-lbl">{label}</span>
      <span className="hmp-meter-bars">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={`hmp-bar ${i <= clamped ? "on" : ""}`} />
        ))}
      </span>
    </span>
  );
}

export const HarnessModelPicker: React.FC<HarnessModelPickerProps> = ({
  models,
  value,
  effort,
  preferPopoverSide = "top",
  onOpenChange,
  onChangeModel,
  onChangeEffort,
  onRefreshModels,
}) => {
  const flatModels = useMemo(() => {
    const base = flattenModelOptions(models);
    if (value && value.trim() && !base.some((m) => m.id === value)) {
      return [buildCustomModelOption(value.trim(), effort), ...base];
    }
    return base;
  }, [models, value, effort]);
  const selectedModel = useMemo(
    () => flatModels.find((m) => m.id === value) || flatModels[0],
    [flatModels, value]
  );

  const selectedEfforts = selectedModel?.efforts ?? [];
  const activeEffort = selectedModel
    ? resolveValidEffort(models, selectedModel.id, effort)
    : "";

  const [openPanel, setOpenPanel] = useState<"model" | "effort" | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const effortBtnRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const trimmedQuery = query.trim();
  const filteredModels = useMemo(() => {
    if (!trimmedQuery) return flatModels;
    const q = trimmedQuery.toLowerCase();
    return flatModels.filter((m) => {
      const hay = `${m.id} ${m.label} ${m.category || ""} ${m.thinking_model || ""} ${m.description || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [flatModels, trimmedQuery]);
  const showCustomUseRow = Boolean(
    trimmedQuery && !flatModels.some((m) => m.id.toLowerCase() === trimmedQuery.toLowerCase())
  );

  useEffect(() => {
    onOpenChange?.(openPanel !== null);
    if (!openPanel) {
      setQuery("");
      return;
    }
    if (openPanel === "model") {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
    const onDown = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (wrapRef.current?.contains(target) || target?.closest?.('[data-reins-owner="model-picker"]')) {
        return;
      }
      setOpenPanel(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPanel(null);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openPanel]);

  // Footer previews the hovered model's effort tiers if hovering, else the selected model
  const inspectModel = useMemo(
    () => (hoveredId ? flatModels.find((m) => m.id === hoveredId) : undefined) || selectedModel,
    [hoveredId, flatModels, selectedModel]
  );
  const inspectEfforts = inspectModel?.efforts ?? [];
  const inspectIsSelected = inspectModel?.id === selectedModel?.id;
  const inspectEffort = inspectModel
    ? inspectIsSelected
      ? activeEffort
      : resolveValidEffort(models, inspectModel.id, effort)
    : "";

  if (!selectedModel) return null;

  const isOrch = isOrchestratorModel(selectedModel);
  const orchHint =
    isOrch && selectedModel.thinking_model
      ? selectedModel.thinking_model.replace(/^Think:\s*/i, "")
      : "";

  let lastCategory = "";

  return (
    <div className="hmp-wrap" ref={wrapRef}>
      {/* Unified Split-Pill Trigger */}
      <div className={`hmp-pill ${openPanel ? "open" : ""}`}>
        <button
          type="button"
          className="hmp-seg hmp-seg-model"
          aria-expanded={openPanel === "model"}
          aria-haspopup="listbox"
          onClick={() => {
            setHoveredId(null);
            setOpenPanel((p) => (p === "model" ? null : "model"));
          }}
          title={selectedModel.description || selectedModel.label}
        >
          <span className="hmp-icon">
            {isOrch ? <Layers size={13} /> : <Sparkles size={13} />}
          </span>
          <span className="hmp-name">{selectedModel.label || selectedModel.id || "Default"}</span>
          {orchHint && <span className="hmp-think-chip">{orchHint}</span>}
          <ChevronDown size={11} className="hmp-chev" />
        </button>

        {selectedEfforts.length > 0 && (
          <>
            <span className="hmp-divider" aria-hidden="true" />
            <button
              ref={effortBtnRef}
              type="button"
              className="hmp-seg hmp-seg-effort"
              aria-expanded={openPanel === "effort"}
              aria-haspopup="listbox"
              onClick={() => setOpenPanel((p) => (p === "effort" ? null : "effort"))}
              title={`Thinking effort for ${selectedModel.label}: ${formatEffort(activeEffort)}`}
            >
              <Zap size={11} className="hmp-zap" />
              <span>{formatEffort(activeEffort)}</span>
              <ChevronDown size={10} className="hmp-chev" />
            </button>
          </>
        )}
      </div>

      {/* Model Catalog Popover */}
      {openPanel === "model" && (
        <FloatingPopover
          anchorRef={wrapRef}
          owner="model-picker"
          preferSide={preferPopoverSide}
          align="start"
          className="hmp-popover hmp-popover-models"
          role="listbox"
          ariaLabel="Select model"
          onMouseLeave={() => setHoveredId(null)}
        >
          <div className="hmp-search-bar">
            <Search size={12} className="hmp-search-ico" />
            <input
              ref={searchInputRef}
              type="text"
              className="hmp-search-input"
              placeholder="Search models or type any model ID…"
              aria-label="Search or enter custom model ID"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && trimmedQuery) {
                  e.preventDefault();
                  const exact = flatModels.find((m) => m.id.toLowerCase() === trimmedQuery.toLowerCase());
                  const targetId = exact ? exact.id : trimmedQuery;
                  onChangeModel(targetId, resolveValidEffort(models, targetId, effort));
                  setOpenPanel(null);
                }
              }}
            />
            {onRefreshModels && (
              <button
                type="button"
                className={`hmp-refresh-btn ${refreshing ? "spinning" : ""}`}
                title="Refresh live models from host"
                aria-label="Refresh live models"
                onClick={async () => {
                  if (refreshing) return;
                  setRefreshing(true);
                  try {
                    await onRefreshModels();
                  } finally {
                    setRefreshing(false);
                  }
                }}
              >
                <RefreshCw size={12} />
              </button>
            )}
          </div>

          <div className="hmp-list">
            {showCustomUseRow && (
              <button
                type="button"
                role="option"
                aria-selected={false}
                className="hmp-row hmp-custom-row"
                onClick={() => {
                  onChangeModel(trimmedQuery, resolveValidEffort(models, trimmedQuery, effort));
                  setOpenPanel(null);
                }}
              >
                <div className="hmp-row-top">
                  <div className="hmp-row-title-wrap">
                    <Plus size={12} className="hmp-icon" />
                    <span className="hmp-row-title">Use custom model &ldquo;{trimmedQuery}&rdquo;</span>
                    <span className="hmp-badge">Custom</span>
                  </div>
                </div>
              </button>
            )}

            {filteredModels.map((m) => {
              const cat = m.category || "";
              const showCatHeader = cat !== "" && cat !== lastCategory;
              if (cat !== "") lastCategory = cat;

              const active = m.id === selectedModel.id;
              const meta = fallbackMeta(m);
              const mIsOrch = isOrchestratorModel(m);
              const capText = effortCapabilitySummary(m);

              return (
                <React.Fragment key={m.id || "__default__"}>
                  {showCatHeader && <div className="hmp-cat-header">{cat}</div>}
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    className={`hmp-row ${active ? "active" : ""}`}
                    onMouseEnter={() => setHoveredId(m.id)}
                    onClick={() => {
                      const nextEff = resolveValidEffort(models, m.id, effort);
                      onChangeModel(m.id, nextEff);
                      setOpenPanel(null);
                    }}
                  >
                    <div className="hmp-row-top">
                      <div className="hmp-row-title-wrap">
                        <span className="hmp-row-title">{m.label || m.id || "Default"}</span>
                        {m.badge && (
                          <span className={`hmp-badge ${mIsOrch ? "orch" : ""}`}>
                            {m.badge}
                          </span>
                        )}
                        {mIsOrch && m.thinking_model && (
                          <span className="hmp-think-pill">
                            <Brain size={10} />
                            <span>{m.thinking_model}</span>
                          </span>
                        )}
                      </div>
                      <div className="hmp-row-right">
                        <span className="hmp-cap">{capText}</span>
                        {active && <Check size={13} className="hmp-check" />}
                      </div>
                    </div>

                    <div className="hmp-row-bottom">
                      <span className="hmp-desc">{meta.desc}</span>
                      <span className="hmp-meters">
                        <StrengthMeter label="Spd" level={meta.speed} />
                        <StrengthMeter label="Qual" level={meta.quality} />
                        <StrengthMeter label="Cost" level={meta.cost} />
                      </span>
                    </div>
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Sticky Dynamic Effort Footer — strictly adapts per model! */}
          <div className="hmp-footer">
            {inspectEfforts.length > 0 ? (
              <div className="hmp-footer-efforts">
                <div className="hmp-footer-head">
                  <span className="hmp-footer-lbl">
                    <Zap size={11} />
                    <span>Thinking Effort</span>
                  </span>
                  <span className="hmp-footer-sub">
                    {inspectModel?.label} · {inspectEfforts.length} tiers
                  </span>
                </div>
                <div className="hmp-seg-ctrl" role="radiogroup" aria-label="Thinking effort">
                  {inspectEfforts.map((eff) => {
                    const isOn = eff === inspectEffort;
                    return (
                      <button
                        type="button"
                        key={eff}
                        role="radio"
                        aria-checked={isOn}
                        className={`hmp-eff-btn ${isOn ? "active" : ""}`}
                        onClick={() => {
                          if (inspectModel && inspectModel.id !== selectedModel.id) {
                            onChangeModel(inspectModel.id, eff);
                          } else {
                            onChangeEffort(eff);
                          }
                        }}
                      >
                        {formatEffort(eff, inspectEfforts.length > 4)}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="hmp-footer-fixed">
                <Brain size={12} />
                <span>
                  {inspectModel && isOrchestratorModel(inspectModel)
                    ? `${inspectModel.thinking_model || "Planner"} auto-manages planning depth (2-phase)`
                    : "Fixed reasoning profile — no selectable effort tiers"}
                </span>
              </div>
            )}
          </div>
        </FloatingPopover>
      )}

      {/* Quick Effort Popover (strictly shows selectedModel.efforts) */}
      {openPanel === "effort" && selectedEfforts.length > 0 && (
        <FloatingPopover
          anchorRef={effortBtnRef}
          owner="model-picker"
          preferSide={preferPopoverSide}
          align="start"
          className="hmp-popover hmp-popover-effort"
          role="listbox"
          ariaLabel="Select thinking effort"
        >
          <div className="hmp-cat-header">
            {selectedModel.label} · Reasoning Effort
          </div>
          {selectedEfforts.map((eff) => {
            const active = eff === activeEffort;
            const isDef = eff === selectedModel.default_effort;
            return (
              <button
                type="button"
                key={eff}
                role="option"
                aria-selected={active}
                className={`hmp-eff-row ${active ? "active" : ""}`}
                onClick={() => {
                  onChangeEffort(eff);
                  setOpenPanel(null);
                }}
              >
                <div className="hmp-eff-row-main">
                  <div className="hmp-eff-row-title">
                    <span>{formatEffort(eff)}</span>
                    {isDef && <span className="hmp-badge">Default</span>}
                  </div>
                  <div className="hmp-eff-row-desc">{effortDesc(eff)}</div>
                </div>
                {active && <Check size={13} className="hmp-check" />}
              </button>
            );
          })}
        </FloatingPopover>
      )}

      <style>{`
        .hmp-wrap {
          position: relative;
          display: inline-flex;
          min-width: 0;
          flex-shrink: 1;
          max-width: 100%;
        }
        .hmp-pill {
          display: inline-flex;
          align-items: center;
          height: 28px;
          border-radius: 999px;
          border: 1px solid transparent;
          background: transparent;
          transition: background 140ms ease, border-color 140ms ease;
          min-width: 0;
          max-width: 100%;
          overflow: hidden;
        }
        .hmp-pill:hover,
        .hmp-pill.open {
          background: var(--surface-2);
          border-color: var(--line);
        }
        .hmp-seg {
          height: 100%;
          border: none;
          background: transparent;
          color: var(--text-2);
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12.5px;
          white-space: nowrap;
          cursor: pointer;
          padding: 0 7px;
          min-width: 0;
        }
        .hmp-seg:first-child {
          flex-shrink: 1;
          min-width: 0;
        }
        .hmp-seg:hover,
        .hmp-seg[aria-expanded="true"] {
          color: var(--text);
          background: var(--surface-hover);
        }
        .hmp-seg:focus-visible {
          background: var(--surface-hover);
          color: var(--text);
          border-radius: 999px;
        }
        .hmp-icon {
          display: inline-flex;
          color: var(--accent);
          flex-shrink: 0;
        }
        .hmp-name {
          font-weight: 500;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 150px;
          min-width: 0;
        }
        .hmp-think-chip {
          font-size: 10.5px;
          line-height: 1.25;
          padding: 1px 6px;
          border-radius: 999px;
          background: var(--accent-soft);
          color: var(--accent);
          font-weight: 600;
        }
        .hmp-divider {
          width: 1px;
          height: 14px;
          background: var(--line);
          flex-shrink: 0;
        }
        .hmp-seg-effort {
          font-size: 12px;
          font-weight: 550;
          flex-shrink: 0;
          padding: 0 7px 0 6px;
        }
        .hmp-zap {
          color: var(--warn);
          flex-shrink: 0;
        }
        .hmp-chev {
          color: var(--muted);
          flex-shrink: 0;
        }
        .hmp-popover {
          background: var(--surface);
          border: 1px solid var(--line-strong);
          border-radius: 14px;
          box-shadow: var(--shadow-popover);
          overflow: hidden;
        }
        .hmp-popover-models {
          width: 420px;
          max-width: calc(100vw - 24px);
          display: flex;
          flex-direction: column;
        }
        .hmp-search-bar {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 10px;
          border-bottom: 1px solid var(--line);
          background: var(--surface-2);
          flex-shrink: 0;
        }
        .hmp-search-ico {
          color: var(--muted);
          flex-shrink: 0;
        }
        .hmp-search-input {
          flex: 1;
          min-width: 0;
          border: none;
          background: transparent;
          color: var(--text);
          font-size: 12px;
          padding: 2px 0;
        }
        .hmp-search-input::placeholder {
          color: var(--muted);
        }
        .hmp-refresh-btn {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          border: 1px solid var(--line);
          background: var(--surface);
          color: var(--text-2);
          display: inline-grid;
          place-items: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 120ms ease, color 120ms ease;
        }
        .hmp-refresh-btn:hover {
          background: var(--surface-hover);
          color: var(--text);
        }
        .hmp-refresh-btn.spinning svg {
          animation: hmp-spin 0.8s linear infinite;
        }
        @keyframes hmp-spin {
          to { transform: rotate(360deg); }
        }
        .hmp-custom-row {
          border-color: var(--line);
          background: var(--surface-2);
          margin-bottom: 4px;
        }
        .hmp-popover-effort {
          min-width: 268px;
          max-width: calc(100vw - 24px);
          padding: 6px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          overflow-y: auto;
        }
        .hmp-list {
          flex: 1;
          min-height: 0;
          max-height: 340px;
          overflow-y: auto;
          padding: 6px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .hmp-cat-header {
          padding: 6px 8px 3px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: var(--muted);
          text-transform: uppercase;
        }
        .hmp-row {
          width: 100%;
          border: 1px solid transparent;
          border-radius: 10px;
          background: transparent;
          color: var(--text);
          padding: 7px 9px;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 3px;
          cursor: pointer;
          transition: background 110ms ease, border-color 110ms ease;
        }
        .hmp-row:hover {
          background: var(--surface-hover);
        }
        .hmp-row.active {
          background: var(--surface-2);
          border-color: var(--line);
        }
        .hmp-row:focus-visible {
          background: var(--surface-hover);
          border-color: var(--accent);
        }
        .hmp-row-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .hmp-row-title-wrap {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 5px;
          min-width: 0;
        }
        .hmp-row-title {
          font-size: 12.5px;
          font-weight: 600;
          color: var(--text);
        }
        .hmp-badge {
          font-size: 10px;
          line-height: 1.25;
          padding: 1px 6px;
          border-radius: 999px;
          border: 1px solid var(--line-strong);
          background: var(--surface-2);
          color: var(--text-2);
          font-weight: 550;
        }
        .hmp-badge.orch {
          border-color: transparent;
          background: var(--accent-soft);
          color: var(--accent);
        }
        .hmp-think-pill {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          font-size: 10.5px;
          line-height: 1.25;
          padding: 1px 6px;
          border-radius: 6px;
          background: var(--aui-info-soft);
          color: var(--aui-info);
          font-weight: 550;
        }
        .hmp-row-right {
          display: flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
        }
        .hmp-cap {
          font-size: 10.5px;
          color: var(--muted);
          font-family: var(--font-mono);
        }
        .hmp-check {
          color: var(--accent);
          flex-shrink: 0;
        }
        .hmp-row-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .hmp-desc {
          font-size: 11px;
          color: var(--muted);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-width: 0;
        }
        .hmp-meters {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          flex-shrink: 0;
          opacity: 0.78;
        }
        .hmp-row:hover .hmp-meters,
        .hmp-row.active .hmp-meters {
          opacity: 1;
        }
        .hmp-meter {
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }
        .hmp-meter-lbl {
          font-size: 9.5px;
          color: var(--muted);
        }
        .hmp-meter-bars {
          display: inline-flex;
          gap: 1.5px;
          align-items: center;
        }
        .hmp-bar {
          width: 3px;
          height: 7px;
          border-radius: 1.5px;
          background: var(--line-strong);
        }
        .hmp-bar.on {
          background: var(--text-2);
        }
        .hmp-row.active .hmp-bar.on {
          background: var(--accent);
        }
        .hmp-footer {
          border-top: 1px solid var(--line);
          background: var(--surface-2);
          padding: 8px 10px;
          flex-shrink: 0;
        }
        .hmp-footer-efforts {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .hmp-footer-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 11px;
        }
        .hmp-footer-lbl {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-weight: 600;
          color: var(--text);
        }
        .hmp-footer-sub {
          color: var(--muted);
          font-size: 10.5px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .hmp-seg-ctrl {
          display: flex;
          align-items: center;
          gap: 3px;
          padding: 3px;
          border-radius: 9px;
          background: var(--surface);
          border: 1px solid var(--line);
        }
        .hmp-eff-btn {
          flex: 1;
          min-width: 0;
          height: 25px;
          padding: 0 6px;
          border-radius: 6px;
          border: none;
          background: transparent;
          color: var(--text-2);
          font-size: 11.5px;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: background 120ms ease, color 120ms ease;
        }
        .hmp-eff-btn:hover {
          color: var(--text);
          background: var(--surface-2);
        }
        .hmp-eff-btn.active {
          background: var(--accent);
          color: var(--accent-text);
          font-weight: 600;
        }
        .hmp-footer-fixed {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: var(--muted);
          padding: 2px 0;
        }
        .hmp-eff-row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 7px 9px;
          border: none;
          border-radius: 9px;
          background: transparent;
          color: var(--text);
          text-align: left;
          cursor: pointer;
        }
        .hmp-eff-row:hover {
          background: var(--surface-hover);
        }
        .hmp-eff-row.active {
          background: var(--surface-2);
        }
        .hmp-eff-row-main {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .hmp-eff-row-title {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12.5px;
          font-weight: 600;
        }
        .hmp-eff-row-desc {
          font-size: 11px;
          color: var(--muted);
        }
      `}</style>
    </div>
  );
};
