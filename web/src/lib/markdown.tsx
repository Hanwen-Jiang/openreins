import React, { Fragment, useState } from "react";
import { Check, Copy, FileText } from "lucide-react";

interface Props {
  content: string;
  className?: string;
}

type Align = "left" | "center" | "right";

export const MarkdownContent: React.FC<Props> = ({ content, className }) => {
  const blocks = parseBlocks(content || "");
  return <div className={className ? `md-prose ${className}` : "md-prose"}>{blocks}</div>;
};

const ALERT_META: Record<string, { cls: string; title: string }> = {
  NOTE: { cls: "note", title: "Note" },
  TIP: { cls: "tip", title: "Tip" },
  IMPORTANT: { cls: "important", title: "Important" },
  WARNING: { cls: "warning", title: "Warning" },
  CAUTION: { cls: "caution", title: "Caution" },
};

const CodeBlockView: React.FC<{ lang: string; code: string }> = ({ lang, code }) => {
  const [copied, setCopied] = useState(false);
  const onCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };
  const isDiff = lang.toLowerCase() === "diff" || lang.toLowerCase() === "patch";
  const lines = code.split("\n");

  return (
    <div className="md-codeblock">
      <div className="md-codeblock-head">
        <span className="mono">{lang || "code"}</span>
        <button
          type="button"
          className="btn ghost"
          style={{ height: 22, padding: "0 7px", fontSize: 11 }}
          onClick={onCopy}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="md-codeblock-pre">
        <code>
          {isDiff
            ? lines.map((ln, idx) => {
                if (ln.startsWith("+") && !ln.startsWith("+++")) {
                  return (
                    <span key={idx} className="md-code-diff-add">
                      {ln}
                    </span>
                  );
                }
                if (ln.startsWith("-") && !ln.startsWith("---")) {
                  return (
                    <span key={idx} className="md-code-diff-del">
                      {ln}
                    </span>
                  );
                }
                return <Fragment key={idx}>{ln + (idx < lines.length - 1 ? "\n" : "")}</Fragment>;
              })
            : code}
        </code>
      </pre>
    </div>
  );
};

function parseBlocks(rawText: string): React.ReactNode[] {
  const lines = rawText.replace(/\r\n/g, "\n").split("\n");
  const nodes: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === "") {
      i++;
      continue;
    }

    // Fenced code block (``` or ````)
    const fenceMatch = line.match(/^\s*(`{3,})\s*([A-Za-z0-9_+.-]*)\s*$/);
    if (fenceMatch) {
      const fence = fenceMatch[1];
      const lang = fenceMatch[2] || "";
      i++;
      const buf: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith(fence)) {
        buf.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      nodes.push(<CodeBlockView key={`cb_${i}_${nodes.length}`} lang={lang} code={buf.join("\n")} />);
      continue;
    }

    // ATX Heading
    const headMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headMatch) {
      const lvl = headMatch[1].length;
      const body = renderInline(headMatch[2].trim(), `h_${i}`);
      if (lvl === 1) nodes.push(<h1 key={`h_${i}`}>{body}</h1>);
      else if (lvl === 2) nodes.push(<h2 key={`h_${i}`}>{body}</h2>);
      else if (lvl === 3) nodes.push(<h3 key={`h_${i}`}>{body}</h3>);
      else nodes.push(<h4 key={`h_${i}`}>{body}</h4>);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      nodes.push(<hr key={`hr_${i}`} />);
      i++;
      continue;
    }

    // GFM Table: current line has pipes and next line is separator row
    if (line.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      const aligns = parseTableAligns(lines[i + 1], headers.length);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      nodes.push(
        <div key={`tbl_${i}`} className="md-table-wrap">
          <table className="md-table">
            <thead>
              <tr>
                {headers.map((h, ci) => (
                  <th key={ci} style={{ textAlign: aligns[ci] || "left" }}>
                    {renderInline(h, `th_${i}_${ci}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri}>
                  {headers.map((_, ci) => (
                    <td key={ci} style={{ textAlign: aligns[ci] || "left" }}>
                      {renderInline(r[ci] ?? "", `td_${i}_${ri}_${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Blockquote & GitHub Alerts
    if (trimmed.startsWith(">")) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      const alertMatch = qLines[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
      if (alertMatch) {
        const meta = ALERT_META[alertMatch[1].toUpperCase()] || ALERT_META.NOTE;
        const restLines = [alertMatch[2], ...qLines.slice(1)].filter((l, idx) => idx > 0 || l !== "");
        nodes.push(
          <div key={`al_${i}`} className={`md-alert ${meta.cls}`}>
            <div className="md-alert-title">{meta.title}</div>
            <div>{parseBlocks(restLines.join("\n"))}</div>
          </div>
        );
      } else {
        nodes.push(<blockquote key={`bq_${i}`}>{parseBlocks(qLines.join("\n"))}</blockquote>);
      }
      continue;
    }

    // Unordered / Ordered List (nested via indentation)
    if (isListLine(line)) {
      const { node, nextIdx } = parseList(lines, i, `lst_${i}`);
      nodes.push(node);
      i = nextIdx;
      continue;
    }

    // Paragraph: collect contiguous normal text lines
    const pLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i];
      const ct = cur.trim();
      if (
        ct === "" ||
        /^\s*(`{3,})/.test(cur) ||
        /^#{1,4}\s+/.test(cur) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(ct) ||
        ct.startsWith(">") ||
        isListLine(cur) ||
        (cur.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      pLines.push(cur);
      i++;
    }
    nodes.push(
      <p key={`p_${i}`}>
        {pLines.map((pl, pi) => (
          <Fragment key={pi}>
            {pi > 0 && <br />}
            {renderInline(pl, `p_${i}_${pi}`)}
          </Fragment>
        ))}
      </p>
    );
  }

  return nodes;
}

function isListLine(line: string): boolean {
  return /^\s*(?:[-*+]\s+|\d+[.)]\s+)/.test(line);
}

function parseList(
  lines: string[],
  startIdx: number,
  keyPrefix: string
): { node: React.ReactNode; nextIdx: number } {
  const firstMatch = lines[startIdx].match(/^(\s*)(?:([-*+])|(\d+[.)]))\s+(.*)$/);
  const baseIndent = firstMatch ? firstMatch[1].length : 0;
  const ordered = Boolean(firstMatch && firstMatch[3]);
  const items: React.ReactNode[] = [];
  let i = startIdx;

  while (i < lines.length) {
    const m = lines[i].match(/^(\s*)(?:([-*+])|(\d+[.)]))\s+(.*)$/);
    if (!m) break;
    const indent = m[1].length;
    if (indent < baseIndent) break;
    if (indent > baseIndent && items.length > 0) {
      const sub = parseList(lines, i, `${keyPrefix}_sub_${i}`);
      const last = items[items.length - 1];
      items[items.length - 1] = (
        <Fragment key={`${keyPrefix}_wrap_${i}`}>
          {last}
          {sub.node}
        </Fragment>
      );
      i = sub.nextIdx;
      continue;
    }
    const isOrdered = Boolean(m[3]);
    if (isOrdered !== ordered) break;

    let itemText = m[4];
    const taskMatch = itemText.match(/^\[( |x|X)\]\s+(.*)$/);
    i++;
    // Collect indented continuation lines that aren't nested lists
    while (i < lines.length && lines[i].trim() !== "" && !isListLine(lines[i]) && /^\s{2,}/.test(lines[i])) {
      itemText += " " + lines[i].trim();
      i++;
    }
    if (taskMatch) {
      const checked = taskMatch[1].toLowerCase() === "x";
      items.push(
        <li key={`${keyPrefix}_${i}`} style={{ listStyle: "none", marginLeft: -16 }}>
          <input type="checkbox" checked={checked} readOnly style={{ marginRight: 6, verticalAlign: "-2px" }} />
          {renderInline(taskMatch[2], `${keyPrefix}_t_${i}`)}
        </li>
      );
    } else {
      items.push(<li key={`${keyPrefix}_${i}`}>{renderInline(itemText, `${keyPrefix}_li_${i}`)}</li>);
    }
  }

  const ListTag = ordered ? "ol" : "ul";
  return { node: <ListTag key={keyPrefix}>{items}</ListTag>, nextIdx: i };
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("-")) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c.trim()));
}

