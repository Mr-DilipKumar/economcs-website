"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  Code2,
  Copy,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileDown,
  HelpCircle,
  Lightbulb,
  ListTree,
  Sigma,
  Sparkles,
  Star,
} from "lucide-react";
import { MathBlock, RichText } from "@/components/math/MathRenderer";
import { RichMarkdown } from "@/components/math/RichMarkdown";
import { UNIT_BY_ID } from "@/data/syllabus";
import {
  exportJsonNoteAsMarkdown,
  parseImportedJsonNotes,
} from "@/lib/jsonNotesDb";
import type { JsonNoteBlock, JsonNoteRecord } from "@/types/jsonNote";

import dynamic from "next/dynamic";
import { markdownSchema } from "@/lib/markdownNotes";
const MarkdownStudy = dynamic(() => import("./MarkdownStudy"));

interface JsonNoteReaderProps {
  note: JsonNoteRecord;
  onUpdate: (next: JsonNoteRecord) => void;
  onBack: () => void;
}

export function JsonNoteReader({ note, onUpdate, onBack }: JsonNoteReaderProps) {
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [revealAllQa, setRevealAllQa] = useState(false);
  const [revealedQaKeys, setRevealedQaKeys] = useState<Record<string, boolean>>({});
  const [showRawJson, setShowRawJson] = useState(false);
  const [rawDraft, setRawDraft] = useState(note.rawJson);
  const [rawError, setRawError] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(note.title);

  const [personalDraft, setPersonalDraft] = useState(note.personalNotes);
  const [personalPreview, setPersonalPreview] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const unit = note.unitId !== "general" ? UNIT_BY_ID[note.unitId] : null;
  const totalBlocks = useMemo(
    () => note.sections.reduce((s, sec) => s + sec.blocks.length, 0),
    [note.sections]
  );
  const qaCount = useMemo(
    () =>
      note.sections.reduce(
        (s, sec) => s + sec.blocks.filter((b) => b.type === "qa").length,
        0
      ),
    [note.sections]
  );

  const flashSaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  const commitTitle = () => {
    setEditingTitle(false);
    const clean = titleDraft.trim();
    if (clean && clean !== note.title) {
      onUpdate({
        ...note,
        title: clean,
        updatedAt: new Date().toISOString(),
      });
      flashSaved("Title updated");
    } else {
      setTitleDraft(note.title);
    }
  };

  const handleApplyRawJson = () => {
    try {
      const res = parseImportedJsonNotes(rawDraft, {
        fileName: note.sourceFileName,
        unitId: note.unitId,
        examScope: note.examScope,
        folder: note.folder,
        tags: note.tags,
      });
      if (res.notes.length === 0) {
        setRawError("Parsed JSON produced no notes.");
        return;
      }
      const rebuilt = res.notes[0];
      const merged: JsonNoteRecord = {
        ...note,
        title: rebuilt.title || note.title,
        summary: rebuilt.summary,
        detectedSchema: rebuilt.detectedSchema,
        sections: rebuilt.sections,
        rawJson: rawDraft,
        updatedAt: new Date().toISOString(),
      };
      setRawError(null);
      onUpdate(merged);
      setShowRawJson(false);
      flashSaved("Re-parsed and updated JSON note");
    } catch (err) {
      setRawError(err instanceof Error ? err.message : "Invalid JSON syntax");
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([note.rawJson], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${note.title.replace(/[^a-z0-9-_]+/gi, "-").toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportMd = () => {
    const md = exportJsonNoteAsMarkdown(note);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${note.title.replace(/[^a-z0-9-_]+/gi, "-").toLowerCase()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const proseSizeClass =
    fontSize === "sm"
      ? "text-xs leading-relaxed"
      : fontSize === "lg"
        ? "text-base leading-relaxed"
        : "text-sm leading-relaxed";

  return (
    <div className="space-y-5">
      {/* Top Reader Toolbar */}
      <div className="sticky top-[68px] z-30 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 bg-white/95 px-4 py-2.5 shadow-xs backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-zinc-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Library
          </button>

          {editingTitle ? (
            <input
              type="text"
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={commitTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitTitle();
                if (e.key === "Escape") {
                  setTitleDraft(note.title);
                  setEditingTitle(false);
                }
              }}
              className="w-56 rounded-lg border border-indigo-400 bg-white px-2.5 py-1 text-sm font-bold text-slate-900 focus:outline-none sm:w-80 dark:bg-slate-950 dark:text-slate-100"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditingTitle(true)}
              className="group flex min-w-0 items-center gap-1.5 rounded-lg px-1.5 py-1 text-left hover:bg-zinc-100 dark:hover:bg-slate-800"
              title="Click to rename note"
            >
              <span className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {note.title}
              </span>
              <Edit3 className="h-3.5 w-3.5 shrink-0 text-slate-400 opacity-0 transition group-hover:opacity-100" />
            </button>
          )}

          <span className="hidden rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-700 md:inline-block dark:bg-indigo-950/60 dark:text-indigo-300">
            {note.detectedSchema}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {savedNotice && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Check className="h-3 w-3" /> {savedNotice}
            </span>
          )}

          {qaCount > 0 && (
            <button
              type="button"
              onClick={() => setRevealAllQa((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {revealAllQa ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {revealAllQa ? "Hide Answers" : `Reveal ${qaCount} Q&As`}
            </button>
          )}

          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800">
            {(["sm", "md", "lg"] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={`rounded-md px-2 py-1 uppercase transition ${
                  fontSize === sz
                    ? "bg-white text-indigo-700 shadow-2xs dark:bg-slate-900 dark:text-indigo-300"
                    : "text-slate-500"
                }`}
              >
                {sz === "sm" ? "A-" : sz === "md" ? "A" : "A+"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setRawDraft(note.rawJson);
              setRawError(null);
              setShowRawJson((v) => !v);
            }}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              showRawJson
                ? "border-indigo-400 bg-indigo-50 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                : "border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            Raw JSON
          </button>

          <button
            type="button"
            onClick={() =>
              onUpdate({
                ...note,
                starred: !note.starred,
                updatedAt: new Date().toISOString(),
              })
            }
            className={`rounded-lg border p-1.5 transition ${
              note.starred
                ? "border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/50"
                : "border-zinc-200 bg-white text-slate-500 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800"
            }`}
            title={note.starred ? "Unstar note" : "Star note"}
          >
            <Star className={`h-4 w-4 ${note.starred ? "fill-current" : ""}`} />
          </button>

          <button
            type="button"
            onClick={handleExportMd}
            title="Export formatted Markdown note"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <FileDown className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            .md
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            title="Download source JSON"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            .json
          </button>
        </div>
      </div>

      {/* Optional Raw JSON Live Editor */}
      {showRawJson && (
        <div className="rounded-2xl border border-indigo-200 bg-white p-4 shadow-xs dark:border-indigo-900/70 dark:bg-slate-900">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                Raw JSON Source Editor
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Edit JSON directly and re-parse into rich formatted study notes.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(rawDraft);
                    setCopiedJson(true);
                    setTimeout(() => setCopiedJson(false), 1500);
                  } catch {
                    // Ignore
                  }
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                {copiedJson ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                {copiedJson ? "Copied" : "Copy JSON"}
              </button>
              <button
                type="button"
                onClick={handleApplyRawJson}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Apply &amp; Re-Parse
              </button>
            </div>
          </div>

          {rawError && (
            <div className="mb-2 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200">
              JSON Parse Error: {rawError}
            </div>
          )}

          <textarea
            rows={12}
            value={rawDraft}
            onChange={(e) => setRawDraft(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs text-slate-800 focus:border-indigo-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          />
        </div>
      )}

      {/* Main Split Reader: Left Section TOC + Right Formatted Study Canvas */}
      <div className={note.detectedSchema === markdownSchema ? "mx-auto max-w-5xl" : "grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]"}>
        {/* Section Outline Rail */}
        <aside className={note.detectedSchema === markdownSchema ? "hidden" : "hidden lg:block"}>
          <div className="sticky top-[132px] rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
            <div className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              <ListTree className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              Sections ({note.sections.length})
            </div>
            <nav aria-label="Note sections" className="space-y-1">
              {note.sections.map((sec, idx) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    document
                      .getElementById(`json-sec-${sec.id}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-700 transition hover:bg-indigo-50/70 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <span className="mt-0.5 font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                    {idx + 1}.
                  </span>
                  <span className="line-clamp-2 font-medium">{sec.title}</span>
                </button>
              ))}
            </nav>

            <div className="mt-4 border-t border-zinc-100 pt-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <div>{totalBlocks} formatted blocks</div>
              <div>Folder: {note.folder}</div>
            </div>
          </div>
        </aside>

        {/* Note Reading Canvas */}
        <article className="space-y-6">
          {/* Header Banner */}
          <header className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-slate-700 dark:bg-slate-900/80">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {unit && (
                <span
                  className="rounded-md px-2 py-0.5 text-[11px] font-semibold text-white"
                  style={{ backgroundColor: unit.accentHex }}
                >
                  {unit.code}: {unit.shortTitle}
                </span>
              )}
              <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {note.folder}
              </span>
              {note.tags.map((t) => (
                <span
                  key={t}
                  className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  #{t}
                </span>
              ))}
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {note.title}
            </h1>
            {note.summary && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                <RichText text={note.summary} />
              </p>
            )}
          </header>

          {/* Sections */}
          {note.detectedSchema === markdownSchema ? <div className={proseSizeClass}><MarkdownStudy key={note.id} note={note}/></div> : note.sections.map((sec, sIdx) => (
            <section
              key={sec.id}
              id={`json-sec-${sec.id}`}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75"
            >
              <h2 className="mb-4 flex items-center gap-2 border-b border-zinc-100 pb-3 text-lg font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 font-mono text-xs font-bold text-white">
                  {sIdx + 1}
                </span>
                {sec.title}
              </h2>

              <div className={`space-y-4 ${proseSizeClass}`}>
                {sec.blocks.map((block, bIdx) => (
                  <RenderBlock
                    key={`${sec.id}-b-${bIdx}`}
                    block={block}
                    qaKey={`${sec.id}-qa-${bIdx}`}
                    qaRevealed={
                      revealAllQa || Boolean(revealedQaKeys[`${sec.id}-qa-${bIdx}`])
                    }
                    onToggleQa={(key) =>
                      setRevealedQaKeys((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                  />
                ))}
              </div>
            </section>
          ))}

          {/* Personal Revision Scratchpad */}
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Personal Revision Takeaways (Markdown &amp; LaTeX)
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPersonalPreview((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  <Sparkles className="h-3 w-3 text-indigo-500" />
                  {personalPreview ? "Edit" : "Preview"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpdate({
                      ...note,
                      personalNotes: personalDraft,
                      updatedAt: new Date().toISOString(),
                    });
                    flashSaved("Takeaways saved");
                  }}
                  className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Save Takeaways
                </button>
              </div>
            </div>

            {personalPreview ? (
              <div className="min-h-[96px] rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-950/60">
                {personalDraft.trim() ? (
                  <RichMarkdown text={personalDraft} />
                ) : (
                  <span className="text-slate-400">No personal notes written yet.</span>
                )}
              </div>
            ) : (
              <textarea
                rows={4}
                value={personalDraft}
                onChange={(e) => setPersonalDraft(e.target.value)}
                placeholder="Write PYQ connections, mnemonics, or equations ($MRS = P_x / P_y$) attached to this JSON note..."
                className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3 text-sm text-slate-900 focus:border-indigo-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
              />
            )}
          </section>
        </article>
      </div>
    </div>
  );
}

function RenderBlock({
  block,
  qaKey,
  qaRevealed,
  onToggleQa,
}: {
  block: JsonNoteBlock;
  qaKey: string;
  qaRevealed: boolean;
  onToggleQa: (key: string) => void;
}) {
  if (block.type === "paragraph") {
    return (
      <p className="text-slate-700 dark:text-slate-200">
        <RichText text={block.content} />
      </p>
    );
  }
  if (block.type === "markdown") {
    return (
      <div className="text-slate-700 dark:text-slate-200">
        <RichMarkdown text={block.content} />
      </div>
    );
  }
  if (block.type === "heading") {
    return block.level === 4 ? (
      <h4 className="pt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
        <RichText text={block.content} />
      </h4>
    ) : (
      <h3 className="pt-2 text-base font-bold text-slate-900 dark:text-slate-100">
        <RichText text={block.content} />
      </h3>
    );
  }
  if (block.type === "definition") {
    return (
      <div className="rounded-xl border-l-4 border-indigo-500 bg-indigo-50/60 px-4 py-3 dark:border-indigo-400 dark:bg-indigo-950/30">
        <div className="text-xs font-bold tracking-wide text-indigo-800 uppercase dark:text-indigo-300">
          Definition · {block.term}
        </div>
        <div className="mt-1 text-slate-800 dark:text-slate-200">
          <RichMarkdown text={block.content} />
        </div>
      </div>
    );
  }
  if (block.type === "intuition") {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/55 px-4 py-3 dark:border-emerald-900/60 dark:bg-emerald-950/25">
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
          <Lightbulb className="h-3.5 w-3.5" />
          {block.title || "Economic Intuition"}
        </div>
        <div className="mt-1 text-slate-700 dark:text-slate-200">
          <RichMarkdown text={block.content} />
        </div>
      </div>
    );
  }
  if (block.type === "formula") {
    return (
      <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-4 py-3 dark:border-slate-700 dark:bg-slate-950/70">
        {block.title && (
          <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Sigma className="h-3.5 w-3.5" />
            {block.title}
          </div>
        )}
        <MathBlock latex={block.latex} />
        {block.explanation && (
          <div className="mt-2 text-xs text-slate-600 dark:text-slate-300">
            <RichMarkdown text={block.explanation} />
          </div>
        )}
        {block.variables && block.variables.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2 border-t border-zinc-200/70 pt-2 text-[11px] dark:border-slate-800">
            {block.variables.map((v, idx) => (
              <span
                key={idx}
                className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <RichText text={`${v.symbol}: ${v.meaning}`} />
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }
  if (block.type === "list") {
    const Tag = block.ordered ? "ol" : "ul";
    return (
      <div className="space-y-1.5">
        {block.title && (
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            <RichText text={block.title} />
          </div>
        )}
        <Tag
          className={`space-y-1.5 pl-5 text-slate-700 dark:text-slate-200 ${
            block.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item, idx) => (
            <li key={idx}>
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      </div>
    );
  }
  if (block.type === "table") {
    return (
      <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-slate-700">
        {block.caption && (
          <div className="border-b border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
            <RichText text={block.caption} />
          </div>
        )}
        <table className="w-full border-collapse text-left text-xs">
          {block.headers.length > 0 && (
            <thead className="bg-zinc-100/80 text-slate-800 dark:bg-slate-800 dark:text-slate-100">
              <tr>
                {block.headers.map((h, i) => (
                  <th
                    key={i}
                    className="border-b border-zinc-200 px-3 py-2 font-bold dark:border-slate-700"
                  >
                    <RichText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody className="divide-y divide-zinc-200/80 dark:divide-slate-800">
            {block.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="bg-white hover:bg-zinc-50/70 dark:bg-slate-900/50 dark:hover:bg-slate-800/40"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-3 py-2 text-slate-700 dark:text-slate-200"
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
  if (block.type === "exam-trap") {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50/75 px-4 py-3 dark:border-amber-800 dark:bg-amber-950/35">
        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
          <AlertTriangle className="h-3.5 w-3.5" />
          Exam Trap: {block.title}
        </div>
        <div className="mt-1 text-slate-800 dark:text-slate-200">
          <RichMarkdown text={block.content} />
        </div>
        {block.pyqHint && (
          <div className="mt-1.5 font-mono text-[11px] font-semibold text-amber-800 dark:text-amber-300">
            {block.pyqHint}
          </div>
        )}
      </div>
    );
  }
  if (block.type === "qa") {
    return (
      <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2 font-semibold text-slate-900 dark:text-slate-100">
            <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <RichText text={block.question} />
          </div>
          <button
            type="button"
            onClick={() => onToggleQa(qaKey)}
            className="shrink-0 rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
          >
            {qaRevealed ? "Hide" : "Show Answer"}
          </button>
        </div>
        {block.hint && !qaRevealed && (
          <div className="mt-2 pl-6 text-xs text-slate-500 italic dark:text-slate-400">
            Hint: <RichText text={block.hint} />
          </div>
        )}
        {qaRevealed && (
          <div className="mt-3 border-t border-zinc-200 pt-2.5 pl-6 text-slate-700 dark:border-slate-800 dark:text-slate-200">
            <RichMarkdown text={block.answer} />
          </div>
        )}
      </div>
    );
  }
  if (block.type === "key-value") {
    return (
      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-slate-700">
        {block.title && (
          <div className="border-b border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {block.title}
          </div>
        )}
        <dl className="divide-y divide-zinc-200/80 dark:divide-slate-800">
          {block.pairs.map((p, idx) => (
            <div
              key={idx}
              className="grid gap-2 bg-white px-3 py-2 text-xs sm:grid-cols-[180px_1fr] dark:bg-slate-900/50"
            >
              <dt className="font-mono font-semibold text-slate-600 dark:text-slate-300">
                {p.key}
              </dt>
              <dd className="text-slate-800 dark:text-slate-100">
                <RichText text={p.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-dashed border-indigo-300 bg-indigo-50/40 px-4 py-3 text-xs text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-200">
      <strong>{block.title}</strong> — {block.caption}
    </div>
  );
}
