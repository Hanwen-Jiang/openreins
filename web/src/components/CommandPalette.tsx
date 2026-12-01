import React, { useEffect, useState } from "react";
import { FileText, Folder, Search, X } from "lucide-react";
import type { HostRPCClient } from "../lib/rpc";
import type { SearchHit } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
  rpc: HostRPCClient | null;
  rootId: string;
  onSelectPath: (path: string, isDir: boolean) => void;
}

export const CommandPalette: React.FC<Props> = ({ open, onClose, rpc, rootId, onSelectPath }) => {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !rpc || !rootId) return;
    const t = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await rpc.call<{ hits: SearchHit[] }>("fs.search", {
          root_id: rootId,
          query,
          limit: 40,
        });
        setHits(res.hits || []);
      } catch {
        setHits([]);
      } finally {
        setLoading(false);
      }
    }, 120);
    return () => window.clearTimeout(t);
  }, [open, query, rpc, rootId]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card wide" style={{ padding: 0, overflow: "hidden" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderBottom: "1px solid var(--line)" }}>
          <Search size={16} style={{ color: "var(--muted)" }} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search files in active workspace root..."
            style={{
              flex: 1,
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: 13.5,
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "Enter" && hits.length > 0) {
                onSelectPath(hits[0].path, hits[0].is_dir);
                onClose();
              }
            }}
          />
          <button className="btn ghost icon-only" onClick={onClose} aria-label="Close">
            <X size={15} />
          </button>
        </div>
        <div style={{ maxHeight: 360, overflowY: "auto", padding: 6 }}>
          {loading && <div style={{ padding: 12, color: "var(--muted)", fontSize: 12 }}>Searching...</div>}
          {!loading && hits.length === 0 && (
            <div style={{ padding: 14, color: "var(--muted)", fontSize: 12.5 }}>No matching files found.</div>
          )}
          {hits.map((h) => (
            <button
              key={h.path}
              className="tree-row"
              onClick={() => {
                onSelectPath(h.path, h.is_dir);
                onClose();
              }}
              style={{ justifyContent: "space-between", padding: "7px 10px" }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                {h.is_dir ? <Folder size={14} style={{ color: "var(--accent)" }} /> : <FileText size={14} />}
                <span className="mono" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {h.path}
                </span>
              </span>
              {!h.is_dir && (
                <span className="tabular mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                  {formatBytes(h.size)}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KiB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MiB`;
}
