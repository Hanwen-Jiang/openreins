import React, { useEffect, useMemo, useState } from "react";
import { Download, Lock, Save, ShieldAlert } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { ReadResult } from "../types";
import { MarkdownContent } from "../lib/markdown";
import { formatBytes } from "./CommandPalette";
import { Badge } from "./ui/badge-clean";
import { Button } from "./ui/button-clean";
import { CodeBlock } from "./ui/code-block-clean";
import { EmptyState } from "./ui/empty-state-clean";
import { SegmentedControl } from "./ui/segmented-control-clean";

interface Props {
  rpc: HostRPCClient | null;
  rootId: string;
  file: ReadResult | null;
  errorMsg: string;
  onSaved: (updated: ReadResult) => void;
  filesOpen?: boolean;
  onToggleFiles?: () => void;
  gitOpen?: boolean;
  onToggleGit?: () => void;
}

export const FileViewer: React.FC<Props> = ({
  rpc,
  rootId,
  file,
  errorMsg,
  onSaved,
  filesOpen = true,
  onToggleFiles,
  gitOpen = true,
  onToggleGit,
}) => {
  const [draft, setDraft] = useState("");
  const [viewMode, setViewMode] = useState<"primary" | "raw">("primary");
  const [saving, setSaving] = useState(false);
  const [saveNote, setSaveNote] = useState("");

  useEffect(() => {
    setDraft(file?.content ?? "");
    setSaveNote("");
    if (file?.kind === "markdown" || file?.kind === "csv" || file?.kind === "json") {
      setViewMode("primary");
    } else {
      setViewMode("raw");
    }
  }, [file?.path, file?.sha256]);

  const dirty = file?.encoding === "utf8" && draft !== (file.content ?? "");

  const saveFile = async () => {
    if (!rpc || !file || !file.writable || !dirty) return;
    setSaving(true);
    setSaveNote("");
    try {
      const res = await rpc.call<{ sha256: string; size: number; mtime: number }>("fs.write", {
        root_id: rootId,
        path: file.path,
        content: draft,
        encoding: "utf8",
        expected_sha256: file.sha256,
      });
      onSaved({ ...file, content: draft, sha256: res.sha256, size: res.size, mtime: res.mtime });
      setSaveNote("Saved");
    } catch (ex: any) {
      setSaveNote(ex.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const downloadFile = async () => {
    if (!rpc || !file) return;
    const res = await rpc.call<{ filename: string; mime_type: string; data_b64: string }>("fs.download", {
      root_id: rootId,
      path: file.path,
    });
    const bin = atob(res.data_b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    const blob = new Blob([arr], { type: res.mime_type || "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = res.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const parsedTable = useMemo(() => {
    if (!file || file.encoding !== "utf8") return null;
    if (file.kind === "csv") {
      return parseDelimited(draft, file.language === "tsv" ? "\t" : ",");
    }
    if (file.kind === "json") {
      try {
        const parsed = JSON.parse(draft);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "object" && parsed[0] !== null) {
          const cols = Array.from(new Set(parsed.slice(0, 50).flatMap((r) => Object.keys(r))));
          const rows = parsed.slice(0, 300).map((r) => cols.map((c) => stringifyCell(r[c])));
          return { headers: cols, rows };
        }
      } catch {
        return null;
      }
    }
    return null;
  }, [file, draft]);

  if (errorMsg) {
    return (
      <div className="editor-pane">
        {(onToggleFiles || onToggleGit) && (
          <div className="pane-toolbar">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {onToggleFiles && (
                <Button variant="ghost" size="sm" onClick={onToggleFiles}>
                  {filesOpen ? "Hide Files" : "Show Files"}
                </Button>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {onToggleGit && (
                <Button variant="ghost" size="sm" onClick={onToggleGit}>
                  {gitOpen ? "Hide Git" : "Show Git"}
                </Button>
              )}
            </div>
          </div>
        )}
        <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 24 }}>
          <div className="card" style={{ maxWidth: 460, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--err)", fontWeight: 600 }}>
              <ShieldAlert size={18} />
              Access Restricted
            </div>
            <div className="mono" style={{ fontSize: 12.5, color: "var(--text-2)" }}>
              {errorMsg}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!file) {
    return (
      <div className="editor-pane">
        {(onToggleFiles || onToggleGit) && (
          <div className="pane-toolbar">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {onToggleFiles && (
                <Button variant="ghost" size="sm" onClick={onToggleFiles}>
                  {filesOpen ? "Hide Files" : "Show Files"}
                </Button>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {onToggleGit && (
                <Button variant="ghost" size="sm" onClick={onToggleGit}>
                  {gitOpen ? "Hide Git" : "Show Git"}
                </Button>
              )}
            </div>
          </div>
        )}
        <div style={{ flex: 1, display: "grid", placeItems: "center" }}>
          <EmptyState
            bare
            title="Select a file to inspect"
            text="Browse the workspace tree on the left or press ⌘K to jump directly to any file."
          />
        </div>
      </div>
    );
  }

  const lines = draft.split("\n");

  return (
    <div className="editor-pane">
      <div className="pane-toolbar">
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          {onToggleFiles && (
            <Button variant="ghost" size="sm" onClick={onToggleFiles} title={filesOpen ? "Hide files sidebar" : "Show files sidebar"}>
              {filesOpen ? "Files ◀" : "Files ▶"}
            </Button>
          )}
          <span className="mono" style={{ fontSize: 12.5, fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {file.path}
          </span>
          <Badge tone="neutral">{formatBytes(file.size)}</Badge>
          {!file.writable && file.encoding === "utf8" && (
            <Badge tone="warning" icon={<Lock size={10} />}>
              Read-only
            </Badge>
          )}
          {dirty && <Badge tone="info">Modified</Badge>}
          {saveNote && <Badge tone={saveNote === "Saved" ? "success" : "danger"}>{saveNote}</Badge>}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {(file.kind === "markdown" || parsedTable) && (
            <SegmentedControl
              size="sm"
              aria-label="File view mode"
              value={viewMode}
              onChange={(v) => setViewMode(v)}
              options={[
                { value: "primary", label: file.kind === "markdown" ? "Preview" : "Table" },
                { value: "raw", label: "Source" },
              ]}
            />
          )}
          {file.writable && file.encoding === "utf8" && (
            <Button
              variant="primary"
              size="sm"
              loading={saving}
              disabled={!dirty}
              icon={<Save size={13} />}
              onClick={saveFile}
            >
              Save
            </Button>
          )}
          <Button variant="secondary" size="sm" icon={<Download size={13} />} onClick={downloadFile}>
            Download
          </Button>
          {onToggleGit && (
            <Button variant="ghost" size="sm" onClick={onToggleGit} title={gitOpen ? "Hide git panel" : "Show git panel"}>
              {gitOpen ? "Git ▶" : "Git ◀"}
            </Button>
          )}
        </div>
      </div>

      <div className="code-surface">
        {file.kind === "image" && file.encoding === "base64" ? (
          <div style={{ display: "grid", placeItems: "center", height: "100%", padding: 24 }}>
            <img
              src={`data:${file.mime_type};base64,${file.content}`}
              alt={file.name}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                borderRadius: 12,
                border: "1px solid var(--line)",
                background: "var(--surface)",
              }}
            />
          </div>
        ) : file.encoding === "none" ? (
          <div style={{ display: "grid", placeItems: "center", height: "100%", padding: 24 }}>
            <div className="card" style={{ maxWidth: 440, width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontWeight: 600 }}>{file.name}</div>
              <div>
                <Badge tone="neutral">{file.kind.toUpperCase()} · {file.mime_type}</Badge>
              </div>
              <div className="mono tabular" style={{ fontSize: 12, color: "var(--text-2)" }}>
                Size: {formatBytes(file.size)}
                <br />
                SHA-256: {file.sha256.slice(0, 16)}…
              </div>
              <div>
                <Button variant="primary" size="sm" icon={<Download size={13} />} onClick={downloadFile}>
                  Download File
                </Button>
              </div>
            </div>
          </div>
        ) : file.kind === "markdown" && viewMode === "primary" ? (
          <div style={{ maxWidth: 820, margin: "0 auto", padding: "22px 28px" }}>
            <MarkdownContent content={draft} />
          </div>
        ) : parsedTable && viewMode === "primary" ? (
          <div style={{ overflow: "auto", height: "100%" }}>
            <table className="data-table tabular">
              <thead>
                <tr>
                  {parsedTable.headers.map((h, i) => (
                    <th key={i} className="mono">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {parsedTable.rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((cell, ci) => (
                      <td key={ci} className="mono">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : file.writable ? (
          <div className="code-editor-wrap">
            <div className="line-gutter tabular" aria-hidden="true">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              className="code-textarea"
              spellCheck={false}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
                  e.preventDefault();
                  saveFile();
                }
              }}
            />
          </div>
        ) : (
          <div style={{ padding: 16 }}>
            <CodeBlock
              filename={file.path}
              language={file.language || file.path.split(".").pop()}
              code={draft}
              showLineNumbers
            />
          </div>
        )}
      </div>
    </div>
  );
};

function stringifyCell(v: any): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}

function parseDelimited(text: string, sep: string) {
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0).slice(0, 300);
  if (lines.length === 0) return { headers: ["(empty)"], rows: [] };
  const splitRow = (line: string) => {
    const out: string[] = [];
    let cur = "";
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQ = !inQ;
      } else if (ch === sep && !inQ) {
        out.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out;
  };
  const headers = splitRow(lines[0]);
  const rows = lines.slice(1).map(splitRow);
  return { headers, rows };
}
