import React, { useEffect, useRef, useState } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";
import { ChevronDown, ChevronUp, Plus, Terminal as TermIcon, X } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { ScopeInfo } from "../types";

interface TermTab {
  sessionId: string;
  scope: string;
  label: string;
}

interface Props {
  rpc: HostRPCClient | null;
  allowPTY: boolean;
  scopes: ScopeInfo[];
  activeRootId: string;
  theme?: "dark" | "light";
}

const DARK_TERM_THEME = {
  background: "#0f1116",
  foreground: "#eceef2",
  cursor: "#d97757",
};

const LIGHT_TERM_THEME = {
  background: "#fafafa",
  foreground: "#18181b",
  cursor: "#c96442",
  selectionBackground: "rgba(201, 100, 66, 0.18)",
};

export const TerminalDrawer: React.FC<Props> = ({ rpc, allowPTY, scopes, activeRootId, theme = "light" }) => {
  const [open, setOpen] = useState(false);
  const [tabs, setTabs] = useState<TermTab[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [err, setErr] = useState("");
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const termsRef = useRef<Map<string, { term: Terminal; fit: FitAddon }>>(new Map());

  useEffect(() => {
    if (!rpc) return;
    return rpc.onNotification((n) => {
      if (n.method === "pty.output") {
        const { session_id, data_b64 } = n.params || {};
        const entry = termsRef.current.get(session_id);
        if (entry && data_b64) {
          const bin = atob(data_b64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          entry.term.write(bytes);
        }
      } else if (n.method === "pty.exit") {
        const { session_id, exit_code } = n.params || {};
        const entry = termsRef.current.get(session_id);
        if (entry) {
          entry.term.writeln(`\r\n[process exited with code ${exit_code ?? 0}]`);
        }
      }
    });
  }, [rpc]);

  useEffect(() => {
    const nextTheme = theme === "light" ? LIGHT_TERM_THEME : DARK_TERM_THEME;
    termsRef.current.forEach(({ term }) => {
      term.options.theme = nextTheme;
    });
  }, [theme]);

  useEffect(() => {
    if (!open || !activeId || !bodyRef.current) return;
    const entry = termsRef.current.get(activeId);
    if (!entry) return;
    const hostEl = bodyRef.current;
    hostEl.innerHTML = "";
    entry.term.open(hostEl);
    entry.fit.fit();
    entry.term.focus();

    const ro = new ResizeObserver(() => {
      entry.fit.fit();
      rpc?.call("pty.resize", {
        session_id: activeId,
        cols: entry.term.cols,
        rows: entry.term.rows,
      }).catch(() => {});
    });
    ro.observe(hostEl);
    return () => ro.disconnect();
  }, [open, activeId, rpc]);

  const openShell = async (scopeName: string) => {
    if (!rpc) return;
    setErr("");
    setOpen(true);
    try {
      const res = await rpc.call<{ session_id: string; scope: string }>("pty.open", {
        scope: scopeName,
        root_id: activeRootId,
        cols: 110,
        rows: 22,
      });
      const term = new Terminal({
        fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
        fontSize: 12.5,
        cursorBlink: true,
        theme: theme === "light" ? LIGHT_TERM_THEME : DARK_TERM_THEME,
      });
      const fit = new FitAddon();
      term.loadAddon(fit);
      term.onData((data) => {
        const bytes = new TextEncoder().encode(data);
        let bin = "";
        for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        rpc.call("pty.input", { session_id: res.session_id, data_b64: btoa(bin) }).catch(() => {});
      });
      termsRef.current.set(res.session_id, { term, fit });
      const label = scopeName === "windows" ? "Windows: PowerShell" : `${scopeName.toUpperCase()}: bash`;
      setTabs((prev) => [...prev, { sessionId: res.session_id, scope: res.scope, label }]);
      setActiveId(res.session_id);
    } catch (ex: any) {
      setErr(ex.message || "Failed to open terminal");
    }
  };

  const closeTab = async (sid: string) => {
    await rpc?.call("pty.close", { session_id: sid }).catch(() => {});
    const entry = termsRef.current.get(sid);
    entry?.term.dispose();
    termsRef.current.delete(sid);
    setTabs((prev) => {
      const next = prev.filter((t) => t.sessionId !== sid);
      if (activeId === sid) {
        setActiveId(next[0]?.sessionId || "");
      }
      return next;
    });
  };

  return (
    <div className="terminal-drawer">
      <div className="terminal-header">
        <div style={{ display: "flex", alignItems: "center", gap: 6, overflowX: "auto" }}>
          <button className="btn ghost" onClick={() => setOpen((v) => !v)} style={{ height: 26 }}>
            <TermIcon size={13} />
            Terminal
            {open ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
          </button>

          {tabs.map((t) => (
            <div
              key={t.sessionId}
              className={`chip ${activeId === t.sessionId ? "accent" : ""}`}
              style={{ cursor: "pointer", paddingRight: 4 }}
              onClick={() => {
                setActiveId(t.sessionId);
                setOpen(true);
              }}
            >
              <span className="mono">{t.label}</span>
              <button
                className="btn ghost icon-only"
                style={{ width: 18, height: 18 }}
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(t.sessionId);
                }}
                aria-label="Close terminal"
              >
                <X size={11} />
              </button>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {!allowPTY ? (
            <span className="chip warn">PTY disabled by host policy</span>
          ) : (
            scopes.map((s) => (
              <button key={s.name} className="btn" style={{ height: 24, fontSize: 11.5 }} onClick={() => openShell(s.name)}>
                <Plus size={12} />
                {s.name === "windows" ? "Windows: PowerShell" : `${s.name.toUpperCase()}: Shell`}
              </button>
            ))
          )}
        </div>
      </div>

      {open && (
        <div
          className="terminal-body"
          style={{ background: theme === "light" ? "#fafafa" : "#0f1116" }}
        >
          {err ? (
            <div style={{ padding: 12, color: "var(--err)", fontSize: 12.5 }}>{err}</div>
          ) : tabs.length === 0 ? (
            <div style={{ padding: 16, color: "var(--muted)", fontSize: 12.5 }}>
              Click a scope button above to launch an interactive remote shell.
            </div>
          ) : (
            <div ref={bodyRef} style={{ width: "100%", height: "100%" }} />
          )}
        </div>
      )}
    </div>
  );
};
