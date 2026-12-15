"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BookOpen,
  Check,
  ClipboardPaste,
  Edit3,
  FileDown,
  FileJson,
  FolderOpen,
  Layers,
  Pin,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { JsonNoteReader } from "@/components/jsonNotes/JsonNoteReader";
import { SYLLABUS_UNITS, UNIT_BY_ID } from "@/data/syllabus";
import {
  deleteJsonNote,
  exportJsonNoteAsMarkdown,
  exportJsonNotesBundle,
  loadAllJsonNotes,
  parseImportedJsonNotes,
  SAMPLE_JSON_TEMPLATES,
  upsertJsonNote,
  upsertManyJsonNotes,
} from "@/lib/jsonNotesDb";
import type {
  JsonNoteExamScope,
  JsonNoteRecord,
  JsonNoteUnitId,
} from "@/types/jsonNote";

type SortMode = "last-opened" | "newest" | "title" | "most-sections";

interface EditNoteDraft {
  id: string;
  title: string;
  unitId: JsonNoteUnitId;
  examScope: JsonNoteExamScope;
  folder: string;
  tagsText: string;
}

const DEFAULT_FOLDERS = [
  "COQP10 High-Yield",
  "Flashcard Decks",
  "Formula Sheets",
  "PYQ Takeaways",
  "Imported JSON",
];

function getUnitBadge(unitId: JsonNoteUnitId): { label: string; accentHex: string } {
  if (unitId === "general") {
    return { label: "General / Mixed", accentHex: "#6045db" };
  }
  const u = UNIT_BY_ID[unitId];
  return {
    label: u ? `${u.code}: ${u.shortTitle}` : unitId,
    accentHex: u?.accentHex ?? "#6045db",
  };
}

function getExamBadge(scope: JsonNoteExamScope): string {
  if (scope === "cuet-pg") return "CUET PG · COQP10";
  if (scope === "ugc-net") return "UGC NET";
  if (scope === "cuet-ug") return "CUET UG";
  if (scope === "both") return "PG + NET";
  return "All Exams";
}

function isMarkdownInput(file: File) { return /\.(md|markdown)$/i.test(file.name) || file.type === "text/markdown"; }

function isHybrid(raw:string) {
  const value = JSON.parse(raw);
  return value && !Array.isArray(value) && typeof value === "object" &&
    ("answerIndexBase" in value || ("schemaVersion" in value && "subject" in value && "unit" in value && "references" in value));
}

async function importHybrid(raw:string) {
  const [{parseChapter},{importChapter}] = await Promise.all([import("@/lib/chapters/model"),import("@/lib/chapters/db")]);
  const chapter=parseChapter(raw);
  await importChapter(chapter);
  return "/chapters?chapter="+encodeURIComponent(chapter.id);
}