function splitTableRow(line: string): string[] {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|")) s = s.slice(0, -1);
  return s.split("|").map((c) => c.trim());
}

function parseTableAligns(line: string, count: number): Align[] {
  const cells = splitTableRow(line);
  return Array.from({ length: count }, (_, idx) => {
    const c = (cells[idx] || "").trim();
    if (c.startsWith(":") && c.endsWith(":")) return "center";
    if (c.endsWith(":")) return "right";
    return "left";
  });
}

function decodeFileHref(href: string): string {
  const raw = href.replace(/^file:\/\//i, "");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  // Token order: inline code, markdown link, bold (**...**), italic (*...*), strike (~~...~~), bare https URL
  const tokenRe =
    /(`[^`]+`)|(\[[^\]]+\]\([^)]+\))|(\*\*(.+?)\*\*)|(\*([^*]+?)\*)|(~~(.+?)~~)|(https?:\/\/[^\s<>()]+)/g;

  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let seq = 0;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIdx) {
      out.push(text.slice(lastIdx, match.index));
    }
    const k = `${keyPrefix}_${seq++}`;
    if (match[1]) {
      // `code`
      out.push(<code key={k}>{match[1].slice(1, -1)}</code>);
    } else if (match[2]) {
      // [label](href)
      const mLink = match[2].match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (mLink) {
        const label = mLink[1];
        const href = mLink[2].trim();
        if (href.startsWith("file://")) {
          const decoded = decodeFileHref(href);
          out.push(
            <span key={k} className="file-pill" title={decoded}>
              <FileText size={11} style={{ color: "var(--muted)", flexShrink: 0 }} />
              {label}
            </span>
          );
        } else if (href.startsWith("http://") || href.startsWith("https://")) {
          out.push(
            <a key={k} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          );
        } else {
          out.push(
            <span key={k} className="file-pill" title={href}>
              <FileText size={11} style={{ color: "var(--muted)", flexShrink: 0 }} />
              {label}
            </span>
          );
        }
      } else {
        out.push(match[2]);
      }
    } else if (match[3]) {
      // **bold** (CJK-safe, supports spaces & punctuation inside)
      out.push(<strong key={k}>{renderInline(match[4], `${k}_b`)}</strong>);
    } else if (match[5]) {
      // *italic*
      out.push(<em key={k}>{renderInline(match[6], `${k}_i`)}</em>);
    } else if (match[7]) {
      // ~~strike~~
      out.push(<del key={k}>{renderInline(match[8], `${k}_s`)}</del>);
    } else if (match[9]) {
      out.push(
        <a key={k} href={match[9]} target="_blank" rel="noopener noreferrer">
          {match[9]}
        </a>
      );
    }
    lastIdx = tokenRe.lastIndex;
  }

  if (lastIdx < text.length) {
    out.push(text.slice(lastIdx));
  }
  return out;
}
