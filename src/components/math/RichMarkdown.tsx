"use client";

import React, { memo } from "react";
import { MathBlock, RichText } from "@/components/math/MathRenderer";

type ContentBlock =
  | { type: "math-block"; latex: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "lines"; lines: string[] };

function isTableSeparatorRow(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.startsWith("|")) return false;
  const cells = trimmed
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|");
  return cells.length > 0 && cells.every((c) => /^\s*:?-{2,}:?\s*$/.test(c));
}

function splitTableCells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

function normalizeTableColumns(headers: string[], rows: string[][]): {
  headers: string[];
  rows: string[][];
} {
  const colCount = Math.max(headers.length, ...rows.map((r) => r.length));
  const paddedHeaders = Array.from({ length: colCount }, (_, i) => headers[i] ?? "");
  const paddedRows = rows.map((r) =>
    Array.from({ length: colCount }, (_, i) => r[i] ?? "")
  );

  // Drop columns that are completely blank across header and every row
  const keepIndices: number[] = [];
  for (let c = 0; c < colCount; c++) {
    const hasContent =
      paddedHeaders[c].length > 0 || paddedRows.some((r) => r[c].length > 0);
    if (hasContent) keepIndices.push(c);
  }
  if (keepIndices.length === 0) {
    return { headers: paddedHeaders, rows: paddedRows };
  }
  return {
    headers: keepIndices.map((idx) => paddedHeaders[idx]),
    rows: paddedRows.map((r) => keepIndices.map((idx) => r[idx])),
  };
}

function parseContentBlocks(input: string): ContentBlock[] {
  const lines = input.replace(/\r\n/g, "\n").split("\n");
  const blocks: ContentBlock[] = [];
  let textLines: string[] = [];

  const flushTextLines = () => {
    const cleaned = textLines.join("\n").trim();
    if (cleaned.length > 0) {
      for (const para of cleaned.split(/\n{2,}/)) {
        const subLines = para
          .split("\n")
          .map((l) => l.trimEnd())
          .filter((l) => l.trim().length > 0);
        if (subLines.length > 0) {
          blocks.push({ type: "lines", lines: subLines });
        }
      }
    }
    textLines = [];
  };

  let i = 0;
  while (i < lines.length) {
    const trimmed = lines[i].trim();

    // Standalone single-line display math $$...$$
    if (trimmed.startsWith("$$") && trimmed.endsWith("$$") && trimmed.length > 4) {
      flushTextLines();
      blocks.push({
        type: "math-block",
        latex: trimmed.slice(2, -2).trim(),
      });
      i++;
      continue;
    }

    // Multi-line display math $$ ... $$
    if (trimmed === "$$" || (trimmed.startsWith("$$") && !trimmed.slice(2).includes("$$"))) {
      let j = i + 1;
      const mathLines: string[] = [];
      if (trimmed.length > 2) mathLines.push(trimmed.slice(2));
      let closed = false;
      while (j < lines.length) {
        const t = lines[j].trim();
        if (t === "$$") {
          closed = true;
          j++;
          break;
        }
        if (t.endsWith("$$")) {
          mathLines.push(t.slice(0, -2));
          closed = true;
          j++;
          break;
        }
        mathLines.push(lines[j]);
        j++;
      }
      if (closed) {
        flushTextLines();
        blocks.push({ type: "math-block", latex: mathLines.join("\n").trim() });
        i = j;
        continue;
      }
    }

    // Markdown table block
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      isTableSeparatorRow(lines[i + 1])
    ) {
      flushTextLines();
      const rawHeaders = splitTableCells(lines[i]);
      const rawRows: string[][] = [];
      let j = i + 2;
      while (j < lines.length && lines[j].trim().startsWith("|")) {
        rawRows.push(splitTableCells(lines[j]));
        j++;
      }
      const normalized = normalizeTableColumns(rawHeaders, rawRows);
      blocks.push({
        type: "table",
        headers: normalized.headers,
        rows: normalized.rows,
      });
      i = j;
      continue;
    }

    textLines.push(lines[i]);
    i++;
  }

  flushTextLines();
  return blocks;
}

export const RichMarkdown = memo(function RichMarkdown({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const blocks = parseContentBlocks(text);

  return (
    <div className={`space-y-2.5 ${className}`}>
      {blocks.map((block, bIdx) => {
        if (block.type === "math-block") {
          return (
            <div
              key={bIdx}
              className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3 py-2 dark:border-slate-700/80 dark:bg-slate-950/60"
            >
              <MathBlock latex={block.latex} />
            </div>
          );
        }

        if (block.type === "table") {
          return (
            <div
              key={bIdx}
              className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-slate-700"
            >
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-zinc-100/80 dark:bg-slate-800">
                  <tr>
                    {block.headers.map((head, hIdx) => (
                      <th
                        key={hIdx}
                        className="border-b border-zinc-200 px-3 py-2 font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
                      >
                        <RichText text={head} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="border-b border-zinc-100 last:border-b-0 dark:border-slate-800"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-3 py-2 text-slate-700 dark:text-slate-300"
                        >
                          <RichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return (
          <div key={bIdx} className="space-y-1.5">
            {block.lines.map((line, lIdx) => {
              const trimmed = line.trim();
              const isStatementItem =
                /^(?:(?:\([A-Ea-e]\)|[A-Ea-e]\.|[1-5]\.)\s+|(?:Statement\s*(?:\([I12]+\)|[I12]+)|Assertion\s*\(A\)|Reason\s*\(R\))\s*:|[-•]\s+)/i.test(
                  trimmed
                );

              if (isStatementItem && block.lines.length > 1) {
                return (
                  <div
                    key={lIdx}
                    className="rounded-lg border border-zinc-200/70 bg-zinc-50/70 px-3 py-1.5 leading-relaxed text-slate-800 dark:border-slate-700/70 dark:bg-slate-800/45 dark:text-slate-200"
                  >
                    <RichText text={trimmed} />
                  </div>
                );
              }

              return (
                <p key={lIdx} className="leading-relaxed">
                  <RichText text={trimmed} />
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
});
