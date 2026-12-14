"use client";

import React, { memo } from "react";
import katex from "katex";

const KATEX_CACHE = new Map<string, string>();
const MAX_CACHE_SIZE = 2500;

function renderKatexHtml(latex: string, displayMode: boolean): string {
  const key = `${displayMode ? "D" : "I"}:${latex}`;
  const cached = KATEX_CACHE.get(key);
  if (cached !== undefined) return cached;

  let html: string;
  try {
    html = katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
      output: "htmlAndMathml",
    });
  } catch {
    html = latex;
  }

  if (KATEX_CACHE.size >= MAX_CACHE_SIZE) {
    const firstKey = KATEX_CACHE.keys().next().value;
    if (firstKey !== undefined) KATEX_CACHE.delete(firstKey);
  }
  KATEX_CACHE.set(key, html);
  return html;
}

export const MathBlock = memo(function MathBlock({
  latex,
  className = "",
}: {
  latex: string;
  className?: string;
}) {
  const html = renderKatexHtml(latex, true);
  return (
    <div
      className={`overflow-x-auto py-1 text-slate-900 dark:text-slate-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

export const InlineMath = memo(function InlineMath({ latex }: { latex: string }) {
  const html = renderKatexHtml(latex, false);
  return (
    <span
      className="inline-block align-baseline text-slate-950 dark:text-slate-100"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

type Token =
  | { type: "text"; value: string }
  | { type: "math"; value: string }
  | { type: "bold"; value: string }
  | { type: "italic"; value: string }
  | { type: "code"; value: string };

function tokenizeInline(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let buffer = "";

  const flushBuffer = () => {
    if (buffer.length > 0) {
      tokens.push({ type: "text", value: buffer });
      buffer = "";
    }
  };

  while (i < input.length) {
    // Escaped markdown characters outside math: \$, \[, \], \_, \*, \-
    if (
      input[i] === "\\" &&
      (input[i + 1] === "$" ||
        input[i + 1] === "[" ||
        input[i + 1] === "]" ||
        input[i + 1] === "_" ||
        input[i + 1] === "*" ||
        input[i + 1] === "-")
    ) {
      buffer += input[i + 1];
      i += 2;
      continue;
    }

    // Inline display math $$...$$
    if (input[i] === "$" && input[i + 1] === "$") {
      const end = input.indexOf("$$", i + 2);
      if (end !== -1 && end > i + 2) {
        flushBuffer();
        tokens.push({ type: "math", value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === "$") {
      const end = input.indexOf("$", i + 1);
      if (end !== -1 && end > i + 1) {
        flushBuffer();
        tokens.push({ type: "math", value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // Bold **...**
    if (input[i] === "*" && input[i + 1] === "*") {
      const end = input.indexOf("**", i + 2);
      if (end !== -1) {
        flushBuffer();
        tokens.push({ type: "bold", value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    // Inline code `...`
    if (input[i] === "`") {
      const end = input.indexOf("`", i + 1);
      if (end !== -1) {
        flushBuffer();
        tokens.push({ type: "code", value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // Italic *...* (only if not **)
    if (input[i] === "*" && input[i + 1] !== "*") {
      const end = input.indexOf("*", i + 1);
      if (end !== -1 && end > i + 1) {
        flushBuffer();
        tokens.push({ type: "italic", value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    buffer += input[i];
    i += 1;
  }

  flushBuffer();
  return tokens;
}

export const RichText = memo(function RichText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const tokens = tokenizeInline(text);
  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.type === "math") {
          return <InlineMath key={idx} latex={token.value} />;
        }
        if (token.type === "bold") {
          return (
            <strong
              key={idx}
              className="font-semibold text-slate-900 dark:text-slate-50"
            >
              <RichText text={token.value} />
            </strong>
          );
        }
        if (token.type === "italic") {
          return (
            <em key={idx} className="italic">
              <RichText text={token.value} />
            </em>
          );
        }
        if (token.type === "code") {
          return (
            <code
              key={idx}
              className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.86em] font-medium text-indigo-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              {token.value}
            </code>
          );
        }
        return <React.Fragment key={idx}>{token.value}</React.Fragment>;
      })}
    </span>
  );
});
