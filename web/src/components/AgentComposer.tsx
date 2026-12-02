import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  AtSign,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  FileText,
  FolderGit2,
  GitCompare,
  Lock,
  Paperclip,
  Plus,
  Shield,
  ShieldAlert,
  Square,
  Zap,
  X,
} from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type {
  HarnessCatalog,
  HarnessProbe,
  HarnessQuota,
  ModelOption,
  PermissionOption,
  PromptAttachment,
  ScopeInfo,
  SearchHit,
  SessionSummary,
  WorkspaceRoot,
} from "../types";
import { HarnessModelPicker, resolveValidEffort } from "./HarnessModelPicker";
import { QuotaPill } from "./QuotaPill";
import { FloatingPopover } from "./FloatingPopover";
import { Badge } from "./ui/badge-clean";
import { Tooltip } from "./ui/tooltip-clean";

interface Props {
  rpc: HostRPCClient | null;
  catalogs: HarnessCatalog[];
  probes: HarnessProbe[];
  harness: string;
  scope: string;
  rootId: string;
  scopes: ScopeInfo[];
  roots: WorkspaceRoot[];
  selectedSession: SessionSummary | null;
  isRunning: boolean;
  submitting: boolean;
  popoverSide?: "top" | "bottom";
  prefillPrompt?: { id: number; text: string } | null;
  onChangeHarness: (h: string) => void;
  onChangeScope: (s: string) => void;
  onChangeRoot: (r: string) => void;
  onRefreshCatalogs?: () => Promise<void> | void;
  quotas?: Record<string, HarnessQuota>;
  onRefreshQuotas?: () => Promise<void> | void;
  onSubmitRun: (payload: {
    prompt: string;
    model: string;
    effort: string;
    permissionMode: string;
    attachments: PromptAttachment[];
    autoReview?: boolean;
    reviewerHarness?: string;
  }) => Promise<void> | void;
  onCancelRun: () => void;
}

const HARNESS_DISPLAY: Record<string, string> = {
  antigravity: "Antigravity",
  "claude-code": "Claude Code",
  codex: "OpenAI Codex",
  dsh: "DeepSeek Harness",
  opencode: "OpenCode",
  codebuddy: "WorkBuddy",
  trae: "Trae",
  qoder: "Qoder",
};

const HARNESS_SHORT: Record<string, string> = {
  antigravity: "AG",
  "claude-code": "Claude",
  codex: "Codex",
  dsh: "DSH",
  opencode: "OpenCode",
  codebuddy: "WorkBuddy",
  trae: "Trae",
  qoder: "Qoder",
};

const FALLBACK_CATALOG: HarnessCatalog = {
  harness: "default",
  models: [{ id: "", label: "Default" }],
  default_model: "",
  permissions: [
    { id: "plan", label: "Plan Mode", description: "Read-only inspection and planning.", icon: "eye" },
    { id: "hitl", label: "Default", description: "Ask before sensitive tool calls.", badge: "Default", icon: "lock" },
    { id: "auto", label: "Auto", description: "Execute tools automatically.", icon: "shield-alert" },
  ],
  default_permission: "hitl",
  actions: [],
};

