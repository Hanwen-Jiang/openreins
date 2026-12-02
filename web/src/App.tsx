import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowRightLeft,
  Bot,
  ChevronDown,
  ChevronRight,
  Cpu,
  Folder,
  FolderGit2,
  FolderOpen,
  HardDrive,
  Laptop,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRight,
  Plus,
  Search,
  Square,
  Sun,
  Webhook,
} from "lucide-react";
import { apiFetch, HostRPCClient } from "./lib/rpc";
import { useHarnessesController } from "./lib/useHarnessesController";
import { formatRelTime, HARNESS_LABELS, normalizeWorkspace } from "./lib/workspaces";
import type { ActiveRun, HostInfo, HostSummary, SessionSummary, TelemetrySnapshot, TranscriptEvent } from "./types";
import { AgentFleetView } from "./components/AgentFleetView";
import { AuthGate } from "./components/AuthGate";
import { CommandPalette } from "./components/CommandPalette";
import { EntryPointsView } from "./components/EntryPointsView";
import { GitPanel } from "./components/GitPanel";
import { HandoffModal } from "./components/HandoffModal";
import { HarnessesView } from "./components/HarnessesView";
import { PairHostModal } from "./components/PairHostModal";
import { RootsManager } from "./components/RootsManager";
import { TerminalDrawer } from "./components/TerminalDrawer";
import { WorkbenchView } from "./components/WorkbenchView";
import { AgentMonitor, type AgentRunState, type AgentRunStep, type AgentStepKind } from "./components/ui/agent-monitor-clean";
import { Avatar } from "./components/ui/avatar-clean";
import { Badge } from "./components/ui/badge-clean";
import { Button } from "./components/ui/button-clean";
import { DropdownMenu, type DropdownMenuItem } from "./components/ui/dropdown-menu-clean";
import { EmptyState } from "./components/ui/empty-state-clean";
import { IconButton } from "./components/ui/icon-button-clean";
import { RunningNow, type RunningTask } from "./components/ui/running-now-clean";
import { ScrollArea } from "./components/ui/scroll-area-clean";
import { SegmentedControl } from "./components/ui/segmented-control-clean";
import { Tooltip } from "./components/ui/tooltip-clean";

export type TabKey = "assistant" | "fleet" | "workbench" | "entries" | "roots";

export interface TelemetryPoint {
  label: string;
  cpu: number;
  vram: number;
}

const DEFAULT_SIDEBAR_W = 264;
const MIN_SIDEBAR_W = 210;
const MAX_SIDEBAR_W = 360;

