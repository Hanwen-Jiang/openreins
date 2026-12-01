import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  Cpu,
  FolderGit2,
  HardDrive,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  Sun,
  Webhook,
} from "lucide-react";
import { apiFetch, HostRPCClient } from "./lib/rpc";
import type { HostInfo, HostSummary, TelemetrySnapshot } from "./types";
import { AuthGate } from "./components/AuthGate";
import { PairHostModal } from "./components/PairHostModal";
import { CommandPalette } from "./components/CommandPalette";
import { WorkbenchView } from "./components/WorkbenchView";
import { RootsManager } from "./components/RootsManager";
import { HarnessesView } from "./components/HarnessesView";
import { EntryPointsView } from "./components/EntryPointsView";
import { TerminalDrawer } from "./components/TerminalDrawer";
import { Badge } from "./components/ui/badge-clean";
import { Button } from "./components/ui/button-clean";
import { Tooltip } from "./components/ui/tooltip-clean";

type TabKey = "workbench" | "harnesses" | "entries" | "roots";

export interface TelemetryPoint {
  label: string;
  cpu: number;
  vram: number;
}

export const App: React.FC = () => {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("reins_theme");
    return saved === "dark" ? "dark" : "light";
  });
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
  const [activeTab, setActiveTab] = useState<TabKey>("harnesses");
  const [activeRootId, setActiveRootId] = useState<string>("");
  const [pairOpen, setPairOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [jumpTarget, setJumpTarget] = useState<{ path: string; isDir: boolean } | null>(null);
  const [queuedPrompt, setQueuedPrompt] = useState<{ id: number; text: string } | null>(null);

  const rpcRef = useRef<HostRPCClient | null>(null);
  const [rpcInst, setRpcInst] = useState<HostRPCClient | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("reins_theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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

  const pickTab = (tab: TabKey) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${mobileNavOpen ? "open" : ""}`}
        onClick={() => setMobileNavOpen(false)}
      />
      <aside className={`sidebar ${mobileNavOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: 7,
                background: "var(--accent)",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                fontWeight: 750,
                fontSize: 13,
              }}
            >
              R
            </span>
            OpenReins
          </div>
          <Badge tone="neutral">v1</Badge>
        </div>

        <div className="sidebar-section-label">
          <span>Workstations</span>
          <Tooltip content="Pair Workstation" side="right">
            <button
              className="btn ghost icon-only"
              style={{ width: 22, height: 22 }}
              onClick={() => setPairOpen(true)}
              aria-label="Pair Device"
            >
              <Plus size={14} />
            </button>
          </Tooltip>
        </div>

        <div className="host-list">
          {hosts.length === 0 && (
            <Button
              variant="primary"
              size="sm"
              style={{ margin: "4px 6px" }}
              icon={<Plus size={13} />}
              onClick={() => setPairOpen(true)}
            >
              Pair First Device
            </Button>
          )}
          {hosts.map((h) => (
            <button
              key={h.id}
              className={`host-item ${h.id === activeHostId ? "active" : ""}`}
              onClick={() => {
                setActiveHostId(h.id);
                setMobileNavOpen(false);
              }}
            >
              <div className="host-row">
                <span className={`status-dot ${h.online ? "online" : ""}`} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{h.name}</span>
              </div>
              <div className="scope-chips">
                {(h.scopes || []).map((s) => (
                  <span key={s.name} className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>
                    {s.name}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <div className="sidebar-section-label">Workspace</div>
        <nav className="nav-list">
          <button className={`nav-item ${activeTab === "harnesses" ? "active" : ""}`} onClick={() => pickTab("harnesses")}>
            <Bot size={15} /> AI Harnesses
          </button>
          <button className={`nav-item ${activeTab === "workbench" ? "active" : ""}`} onClick={() => pickTab("workbench")}>
            <FolderGit2 size={15} /> Files &amp; Git
          </button>
          <button className={`nav-item ${activeTab === "entries" ? "active" : ""}`} onClick={() => pickTab("entries")}>
            <Webhook size={15} /> Entry Points
          </button>
          <button className={`nav-item ${activeTab === "roots" ? "active" : ""}`} onClick={() => pickTab("roots")}>
            <HardDrive size={15} /> Host &amp; Roots
          </button>
        </nav>

        <div className="sidebar-footer">
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis" }}>
              {authState.userName}
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>
              {authState.localMode ? "Local Mode" : "Cloud Hub"}
            </div>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            <Tooltip content={theme === "dark" ? "Light theme" : "Dark theme"} side="top">
              <button
                className="btn ghost icon-only"
                onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            </Tooltip>
            {!authState.localMode && (
              <Tooltip content="Sign out" side="top">
                <button className="btn ghost icon-only" onClick={logout} aria-label="Sign out">
                  <LogOut size={15} />
                </button>
              </Tooltip>
            )}
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="btn ghost icon-only mobile-only"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={16} />
            </button>
            <span style={{ fontWeight: 600, fontSize: 13.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {activeHost?.name || "No Host Selected"}
            </span>
            <Badge tone={isOnline ? "success" : "neutral"} live={isOnline} dot={!isOnline}>
              {isOnline ? "Online" : "Offline"}
            </Badge>
            {hostInfo && (
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {hostInfo.os}/{hostInfo.arch}
              </span>
            )}
          </div>

          <div className="topbar-right">
            {telemetry && (
              <div className="telemetry-strip tabular mono">
                <span>
                  <Cpu size={12} style={{ verticalAlign: "-2px", marginRight: 4 }} />
                  {telemetry.cpu_pct.toFixed(0)}%
                </span>
                <span>
                  {telemetry.mem_used_mb}/{telemetry.mem_total_mb}M
                </span>
                {gpu && (
                  <span>
                    {gpu.name.replace("NVIDIA GeForce ", "")} {gpu.vram_used_mb}/{gpu.vram_total_mb}M ({gpu.util_pct}% · {gpu.temp_c}°C)
                  </span>
                )}
              </div>
            )}
            <Tooltip content="Command Menu" shortcut="⌘K">
              <Button variant="secondary" size="sm" icon={<Search size={13} />} onClick={() => setSearchOpen(true)}>
                <span className="mono" style={{ fontSize: 11 }}>⌘K</span>
              </Button>
            </Tooltip>
          </div>
        </header>

        <div className="workspace-body">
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
          {activeTab === "harnesses" && (
            <HarnessesView rpc={rpcInst} hostInfo={hostInfo} queuedPrompt={queuedPrompt} />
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

          <TerminalDrawer
            rpc={rpcInst}
            allowPTY={hostInfo?.allow_pty ?? true}
            scopes={hostInfo?.scopes || []}
            activeRootId={activeRootId}
          />
        </div>
      </div>

      <PairHostModal
        open={pairOpen}
        onClose={() => setPairOpen(false)}
        onPaired={(hid) => loadHosts(hid)}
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
          pickTab("harnesses");
          setQueuedPrompt({ id: Date.now(), text: prompt });
        }}
      />
    </div>
  );
};
