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
  ModelOption,
  PermissionOption,
  PromptAttachment,
  ScopeInfo,
  SearchHit,
  SessionSummary,
  WorkspaceRoot,
} from "../types";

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
  onChangeHarness: (h: string) => void;
  onChangeScope: (s: string) => void;
  onChangeRoot: (r: string) => void;
  onSubmitRun: (payload: {
    prompt: string;
    model: string;
    effort: string;
    permissionMode: string;
    attachments: PromptAttachment[];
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

const EFFORT_LABELS: Record<string, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra High",
  max: "Max",
  ultra: "Ultra",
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
  onChangeHarness,
  onChangeScope,
  onChangeRoot,
  onSubmitRun,
  onCancelRun,
}) => {
  const catalog = useMemo(
    () => catalogs.find((c) => c.harness === harness) || FALLBACK_CATALOG,
    [catalogs, harness]
  );

  const [prompt, setPrompt] = useState("");
  const [attachments, setAttachments] = useState<PromptAttachment[]>([]);
  const [model, setModel] = useState(catalog.default_model || "");
  const [effort, setEffort] = useState(catalog.default_effort || "");
  const [customModelOpen, setCustomModelOpen] = useState(false);
  const [customModelDraft, setCustomModelDraft] = useState("");
  const [permMode, setPermMode] = useState(catalog.default_permission || "hitl");

  // Open menu state: null | "context" | "agent" | "model" | "perm"
  const [openMenu, setOpenMenu] = useState<"context" | "agent" | "model" | "perm" | null>(null);
  const [ctxFlyout, setCtxFlyout] = useState<"folder" | "mentions" | "actions" | null>(null);
  const [hoverModelIdx, setHoverModelIdx] = useState<number | null>(null);
  const [hoverSubIdx, setHoverSubIdx] = useState<number | null>(null);

  // @mention quick search state inside "+ -> Mentions"
  const [mentionQuery, setMentionQuery] = useState("");
  const [mentionHits, setMentionHits] = useState<SearchHit[]>([]);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync defaults when harness or catalog updates
  useEffect(() => {
    setModel(catalog.default_model || "");
    setEffort(catalog.default_effort || "");
    setPermMode(catalog.default_permission || catalog.permissions[0]?.id || "hitl");
    setCustomModelOpen(false);
    setHoverModelIdx(null);
    setHoverSubIdx(null);
    if (catalog.locked_scope && catalog.locked_scope !== scope) {
      onChangeScope(catalog.locked_scope);
    }
  }, [harness, catalog.harness, catalog.default_model, catalog.default_permission]);

  // Close popovers on outside click or Escape
  useEffect(() => {
    if (!openMenu) return;
    const onDocDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setCtxFlyout(null);
      }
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

  // Debounced workspace file search for @Mentions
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
        const isImg = file.type.startsWith("image/");
        setAttachments((prev) => [
          ...prev,
          {
            id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            name: file.name || (isImg ? "screenshot.png" : "file"),
            mime_type: file.type || "application/octet-stream",
            data_b64: result,
            preview_url: isImg ? result : undefined,
          },
        ]);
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
    await onSubmitRun({
      prompt: prompt.trim(),
      model,
      effort,
      permissionMode: permMode,
      attachments,
    });
    setPrompt("");
    setAttachments([]);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const modelDisp = describeActiveModel(catalog.models, model, effort);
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
        {/* Top Thumbnail & Reference Strip (only rendered when attachments exist) */}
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

        {/* Middle Input Area */}
        <div className="ag-composer-body">
          <textarea
            ref={textareaRef}
            className="ag-composer-input"
            rows={2}
            placeholder={
              selectedSession
                ? `Continue ${HARNESS_DISPLAY[selectedSession.harness] || selectedSession.harness} session ${selectedSession.id.slice(0, 8)}… (Ctrl+V to paste image)`
                : `Ask ${HARNESS_DISPLAY[harness] || harness}${activeRoot ? ` in ${activeRoot.name}` : ""}… (Enter to run, Ctrl+V image)`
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

        {/* Single-Row Bottom Action Bar */}
        <div className="ag-composer-bar">
          <div className="ag-bar-left">
            {/* + Add Context Popover */}
            <div className="ag-anchor">
              <button
                type="button"
                className="ag-plus-btn"
                aria-label="Add context"
                aria-expanded={openMenu === "context"}
                title="Add Context, Files, Folder, @Mentions, or Actions"
                onClick={() => {
                  setCtxFlyout(null);
                  setOpenMenu((m) => (m === "context" ? null : "context"));
                }}
              >
                <Plus size={14} />
              </button>

              {openMenu === "context" && (
                <div className="ag-popover" style={{ minWidth: 215 }}>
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

                  <div className="ag-menu-item-wrap" onMouseEnter={() => setCtxFlyout("folder")}>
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
                      <div className="ag-flyout" style={{ minWidth: 245 }}>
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
                              <span className={`chip ${r.mode}`} style={{ fontSize: 10, padding: "0 5px" }}>
                                {r.mode.toUpperCase()}
                              </span>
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
                      </div>
                    )}
                  </div>

                  <div className="ag-menu-item-wrap" onMouseEnter={() => setCtxFlyout("mentions")}>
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
                      <div className="ag-flyout" style={{ minWidth: 270, maxHeight: 280, overflowY: "auto" }}>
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
                      </div>
                    )}
                  </div>

                  {catalog.actions.length > 0 && (
                    <div className="ag-menu-item-wrap" onMouseEnter={() => setCtxFlyout("actions")}>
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
                        <div className="ag-flyout" style={{ minWidth: 260 }}>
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
                                  {act.command} <span style={{ fontWeight: 500, fontFamily: "var(--font-sans)", color: "var(--text-2)" }}>· {act.label}</span>
                                </div>
                                <div className="ag-perm-desc">{act.description}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Compact Harness Pill */}
            <div className="ag-anchor">
              <button
                type="button"
                className="ag-ghost-trigger"
                aria-expanded={openMenu === "agent"}
                onClick={() => setOpenMenu((m) => (m === "agent" ? null : "agent"))}
                title={`Agent: ${HARNESS_DISPLAY[harness] || harness} · [${scope}] · ${activeRoot?.name || "root"}`}
              >
                <Bot size={13} style={{ color: "var(--accent)", flexShrink: 0 }} />
                <span style={{ fontWeight: 550 }}>{HARNESS_DISPLAY[harness] || harness}</span>
                {activeRoot && (
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    {activeRoot.name}
                  </span>
                )}
                <ChevronDown size={12} style={{ color: "var(--muted)" }} />
              </button>

              {openMenu === "agent" && (
                <div className="ag-popover" style={{ minWidth: 250 }}>
                  <div className="ag-menu-header">Agent Harness</div>
                  {(probes.length > 0
                    ? probes
                    : Object.keys(HARNESS_DISPLAY).map((id) => ({ id, name: HARNESS_DISPLAY[id], installed: true, running: false, tier: 1, scopes: [], capabilities: [] }))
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
                        {!p.installed && (
                          <span className="ag-badge-new" style={{ opacity: 0.6 }}>
                            Missing
                          </span>
                        )}
                      </span>
                      {p.id === harness && <Check size={13} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cascading Model -> Thinking effort Popover */}
            <div className="ag-anchor">
              <button
                type="button"
                className="ag-ghost-trigger"
                aria-expanded={openMenu === "model"}
                onClick={() => {
                  setHoverModelIdx(null);
                  setHoverSubIdx(null);
                  setOpenMenu((m) => (m === "model" ? null : "model"));
                }}
              >
                <span style={{ fontWeight: 550, color: "var(--text)" }}>{modelDisp.primary}</span>
                {modelDisp.secondary && (
                  <span style={{ color: "var(--muted)" }}>{modelDisp.secondary}</span>
                )}
                <ChevronDown size={12} style={{ color: "var(--muted)" }} />
              </button>

              {openMenu === "model" && (
                <div className="ag-popover" style={{ minWidth: 292 }}>
                  <div className="ag-menu-header">Model</div>
                  {catalog.models.map((m, idx) => {
                    const hasSubmodels = Boolean(m.submodels && m.submodels.length > 0);
                    const hasEfforts = Boolean(m.efforts && m.efforts.length > 0);
                    const isSelected =
                      model === m.id || (hasSubmodels && m.submodels!.some((s) => s.id === model));
                    const isHovered = hoverModelIdx === idx;
                    const inlineEffort =
                      isSelected && !hasSubmodels
                        ? effort || m.default_effort
                        : hasSubmodels && isSelected
                          ? `${m.submodels!.find((s) => s.id === model)?.label || ""} ${formatEffort(effort)}`
                          : m.default_effort;

                    return (
                      <div
                        key={m.id || "_default"}
                        className="ag-menu-item-wrap"
                        onMouseEnter={() => {
                          setHoverModelIdx(idx);
                          setHoverSubIdx(null);
                        }}
                      >
                        <button
                          type="button"
                          className={`ag-menu-row ${isHovered ? "active-hover" : ""}`}
                          onClick={() => {
                            if (hasSubmodels) {
                              const defSub =
                                m.submodels!.find((s) => s.id === model) ||
                                m.submodels!.find((s) => s.id === catalog.default_model) ||
                                m.submodels![0];
                              if (defSub) {
                                setModel(defSub.id);
                                setEffort(defSub.default_effort || "high");
                              }
                            } else {
                              setModel(m.id);
                              setEffort(m.default_effort || "");
                            }
                            setOpenMenu(null);
                          }}
                        >
                          <span className="ag-menu-row-main">
                            <span style={{ fontWeight: isSelected ? 600 : 450 }}>{m.label}</span>
                            {inlineEffort && (
                              <span style={{ color: "var(--muted)", fontSize: 12 }}>
                                {hasSubmodels ? inlineEffort : formatEffort(inlineEffort)}
                              </span>
                            )}
                            {m.badge && <span className="ag-badge-new">{m.badge}</span>}
                          </span>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                            {isSelected && <Check size={13} />}
                            {(hasSubmodels || hasEfforts) && (
                              <ChevronRight size={13} style={{ color: "var(--muted)" }} />
                            )}
                          </span>
                        </button>

                        {/* Flyout Stage 1: Thinking Effort OR Submodels (e.g. Orchestrator) */}
                        {isHovered && hasEfforts && !hasSubmodels && (
                          <div className="ag-flyout">
                            <div className="ag-menu-header">Thinking effort</div>
                            {m.efforts!.map((eff) => {
                              const effActive = model === m.id && (effort || m.default_effort) === eff;
                              return (
                                <button
                                  type="button"
                                  key={eff}
                                  className="ag-menu-row"
                                  onClick={() => {
                                    setModel(m.id);
                                    setEffort(eff);
                                    setOpenMenu(null);
                                  }}
                                >
                                  <span>{formatEffort(eff)}</span>
                                  {effActive && <Check size={13} />}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {isHovered && hasSubmodels && (
                          <div className="ag-flyout" style={{ minWidth: 235 }}>
                            {m.submodels!.map((sub, sIdx) => {
                              const subSelected = model === sub.id;
                              const subHovered = hoverSubIdx === sIdx;
                              const subEff = subSelected ? effort || sub.default_effort : sub.default_effort;
                              return (
                                <div
                                  key={sub.id}
                                  className="ag-menu-item-wrap"
                                  onMouseEnter={() => setHoverSubIdx(sIdx)}
                                >
                                  <button
                                    type="button"
                                    className={`ag-menu-row ${subHovered ? "active-hover" : ""}`}
                                    onClick={() => {
                                      setModel(sub.id);
                                      setEffort(sub.default_effort || "medium");
                                      setOpenMenu(null);
                                    }}
                                  >
                                    <span className="ag-menu-row-main">
                                      <span>{sub.label}</span>
                                      {subEff && (
                                        <span style={{ color: "var(--muted)", fontSize: 12 }}>
                                          {formatEffort(subEff)}
                                        </span>
                                      )}
                                    </span>
                                    {sub.efforts && sub.efforts.length > 0 && (
                                      <ChevronRight size={13} style={{ color: "var(--muted)" }} />
                                    )}
                                  </button>

                                  {/* Flyout Stage 2: Submodel Thinking Effort */}
                                  {subHovered && sub.efforts && sub.efforts.length > 0 && (
                                    <div className="ag-flyout" style={{ minWidth: 165 }}>
                                      {sub.efforts.map((eff) => {
                                        const act = model === sub.id && (effort || sub.default_effort) === eff;
                                        return (
                                          <button
                                            type="button"
                                            key={eff}
                                            className="ag-menu-row"
                                            onClick={() => {
                                              setModel(sub.id);
                                              setEffort(eff);
                                              setOpenMenu(null);
                                            }}
                                          >
                                            <span>{formatEffort(eff)}</span>
                                            {act && <Check size={13} />}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div className="ag-menu-divider" />
                  {customModelOpen ? (
                    <div style={{ display: "flex", gap: 6, padding: "4px 6px" }}>
                      <input
                        className="input mono"
                        autoFocus
                        placeholder="Custom model ID…"
                        value={customModelDraft}
                        onChange={(e) => setCustomModelDraft(e.target.value)}
                        style={{ flex: 1, height: 28, fontSize: 12 }}
                      />
                      <button
                        type="button"
                        className="btn primary"
                        style={{ height: 28, fontSize: 11.5 }}
                        onClick={() => {
                          setModel(customModelDraft.trim());
                          setEffort("");
                          setCustomModelOpen(false);
                          setOpenMenu(null);
                        }}
                      >
                        Set
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="ag-menu-row"
                      onMouseEnter={() => setHoverModelIdx(null)}
                      onClick={() => {
                        setCustomModelDraft(model);
                        setCustomModelOpen(true);
                      }}
                    >
                      <span style={{ color: "var(--text-2)" }}>Custom model ID…</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="ag-bar-right">
            {/* Local Permissions Rich Popover */}
            <div className="ag-anchor">
              <button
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
                <div className="ag-popover right" style={{ width: 296 }}>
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
                              {p.badge && <span className="ag-badge-new">{p.badge}</span>}
                            </div>
                            <div className="ag-perm-desc">{p.description}</div>
                          </div>
                        </div>
                        {active && <Check size={14} style={{ marginTop: 2, flexShrink: 0 }} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Circular Send / Stop Action */}
            {isRunning ? (
              <button
                type="button"
                className="ag-send-btn stop"
                aria-label="Stop running agent"
                title="Stop agent"
                onClick={onCancelRun}
              >
                <Square size={13} />
              </button>
            ) : (
              <button
                type="submit"
                className="ag-send-btn"
                aria-label="Send prompt"
                title="Send (Enter)"
                disabled={submitting || (!prompt.trim() && attachments.length === 0)}
              >
                <ArrowRight size={15} />
              </button>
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

function formatEffort(eff?: string): string {
  if (!eff) return "";
  return EFFORT_LABELS[eff.toLowerCase()] || eff;
}

function describeActiveModel(
  models: ModelOption[],
  modelId: string,
  effort: string
): { primary: string; secondary: string } {
  for (const m of models) {
    if (m.submodels) {
      const sub = m.submodels.find((s) => s.id === modelId);
      if (sub) {
        const eff = formatEffort(effort || sub.default_effort);
        return { primary: m.label, secondary: eff ? `${sub.label} ${eff}` : sub.label };
      }
    }
    if (m.id === modelId) {
      return { primary: m.label, secondary: formatEffort(effort || m.default_effort) };
    }
  }
  if (!modelId) {
    return { primary: "Default", secondary: formatEffort(effort) };
  }
  return { primary: modelId, secondary: formatEffort(effort) };
}