export function JsonNotesWorkspaceView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [notes, setNotes] = useState<JsonNoteRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [folderFilter, setFolderFilter] = useState<string>("all");
  const [unitFilter, setUnitFilter] = useState<"all" | JsonNoteUnitId>("all");
  const [examFilter, setExamFilter] = useState<"all" | JsonNoteExamScope>("all");
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("last-opened");

  // Drag / Paste Modal / Edit Modal / Notifications
  const [isDragging, setIsDragging] = useState(false);
  const [pasteModalOpen, setPasteModalOpen] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [pasteUnit, setPasteUnit] = useState<JsonNoteUnitId>("macroeconomics");
  const [pasteExam, setPasteExam] = useState<JsonNoteExamScope>("all");
  const [pasteFolder, setPasteFolder] = useState("Imported JSON");
  const [pasteTags, setPasteTags] = useState("");
  const [editDraft, setEditDraft] = useState<EditNoteDraft | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    tone: "success" | "error";
    text: string;
  } | null>(null);

  const showNotice = useCallback((tone: "success" | "error", text: string) => {
    setNotice({ tone, text });
  }, []);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(t);
  }, [notice]);

  useEffect(() => {
    let active = true;
    loadAllJsonNotes().then((list) => {
      if (!active) return;
      setNotes(list);
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const openNoteById = useCallback(
    (id: string, sourceList?: JsonNoteRecord[]) => {
      const list = sourceList ?? notes;
      const target = list.find((n) => n.id === id);
      if (!target) return;
      const bumped = { ...target, lastOpenedAt: new Date().toISOString() };
      setNotes((prev) => prev.map((n) => (n.id === id ? bumped : n)));
      upsertJsonNote(bumped);
      setActiveNoteId(id);
      router.replace(`/json-notes?note=${encodeURIComponent(id)}`, { scroll: false });
    },
    [notes, router]
  );

  useEffect(() => {
    if (!hydrated) return;
    const param = searchParams.get("note");
    if (param && param !== activeNoteId) {
      openNoteById(param, notes);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const handleBackToLibrary = useCallback(() => {
    setActiveNoteId(null);
    router.replace("/json-notes", { scroll: false });
  }, [router]);

  const handleUpdateNote = useCallback((nextNote: JsonNoteRecord) => {
    setNotes((prev) => prev.map((n) => (n.id === nextNote.id ? nextNote : n)));
    upsertJsonNote(nextNote);
  }, []);

  // Ingest one or multiple .json files
  const ingestJsonFiles = useCallback(
    async (files: FileList | File[]) => {
      const supportedFiles = Array.from(files).filter(
        (f) => isMarkdownInput(f) || f.type === "application/json" || f.name.toLowerCase().endsWith(".json")
      );
      if (supportedFiles.length === 0) {
        showNotice("error", "Choose a .json, .md or .markdown file.");
        return;
      }

      const imported: JsonNoteRecord[] = [];
      let failed = 0;
      let hybridUrl = "";
      let hybridCount = 0;
      let reason = "";
      const schemas = new Set<string>();

      for (const file of supportedFiles) {
        try {
          const text = await file.text();
          if (isMarkdownInput(file)) {
            const { importMarkdown } = await import("@/lib/markdownNotes");
            const note = await importMarkdown(text, file.name);
            const existing = notes.find(n => n.id === note.id);
            imported.push(existing ?? note);
            schemas.add("Markdown");
            continue;
          }
          if (isHybrid(text)) { hybridUrl = await importHybrid(text); hybridCount++; continue; }
          const res = parseImportedJsonNotes(text, {
            fileName: file.name,
            unitId: "general",
            examScope: "all",
            folder: "Imported JSON",
          });
          schemas.add(res.detectedSchema);
          imported.push(...res.notes);
        } catch (error) {
          reason=error instanceof Error ? error.message : "Invalid file";
          failed++;
        }
      }

      if (hybridCount && !imported.length) {
        if (failed) showNotice("error", hybridCount+" chapter(s) imported. "+reason);
        else router.push(hybridUrl);
        return;
      }
      if (imported.length === 0) {
        showNotice(
          "error",
          reason || "Could not parse valid JSON notes from the selected file(s)."
        );
        return;
      }

      // Deduplicate/replace existing records by ID cleanly
      const existingMap = new Map(notes.map((n) => [n.id, n]));
      for (const item of imported) {
        existingMap.set(item.id, item);
      }
      const nextList = Array.from(existingMap.values());
      if (!await upsertManyJsonNotes(imported)) { showNotice("error", "Could not save notes. Check available storage and try again."); return; }
      setNotes(nextList);

      showNotice(
        "success",
        `Imported ${imported.length} note${imported.length === 1 ? "" : "s"} (${Array.from(schemas).join(", ")})${
          failed > 0 ? ` · ${failed} invalid file(s) skipped` : ""
        }.`
      );

      if(hybridCount) showNotice("success", imported.length+" note(s) saved and "+hybridCount+" chapter(s) added to Chapter library."+ (failed?" "+reason:""));
      if (imported.length === 1 && !hybridCount && !failed) {
        openNoteById(imported[0].id, nextList);
      }
    },
    [notes, openNoteById, showNotice, router]
  );

  // Live preview of pasted JSON before importing
  const pastePreview = useMemo(() => {
    if (!pasteText.trim()) return null;
    try {
      if(isHybrid(pasteText)) return {ok:true as const, hybrid:true as const};
      const res = parseImportedJsonNotes(pasteText, {
        fileName: "pasted-notes.json",
        unitId: pasteUnit,
        examScope: pasteExam,
        folder: pasteFolder.trim() || "Imported JSON",
        tags: pasteTags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });
      return { ok: true as const, res };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : "Invalid JSON",
      };
    }
  }, [pasteText, pasteUnit, pasteExam, pasteFolder, pasteTags]);

  const handleConfirmPasteImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pastePreview?.ok) return;
    if(pastePreview.hybrid) {
      try { router.push(await importHybrid(pasteText)); }
      catch(error){showNotice("error",error instanceof Error ? error.message : "Chapter import failed");setPasteModalOpen(false);}
      return;
    }
    const imported = pastePreview.res.notes;
    const map = new Map(notes.map((n) => [n.id, n]));
    for (const item of imported) {
      map.set(item.id, item);
    }
    const nextList = Array.from(map.values());
    await upsertManyJsonNotes(imported);
    setNotes(nextList);
    setPasteModalOpen(false);
    setPasteText("");
    showNotice(
      "success",
      `Saved ${imported.length} note${imported.length === 1 ? "" : "s"} (${pastePreview.res.detectedSchema}).`
    );
    if (imported.length === 1) {
      openNoteById(imported[0].id, nextList);
    }
  };

  const handleLoadSamplePack = async () => {
    const res1 = parseImportedJsonNotes(SAMPLE_JSON_TEMPLATES.richStructured, {
      fileName: "islm-mundell-fleming.json",
    });
    const res2 = parseImportedJsonNotes(SAMPLE_JSON_TEMPLATES.flashcards, {
      fileName: "micro-flashcards.json",
    });
    const samples = [...res1.notes, ...res2.notes];
    const map = new Map(notes.map((n) => [n.id, n]));
    for (const s of samples) map.set(s.id, s);
    const nextList = Array.from(map.values());
    await upsertManyJsonNotes(samples);
    setNotes(nextList);
    showNotice(
      "success",
      "Loaded 2 sample JSON notes (Structured IS-LM Notes + Micro Q&A Deck)."
    );
  };

  const handleDeleteNote = async (id: string) => {
    await deleteJsonNote(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
    setConfirmDeleteId(null);
    showNotice("success", "Deleted JSON note.");
  };

  const handleSaveEditedDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDraft) return;
    const target = notes.find((n) => n.id === editDraft.id);
    if (!target) return;
    handleUpdateNote({
      ...target,
      title: editDraft.title.trim() || target.title,
      unitId: editDraft.unitId,
      examScope: editDraft.examScope,
      folder: editDraft.folder.trim() || "Imported JSON",
      tags: editDraft.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 18),
      updatedAt: new Date().toISOString(),
    });
    setEditDraft(null);
    showNotice("success", "Updated JSON note details.");
  };

  const folders = useMemo(() => {
    const set = new Set<string>();
    for (const n of notes) {
      if (n.folder) set.add(n.folder);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [notes]);

  const stats = useMemo(() => {
    const totalSections = notes.reduce((s, n) => s + n.sections.length, 0);
    const totalBlocks = notes.reduce(
      (s, n) => s + n.sections.reduce((bs, sec) => bs + sec.blocks.length, 0),
      0
    );
    const starredCount = notes.filter((n) => n.starred).length;
    return { totalSections, totalBlocks, starredCount };
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const out = notes.filter((n) => {
      if (folderFilter !== "all" && n.folder !== folderFilter) return false;
      if (unitFilter !== "all" && n.unitId !== unitFilter) return false;
      if (examFilter !== "all" && n.examScope !== examFilter) return false;
      if (onlyStarred && !n.starred) return false;
      if (q) {
        const hay = [
          n.title,
          n.summary ?? "",
          n.folder,
          n.tags.join(" "),
          n.personalNotes,
          n.sections.map((s) => `${s.title} ${JSON.stringify(s.blocks)}`).join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    out.sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      if (sortMode === "title") return a.title.localeCompare(b.title);
      if (sortMode === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortMode === "most-sections") {
        return b.sections.length - a.sections.length;
      }
      return new Date(b.lastOpenedAt).getTime() - new Date(a.lastOpenedAt).getTime();
    });

    return out;
  }, [notes, searchQuery, folderFilter, unitFilter, examFilter, onlyStarred, sortMode]);

  const activeNote = useMemo(
    () => (activeNoteId ? notes.find((n) => n.id === activeNoteId) ?? null : null),
    [activeNoteId, notes]
  );

  // ==================== READER VIEW ====================
  if (activeNote) {
    return (
      <div className="ap-arena">
        <JsonNoteReader
          note={activeNote}
          onUpdate={handleUpdateNote}
          onBack={handleBackToLibrary}
        />
      </div>
    );
  }

  // ==================== LIBRARY VIEW ====================
  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setIsDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files?.length) {
          ingestJsonFiles(e.dataTransfer.files);
        }
      }}
      className="ap-arena space-y-6"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown,text/markdown,application/json,.json" aria-label="Import JSON or Markdown files"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            ingestJsonFiles(e.target.files);
            e.target.value = "";
          }
        }}
      />

      {isDragging && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/35 backdrop-blur-xs">
          <div className="rounded-3xl border-2 border-dashed border-indigo-400 bg-white/95 px-10 py-8 text-center shadow-2xl dark:bg-slate-900/95">
            <FileJson className="mx-auto h-10 w-10 text-indigo-600 dark:text-indigo-400" />
            <p className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
              Drop JSON or Markdown notes here
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Supports structured economics notes, Q&amp;A Flashcard Decks, Markdown JSON, or
              custom structured JSON
            </p>
          </div>
        </div>
      )}

      {notice && (
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-xs ${
            notice.tone === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
              : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
          }`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="rounded p-1 hover:bg-black/5"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Hero Banner */}
      <section className="exam-hero">
        <div className="exam-code">
          <span></span>
          JSON NOTES IMPORTER · STRUCTURED REVISION BANK
        </div>
        <h1>JSON Notes Studio</h1>
        <p className="max-w-3xl">
          Import Markdown study notes (.md or .markdown), JSON study packs, flashcards or formula decks.
          Auto-detects EconPrep sections, Markdown/KaTeX equations, tables, Q&amp;As, and
          custom schemas. Hybrid chapters open in the browser’s Chapter library. Other notes use the existing JSON notes folder.
        </p>

        <div className="hero-actions flex-wrap">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="ap-btn primary"
          >
            <Upload />
            Import JSON or Markdown
          </button>

          <button
            type="button"
            onClick={() => setPasteModalOpen(true)}
            className="ap-btn"
          >
            <ClipboardPaste />
            Paste JSON
          </button>

          <a className="ap-btn" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/chapters`}>Chapter library</a>
          <button
            type="button"
            onClick={handleLoadSamplePack}
            className="ap-btn"
          >
            <Sparkles />
            Load Sample JSON Notes
          </button>

          {notes.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const json = exportJsonNotesBundle(notes);
                const blob = new Blob([json], {
                  type: "application/json;charset=utf-8",
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `arthaprep-json-notes-${new Date().toISOString().slice(0, 10)}.json`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="ap-btn"
            >
              <FileDown />
              Export All (.json)
            </button>
          )}
        </div>

        <div className="exam-metrics">
          <div className="rounded-xl border border-black/5 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-900/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Imported Notes
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
              {hydrated ? notes.length : 0}
            </div>
          </div>
          <div className="rounded-xl border border-black/5 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-900/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Total Sections
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300">
              {hydrated ? stats.totalSections : 0}
            </div>
          </div>
          <div className="rounded-xl border border-black/5 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-900/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Formatted Blocks
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
              {hydrated ? stats.totalBlocks : 0}
            </div>
          </div>
          <div className="rounded-xl border border-black/5 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-900/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Starred Notes
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-amber-600 dark:text-amber-400">
              {hydrated ? stats.starredCount : 0}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs sm:p-5 dark:border-slate-700 dark:bg-slate-900/75">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="relative md:col-span-2 lg:col-span-2">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search JSON notes, formulas, Q&As, or tags..."
              className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] py-2 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter by Unit"
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value as "all" | JsonNoteUnitId)}
            className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-700 focus:border-indigo-400 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200"
          >
            <option value="all">All Units</option>
            {SYLLABUS_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.code}: {u.shortTitle}
              </option>
            ))}
            <option value="general">General / Mixed</option>
          </select>

          <select
            aria-label="Filter by Target Exam"
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value as "all" | JsonNoteExamScope)}
            className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-700 focus:border-indigo-400 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200"
          >
            <option value="all">All Exams</option>
            <option value="cuet-pg">CUET PG · COQP10</option>
            <option value="ugc-net">UGC NET</option>
            <option value="cuet-ug">CUET UG</option>
            <option value="both">PG + NET</option>
          </select>

          <select
            aria-label="Sort JSON notes"
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-700 focus:border-indigo-400 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200"
          >
            <option value="last-opened">Sort: Recently Opened</option>
            <option value="newest">Sort: Newly Imported</option>
            <option value="most-sections">Sort: Most Sections</option>
            <option value="title">Sort: Title (A–Z)</option>
          </select>

          <button
            type="button"
            onClick={() => setOnlyStarred((v) => !v)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              onlyStarred
                ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                : "border-zinc-200 bg-[#FAFAFA] text-slate-700 hover:bg-zinc-100 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200"
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${onlyStarred ? "fill-current" : ""}`} />
            Starred Only
          </button>
        </div>

        {folders.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-3 dark:border-slate-800">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              <FolderOpen className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              Folders:
            </span>
            <button
              type="button"
              onClick={() => setFolderFilter("all")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                folderFilter === "all"
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-100 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              All ({notes.length})
            </button>
            {folders.map((folder) => (
              <button
                key={folder}
                type="button"
                onClick={() => setFolderFilter(folder)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  folderFilter === folder
                    ? "bg-indigo-600 text-white"
                    : "bg-zinc-100 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {folder}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Library Grid or Empty State */}
      {hydrated && notes.length === 0 ? (
        <section className="rounded-2xl border-2 border-dashed border-zinc-300 bg-white/85 p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
            <FileJson className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">
            Import your first study notes
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-slate-500 dark:text-slate-400">
            Drop a Markdown or JSON file, paste raw JSON from ChatGPT/Gemini, or
            load our sample COQP10 IS-LM &amp; Micro Flashcards JSON pack to preview rich
            KaTeX formulas, tables, definitions, and interactive Q&amp;As.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="ap-btn primary"
            >
              <Upload /> Choose notes files
            </button>
            <button
              type="button"
              onClick={() => setPasteModalOpen(true)}
              className="ap-btn"
            >
              <ClipboardPaste /> Paste JSON
            </button>
            <button
              type="button"
              onClick={handleLoadSamplePack}
              className="ap-btn"
            >
              <Sparkles /> Load Sample JSON Pack
            </button>
          </div>
        </section>
      ) : (
        <section>
          {filteredNotes.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-400">
              No imported JSON notes match the current filters.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredNotes.map((item) => {
                const unitBadge = getUnitBadge(item.unitId);
                const blockCount = item.sections.reduce(
                  (s, sec) => s + sec.blocks.length,
                  0
                );

                return (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xs transition hover:border-indigo-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-indigo-700"
                  >
                    <div
                      className="h-1.5 w-full"
                      style={{ backgroundColor: unitBadge.accentHex }}
                    />
                    <div className="flex flex-1 flex-col p-4">
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="rounded-md px-2 py-0.5 text-[10px] font-semibold text-white"
                            style={{ backgroundColor: unitBadge.accentHex }}
                          >
                            {unitBadge.label}
                          </span>
                          <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {item.folder}
                          </span>
                          <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                            {getExamBadge(item.examScope)}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateNote({
                                ...item,
                                pinned: !item.pinned,
                                updatedAt: new Date().toISOString(),
                              })
                            }
                            title={item.pinned ? "Unpin note" : "Pin to top"}
                            className={`rounded-lg p-1.5 transition ${
                              item.pinned
                                ? "bg-indigo-600 text-white"
                                : "text-slate-400 hover:bg-zinc-100 hover:text-slate-700 dark:hover:bg-slate-800"
                            }`}
                          >
                            <Pin className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateNote({
                                ...item,
                                starred: !item.starred,
                                updatedAt: new Date().toISOString(),
                              })
                            }
                            title={item.starred ? "Remove star" : "Star note"}
                            className={`rounded-lg p-1.5 transition ${
                              item.starred
                                ? "bg-amber-500 text-white"
                                : "text-slate-400 hover:bg-zinc-100 hover:text-amber-500 dark:hover:bg-slate-800"
                            }`}
                          >
                            <Star className={`h-3.5 w-3.5 ${item.starred ? "fill-current" : ""}`} />
                          </button>
                        </div>
                      </div>

                      <h3
                        onClick={() => openNoteById(item.id)}
                        className="line-clamp-2 cursor-pointer text-base font-bold text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
                      >
                        {item.title}
                      </h3>

                      {item.summary && (
                        <p className="mt-1.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                          {item.summary}
                        </p>
                      )}

                      {item.tags.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {item.tags.slice(0, 5).map((t) => (
                            <span
                              key={t}
                              className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-auto flex items-center justify-between pt-3 text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1 font-mono">
                          <Layers className="h-3 w-3 text-indigo-500" />
                          {item.sections.length} sections · {blockCount} blocks
                        </span>
                        <span className="font-mono text-[10px]">
                          {item.detectedSchema}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2 border-t border-zinc-100 pt-3 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => openNoteById(item.id)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Read Note
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setEditDraft({
                              id: item.id,
                              title: item.title,
                              unitId: item.unitId,
                              examScope: item.examScope,
                              folder: item.folder,
                              tagsText: item.tags.join(", "),
                            })
                          }
                          title="Edit note details"
                          className="rounded-xl border border-zinc-200 p-2 text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const md = exportJsonNoteAsMarkdown(item);
                            const blob = new Blob([md], {
                              type: "text/markdown;charset=utf-8",
                            });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `${item.title.replace(/[^a-z0-9-_]+/gi, "-").toLowerCase()}.md`;
                            a.click();
                            URL.revokeObjectURL(url);
                          }}
                          title="Export as Markdown (.md)"
                          className="rounded-xl border border-zinc-200 p-2 text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          <FileDown className="h-3.5 w-3.5" />
                        </button>

                        {confirmDeleteId === item.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteNote(item.id)}
                              className="rounded-lg bg-rose-600 px-2 py-1.5 text-[10px] font-bold text-white hover:bg-rose-700"
                            >
                              Delete?
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-lg border border-zinc-200 px-1.5 py-1.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            title="Delete note"
                            className="rounded-xl border border-zinc-200 p-2 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-rose-900 dark:hover:bg-rose-950/50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* ==================== PASTE JSON MODAL ==================== */}
      {pasteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleConfirmPasteImport}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 dark:border-slate-800">
              <div>
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
                  <ClipboardPaste className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  Paste &amp; Import JSON Notes
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Auto-detects Structured Notes, EconPrep TopicSection[], Flashcards/Q&amp;As,
                  Markdown JSON, or generic JSON objects.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPasteModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="thin-scrollbar flex-1 space-y-3 overflow-y-auto p-5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  Templates:
                </span>
                <button
                  type="button"
                  onClick={() => setPasteText(SAMPLE_JSON_TEMPLATES.richStructured)}
                  className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  IS-LM Structured JSON
                </button>
                <button
                  type="button"
                  onClick={() => setPasteText(SAMPLE_JSON_TEMPLATES.flashcards)}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-semibold text-slate-700 hover:bg-zinc-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Flashcards / Q&amp;A JSON
                </button>
              </div>

              <textarea
                rows={10}
                required
                value={pasteText}
                onChange={(e) => setPasteText(e.target.value)}
                placeholder='{ "title": "Consumer Duality Notes", "sections": [...] }'
                className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3 font-mono text-xs text-slate-900 focus:border-indigo-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />

              {pastePreview && (
                <div
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                    pastePreview.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                      : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
                  }`}
                >
                  {pastePreview.ok
                    ? pastePreview.hybrid ? "Hybrid economics chapter · Validate and import" : `Valid ${pastePreview.res.detectedSchema} · Ready to import ${pastePreview.res.notes.length} note(s)`
                    : `Syntax Error: ${pastePreview.error}`}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Default Unit (if omitted in JSON)
                  </label>
                  <select
                    value={pasteUnit}
                    onChange={(e) => setPasteUnit(e.target.value as JsonNoteUnitId)}
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {SYLLABUS_UNITS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.code}: {u.shortTitle}
                      </option>
                    ))}
                    <option value="general">General / Mixed</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Default Exam Scope
                  </label>
                  <select
                    value={pasteExam}
                    onChange={(e) => setPasteExam(e.target.value as JsonNoteExamScope)}
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="all">All Exams</option>
                    <option value="cuet-pg">CUET PG · COQP10</option>
                    <option value="ugc-net">UGC NET</option>
                    <option value="cuet-ug">CUET UG</option>
                    <option value="both">PG + NET</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Default Folder
                  </label>
                  <input
                    type="text"
                    list="json-folder-suggestions"
                    value={pasteFolder}
                    onChange={(e) => setPasteFolder(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <datalist id="json-folder-suggestions">
                    {Array.from(new Set([...DEFAULT_FOLDERS, ...folders])).map((f) => (
                      <option key={f} value={f} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Extra Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={pasteTags}
                    onChange={(e) => setPasteTags(e.target.value)}
                    placeholder="e.g. revision, coqp10"
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-zinc-200 px-5 py-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setPasteModalOpen(false)}
                className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!pastePreview?.ok}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-45"
              >
                <Check className="h-3.5 w-3.5" />
                Save &amp; Import
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== EDIT METADATA MODAL ==================== */}
      {editDraft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSaveEditedDetails}
            className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Edit JSON Note Details
              </h2>
              <button
                type="button"
                onClick={() => setEditDraft(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={editDraft.title}
                  onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                  className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Unit
                  </label>
                  <select
                    value={editDraft.unitId}
                    onChange={(e) =>
                      setEditDraft({
                        ...editDraft,
                        unitId: e.target.value as JsonNoteUnitId,
                      })
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {SYLLABUS_UNITS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.code}: {u.shortTitle}
                      </option>
                    ))}
                    <option value="general">General / Mixed</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Exam Scope
                  </label>
                  <select
                    value={editDraft.examScope}
                    onChange={(e) =>
                      setEditDraft({
                        ...editDraft,
                        examScope: e.target.value as JsonNoteExamScope,
                      })
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="all">All Exams</option>
                    <option value="cuet-pg">CUET PG · COQP10</option>
                    <option value="ugc-net">UGC NET</option>
                    <option value="cuet-ug">CUET UG</option>
                    <option value="both">PG + NET</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Folder
                </label>
                <input
                  type="text"
                  list="json-folder-suggestions"
                  value={editDraft.folder}
                  onChange={(e) => setEditDraft({ ...editDraft, folder: e.target.value })}
                  className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Tags
                </label>
                <input
                  type="text"
                  value={editDraft.tagsText}
                  onChange={(e) =>
                    setEditDraft({ ...editDraft, tagsText: e.target.value })
                  }
                  className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t border-zinc-200 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setEditDraft(null)}
                className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