export const App: React.FC = () => {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("reins_ui_theme");
    return saved === "dark" ? "dark" : "light";
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    return localStorage.getItem("reins_sidebar_collapsed") === "1";
  });
  const [sidebarWidth, setSidebarWidth] = useState<number>(() => {
    const raw = Number(localStorage.getItem("reins_sidebar_w"));
    if (Number.isFinite(raw) && raw >= MIN_SIDEBAR_W && raw <= MAX_SIDEBAR_W) return raw;
    return DEFAULT_SIDEBAR_W;
  });
  const [resizingSidebar, setResizingSidebar] = useState(false);

  const [workAreaOpen, setWorkAreaOpen] = useState<boolean>(() => localStorage.getItem("reins_workarea_open") === "1");
  const [workAreaTab, setWorkAreaTab] = useState<"run" | "git" | "terminal">("run");

  const [authState, setAuthState] = useState<{
    checked: boolean;
    authenticated: boolean;
    localMode: boolean;
    userName: string;
    oauth: string[];
  }>({ checked: false, authenticated: false, localMode: false, userName: "", oauth: [] });

  const [hosts, setHosts] = useState<HostSummary[]>([]);
  const [activeHostId, setActiveHostId] = useState<string>("");
  const [hostInfo, setHostInfo] = useState<HostInfo | null>(null);
  const [telemetry, setTelemetry] = useState<TelemetrySnapshot | null>(null);
  const [telemetryHistory, setTelemetryHistory] = useState<TelemetryPoint[]>([]);
  const [wsConnected, setWsConnected] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("assistant");
  const [activeRootId, setActiveRootId] = useState<string>("");
  const [pairOpen, setPairOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [jumpTarget, setJumpTarget] = useState<{ path: string; isDir: boolean } | null>(null);
  const [queuedPrompt, setQueuedPrompt] = useState<{ id: number; text: string } | null>(null);
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const rpcRef = useRef<HostRPCClient | null>(null);
  const [rpcInst, setRpcInst] = useState<HostRPCClient | null>(null);
  const controller = useHarnessesController(rpcInst, hostInfo);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("reins_ui_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("reins_sidebar_collapsed", sidebarCollapsed ? "1" : "0");
  }, [sidebarCollapsed]);

  useEffect(() => {
    localStorage.setItem("reins_sidebar_w", String(sidebarWidth));
  }, [sidebarWidth]);

  useEffect(() => {
    localStorage.setItem("reins_workarea_open", workAreaOpen ? "1" : "0");
  }, [workAreaOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setSidebarCollapsed((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const startSidebarResize = (e: React.PointerEvent<HTMLDivElement>) => {
    if (sidebarCollapsed) return;
    e.preventDefault();
    const startX = e.clientX;
    const startW = sidebarWidth;
    setResizingSidebar(true);

    const onMove = (mv: PointerEvent) => {
      const next = Math.min(MAX_SIDEBAR_W, Math.max(MIN_SIDEBAR_W, Math.round(startW + (mv.clientX - startX))));
      setSidebarWidth(next);
    };
    const onUp = () => {
      setResizingSidebar(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const pushTelemetryPoint = (snap: TelemetrySnapshot) => {
    setTelemetry(snap);
    const gpu0 = snap.gpus?.[0];
    const vramPct =
      gpu0 && gpu0.vram_total_mb > 0 ? Math.round((gpu0.vram_used_mb / gpu0.vram_total_mb) * 100) : 0;
    const d = new Date((snap.timestamp || Math.floor(Date.now() / 1000)) * 1000);
    const label = `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}:${d.getSeconds().toString().padStart(2, "0")}`;
    setTelemetryHistory((prev) => [...prev.slice(-19), { label, cpu: snap.cpu_pct, vram: vramPct }]);
  };

  const refreshAuthAndHosts = async () => {
    try {
      const me = await apiFetch<{
        authenticated: boolean;
        local_mode: boolean;
        user?: { name?: string };
        oauth?: string[];
      }>("/api/auth/me");
      setAuthState({
        checked: true,
        authenticated: me.authenticated,
        localMode: me.local_mode,
        userName: me.user?.name || "Owner",
        oauth: me.oauth || [],
      });
      if (me.authenticated) {
        await loadHosts();
      }
    } catch {
      setAuthState({ checked: true, authenticated: false, localMode: false, userName: "", oauth: [] });
    }
  };

  const loadHosts = async (preferHostId?: string) => {
    const res = await apiFetch<{ hosts: HostSummary[] }>("/api/hosts");
    const list = res.hosts || [];
    setHosts(list);
    if (preferHostId) {
      setActiveHostId(preferHostId);
    } else if (!activeHostId && list.length > 0) {
      const onlineFirst = list.find((h) => h.online) || list[0];
      setActiveHostId(onlineFirst.id);
    }
  };

  useEffect(() => {
    if (window.location.hash.startsWith("#token=")) {
      const tok = decodeURIComponent(window.location.hash.slice("#token=".length));
      if (tok) localStorage.setItem("reins_token", tok);
      window.history.replaceState(null, "", window.location.pathname);
    }
    refreshAuthAndHosts();
  }, []);

  useEffect(() => {
    if (!authState.authenticated || !activeHostId) return;
    setTelemetryHistory([]);
    rpcRef.current?.close();
    const client = new HostRPCClient(activeHostId);
    rpcRef.current = client;
    setRpcInst(client);

    const unsubConn = client.onConnectionChange((ok) => {
      setWsConnected(ok);
      if (ok) {
        client
          .call<HostInfo>("host.info", {})
          .then((info) => {
            setHostInfo(info);
            if (info.roots?.length > 0) {
              setActiveRootId((prev) => (info.roots.some((r) => r.id === prev) ? prev : info.roots[0].id));
            }
          })
          .catch(() => {});
        client
          .call<TelemetrySnapshot>("telemetry.snapshot", {})
          .then((t) => pushTelemetryPoint(t))
          .catch(() => {});
      }
    });

    const unsubNotif = client.onNotification((n) => {
      if (n.method === "telemetry.tick") {
        pushTelemetryPoint(n.params as TelemetrySnapshot);
      } else if (n.method === "relay.host_status") {
        const { online, host_info } = n.params || {};
        if (host_info) {
          setHostInfo(host_info);
          if (host_info.roots?.length > 0) {
            setActiveRootId((prev) => (host_info.roots.some((r: any) => r.id === prev) ? prev : host_info.roots[0].id));
          }
        }
        setHosts((prev) => prev.map((h) => (h.id === activeHostId ? { ...h, online: !!online } : h)));
      } else if (n.method === "roots.changed") {
        const roots = n.params?.roots || [];
        setHostInfo((prev) => (prev ? { ...prev, roots } : prev));
      }
    });

    return () => {
      unsubConn();
      unsubNotif();
      client.close();
    };
  }, [authState.authenticated, activeHostId]);

  const logout = async () => {
    await apiFetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    localStorage.removeItem("reins_token");
    setAuthState((s) => ({ ...s, authenticated: false }));
  };

  // Group sessions cleanly by normalized workspace folder for the single unified sidebar
  const projectFolders = useMemo(() => {
    const map = new Map<
      string,
      { key: string; label: string; latestAt: number; sessions: SessionSummary[] }
    >();
    for (const s of controller.sessions) {
      const ws = normalizeWorkspace(s.cwd);
      const cur = map.get(ws.key);
      if (cur) {
        cur.sessions.push(s);
        if (s.updated_at > cur.latestAt) cur.latestAt = s.updated_at;
      } else {
        map.set(ws.key, { key: ws.key, label: ws.label, latestAt: s.updated_at, sessions: [s] });
      }
    }
    const list = Array.from(map.values()).sort((a, b) => {
      if (a.key === "__general__") return 1;
      if (b.key === "__general__") return -1;
      return b.latestAt - a.latestAt;
    });
    for (const grp of list) {
      grp.sessions.sort((a, b) => b.updated_at - a.updated_at);
    }
    return list;
  }, [controller.sessions]);

  // Live tasks feed for affectUI RunningNow pill in top header
  const runningNowTasks: RunningTask[] = useMemo(() => {
    return Object.values(controller.runs)
      .sort((a, b) => b.started_at - a.started_at)
      .slice(0, 10)
      .map((r) => {
        const toolCalls = r.events.filter((e) => e.kind === "tool_call");
        const doneTools = toolCalls.filter((t) => t.tool_status === "success" || t.tool_status === "error").length;
        const lastTool = toolCalls[toolCalls.length - 1];
        const firstUser = r.events.find((e) => e.kind === "user")?.content;
        const state: RunningTask["state"] =
          r.status === "waiting_approval"
            ? "needs-you"
            : r.status === "completed" || r.status === "error" || r.status === "cancelled"
              ? "done"
              : "running";
        return {
          id: r.run_id,
          title: firstUser ? firstUser.slice(0, 46) : `${HARNESS_LABELS[r.harness] || r.harness} · ${r.run_id}`,
          step:
            state === "needs-you"
              ? "Waiting for your approval or answer"
              : state === "done"
                ? `Finished (${r.status})`
                : lastTool?.tool_name
                  ? `Running ${lastTool.tool_name}`
                  : "Thinking…",
          done: doneTools,
          total: Math.max(doneTools + (state === "running" ? 1 : 0), toolCalls.length, 1),
          state,
        };
      });
  }, [controller.runs]);

  const monitorInfo = useMemo(
    () => (controller.activeRun ? buildMonitorProps(controller.activeRun) : null),
    [controller.activeRun]
  );

  if (!authState.checked) {
    return (
      <div style={{ display: "grid", placeItems: "center", height: "100%", color: "var(--muted)", fontSize: 13 }}>
        Initializing OpenReins…
      </div>
    );
  }

  if (!authState.authenticated) {
    return <AuthGate oauthProviders={authState.oauth} onAuthenticated={refreshAuthAndHosts} />;
  }

  const activeHost = hosts.find((h) => h.id === activeHostId);
  const gpu = telemetry?.gpus?.[0];
  const isOnline = Boolean(activeHost?.online && wsConnected);
  const liveRunCount = Object.values(controller.runs).filter(
    (r) => r.status === "running" || r.status === "waiting_approval"
  ).length;

  const pickTab = (tab: TabKey) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  const workstationMenuItems: DropdownMenuItem[] = [
    ...hosts.map((h) => ({
      label: h.name,
      description: `${h.online ? "Online" : "Offline"} · ${(h.scopes || []).map((s) => s.name).join(", ") || h.os}`,
      checked: h.id === activeHostId,
      onSelect: () => {
        setActiveHostId(h.id);
        setMobileNavOpen(false);
      },
    })),
    {
      label: "Pair Workstation…",
      icon: <Plus size={14} />,
      divider: hosts.length > 0,
      onSelect: () => setPairOpen(true),
    },
  ];

  const accountMenuItems: DropdownMenuItem[] = [
    {
      label: "Appearance",
      icon: theme === "dark" ? <Moon size={14} /> : <Sun size={14} />,
      submenu: [
        { label: "Light", icon: <Sun size={14} />, checked: theme === "light", onSelect: () => setTheme("light") },
        { label: "Dark", icon: <Moon size={14} />, checked: theme === "dark", onSelect: () => setTheme("dark") },
      ],
    },
    { label: "Pair Workstation…", icon: <Laptop size={14} />, onSelect: () => setPairOpen(true) },
    ...(authState.localMode ? [] : [{ label: "Sign out", icon: <LogOut size={14} />, danger: true, divider: true, onSelect: logout }]),
  ];

  const navItems: { id: TabKey; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "assistant", label: "Assistant", icon: <Bot size={15} /> },
    { id: "fleet", label: "Agent Fleet", icon: <Activity size={15} />, count: liveRunCount > 0 ? liveRunCount : undefined },
    { id: "workbench", label: "Files & Git", icon: <FolderGit2 size={15} /> },
    { id: "entries", label: "Integrations", icon: <Webhook size={15} /> },
    { id: "roots", label: "Workstation", icon: <HardDrive size={15} /> },
  ];

  const headerTitle = (() => {
    if (activeTab === "assistant") {
      if (controller.activeRun) {
        return `${HARNESS_LABELS[controller.activeRun.harness] || controller.activeRun.harness} · ${controller.activeRun.run_id}`;
      }
      if (controller.selectedSession) return controller.selectedSession.title;
      return "New Conversation";
    }
    return navItems.find((n) => n.id === activeTab)?.label || "OpenReins";
  })();

  const selectedWs = controller.selectedSession ? normalizeWorkspace(controller.selectedSession.cwd) : null;

  return (
    <div className="aui-shell">
      <div
        className={`sidebar-backdrop ${mobileNavOpen ? "open" : ""}`}
        onClick={() => setMobileNavOpen(false)}
      />

      {/* Single Unified affectUI Left Sidebar */}
      <aside
        className={`aui-side ${sidebarCollapsed ? "collapsed" : ""} ${resizingSidebar ? "resizing" : ""} ${mobileNavOpen ? "mobile-open" : ""}`}
        style={sidebarCollapsed ? undefined : { width: sidebarWidth, minWidth: MIN_SIDEBAR_W }}
      >
        <div className="aui-side-head">
          {sidebarCollapsed ? (
            <Tooltip content={activeHost?.name || "OpenReins"} side="right">
              <button
                type="button"
                className="aui-ws-btn"
                style={{ padding: 0, width: 32, justifyContent: "center" }}
                onClick={() => setSidebarCollapsed(false)}
                aria-label="Expand sidebar"
              >
                <Avatar shape="square" size={24} name={activeHost?.name || "OpenReins"} status={isOnline ? "online" : "away"} />
              </button>
            </Tooltip>
          ) : (
            <>
              <DropdownMenu
                align="start"
                title="Workstations"
                items={workstationMenuItems}
                trigger={({ triggerProps }) => (
                  <button type="button" className="aui-ws-btn" {...triggerProps}>
                    <Avatar shape="square" size={24} name={activeHost?.name || "OpenReins"} status={isOnline ? "online" : "away"} />
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {activeHost?.name || "OpenReins"}
                    </span>
                    <ChevronDown size={12} style={{ color: "var(--muted)", flexShrink: 0 }} />
                  </button>
                )}
              />
              <IconButton
                size="sm"
                variant="ghost"
                label="Collapse sidebar (⌘B)"
                icon={<PanelLeftClose size={15} />}
                onClick={() => setSidebarCollapsed(true)}
              />
            </>
          )}
        </div>

        {/* New thread + Command Menu trigger */}
        <div className="aui-side-actions">
          {sidebarCollapsed ? (
            <>
              <Tooltip content="New thread" side="right">
                <IconButton
                  variant="secondary"
                  label="New thread"
                  icon={<Plus size={15} />}
                  onClick={() => {
                    controller.startNewThread();
                    pickTab("assistant");
                  }}
                />
              </Tooltip>
              <Tooltip content="Search (⌘K)" side="right">
                <IconButton
                  variant="ghost"
                  label="Search (⌘K)"
                  icon={<Search size={15} />}
                  onClick={() => setSearchOpen(true)}
                />
              </Tooltip>
            </>
          ) : (
            <>
              <Button
                variant="secondary"
                size="sm"
                icon={<Plus size={14} />}
                style={{ flex: 1, justifyContent: "flex-start" }}
                onClick={() => {
                  controller.startNewThread();
                  pickTab("assistant");
                }}
              >
                New thread
              </Button>
              <IconButton
                size="sm"
                variant="ghost"
                label="Search & Commands (⌘K)"
                icon={<Search size={14} />}
                onClick={() => setSearchOpen(true)}
              />
            </>
          )}
        </div>

        {/* Primary Navigation */}
        <nav className="aui-nav" aria-label="Workspace sections">
          {navItems.map((item) =>
            sidebarCollapsed ? (
              <Tooltip key={item.id} content={item.label} side="right">
                <button
                  type="button"
                  className={`aui-nav-btn ${activeTab === item.id ? "active" : ""}`}
                  aria-label={item.label}
                  onClick={() => pickTab(item.id)}
                >
                  {item.icon}
                </button>
              </Tooltip>
            ) : (
              <button
                type="button"
                key={item.id}
                className={`aui-nav-btn ${activeTab === item.id ? "active" : ""}`}
                onClick={() => pickTab(item.id)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.count !== undefined && <Badge count={item.count} tone="info" />}
              </button>
            )
          )}
        </nav>

        {/* Collapsible Project Folders & Recent Threads */}
        {!sidebarCollapsed && (
          <>
            <div className="aui-side-section">
              <span>Projects</span>
              <span className="tabular">{controller.sessions.length}</span>
            </div>
            <ScrollArea className="aui-side-threads">
              {projectFolders.length === 0 ? (
                <div style={{ padding: "8px 10px", fontSize: 12, color: "var(--muted)" }}>
                  No recent sessions yet.
                </div>
              ) : (
                projectFolders.map((grp, gi) => {
                  const isOpen = expandedProjects[grp.key] ?? gi < 2;
                  return (
                    <div key={grp.key}>
                      <button
                        type="button"
                        className="aui-proj-btn"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpandedProjects((prev) => ({ ...prev, [grp.key]: !isOpen }))
                        }
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                          {isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                          {isOpen ? (
                            <FolderOpen size={13} style={{ color: "var(--muted)", flexShrink: 0 }} />
                          ) : (
                            <Folder size={13} style={{ color: "var(--muted)", flexShrink: 0 }} />
                          )}
                          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {grp.label}
                          </span>
                        </span>
                        <span className="tabular" style={{ fontSize: 11, color: "var(--muted)" }}>
                          {grp.sessions.length}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="aui-thread-list">
                          {grp.sessions.slice(0, 8).map((s) => {
                            const active =
                              controller.selectedSession?.id === s.id &&
                              controller.selectedSession?.harness === s.harness &&
                              activeTab === "assistant";
                            const hasLiveRun = Object.values(controller.runs).some(
                              (r) =>
                                r.harness === s.harness &&
                                r.session_id === s.id &&
                                (r.status === "running" || r.status === "waiting_approval")
                            );
                            const isSessRunning = s.status === "running" || hasLiveRun;
                            return (
                              <button
                                type="button"
                                key={`${s.harness}:${s.id}`}
                                className={`aui-thread-row ${active ? "active" : ""}`}
                                onClick={() => {
                                  controller.openSession(s);
                                  pickTab("assistant");
                                }}
                                title={`${HARNESS_LABELS[s.harness] || s.harness} · ${s.title}`}
                              >
                                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                                  <Avatar kind="agent" size={20} seed={s.harness} working={isSessRunning} />
                                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                    {s.title}
                                  </span>
                                </span>
                                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
                                  {isSessRunning ? (
                                    <Badge tone="info" live>
                                      Live
                                    </Badge>
                                  ) : (
                                    <span className="tabular" style={{ fontSize: 10.5, color: "var(--muted)" }}>
                                      {formatRelTime(s.updated_at)}
                                    </span>
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </ScrollArea>
          </>
        )}

        {/* Sidebar Footer: Live Telemetry summary + Account Menu */}
        <div className="aui-side-foot">
          {!sidebarCollapsed && telemetry && (
            <div className="aui-telemetry-pill mono tabular">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <Cpu size={11} />
                {telemetry.cpu_pct.toFixed(0)}%
              </span>
              {gpu && (
                <span>
                  {gpu.name.replace("NVIDIA GeForce ", "")} · {gpu.util_pct}%
                </span>
              )}
            </div>
          )}

          <DropdownMenu
            side="top"
            align="start"
            items={accountMenuItems}
            trigger={({ triggerProps }) => (
              <button
                type="button"
                className="aui-ws-btn"
                style={{ width: sidebarCollapsed ? 36 : "100%", justifyContent: sidebarCollapsed ? "center" : "space-between", padding: sidebarCollapsed ? 0 : "0 8px" }}
                {...triggerProps}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                  <Avatar size={24} name={authState.userName || "Owner"} status={isOnline ? "online" : "away"} />
                  {!sidebarCollapsed && (
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 12.5 }}>
                      {authState.userName || "Owner"}
                    </span>
                  )}
                </span>
                {!sidebarCollapsed && <ChevronDown size={12} style={{ color: "var(--muted)" }} />}
              </button>
            )}
          />
        </div>

        {!sidebarCollapsed && (
          <div
            className="sidebar-resizer"
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize sidebar"
            title="Drag to resize · Double-click to reset"
            onPointerDown={startSidebarResize}
            onDoubleClick={() => setSidebarWidth(DEFAULT_SIDEBAR_W)}
          />
        )}
      </aside>

      {/* Inset Rounded White Surface (affectUI App Shell Inset) */}
      <div className="aui-main-wrap">
        <div className="aui-inset-main">
          <header className="aui-header">
            <div className="aui-header-left">
              <IconButton
                className="mobile-only"
                label="Open navigation"
                icon={<Menu size={16} />}
                onClick={() => setMobileNavOpen(true)}
              />
              {sidebarCollapsed && (
                <IconButton
                  variant="ghost"
                  label="Expand sidebar (⌘B)"
                  icon={<PanelLeftOpen size={15} />}
                  onClick={() => setSidebarCollapsed(false)}
                />
              )}
              <span style={{ fontWeight: 600, fontSize: 13.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {headerTitle}
              </span>
              {activeTab === "assistant" && selectedWs && selectedWs.label !== "General" && (
                <Badge tone="neutral">{selectedWs.label}</Badge>
              )}
              {activeTab === "assistant" && controller.selectedSession && (
                <Badge tone="neutral">{controller.selectedSession.scope}</Badge>
              )}
              {activeTab === "assistant" && controller.activeRun && (
                <Badge
                  tone={runStatusTone(controller.activeRun.status)}
                  live={controller.isActiveRunning}
                  dot={!controller.isActiveRunning}
                >
                  {controller.activeRun.status}
                </Badge>
              )}
            </div>

            <div className="aui-header-right">
              {activeTab === "assistant" && controller.activeRun && controller.isActiveRunning && (
                <Button
                  variant="destructive"
                  size="sm"
                  icon={<Square size={12} />}
                  onClick={() => controller.cancelRun(controller.activeRun!.run_id)}
                >
                  Stop
                </Button>
              )}
              {activeTab === "assistant" && (controller.selectedSession || controller.activeRun) && (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<ArrowRightLeft size={13} />}
                  onClick={() => setHandoffOpen(true)}
                >
                  Handoff
                </Button>
              )}

              <RunningNow
                tasks={runningNowTasks}
                align="end"
                onPause={(id) => controller.cancelRun(id)}
                onOpen={(id) => {
                  controller.openRun(id);
                  pickTab("assistant");
                }}
                onOpenAll={() => pickTab("fleet")}
              />

              <IconButton
                variant="ghost"
                label={theme === "dark" ? "Switch to Light mode" : "Switch to Dark mode"}
                icon={theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
                onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              />

              <IconButton
                variant="secondary"
                pressed={workAreaOpen}
                label="Toggle Work Area (Run Monitor, Git, Terminal)"
                icon={<PanelRight size={15} />}
                onClick={() => setWorkAreaOpen((v) => !v)}
              />
            </div>
          </header>

          <div className="aui-body-split">
            <main className="aui-stage">
              {activeTab === "assistant" && (
                <HarnessesView
                  rpc={rpcInst}
                  hostInfo={hostInfo}
                  controller={controller}
                  queuedPrompt={queuedPrompt}
                />
              )}
              {activeTab === "fleet" && (
                <AgentFleetView
                  probes={controller.probes}
                  catalogs={controller.catalogs}
                  quotas={controller.quotas}
                  runs={controller.runs}
                  sessions={controller.sessions}
                  activeHarness={controller.harness}
                  onOpenRun={(rid) => {
                    controller.openRun(rid);
                    pickTab("assistant");
                  }}
                  onOpenSession={(s) => {
                    controller.openSession(s);
                    pickTab("assistant");
                  }}
                  onApprove={(aid, ok) => controller.approveTool(aid, ok)}
                  onSelectHarness={(h) => {
                    controller.changeHarness(h);
                    pickTab("assistant");
                  }}
                  onRefresh={() => controller.loadAll(true)}
                />
              )}
              {activeTab === "workbench" && (
                <WorkbenchView
                  rpc={rpcInst}
                  hostInfo={hostInfo}
                  activeRootId={activeRootId}
                  onSelectRoot={setActiveRootId}
                  onOpenSearch={() => setSearchOpen(true)}
                  selectedJumpPath={jumpTarget}
                />
              )}
              {activeTab === "entries" && (
                <EntryPointsView hosts={hosts} activeHostId={activeHostId} hostInfo={hostInfo} />
              )}
              {activeTab === "roots" && (
                <RootsManager
                  rpc={rpcInst}
                  hostInfo={hostInfo}
                  telemetry={telemetry}
                  telemetryHistory={telemetryHistory}
                  onHostUpdated={(info) => setHostInfo(info)}
                />
              )}
            </main>

            {/* Collapsible Right Work Area (Run Monitor / Git Diff / Embedded Terminal) */}
            {workAreaOpen && (
              <aside className="aui-workarea" aria-label="Workspace tools">
                <div className="aui-workarea-head">
                  <SegmentedControl
                    size="sm"
                    aria-label="Work area view"
                    value={workAreaTab}
                    onChange={(v) => setWorkAreaTab(v)}
                    options={[
                      { value: "run", label: "Run" },
                      { value: "git", label: "Git" },
                      { value: "terminal", label: "Terminal" },
                    ]}
                  />
                  <IconButton
                    size="sm"
                    variant="ghost"
                    label="Close work area"
                    icon={<PanelRight size={14} />}
                    onClick={() => setWorkAreaOpen(false)}
                  />
                </div>
                <div className="aui-workarea-body">
                  {workAreaTab === "run" && (
                    <div style={{ padding: 14 }}>
                      {monitorInfo && controller.activeRun ? (
                        <AgentMonitor
                          state={monitorInfo.state}
                          agent={{
                            name: HARNESS_LABELS[controller.activeRun.harness] || controller.activeRun.harness,
                            role: controller.activeRun.scope,
                          }}
                          since={controller.activeRun.started_at ? controller.activeRun.started_at * 1000 : undefined}
                          steps={monitorInfo.steps}
                          ask={
                            monitorInfo.pending
                              ? {
                                  title: `Approve ${monitorInfo.pending.tool_name || "tool"}`,
                                  command: monitorInfo.pending.tool_args,
                                }
                              : undefined
                          }
                          onCancel={
                            controller.isActiveRunning
                              ? () => controller.cancelRun(controller.activeRun!.run_id)
                              : undefined
                          }
                          onAllow={
                            monitorInfo.pending?.approval_id
                              ? () => controller.approveTool(monitorInfo.pending!.approval_id!, true)
                              : undefined
                          }
                          onDecline={
                            monitorInfo.pending?.approval_id
                              ? () => controller.approveTool(monitorInfo.pending!.approval_id!, false)
                              : undefined
                          }
                        />
                      ) : (
                        <EmptyState
                          bare
                          tall
                          title="No active run"
                          text="Send a prompt in Assistant to inspect live agent steps and approvals here."
                        />
                      )}
                    </div>
                  )}
                  {workAreaTab === "git" && (
                    <GitPanel rpc={rpcInst} rootId={activeRootId} subPath={controller.activeRun?.sub_path || ""} />
                  )}
                  {workAreaTab === "terminal" && (
                    <TerminalDrawer
                      embedded
                      rpc={rpcInst}
                      allowPTY={hostInfo?.allow_pty ?? true}
                      scopes={hostInfo?.scopes || []}
                      activeRootId={activeRootId}
                      theme={theme}
                    />
                  )}
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>

      <PairHostModal
        open={pairOpen}
        onClose={() => setPairOpen(false)}
        onPaired={(hid) => loadHosts(hid)}
      />

      <HandoffModal
        open={handoffOpen}
        onClose={() => setHandoffOpen(false)}
        sourceHarness={controller.activeRun?.harness || controller.selectedSession?.harness || controller.harness}
        sourceSessionId={controller.activeRun?.session_id || controller.selectedSession?.id || ""}
        sourceScope={controller.activeRun?.scope || controller.selectedSession?.scope || controller.scope}
        harnesses={controller.probes}
        scopes={hostInfo?.scopes || []}
        roots={hostInfo?.roots || []}
        defaultRootId={controller.rootId}
        onSubmit={controller.handoffRun}
      />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        rpc={rpcInst}
        rootId={activeRootId}
        theme={theme}
        onNavigateTab={(t) => pickTab(t)}
        onOpenPair={() => setPairOpen(true)}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        onSelectPath={(path, isDir) => {
          pickTab("workbench");
          setJumpTarget({ path, isDir });
        }}
        onAskAssistant={(prompt) => {
          controller.startNewThread();
          pickTab("assistant");
          setQueuedPrompt({ id: Date.now(), text: prompt });
        }}
      />
    </div>
  );
};

function runStatusTone(status: string): "info" | "warning" | "success" | "danger" | "neutral" {
  switch (status) {
    case "running":
      return "info";
    case "waiting_approval":
      return "warning";
    case "completed":
      return "success";
    case "error":
      return "danger";
    default:
      return "neutral";
  }
}

function buildMonitorProps(run: ActiveRun): {
  state: AgentRunState;
  steps: AgentRunStep[];
  pending?: TranscriptEvent;
} {
  let state: AgentRunState = "running";
  if (run.status === "waiting_approval") state = "waiting";
  else if (run.status === "completed") state = "finished";
  else if (run.status === "error") state = "failed";
  else if (run.status === "cancelled") state = "cancelled";

  const steps: AgentRunStep[] = [];
  let pending: TranscriptEvent | undefined;
  const resolvedIds = new Set(
    run.events.filter((e) => e.kind === "approval_resolved" && e.approval_id).map((e) => e.approval_id!)
  );

  for (const ev of run.events) {
    if (ev.kind === "tool_call") {
      const n = ev.tool_name || "tool";
      if (n.toLowerCase() === "tool_result" || n.toLowerCase() === "tool_output") continue;
      let kind: AgentStepKind = "run";
      if (/read|view|open|list/i.test(n)) kind = "read";
      else if (/find|grep|search/i.test(n)) kind = "search";
      else if (/edit|write|patch/i.test(n)) kind = "edit";
      else if (/web|fetch|browser|tavily/i.test(n)) kind = "web";

      const st = ev.tool_status === "error" ? "failed" : ev.tool_status === "success" ? "done" : "running";
      steps.push({
        id: ev.tool_id || `step_${ev.index}`,
        label: n,
        kind,
        tool: n,
        detail: ev.tool_args,
        output: ev.tool_output,
        state: st,
        since: ev.timestamp ? ev.timestamp * 1000 : undefined,
      });
    } else if (ev.kind === "approval_request" && ev.approval_id && !resolvedIds.has(ev.approval_id)) {
      pending = ev;
    }
  }

  return { state, steps, pending };
}
