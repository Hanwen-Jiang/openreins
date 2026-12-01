import React, { useEffect, useMemo, useState } from "react";
import { Download, FileCode2, Lock, Save, ShieldAlert } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { ReadResult } from "../types";
import { formatBytes } from "./CommandPalette";

interface Props {
  rpc: HostRPCClient | null;
  rootId: string;
  file: ReadResult | null;
  errorMsg: string;
  onSaved: (updated: ReadResult) => void;
}

export const FileViewer: React.FC<Props> = ({ rpc, rootId, file, errorMsg, onSaved }) => {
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
      <div className="editor-pane" style={{ justifyContent: "center", alignItems: "center", padding: 24 }}>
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
    );
  }

  if (!file) {
    return (
      <div className="editor-pane" style={{ justifyContent: "center", alignItems: "center", color: "var(--muted)" }}>
        <div style={{ textAlign: "center", maxWidth: 340 }}>
          <FileCode2 size={28} style={{ opacity: 0.45, marginBottom: 8 }} />
          <div style={{ fontWeight: 550, color: "var(--text-2)" }}>Select a file to inspect or edit</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>
            Press <span className="chip mono">⌘K</span> to search files across the selected workspace root.
          </div>
        </div>
      </div>
    );
  }

  const lines = draft.split("\n");

  return (
    <div className="editor-pane">
      <div className="pane-toolbar">
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <span className="mono" style={{ fontSize: 12.5, fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {file.path}
          </span>
          <span className="chip tabular mono">{formatBytes(file.size)}</span>
          {!file.writable && file.encoding === "utf8" && (
            <span className="chip ro">
              <Lock size={11} />
              Read-only
            </span>
          )}
          {dirty && <span className="chip accent">Modified</span>}
          {saveNote && <span className="chip">{saveNote}</span>}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {(file.kind === "markdown" || parsedTable) && (
            <div className="segmented">
              <button className={viewMode === "primary" ? "active" : ""} onClick={() => setViewMode("primary")}>
                {file.kind === "markdown" ? "Preview" : "Table"}
              </button>
              <button className={viewMode === "raw" ? "active" : ""} onClick={() => setViewMode("raw")}>
                Source
              </button>
            </div>
          )}
          {file.writable && file.encoding === "utf8" && (
            <button className="btn primary" disabled={!dirty || saving} onClick={saveFile}>
              <Save size={13} />
              {saving ? "Saving..." : "Save"}
            </button>
          )}
          <button className="btn" onClick={downloadFile} title="Download file">
            <Download size={13} />
            Download
          </button>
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
                borderRadius: 10,
                border: "1px solid var(--line)",
                background: "var(--surface)",
              }}
            />
          </div>
        ) : file.encoding === "none" ? (
          <div style={{ display: "grid", placeItems: "center", height: "100%", padding: 24 }}>
            <div className="card" style={{ maxWidth: 440, width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontWeight: 600 }}>{file.name}</div>
              <div className="chip" style={{ alignSelf: "flex-start" }}>
                {file.kind.toUpperCase()} · {file.mime_type}
              </div>
              <div className="mono tabular" style={{ fontSize: 12, color: "var(--text-2)" }}>
                Size: {formatBytes(file.size)}
                <br />
                SHA-256: {file.sha256.slice(0, 16)}...
              </div>
              <div>
                <button className="btn primary" onClick={downloadFile}>
                  <Download size={13} /> Download File
                </button>
              </div>
            </div>
          </div>
        ) : file.kind === "markdown" && viewMode === "primary" ? (
          <div className="md-body" dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(draft) }} />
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
        ) : (
          <div className="code-editor-wrap">
            <div className="line-gutter tabular" aria-hidden="true">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            {file.writable ? (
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
            ) : (
              <pre className="code-pre">{draft}</pre>
            )}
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

function escapeHTML(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderSimpleMarkdown(md: string): string {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let inCode = false;
  let codeBuf: string[] = [];
  for (const raw of lines) {
    if (raw.trim().startsWith("```")) {
      if (inCode) {
        out.push(`<pre><code>${escapeHTML(codeBuf.join("\n"))}</code></pre>`);
        codeBuf = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(raw);
      continue;
    }
    const esc = escapeHTML(raw)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    if (raw.startsWith("### ")) out.push(`<h3>${esc.slice(4)}</h3>`);
    else if (raw.startsWith("## ")) out.push(`<h2>${esc.slice(3)}</h2>`);
    else if (raw.startsWith("# ")) out.push(`<h1>${esc.slice(2)}</h1>`);
    else if (raw.startsWith("- ") || raw.startsWith("* ")) out.push(`<div>• ${esc.slice(2)}</div>`);
    else if (raw.startsWith("> ")) out.push(`<blockquote style="border-left:3px solid var(--accent);padding-left:10px;margin:6px 0;color:var(--text-2)">${esc.slice(2)}</blockquote>`);
    else if (raw.trim() === "") out.push("<br/>");
    else out.push(`<p style="margin:6px 0">${esc}</p>`);
  }
  if (inCode) {
    out.push(`<pre><code>${escapeHTML(codeBuf.join("\n"))}</code></pre>`);
  }
  return out.join("\n");
}
