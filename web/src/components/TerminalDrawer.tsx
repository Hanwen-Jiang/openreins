import React, { useEffect, useRef, useState } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";
import { ChevronDown, ChevronUp, Plus, Terminal as TermIcon, X } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { ScopeInfo } from "../types";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";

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
  embedded?: boolean;
}

const DARK_TERM_THEME = {
  background: "#141416",
  foreground: "#ededef",
  cursor: "#4d8dff",
};

const LIGHT_TERM_THEME = {
  background: "#fafafa",
  foreground: "#141416",
  cursor: "#0066ff",
  selectionBackground: "rgba(0, 102, 255, 0.16)",
};

export const TerminalDrawer: React.FC<Props> = ({
  rpc,
  allowPTY,
  scopes,
  activeRootId,
  theme = "light",
  embedded = false,
}) => {
  const [open, setOpen] = useState(embedded);
  const [tabs, setTabs] = useState<TermTab[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [err, setErr] = useState("");
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const termsRef = useRef<Map<string, { term: Terminal; fit: FitAddon }>>(new Map());

  useEffect(() => {
    if (embedded) setOpen(true);
  }, [embedded]);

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
        cols: 90,
        rows: 24,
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
      const label = scopeName === "windows" ? "PowerShell" : `${scopeName.toUpperCase()} bash`;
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
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: embedded ? "100%" : undefined,
        minHeight: 0,
        background: "var(--canvas)",
      }}
    >
      <div
        style={{
          minHeight: 38,
          padding: "4px 10px",
          borderBottom: "1px solid var(--line)",
          background: "var(--surface)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 6,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, overflowX: "auto" }}>
          {!embedded && (
            <Button size="sm" variant="ghost" icon={<TermIcon size={13} />} onClick={() => setOpen((v) => !v)}>
              Terminal {open ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
            </Button>
          )}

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
                type="button"
                className="btn ghost icon-only"
                style={{ width: 16, height: 16 }}
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(t.sessionId);
                }}
                aria-label="Close terminal"
              >
                <X size={10} />
              </button>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {!allowPTY ? (
            <Badge tone="warning">PTY disabled</Badge>
          ) : (
            scopes.map((s) => (
              <Button key={s.name} size="sm" variant="secondary" icon={<Plus size={12} />} onClick={() => openShell(s.name)}>
                {s.name === "windows" ? "PowerShell" : `${s.name.toUpperCase()} Shell`}
              </Button>
            ))
          )}
        </div>
      </div>

      {open && (
        <div
          style={{
            flex: 1,
            minHeight: embedded ? 220 : 210,
            padding: "6px 8px",
            overflow: "hidden",
            background: theme === "light" ? "#fafafa" : "#141416",
          }}
        >
          {err ? (
            <div style={{ padding: 12, color: "var(--err)", fontSize: 12.5 }}>{err}</div>
          ) : tabs.length === 0 ? (
            <div style={{ padding: 16, color: "var(--muted)", fontSize: 12.5 }}>
              Launch a WSL bash or Windows PowerShell session above.
            </div>
          ) : (
            <div ref={bodyRef} style={{ width: "100%", height: "100%" }} />
          )}
        </div>
      )}
    </div>
  );
};
