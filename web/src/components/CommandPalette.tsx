import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bot,
  FileText,
  Folder,
  FolderGit2,
  HardDrive,
  Laptop,
  Moon,
  Sun,
  Webhook,
} from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { SearchHit } from "../types";
import { CommandMenu, type CommandGroup } from "./ui/command-menu-clean";

interface Props {
  open: boolean;
  onClose: () => void;
  rpc: HostRPCClient | null;
  rootId: string;
  theme: "dark" | "light";
  onSelectPath: (path: string, isDir: boolean) => void;
  onNavigateTab: (tab: "assistant" | "fleet" | "workbench" | "entries" | "roots") => void;
  onOpenPair: () => void;
  onToggleTheme: () => void;
  onAskAssistant?: (prompt: string) => void;
}

export const CommandPalette: React.FC<Props> = ({
  open,
  onClose,
  rpc,
  rootId,
  theme,
  onSelectPath,
  onNavigateTab,
  onOpenPair,
  onToggleTheme,
  onAskAssistant,
}) => {
  const [hits, setHits] = useState<SearchHit[]>([]);

  useEffect(() => {
    if (!open || !rpc || !rootId) return;
    let cancelled = false;
    rpc
      .call<{ hits: SearchHit[] }>("fs.search", {
        root_id: rootId,
        query: "",
        limit: 80,
      })
      .then((res) => {
        if (!cancelled) setHits(res.hits || []);
      })
      .catch(() => {
        if (!cancelled) setHits([]);
      });
    return () => {
      cancelled = true;
    };
  }, [open, rpc, rootId]);

  const groups: CommandGroup[] = useMemo(() => {
    const base: CommandGroup[] = [
      {
        id: "suggestions",
        label: "Quick Switch",
        commands: [
          {
            id: "nav:assistant",
            label: "Assistant & Threads",
            hint: "View",
            icon: <Bot size={15} />,
            keywords: "agent chat antigravity claude codex",
          },
          {
            id: "nav:fleet",
            label: "Agent Fleet & Mission Control",
            hint: "View",
            icon: <Activity size={15} />,
            keywords: "fleet inbox handoff pipeline",
          },
          {
            id: "nav:workbench",
            label: "Files & Git Workbench",
            hint: "View",
            icon: <FolderGit2 size={15} />,
            keywords: "code editor diff explorer",
          },
          {
            id: "nav:entries",
            label: "Entry Points & Feishu Bot",
            hint: "View",
            icon: <Webhook size={15} />,
            keywords: "feishu webhook bot",
          },
          {
            id: "nav:roots",
            label: "Host Telemetry & Roots",
            hint: "View",
            icon: <HardDrive size={15} />,
            keywords: "gpu vram cpu ram roots",
          },
          {
            id: "act:pair",
            label: "Pair New Workstation",
            hint: "Device",
            icon: <Laptop size={15} />,
            keywords: "device add host code",
          },
        ],
      },
      {
        id: "general",
        label: "Workspace",
        commands: [
          {
            id: "act:theme",
            label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
            hint: "Appearance",
            icon: theme === "dark" ? <Sun size={15} /> : <Moon size={15} />,
            keywords: "dark light theme appearance",
          },
        ],
      },
    ];

    if (hits.length > 0) {
      base.push({
        id: "files",
        label: "Workspace Files",
        commands: hits.map((h) => ({
          id: `file:${h.is_dir ? "d" : "f"}:${h.path}`,
          label: h.name || h.path,
          hint: h.is_dir ? "Folder" : `${h.path} · ${formatBytes(h.size)}`,
          icon: h.is_dir ? <Folder size={15} /> : <FileText size={15} />,
          keywords: h.path,
        })),
      });
    }

    return base;
  }, [hits, theme]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        style={{ width: "100%", maxWidth: 600 }}
        onClick={(e) => e.stopPropagation()}
      >
        <CommandMenu
          autoFocus
          groups={groups}
          placeholder="Search files, switch views, or ask an agent…"
          onClose={onClose}
          onRun={(id, q) => {
            if (id === "ask-about" && q) {
              onAskAssistant?.(q);
              onClose();
              return;
            }
            if (id === "nav:workbench") onNavigateTab("workbench");
            else if (id === "nav:assistant") onNavigateTab("assistant");
            else if (id === "nav:fleet") onNavigateTab("fleet");
            else if (id === "nav:entries") onNavigateTab("entries");
            else if (id === "nav:roots") onNavigateTab("roots");
            else if (id === "act:pair") onOpenPair();
            else if (id === "act:theme") onToggleTheme();
            else if (id.startsWith("file:")) {
              const kind = id.slice(5, 6);
              const filePath = id.slice(7);
              onSelectPath(filePath, kind === "d");
            }
            onClose();
          }}
        />
      </div>
    </div>
  );
};

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KiB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MiB`;
}
