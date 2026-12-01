import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  FilePlus,
  FileText,
  Folder,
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
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [currentDir, setCurrentDir] = useState<string>(".");
  const [activeFile, setActiveFile] = useState<ReadResult | null>(null);
  const [fileError, setFileError] = useState("");
  const [creating, setCreating] = useState<"file" | "dir" | null>(null);
  const [newName, setNewName] = useState("");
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
    setExpanded({ ".": true });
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
      setExpanded((prev) => ({ ...prev, [selectedJumpPath.path]: true }));
      loadDir(selectedJumpPath.path);
    } else {
      const parent = selectedJumpPath.path.includes("/")
        ? selectedJumpPath.path.slice(0, selectedJumpPath.path.lastIndexOf("/"))
        : ".";
      setCurrentDir(parent);
      openFile(selectedJumpPath.path);
    }
  }, [selectedJumpPath]);

  const toggleDir = (relPath: string) => {
    setCurrentDir(relPath);
    setExpanded((prev) => {
      const next = !prev[relPath];
      if (next && !dirMap[relPath]) {
        loadDir(relPath);
      }
      return { ...prev, [relPath]: next };
    });
  };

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

  if (!activeRoot) {
    return (
      <div className="page-scroll">
        <div className="card" style={{ maxWidth: 520, margin: "40px auto", textAlign: "center" }}>
          <div style={{ fontWeight: 600, fontSize: 15 }}>No workspace roots configured</div>
          <div style={{ color: "var(--muted)", marginTop: 6, fontSize: 12.5 }}>
            Add an authorized folder in <strong>Host &amp; Roots</strong> (e.g.{" "}
            <span className="mono">/mnt/e/workspace</span> as <span className="chip rw">rw</span>).
          </div>
        </div>
      </div>
    );
  }

  const renderTree = (relDir: string, depth: number) => {
    const list = dirMap[relDir] || [];
    return list.map((item) => {
      const isOpen = !!expanded[item.path];
      const isSel = activeFile?.path === item.path;
      return (
        <React.Fragment key={item.path}>
          <button
            className={`tree-row ${isSel ? "active" : ""}`}
            style={{ paddingLeft: 8 + depth * 14 }}
            onClick={() => (item.is_dir ? toggleDir(item.path) : openFile(item.path))}
          >
            {item.is_dir ? (
              isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />
            ) : (
              <span style={{ width: 13 }} />
            )}
            {item.is_dir ? (
              <Folder size={14} style={{ color: "var(--accent)", flexShrink: 0 }} />
            ) : item.sensitive ? (
              <Lock size={13} style={{ color: "var(--warn)", flexShrink: 0 }} />
            ) : (
              <FileText size={13} style={{ flexShrink: 0 }} />
            )}
            <span className="mono" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 12 }}>
              {item.name}
            </span>
          </button>
          {item.is_dir && isOpen && renderTree(item.path, depth + 1)}
        </React.Fragment>
      );
    });
  };

  const rw = activeRoot.mode === "rw";

  return (
    <div className="workbench-split">
      <div className="tree-pane">
        <div className="tree-header">
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <select
              className="select mono"
              value={activeRoot.id}
              onChange={(e) => onSelectRoot(e.target.value)}
              style={{ flex: 1, minWidth: 0, fontSize: 12 }}
            >
              {roots.map((r) => (
                <option key={r.id} value={r.id}>
                  [{r.mode.toUpperCase()}] {r.name}
                </option>
              ))}
            </select>
            <span className={`chip ${rw ? "rw" : "ro"} mono`}>{activeRoot.mode.toUpperCase()}</span>
          </div>

          <div className="mono" style={{ fontSize: 11, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={activeRoot.path}>
            {activeRoot.path}
          </div>

          <div style={{ display: "flex", gap: 4 }}>
            <button className="btn" style={{ flex: 1, height: 27, fontSize: 12 }} onClick={onOpenSearch}>
              <Search size={12} /> Search <span className="mono" style={{ fontSize: 10.5, opacity: 0.7 }}>⌘K</span>
            </button>
            <button
              className="btn icon-only"
              style={{ height: 27, width: 27 }}
              title="New file"
              disabled={!rw}
              onClick={() => setCreating("file")}
            >
              <FilePlus size={13} />
            </button>
            <button
              className="btn icon-only"
              style={{ height: 27, width: 27 }}
              title="New folder"
              disabled={!rw}
              onClick={() => setCreating("dir")}
            >
              <FolderPlus size={13} />
            </button>
            <button
              className="btn icon-only"
              style={{ height: 27, width: 27 }}
              title="Upload file"
              disabled={!rw}
              onClick={() => uploadInputRef.current?.click()}
            >
              <Upload size={13} />
            </button>
            <button
              className="btn icon-only"
              style={{ height: 27, width: 27 }}
              title="Refresh tree"
              onClick={() => loadDir(currentDir)}
            >
              <RefreshCw size={12} />
            </button>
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
              <button className="btn primary" style={{ height: 26 }} type="submit">
                Add
              </button>
            </form>
          )}
        </div>

        <div className="tree-scroll">{renderTree(".", 0)}</div>
      </div>

      <FileViewer
        rpc={rpc}
        rootId={activeRoot.id}
        file={activeFile}
        errorMsg={fileError}
        onSaved={(u) => setActiveFile(u)}
      />

      <GitPanel rpc={rpc} rootId={activeRoot.id} subPath={currentDir} />
    </div>
  );
};
