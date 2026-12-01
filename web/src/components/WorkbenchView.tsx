import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FilePlus,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  Lock,
  RefreshCw,
  Search,
  Upload,
} from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { FileEntry, HostInfo, ReadResult, WorkspaceRoot } from "../types";
import { FileViewer } from "./FileViewer";
import { GitPanel } from "./GitPanel";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { EmptyState } from "./ui/empty-state-clean";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./ui/resizable-clean";
import { Select } from "./ui/select-clean";
import { Tooltip } from "./ui/tooltip-clean";
import { TreeView, type TreeNode } from "./ui/tree-view-clean";

interface Props {
  rpc: HostRPCClient | null;
  hostInfo: HostInfo | null;
  activeRootId: string;
  onSelectRoot: (rootId: string) => void;
  onOpenSearch: () => void;
  selectedJumpPath: { path: string; isDir: boolean } | null;
}

export const WorkbenchView: React.FC<Props> = ({
  rpc,
  hostInfo,
  activeRootId,
  onSelectRoot,
  onOpenSearch,
  selectedJumpPath,
}) => {
  const roots = hostInfo?.roots || [];
  const activeRoot: WorkspaceRoot | undefined = roots.find((r) => r.id === activeRootId) || roots[0];

  const [dirMap, setDirMap] = useState<Record<string, FileEntry[]>>({});
  const [expanded, setExpanded] = useState<string[]>([]);
  const [currentDir, setCurrentDir] = useState<string>(".");
  const [activeFile, setActiveFile] = useState<ReadResult | null>(null);
  const [fileError, setFileError] = useState("");
  const [creating, setCreating] = useState<"file" | "dir" | null>(null);
  const [newName, setNewName] = useState("");
  const [filesOpen, setFilesOpen] = useState(true);
  const [gitOpen, setGitOpen] = useState(true);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const loadDir = async (rel: string) => {
    if (!rpc || !activeRoot) return;
    try {
      const res = await rpc.call<{ entries: FileEntry[] }>("fs.list", {
        root_id: activeRoot.id,
        path: rel,
      });
      setDirMap((prev) => ({ ...prev, [rel]: res.entries || [] }));
    } catch {
      // ignore transient errors
    }
  };

  useEffect(() => {
    setDirMap({});
    setExpanded([]);
    setCurrentDir(".");
    setActiveFile(null);
    setFileError("");
    if (rpc && activeRoot) {
      loadDir(".");
    }
  }, [rpc, activeRoot?.id]);

  const openFile = async (relPath: string) => {
    if (!rpc || !activeRoot) return;
    setFileError("");
    try {
      const res = await rpc.call<ReadResult>("fs.read", {
        root_id: activeRoot.id,
        path: relPath,
      });
      setActiveFile(res);
    } catch (ex: any) {
      setActiveFile(null);
      setFileError(ex.message || "Failed to read file");
    }
  };

  useEffect(() => {
    if (!selectedJumpPath || !activeRoot) return;
    if (selectedJumpPath.isDir) {
      setCurrentDir(selectedJumpPath.path);
      setExpanded((prev) => (prev.includes(selectedJumpPath.path) ? prev : [...prev, selectedJumpPath.path]));
      loadDir(selectedJumpPath.path);
    } else {
      const parent = selectedJumpPath.path.includes("/")
        ? selectedJumpPath.path.slice(0, selectedJumpPath.path.lastIndexOf("/"))
        : ".";
      setCurrentDir(parent);
      openFile(selectedJumpPath.path);
    }
  }, [selectedJumpPath]);

  const submitCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rpc || !activeRoot || !creating || !newName.trim()) return;
    const base = currentDir === "." ? "" : currentDir + "/";
    const rel = base + newName.trim().replace(/^\/+/, "");
    if (creating === "dir") {
      await rpc.call("fs.mkdir", { root_id: activeRoot.id, path: rel });
    } else {
      await rpc.call("fs.write", { root_id: activeRoot.id, path: rel, content: "", encoding: "utf8" });
      await openFile(rel);
    }
    setCreating(null);
    setNewName("");
    await loadDir(currentDir);
  };

  const handleUpload = async (files: FileList | null) => {
    if (!rpc || !activeRoot || !files || files.length === 0) return;
    const f = files[0];
    const buf = await f.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const base = currentDir === "." ? "" : currentDir + "/";
    await rpc.call("fs.write", {
      root_id: activeRoot.id,
      path: base + f.name,
      content: btoa(bin),
      encoding: "base64",
    });
    await loadDir(currentDir);
  };

  const treeNodes: TreeNode[] = useMemo(() => {
    const mapEntries = (relDir: string): TreeNode[] => {
      const list = dirMap[relDir] || [];
      return list.map((item) => {
        if (item.is_dir) {
          return {
            id: item.path,
            label: item.name,
            icon: <Folder size={14} style={{ color: "var(--accent)" }} />,
            openIcon: <FolderOpen size={14} style={{ color: "var(--accent)" }} />,
            children: mapEntries(item.path),
          };
        }
        return {
          id: item.path,
          label: item.name,
          icon: item.sensitive ? (
            <Lock size={13} style={{ color: "var(--warn)" }} />
          ) : (
            <FileText size={13} />
          ),
        };
      });
    };
    return mapEntries(".");
  }, [dirMap]);

  if (!activeRoot) {
    return (
      <div className="page-scroll">
        <EmptyState
          tall
          title="No workspace roots configured"
          text="Authorize a project folder in Host & Roots to browse files, edit code, and inspect Git diffs."
        />
      </div>
    );
  }

  const rw = activeRoot.mode === "rw";
  const rootOptions = roots.map((r) => ({
    value: r.id,
    label: r.name,
    description: `${r.mode.toUpperCase()} · ${r.path}`,
  }));

  const editorDefault = 100 - (filesOpen ? 22 : 0) - (gitOpen ? 26 : 0);

  return (
    <div className="workbench-split">
      <ResizablePanelGroup key={`${filesOpen ? "f" : ""}-${gitOpen ? "g" : ""}`} direction="horizontal">
        {filesOpen && (
          <>
            <ResizablePanel defaultSize={22} minSize={15} maxSize={38} collapsible style={{ overflow: "hidden" }}>
              <div className="tree-pane">
                <div className="tree-header">
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <Select
                        size="sm"
                        aria-label="Workspace root"
                        options={rootOptions}
                        value={activeRoot.id}
                        onChange={(val) => onSelectRoot(val)}
                      />
                    </div>
                    <Badge tone={rw ? "success" : "warning"}>{activeRoot.mode.toUpperCase()}</Badge>
                  </div>

                  <div
                    className="mono"
                    style={{ fontSize: 11, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                    title={activeRoot.path}
                  >
                    {activeRoot.path}
                  </div>

                  <div style={{ display: "flex", gap: 4 }}>
                    <Button variant="secondary" size="sm" style={{ flex: 1 }} icon={<Search size={12} />} onClick={onOpenSearch}>
                      Search <span className="mono" style={{ fontSize: 10.5, opacity: 0.7 }}>⌘K</span>
                    </Button>
                    <Tooltip content="New file">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<FilePlus size={13} />}
                        disabled={!rw}
                        aria-label="New file"
                        onClick={() => setCreating("file")}
                      />
                    </Tooltip>
                    <Tooltip content="New folder">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<FolderPlus size={13} />}
                        disabled={!rw}
                        aria-label="New folder"
                        onClick={() => setCreating("dir")}
                      />
                    </Tooltip>
                    <Tooltip content="Upload file">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<Upload size={13} />}
                        disabled={!rw}
                        aria-label="Upload file"
                        onClick={() => uploadInputRef.current?.click()}
                      />
                    </Tooltip>
                    <Tooltip content="Refresh tree">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<RefreshCw size={12} />}
                        aria-label="Refresh tree"
                        onClick={() => loadDir(currentDir)}
                      />
                    </Tooltip>
                    <input
                      ref={uploadInputRef}
                      type="file"
                      style={{ display: "none" }}
                      onChange={(e) => handleUpload(e.target.files)}
                    />
                  </div>

                  {creating && (
                    <form onSubmit={submitCreate} style={{ display: "flex", gap: 4 }}>
                      <input
                        className="input mono"
                        autoFocus
                        placeholder={creating === "dir" ? "folder-name" : "file.ts"}
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        style={{ flex: 1, height: 26, fontSize: 12 }}
                      />
                      <Button variant="primary" size="sm" type="submit">
                        Add
                      </Button>
                    </form>
                  )}
                </div>

                <div className="tree-scroll">
                  {treeNodes.length === 0 ? (
                    <EmptyState bare title="Empty directory" text="No files visible in this root." />
                  ) : (
                    <TreeView
                      aria-label="Workspace files"
                      items={treeNodes}
                      expanded={expanded}
                      onExpandedChange={(next) => {
                        setExpanded(next);
                        next.forEach((id) => {
                          if (!dirMap[id]) loadDir(id);
                        });
                      }}
                      selected={activeFile?.path ?? null}
                      onSelect={(id, node) => {
                        if (node.children !== undefined) {
                          setCurrentDir(id);
                          if (!dirMap[id]) loadDir(id);
                        } else {
                          openFile(id);
                        }
                      }}
                      emptyText="Loading…"
                    />
                  )}
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize workspace files sidebar" />
          </>
        )}

        <ResizablePanel defaultSize={editorDefault} minSize={30} style={{ overflow: "hidden" }}>
          <FileViewer
            rpc={rpc}
            rootId={activeRoot.id}
            file={activeFile}
            errorMsg={fileError}
            onSaved={(u) => setActiveFile(u)}
            filesOpen={filesOpen}
            onToggleFiles={() => setFilesOpen((v) => !v)}
            gitOpen={gitOpen}
            onToggleGit={() => setGitOpen((v) => !v)}
          />
        </ResizablePanel>

        {gitOpen && (
          <>
            <ResizableHandle withHandle aria-label="Resize git panel" />
            <ResizablePanel defaultSize={26} minSize={18} maxSize={42} collapsible style={{ overflow: "hidden" }}>
              <GitPanel rpc={rpc} rootId={activeRoot.id} subPath={currentDir} />
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>
    </div>
  );
};