export const AgentComposer: React.FC<Props> = ({
  rpc,
  catalogs,
  probes,
  harness,
  scope,
  rootId,
  scopes,
  roots,
  selectedSession,
  isRunning,
  submitting,
  popoverSide = "top",
  prefillPrompt,
  onChangeHarness,
  onChangeScope,
  onChangeRoot,
  onRefreshCatalogs,
  quotas,
  onRefreshQuotas,
  onSubmitRun,
  onCancelRun,
}) => {
  const catalog = useMemo(
    () => catalogs.find((c) => c.harness === harness) || FALLBACK_CATALOG,
    [catalogs, harness]
  );

  const flatModels = useMemo(() => flattenCatalogModels(catalog.models), [catalog.models]);
  const initialModel = useMemo(() => {
    const firstId = flatModels[0]?.id ?? "";
    const defId = catalog.default_model || firstId;
    return flatModels.some((m) => m.id === defId) ? defId : firstId;
  }, [flatModels, catalog.default_model]);

  const [prompt, setPrompt] = useState("");
  const [attachments, setAttachments] = useState<PromptAttachment[]>([]);
  const [model, setModel] = useState(initialModel);
  const [effort, setEffort] = useState(() =>
    resolveValidEffort(catalog.models, initialModel, catalog.default_effort)
  );
  const [permMode, setPermMode] = useState(catalog.default_permission || "hitl");
  const [autoReview, setAutoReview] = useState(false);
  const [reviewerHarness, setReviewerHarness] = useState(harness === "codex" ? "claude-code" : "codex");

  const [openMenu, setOpenMenu] = useState<"context" | "agent" | "pipeline" | "perm" | null>(null);
  const [ctxFlyout, setCtxFlyout] = useState<"folder" | "mentions" | "actions" | null>(null);
  const [mentionQuery, setMentionQuery] = useState("");
  const [mentionHits, setMentionHits] = useState<SearchHit[]>([]);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const ctxBtnRef = useRef<HTMLButtonElement | null>(null);
  const agentBtnRef = useRef<HTMLButtonElement | null>(null);
  const pipeBtnRef = useRef<HTMLButtonElement | null>(null);
  const permBtnRef = useRef<HTMLButtonElement | null>(null);
  const folderItemRef = useRef<HTMLDivElement | null>(null);
  const mentionsItemRef = useRef<HTMLDivElement | null>(null);
  const actionsItemRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const firstId = flatModels[0]?.id ?? "";
    const defId = catalog.default_model || firstId;
    const nextModel = flatModels.some((m) => m.id === defId) ? defId : firstId;
    setModel(nextModel);
    setEffort(resolveValidEffort(catalog.models, nextModel, catalog.default_effort));
    setPermMode(catalog.default_permission || catalog.permissions[0]?.id || "hitl");
    if (catalog.locked_scope && catalog.locked_scope !== scope) {
      onChangeScope(catalog.locked_scope);
    }
    if (reviewerHarness === harness) {
      setReviewerHarness(harness === "codex" ? "claude-code" : "codex");
    }
  }, [harness, catalog.harness, catalog.default_model, catalog.default_permission]);

  useEffect(() => {
    if (prefillPrompt?.text) {
      setPrompt(prefillPrompt.text);
      requestAnimationFrame(() => textareaRef.current?.focus());
    }
  }, [prefillPrompt?.id]);

  useEffect(() => {
    if (!openMenu) return;
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const activeAnchor =
        openMenu === "context" ? ctxBtnRef.current :
        openMenu === "agent" ? agentBtnRef.current :
        openMenu === "pipeline" ? pipeBtnRef.current :
        openMenu === "perm" ? permBtnRef.current : null;
      if (activeAnchor?.contains(target) || target?.closest?.('[data-reins-owner="composer"]')) {
        return;
      }
      setOpenMenu(null);
      setCtxFlyout(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setCtxFlyout(null);
        textareaRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDocDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  useEffect(() => {
    if (openMenu !== "context" || ctxFlyout !== "mentions" || !rpc || !rootId) {
      return;
    }
    const timer = window.setTimeout(() => {
      rpc
        .call<{ hits: SearchHit[] }>("fs.search", { root_id: rootId, query: mentionQuery.trim(), limit: 12 })
        .then((res) => setMentionHits(res.hits || []))
        .catch(() => setMentionHits([]));
    }, 150);
    return () => window.clearTimeout(timer);
  }, [openMenu, ctxFlyout, mentionQuery, rpc, rootId]);

  const addLocalFiles = (files: FileList | File[]) => {
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        if (!result) return;
        const isImg = file.type.startsWith("image/");
        setAttachments((prev) => {
          if (prev.some((p) => p.data_b64 && p.data_b64 === result)) return prev;
          return [
            ...prev,
            {
              id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
              name: file.name || (isImg ? "screenshot.png" : "file"),
              mime_type: file.type || "application/octet-stream",
              data_b64: result,
              preview_url: isImg ? result : undefined,
            },
          ];
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const files: File[] = [];
    for (let i = 0; i < items.length; i++) {
      if (items[i].kind === "file") {
        const f = items[i].getAsFile();
        if (f) files.push(f);
      }
    }
    if (files.length > 0) {
      e.preventDefault();
      addLocalFiles(files);
    }
  };

  const attachMention = (relPath: string) => {
    setAttachments((prev) => {
      if (prev.some((a) => a.rel_path === relPath)) return prev;
      return [
        ...prev,
        {
          id: `mnt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name: relPath,
          rel_path: relPath,
        },
      ];
    });
    setOpenMenu(null);
    setCtxFlyout(null);
    textareaRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || (!prompt.trim() && attachments.length === 0)) return;
    const effectiveEffort = resolveValidEffort(catalog.models, model, effort);
    await onSubmitRun({
      prompt: prompt.trim(),
      model,
      effort: effectiveEffort,
      permissionMode: permMode,
      attachments,
      autoReview,
      reviewerHarness: autoReview ? reviewerHarness : undefined,
    });
    setPrompt("");
    setAttachments([]);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const activePerm: PermissionOption =
    catalog.permissions.find((p) => p.id === permMode) ||
    catalog.permissions[0] ||
    FALLBACK_CATALOG.permissions[1];
  const activeRoot = roots.find((r) => r.id === rootId);

  return (
    <div className="ag-composer-wrap" ref={rootRef}>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        style={{ display: "none" }}
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            addLocalFiles(e.target.files);
            e.target.value = "";
          }
        }}
      />

      <form className="ag-composer" onSubmit={handleSubmit}>
        {attachments.length > 0 && (
          <div className="ag-composer-attachments">
            {attachments.map((att) =>
              att.preview_url ? (
                <div key={att.id} className="ag-thumb" title={att.name}>
                  <img src={att.preview_url} alt={att.name} />
                  <button
                    type="button"
                    className="ag-thumb-rm"
                    aria-label={`Remove ${att.name}`}
                    onClick={() => setAttachments((p) => p.filter((x) => x.id !== att.id))}
                  >
                    <X size={10} />
                  </button>
                </div>
              ) : (
                <span key={att.id} className="ag-att-chip mono" title={att.rel_path || att.name}>
                  {att.rel_path ? <AtSign size={11} /> : <FileText size={11} />}
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {att.name}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${att.name}`}
                    onClick={() => setAttachments((p) => p.filter((x) => x.id !== att.id))}
                    style={{ border: "none", background: "transparent", padding: 0, color: "var(--muted)", display: "inline-grid" }}
                  >
                    <X size={11} />
                  </button>
                </span>
              )
            )}
          </div>
        )}

        <div className="ag-composer-body">
          <textarea
            ref={textareaRef}
            className="ag-composer-input"
            rows={2}
            aria-label="Prompt input"
            placeholder={
              selectedSession
                ? `Continue ${HARNESS_DISPLAY[selectedSession.harness] || selectedSession.harness} session ${selectedSession.id.slice(0, 8)}… (@ to mention, / for actions)`
                : "Ask anything, @ to mention, / for actions"
            }
            value={prompt}
            onPaste={handlePaste}
            onChange={(e) => {
              setPrompt(e.target.value);
              const el = e.target;
              el.style.height = "auto";
              el.style.height = Math.min(el.scrollHeight, 200) + "px";
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
        </div>

        <div className="ag-composer-bar">
          <div className="ag-bar-left">
            {/* + Add Context */}
            <div className="ag-anchor">
              <Tooltip content="Add context, folder, @mention or /action" side="top">
                <button
                  ref={ctxBtnRef}
                  type="button"
                  className="ag-plus-btn"
                  aria-label="Add context"
                  aria-expanded={openMenu === "context"}
                  onClick={() => {
                    setCtxFlyout(null);
                    setOpenMenu((m) => (m === "context" ? null : "context"));
                  }}
                >
                  <Plus size={14} />
                </button>
              </Tooltip>

              {openMenu === "context" && (
                <FloatingPopover
                  anchorRef={ctxBtnRef}
                  owner="composer"
                  preferSide={popoverSide}
                  align="start"
                  className="ag-popover"
                  style={{ minWidth: 215 }}
                >
                  <div className="ag-menu-header">Add Context</div>
                  <button
                    type="button"
                    className="ag-menu-row"
                    onMouseEnter={() => setCtxFlyout(null)}
                    onClick={() => {
                      setOpenMenu(null);
                      fileInputRef.current?.click();
                    }}
                  >
                    <span className="ag-menu-row-main">
                      <Paperclip size={13} style={{ color: "var(--muted)" }} />
                      Files &amp; Images
                    </span>
                  </button>

                  <div ref={folderItemRef} className="ag-menu-item-wrap" onMouseEnter={() => setCtxFlyout("folder")}>
                    <button
                      type="button"
                      className={`ag-menu-row ${ctxFlyout === "folder" ? "active-hover" : ""}`}
                      onClick={() => setCtxFlyout((f) => (f === "folder" ? null : "folder"))}
                    >
                      <span className="ag-menu-row-main">
                        <FolderGit2 size={13} style={{ color: "var(--muted)" }} />
                        Folder &amp; Scope
                      </span>
                      <ChevronRight size={13} style={{ color: "var(--muted)" }} />
                    </button>

                    {ctxFlyout === "folder" && (
                      <FloatingPopover
                        anchorRef={folderItemRef}
                        owner="composer"
                        preferSide="right"
                        className="ag-flyout"
                        style={{ minWidth: 245 }}
                      >
                        <div className="ag-menu-header">Workspace Root</div>
                        {roots.map((r) => (
                          <button
                            type="button"
                            key={r.id}
                            className="ag-menu-row"
                            onClick={() => {
                              onChangeRoot(r.id);
                              setOpenMenu(null);
                              setCtxFlyout(null);
                            }}
                          >
                            <span className="ag-menu-row-main">
                              <Badge tone={r.mode === "rw" ? "success" : "warning"}>{r.mode.toUpperCase()}</Badge>
                              <span className="mono">{r.name}</span>
                            </span>
                            {r.id === rootId && <Check size={13} />}
                          </button>
                        ))}
                        <div className="ag-menu-divider" />
                        <div className="ag-menu-header">Execution Scope</div>
                        {scopes.map((sc) => {
                          const disabled = Boolean(catalog.locked_scope && catalog.locked_scope !== sc.name);
                          return (
                            <button
                              type="button"
                              key={sc.name}
                              disabled={disabled}
                              className="ag-menu-row"
                              style={{ opacity: disabled ? 0.45 : 1 }}
                              onClick={() => {
                                onChangeScope(sc.name);
                                setOpenMenu(null);
                                setCtxFlyout(null);
                              }}
                            >
                              <span className="mono">[{sc.name}] {sc.display_name}</span>
                              {sc.name === scope && <Check size={13} />}
                            </button>
                          );
                        })}
                      </FloatingPopover>
                    )}
                  </div>

                  <div ref={mentionsItemRef} className="ag-menu-item-wrap" onMouseEnter={() => setCtxFlyout("mentions")}>
                    <button
                      type="button"
                      className={`ag-menu-row ${ctxFlyout === "mentions" ? "active-hover" : ""}`}
                      onClick={() => setCtxFlyout((f) => (f === "mentions" ? null : "mentions"))}
                    >
                      <span className="ag-menu-row-main">
                        <AtSign size={13} style={{ color: "var(--muted)" }} />
                        Mentions
                      </span>
                      <ChevronRight size={13} style={{ color: "var(--muted)" }} />
                    </button>

                    {ctxFlyout === "mentions" && (
                      <FloatingPopover
                        anchorRef={mentionsItemRef}
                        owner="composer"
                        preferSide="right"
                        className="ag-flyout"
                        style={{ minWidth: 270, maxHeight: 280, overflowY: "auto" }}
                      >
                        <div style={{ padding: "2px 4px 6px" }}>
                          <input
                            className="input mono"
                            autoFocus
                            placeholder="Search workspace file…"
                            value={mentionQuery}
                            onChange={(e) => setMentionQuery(e.target.value)}
                            style={{ width: "100%", height: 28, fontSize: 12 }}
                          />
                        </div>
                        {mentionHits.length === 0 ? (
                          <div style={{ padding: "6px 9px", fontSize: 11.5, color: "var(--muted)" }}>
                            Type to filter files in {activeRoot?.name || "workspace"}
                          </div>
                        ) : (
                          mentionHits.map((hit) => (
                            <button
                              type="button"
                              key={hit.path}
                              className="ag-menu-row"
                              onClick={() => attachMention(hit.path)}
                            >
                              <span className="mono" style={{ fontSize: 11.5, overflow: "hidden", textOverflow: "ellipsis" }}>
                                {hit.path}
                              </span>
                            </button>
                          ))
                        )}
                      </FloatingPopover>
                    )}
                  </div>

                  {catalog.actions.length > 0 && (
                    <div ref={actionsItemRef} className="ag-menu-item-wrap" onMouseEnter={() => setCtxFlyout("actions")}>
                      <button
                        type="button"
                        className={`ag-menu-row ${ctxFlyout === "actions" ? "active-hover" : ""}`}
                        onClick={() => setCtxFlyout((f) => (f === "actions" ? null : "actions"))}
                      >
                        <span className="ag-menu-row-main">
                          <Zap size={13} style={{ color: "var(--muted)" }} />
                          Actions
                        </span>
                        <ChevronRight size={13} style={{ color: "var(--muted)" }} />
                      </button>

                      {ctxFlyout === "actions" && (
                        <FloatingPopover
                          anchorRef={actionsItemRef}
                          owner="composer"
                          preferSide="right"
                          className="ag-flyout"
                          style={{ minWidth: 260 }}
                        >
                          <div className="ag-menu-header">
                            {HARNESS_DISPLAY[harness] || harness} Actions
                          </div>
                          {catalog.actions.map((act) => (
                            <button
                              type="button"
                              key={act.command}
                              className="ag-perm-row"
                              onClick={() => {
                                setPrompt((p) => (p.startsWith(act.command) ? p : `${act.command} ${p}`.trimStart()));
                                setOpenMenu(null);
                                setCtxFlyout(null);
                                textareaRef.current?.focus();
                              }}
                            >
                              <div>
                                <div className="mono" style={{ fontSize: 12, fontWeight: 600 }}>
                                  {act.command}{" "}
                                  <span style={{ fontWeight: 500, fontFamily: "var(--font-sans)", color: "var(--text-2)" }}>
                                    · {act.label}
                                  </span>
                                </div>
                                <div className="ag-perm-desc">{act.description}</div>
                              </div>
                            </button>
                          ))}
                        </FloatingPopover>
                      )}
                    </div>
                  )}
                </FloatingPopover>
              )}
            </div>

            {/* Harness Selector */}
            <div className="ag-anchor ag-shrinkable">
              <button
                ref={agentBtnRef}
                type="button"
                className="ag-ghost-trigger"
                aria-expanded={openMenu === "agent"}
                onClick={() => setOpenMenu((m) => (m === "agent" ? null : "agent"))}
                title={`Harness: ${HARNESS_DISPLAY[harness] || harness} · [${scope}] · ${activeRoot?.name || "root"}`}
              >
                <Bot size={13} style={{ color: "var(--accent)", flexShrink: 0 }} />
                <span style={{ fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis" }}>
                  {HARNESS_DISPLAY[harness] || harness}
                </span>
                {activeRoot && (
                  <span className="ag-root-tag mono">
                    {activeRoot.name}
                  </span>
                )}
                <ChevronDown size={12} style={{ color: "var(--muted)", flexShrink: 0 }} />
              </button>

              {openMenu === "agent" && (
                <FloatingPopover
                  anchorRef={agentBtnRef}
                  owner="composer"
                  preferSide={popoverSide}
                  align="start"
                  className="ag-popover"
                  style={{ minWidth: 250 }}
                >
                  <div className="ag-menu-header">Agent Harness</div>
                  {(probes.length > 0
                    ? probes
                    : Object.keys(HARNESS_DISPLAY).map((id) => ({
                        id,
                        name: HARNESS_DISPLAY[id],
                        installed: true,
                        running: false,
                        tier: 1,
                        scopes: [],
                        capabilities: [],
                      }))
                  ).map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      className="ag-menu-row"
                      onClick={() => {
                        onChangeHarness(p.id);
                        setOpenMenu(null);
                      }}
                    >
                      <span className="ag-menu-row-main">
                        <span>{HARNESS_DISPLAY[p.id] || p.name}</span>
                        {!p.installed && <Badge tone="neutral">Missing</Badge>}
                      </span>
                      {p.id === harness && <Check size={13} />}
                    </button>
                  ))}
                </FloatingPopover>
              )}
            </div>

            {/* Dynamic Per-Model Picker (differentiated Orchestrators + exact model-specific efforts) */}
            {catalog.models.length > 0 && (
              <HarnessModelPicker
                models={catalog.models}
                value={model}
                effort={effort}
                preferPopoverSide={popoverSide}
                onOpenChange={(isOpen) => {
                  if (isOpen) {
                    setOpenMenu(null);
                    setCtxFlyout(null);
                  }
                }}
                onChangeModel={(nextId, nextEffort) => {
                  setModel(nextId);
                  setEffort(nextEffort);
                }}
                onChangeEffort={(nextEffort) => setEffort(nextEffort)}
                onRefreshModels={onRefreshCatalogs}
              />
            )}

            {/* Live Harness Quota / Throughput Pill */}
            {quotas && (
              <QuotaPill
                harness={harness}
                quotas={quotas}
                preferPopoverSide={popoverSide}
                onOpenChange={(isOpen) => {
                  if (isOpen) {
                    setOpenMenu(null);
                    setCtxFlyout(null);
                  }
                }}
                onRefresh={onRefreshQuotas}
              />
            )}

            {/* Cross-Harness Write → Review Pipeline Toggle */}
            <div className="ag-anchor">
              <button
                ref={pipeBtnRef}
                type="button"
                className="ag-ghost-trigger"
                aria-expanded={openMenu === "pipeline"}
                onClick={() => setOpenMenu((m) => (m === "pipeline" ? null : "pipeline"))}
                style={
                  autoReview
                    ? {
                        color: "var(--accent)",
                        background: "var(--accent-soft, rgba(59,130,246,0.1))",
                        fontWeight: 600,
                      }
                    : undefined
                }
                title="Cross-Harness Two-Stage Pipeline: Write → Auto Review"
              >
                <GitCompare size={13} style={{ flexShrink: 0 }} />
                <span>{autoReview ? `→ ${HARNESS_SHORT[reviewerHarness] || reviewerHarness}` : "Review"}</span>
                <ChevronDown size={11} style={{ color: "var(--muted)" }} />
              </button>

              {openMenu === "pipeline" && (
                <FloatingPopover
                  anchorRef={pipeBtnRef}
                  owner="composer"
                  preferSide={popoverSide}
                  align="start"
                  className="ag-popover"
                  style={{ minWidth: 270 }}
                >
                  <div className="ag-menu-header">Cross-Harness Pipeline</div>
                  <button
                    type="button"
                    className="ag-menu-row"
                    onClick={() => {
                      setAutoReview(false);
                      setOpenMenu(null);
                    }}
                  >
                    <span className="ag-menu-row-main">Off — Single Agent</span>
                    {!autoReview && <Check size={13} />}
                  </button>
                  {["codex", "claude-code", "antigravity"]
                    .filter((id) => id !== harness)
                    .map((revId) => (
                      <button
                        type="button"
                        key={revId}
                        className="ag-menu-row"
                        onClick={() => {
                          setReviewerHarness(revId);
                          setAutoReview(true);
                          setOpenMenu(null);
                        }}
                      >
                        <span className="ag-menu-row-main">
                          Write → Review with {HARNESS_DISPLAY[revId] || revId}
                        </span>
                        {autoReview && reviewerHarness === revId && <Check size={13} />}
                      </button>
                    ))}
                </FloatingPopover>
              )}
            </div>
          </div>

          <div className="ag-bar-right">
            {/* Local Permissions */}
            <div className="ag-anchor">
              <button
                ref={permBtnRef}
                type="button"
                className="ag-perm-btn"
                aria-expanded={openMenu === "perm"}
                onClick={() => setOpenMenu((m) => (m === "perm" ? null : "perm"))}
              >
                <PermIcon name={activePerm.icon} size={13} />
                <span>{activePerm.label}</span>
                <ChevronDown size={12} style={{ color: "var(--muted)" }} />
              </button>

              {openMenu === "perm" && (
                <FloatingPopover
                  anchorRef={permBtnRef}
                  owner="composer"
                  preferSide={popoverSide}
                  align="end"
                  className="ag-popover right"
                  style={{ width: 296 }}
                >
                  <div className="ag-menu-header">Local Permissions</div>
                  {catalog.permissions.map((p) => {
                    const active = p.id === permMode;
                    return (
                      <button
                        type="button"
                        key={p.id}
                        className="ag-perm-row"
                        onClick={() => {
                          setPermMode(p.id);
                          setOpenMenu(null);
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 9, minWidth: 0 }}>
                          <span style={{ marginTop: 2, color: active ? "var(--text)" : "var(--muted)", flexShrink: 0 }}>
                            <PermIcon name={p.icon} size={14} />
                          </span>
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 550 }}>
                              <span>{p.label}</span>
                              {p.badge && <Badge tone="neutral">{p.badge}</Badge>}
                            </div>
                            <div className="ag-perm-desc">{p.description}</div>
                          </div>
                        </div>
                        {active && <Check size={14} style={{ marginTop: 2, flexShrink: 0 }} />}
                      </button>
                    );
                  })}
                </FloatingPopover>
              )}
            </div>

            {isRunning ? (
              <Tooltip content="Stop agent" side="top">
                <button
                  type="button"
                  className="ag-send-btn stop"
                  aria-label="Stop running agent"
                  onClick={onCancelRun}
                >
                  <Square size={13} />
                </button>
              </Tooltip>
            ) : (
              <Tooltip content="Run" shortcut="Enter" side="top">
                <button
                  type="submit"
                  className="ag-send-btn"
                  aria-label="Send prompt"
                  disabled={submitting || (!prompt.trim() && attachments.length === 0)}
                >
                  <ArrowRight size={15} />
                </button>
              </Tooltip>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

function PermIcon({ name, size }: { name: string; size: number }) {
  switch (name) {
    case "eye":
      return <Eye size={size} />;
    case "lock":
      return <Lock size={size} />;
    case "shield-alert":
      return <ShieldAlert size={size} />;
    default:
      return <Shield size={size} />;
  }
}

function flattenCatalogModels(models: ModelOption[]): ModelOption[] {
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
