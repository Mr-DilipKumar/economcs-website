"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Edit3,
  Eye,
  FileJson,
  ImagePlus,
  Images,
  Maximize2,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { BuiltinInfographicArt } from "@/components/infographics/BuiltinInfographicArt";
import { RichMarkdown } from "@/components/math/RichMarkdown";
import { BUILTIN_INFOGRAPHICS } from "@/data/builtinInfographics";
import { SYLLABUS_UNITS, UNIT_BY_ID } from "@/data/syllabus";
import {
  deleteUserInfographic,
  exportInfographicsBackupJson,
  loadAllUserInfographics,
  loadStarredBuiltinIds,
  parseInfographicsBackupJson,
  readImageFileAsDataUrl,
  saveStarredBuiltinIds,
  upsertUserInfographic,
} from "@/lib/infographicsDb";
import type {
  InfographicExamScope,
  InfographicItem,
  InfographicUnitId,
} from "@/types/infographic";

type CollectionFilter = "all" | "mine" | "builtin" | "starred";
type ZoomLevel = "fit" | 100 | 150 | 200;

interface ComposerDraft {
  editingId: string | null;
  title: string;
  unitId: InfographicUnitId;
  examScope: InfographicExamScope;
  tagsText: string;
  notes: string;
  imageDataUrl: string;
  sourceLabel: string;
  starred: boolean;
  createdAt?: string;
}

const EMPTY_DRAFT: ComposerDraft = {
  editingId: null,
  title: "",
  unitId: "macroeconomics",
  examScope: "both",
  tagsText: "",
  notes: "",
  imageDataUrl: "",
  sourceLabel: "",
  starred: false,
};

function cleanFilenameToTitle(name: string): string {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getExamBadgeLabel(scope: InfographicExamScope): string {
  if (scope === "cuet-pg") return "CUET PG · COQP10";
  if (scope === "ugc-net") return "UGC NET";
  return "CUET PG + UGC NET";
}

function getUnitMeta(unitId: InfographicUnitId): {
  label: string;
  accentHex: string;
} {
  if (unitId === "general") {
    return { label: "General / Mixed", accentHex: "#7c3aed" };
  }
  const u = UNIT_BY_ID[unitId];
  return {
    label: u ? `${u.code}: ${u.shortTitle}` : unitId,
    accentHex: u?.accentHex ?? "#7c3aed",
  };
}

export function InfographicsView() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const modalFileInputRef = useRef<HTMLInputElement>(null);
  const backupInputRef = useRef<HTMLInputElement>(null);

  const [userItems, setUserItems] = useState<InfographicItem[]>([]);
  const [starredBuiltinIds, setStarredBuiltinIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [collectionFilter, setCollectionFilter] = useState<CollectionFilter>("all");
  const [unitFilter, setUnitFilter] = useState<"all" | InfographicUnitId>("all");
  const [examFilter, setExamFilter] = useState<"all" | InfographicExamScope>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDraggingPage, setIsDraggingPage] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{
    tone: "success" | "error";
    text: string;
  } | null>(null);

  // Composer Modal state
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState<ComposerDraft>(EMPTY_DRAFT);
  const [notesPreviewMode, setNotesPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fullscreen Lightbox Reader state
  const [readerItemId, setReaderItemId] = useState<string | null>(null);
  const [readerZoom, setReaderZoom] = useState<ZoomLevel>("fit");
  const [readerDarkCanvas, setReaderDarkCanvas] = useState(true);

  // Two-step inline delete confirmation ID
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([loadAllUserInfographics(), Promise.resolve(loadStarredBuiltinIds())]).then(
      ([loadedItems, loadedStars]) => {
        if (!active) return;
        setUserItems(loadedItems);
        setStarredBuiltinIds(loadedStars);
        setHydrated(true);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  const flashNotice = useCallback((tone: "success" | "error", text: string) => {
    setStatusNotice({ tone, text });
  }, []);

  useEffect(() => {
    if (!statusNotice) return;
    const t = setTimeout(() => setStatusNotice(null), 4500);
    return () => clearTimeout(t);
  }, [statusNotice]);

  // Combined list (user uploads first, then built-in high-yield diagrams)
  const allItems = useMemo<InfographicItem[]>(() => {
    const builtins = BUILTIN_INFOGRAPHICS.map((item) => ({
      ...item,
      starred: starredBuiltinIds.includes(item.id),
    }));
    return [...userItems, ...builtins];
  }, [userItems, starredBuiltinIds]);

  const stats = useMemo(() => {
    const starredCount = allItems.filter((i) => i.starred).length;
    const unitSet = new Set(allItems.map((i) => i.unitId));
    return {
      userCount: userItems.length,
      builtinCount: BUILTIN_INFOGRAPHICS.length,
      starredCount,
      unitsCovered: unitSet.size,
    };
  }, [allItems, userItems.length]);

  const filteredItems = useMemo(() => {
    const terms = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return allItems.filter((item) => {
      if (collectionFilter === "mine" && item.kind === "builtin") return false;
      if (collectionFilter === "builtin" && item.kind !== "builtin") return false;
      if (collectionFilter === "starred" && !item.starred) return false;
      if (unitFilter !== "all" && item.unitId !== unitFilter) return false;
      if (
        examFilter !== "all" &&
        item.examScope !== "both" &&
        item.examScope !== examFilter
      ) {
        return false;
      }
      if (terms.length > 0) {
        const hay = `${item.title} ${item.notes} ${item.tags.join(" ")} ${item.sourceLabel ?? ""} ${getUnitMeta(item.unitId).label}`.toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }, [allItems, collectionFilter, unitFilter, examFilter, searchQuery]);

  const activeReaderIndex = useMemo(() => {
    if (!readerItemId) return -1;
    return filteredItems.findIndex((i) => i.id === readerItemId);
  }, [filteredItems, readerItemId]);

  const activeReaderItem = useMemo(() => {
    if (!readerItemId) return null;
    return (
      allItems.find((i) => i.id === readerItemId) ??
      null
    );
  }, [allItems, readerItemId]);

  const openNewComposer = (presetImageUrl = "", presetTitle = "") => {
    setDraft({
      ...EMPTY_DRAFT,
      imageDataUrl: presetImageUrl,
      title: presetTitle,
    });
    setNotesPreviewMode(false);
    setComposerOpen(true);
  };

  const openEditComposer = (item: InfographicItem) => {
    if (item.kind === "builtin") {
      // Duplicate built-in note sheet as customizable user item
      setDraft({
        editingId: null,
        title: `${item.title} (Custom Notes)`,
        unitId: item.unitId,
        examScope: item.examScope,
        tagsText: item.tags.join(", "),
        notes: item.notes,
        imageDataUrl: "",
        sourceLabel: item.sourceLabel ?? "",
        starred: item.starred,
      });
    } else {
      setDraft({
        editingId: item.id,
        title: item.title,
        unitId: item.unitId,
        examScope: item.examScope,
        tagsText: item.tags.join(", "),
        notes: item.notes,
        imageDataUrl: item.imageDataUrl ?? "",
        sourceLabel: item.sourceLabel ?? "",
        starred: item.starred,
        createdAt: item.createdAt,
      });
    }
    setNotesPreviewMode(false);
    setComposerOpen(true);
  };

  const handleFilesSelected = useCallback(
    async (files: FileList | File[]) => {
      const imageFiles = Array.from(files).filter((f) =>
        f.type.startsWith("image/")
      );
      if (imageFiles.length === 0) {
        flashNotice("error", "Please select PNG, JPG, WebP, or SVG image files.");
        return;
      }

      if (imageFiles.length === 1 && !composerOpen) {
        try {
          const dataUrl = await readImageFileAsDataUrl(imageFiles[0]);
          openNewComposer(dataUrl, cleanFilenameToTitle(imageFiles[0].name));
        } catch {
          flashNotice("error", "Could not load selected image.");
        }
        return;
      }

      if (composerOpen && imageFiles.length === 1) {
        try {
          const dataUrl = await readImageFileAsDataUrl(imageFiles[0]);
          setDraft((prev) => ({
            ...prev,
            imageDataUrl: dataUrl,
            title: prev.title || cleanFilenameToTitle(imageFiles[0].name),
          }));
        } catch {
          flashNotice("error", "Could not load selected image.");
        }
        return;
      }

      // Multi-image batch import
      const now = new Date().toISOString();
      const created: InfographicItem[] = [];
      for (const file of imageFiles) {
        try {
          const dataUrl = await readImageFileAsDataUrl(file);
          const item: InfographicItem = {
            id: `inf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            kind: "image",
            title: cleanFilenameToTitle(file.name) || "Uploaded Infographic",
            unitId: unitFilter === "all" ? "general" : unitFilter,
            examScope: examFilter === "all" ? "both" : examFilter,
            tags: ["Uploaded"],
            notes: "",
            imageDataUrl: dataUrl,
            sourceLabel: "Personal Upload",
            starred: false,
            createdAt: now,
            updatedAt: now,
          };
          await upsertUserInfographic(item);
          created.push(item);
        } catch {
          // Skip unreadable file cleanly
        }
      }

      if (created.length > 0) {
        setUserItems((prev) => [...created, ...prev]);
        setCollectionFilter("mine");
        flashNotice(
          "success",
          `Added ${created.length} infographic${created.length === 1 ? "" : "s"} to your personal library.`
        );
      }
    },
    [composerOpen, examFilter, flashNotice, unitFilter]
  );

  // Global Ctrl+V clipboard image paste support on /infographics
  useEffect(() => {
    const onPaste = async (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const imageFiles: File[] = [];
      for (const item of Array.from(items)) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) imageFiles.push(file);
        }
      }
      if (imageFiles.length === 0) return;

      // Skip hijack if user is typing text unless pasting directly into composer
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (!composerOpen && (activeTag === "input" || activeTag === "textarea")) {
        return;
      }

      e.preventDefault();
      try {
        const dataUrl = await readImageFileAsDataUrl(imageFiles[0]);
        if (composerOpen) {
          setDraft((prev) => ({
            ...prev,
            imageDataUrl: dataUrl,
          }));
          flashNotice("success", "Pasted image from clipboard into composer.");
        } else {
          openNewComposer(dataUrl, "Pasted Study Infographic");
        }
      } catch {
        flashNotice("error", "Could not read pasted clipboard image.");
      }
    };

    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [composerOpen, flashNotice]);

  // Keyboard navigation in Reader modal
  useEffect(() => {
    if (!readerItemId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setReaderItemId(null);
      } else if (e.key === "ArrowLeft" && activeReaderIndex > 0) {
        setReaderItemId(filteredItems[activeReaderIndex - 1].id);
        setReaderZoom("fit");
      } else if (
        e.key === "ArrowRight" &&
        activeReaderIndex >= 0 &&
        activeReaderIndex < filteredItems.length - 1
      ) {
        setReaderItemId(filteredItems[activeReaderIndex + 1].id);
        setReaderZoom("fit");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeReaderIndex, filteredItems, readerItemId]);

  const handleSaveComposer = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = draft.title.trim();
    if (!trimmedTitle) {
      flashNotice("error", "Please enter a title for this infographic or note board.");
      return;
    }
    if (!draft.imageDataUrl && !draft.notes.trim()) {
      flashNotice("error", "Add either an infographic image or Markdown/LaTeX study notes.");
      return;
    }

    setSaving(true);
    const now = new Date().toISOString();
    const tags = draft.tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 12);

    const item: InfographicItem = {
      id:
        draft.editingId ??
        `inf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      kind: draft.imageDataUrl ? "image" : "note-board",
      title: trimmedTitle,
      unitId: draft.unitId,
      examScope: draft.examScope,
      tags,
      notes: draft.notes,
      imageDataUrl: draft.imageDataUrl || undefined,
      sourceLabel: draft.sourceLabel.trim() || undefined,
      starred: draft.starred,
      createdAt: draft.createdAt ?? now,
      updatedAt: now,
    };

    const ok = await upsertUserInfographic(item);
    setSaving(false);

    if (!ok) {
      flashNotice("error", "Failed to store infographic locally in browser storage.");
      return;
    }

    setUserItems((prev) => {
      const without = prev.filter((x) => x.id !== item.id);
      return [item, ...without];
    });
    setComposerOpen(false);
    setDraft(EMPTY_DRAFT);
    flashNotice(
      "success",
      draft.editingId ? "Updated infographic notes cleanly." : "Saved infographic to local vault."
    );
  };

  const handleToggleStar = async (item: InfographicItem) => {
    if (item.kind === "builtin") {
      const next = starredBuiltinIds.includes(item.id)
        ? starredBuiltinIds.filter((id) => id !== item.id)
        : [...starredBuiltinIds, item.id];
      setStarredBuiltinIds(next);
      saveStarredBuiltinIds(next);
      return;
    }
    const updated: InfographicItem = {
      ...item,
      starred: !item.starred,
      updatedAt: new Date().toISOString(),
    };
    await upsertUserInfographic(updated);
    setUserItems((prev) => prev.map((x) => (x.id === item.id ? updated : x)));
  };

  const handleDeleteItem = async (id: string) => {
    await deleteUserInfographic(id);
    setUserItems((prev) => prev.filter((x) => x.id !== id));
    if (readerItemId === id) {
      setReaderItemId(null);
    }
    setConfirmDeleteId(null);
    flashNotice("success", "Removed infographic from your local vault.");
  };

  const handleExportBackup = () => {
    const json = exportInfographicsBackupJson(userItems);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `arthaprep-infographics-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice("success", `Exported ${userItems.length} personal infographics as JSON backup.`);
  };

  const handleImportBackup = async (file: File) => {
    try {
      const text = await file.text();
      const imported = parseInfographicsBackupJson(text);
      if (!imported || imported.length === 0) {
        flashNotice("error", "No valid infographic records found in backup file.");
        return;
      }
      for (const item of imported) {
        await upsertUserInfographic(item);
      }
      const reloaded = await loadAllUserInfographics();
      setUserItems(reloaded);
      flashNotice("success", `Imported ${imported.length} infographic(s) into local storage.`);
    } catch {
      flashNotice("error", "Failed to read JSON backup file.");
    }
  };

  return (
    <div
      className="w-full space-y-6 px-4 py-7 sm:px-6 lg:px-8"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggingPage(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setIsDraggingPage(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDraggingPage(false);
        if (e.dataTransfer.files?.length) {
          void handleFilesSelected(e.dataTransfer.files);
        }
      }}
    >
      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            void handleFilesSelected(e.target.files);
            e.target.value = "";
          }
        }}
      />
      <input
        ref={backupInputRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handleImportBackup(f);
          e.target.value = "";
        }}
      />

      {/* Full-window Drag Overlay Hint */}
      {isDraggingPage && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs">
          <div className="rounded-2xl border-2 border-dashed border-violet-400 bg-white px-8 py-6 text-center shadow-2xl dark:bg-slate-900">
            <Upload className="mx-auto mb-2 h-8 w-8 text-violet-600 dark:text-violet-400" />
            <p className="text-base font-bold text-slate-900 dark:text-slate-50">
              Drop Infographic Image(s) Here
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Supports PNG, JPG, WebP &amp; SVG diagrams
            </p>
          </div>
        </div>
      )}

      {/* Hero Header & Summary Metrics */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-800 dark:border-violet-900 dark:bg-violet-950/60 dark:text-violet-300">
              <Images className="h-3.5 w-3.5" />
              Visual Notes Vault · Webapp Folder Storage (user-data/) · Ctrl+V Screenshot Paste
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Economics Infographics &amp; Visual Revision Notes
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
              Upload charts, handwritten mind maps, book diagrams, or paste screenshots (`Ctrl+V`) alongside Markdown &amp; KaTeX notes — saved directly inside the webapp folder (`user-data/infographics/`) so clearing browser data won&apos;t delete them.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openNewComposer()}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-violet-700 sm:text-sm"
            >
              <Plus className="h-4 w-4" />
              Add Infographic / Note Board
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Upload className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
              Upload Image(s)
            </button>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              My Saved Infographics
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-violet-600 dark:text-violet-400">
              {hydrated ? stats.userCount : 0}
            </div>
            <div className="text-[11px] text-slate-400">
              Saved in webapp folder (user-data/)
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Built-in Core Diagrams
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
              {stats.builtinCount}
            </div>
            <div className="text-[11px] text-slate-400">
              High-yield COQP10 &amp; NET models
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Starred High-Yield
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-amber-600 dark:text-amber-400">
              {hydrated ? stats.starredCount : 0}
            </div>
            <div className="text-[11px] text-slate-400">
              Pinned for final-day revision
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Backup &amp; Portability
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={handleExportBackup}
                disabled={userItems.length === 0}
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <FileJson className="h-3 w-3" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => backupInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Import
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Status Notice Toast */}
      {statusNotice && (
        <div
          role="status"
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs font-semibold ${
            statusNotice.tone === "success"
              ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
              : "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
          }`}
        >
          <span>{statusNotice.text}</span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            aria-label="Dismiss status message"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Filter Toolbar */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs sm:p-5 dark:border-slate-700 dark:bg-slate-900/75">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
          <div className="relative md:col-span-2 lg:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search infographic title, formula, tag, or notes..."
              aria-label="Search infographics"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear filter search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            value={unitFilter}
            onChange={(e) =>
              setUnitFilter(e.target.value as "all" | InfographicUnitId)
            }
            aria-label="Filter infographics by unit"
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-violet-500 focus:outline-none lg:col-span-4 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="all">All Subjects &amp; Units</option>
            {SYLLABUS_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.code}: {u.shortTitle}
              </option>
            ))}
            <option value="general">General / Mixed Revision</option>
          </select>

          <select
            value={examFilter}
            onChange={(e) =>
              setExamFilter(e.target.value as "all" | InfographicExamScope)
            }
            aria-label="Filter infographics by exam"
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-violet-500 focus:outline-none lg:col-span-3 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="all">All Exams (CUET PG &amp; NET)</option>
            <option value="cuet-pg">CUET PG (COQP10)</option>
            <option value="ugc-net">UGC NET Economics</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: `All (${allItems.length})` },
                { id: "mine", label: `My Added (${stats.userCount})` },
                { id: "builtin", label: `Built-in (${stats.builtinCount})` },
                { id: "starred", label: `Starred (${stats.starredCount})` },
              ] as const
            ).map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setCollectionFilter(pill.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  collectionFilter === pill.id
                    ? "bg-violet-600 text-white"
                    : "border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredItems.length} of {allItems.length} visuals · Tip: Press Ctrl+V anywhere to paste an image
          </span>
        </div>
      </section>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <ImagePlus className="mx-auto mb-3 h-10 w-10 text-violet-500" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {collectionFilter === "mine"
              ? "You haven't uploaded any infographics yet"
              : "No infographics match the current filters"}
          </h2>
          <p className="mx-auto mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
            Click &ldquo;Add Infographic / Note Board&rdquo;, drag and drop PNG/JPG/WebP diagrams onto this window, or press Ctrl+V to paste any chart from your clipboard.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => openNewComposer()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700"
            >
              <Plus className="h-4 w-4" />
              Add Your First Infographic
            </button>
            {(collectionFilter !== "all" || unitFilter !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setCollectionFilter("all");
                  setUnitFilter("all");
                  setExamFilter("all");
                  setSearchQuery("");
                }}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => {
            const unitMeta = getUnitMeta(item.unitId);
            const isConfirmingDelete = confirmDeleteId === item.id;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xs transition hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900/75 dark:hover:border-violet-700"
              >
                {/* Visual Preview Header */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setReaderZoom("fit");
                    setReaderItemId(item.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setReaderZoom("fit");
                      setReaderItemId(item.id);
                    }
                  }}
                  className="relative aspect-[16/10] cursor-pointer overflow-hidden border-b border-zinc-200/80 bg-slate-950 focus:outline-none dark:border-slate-800"
                >
                  {item.imageDataUrl ? (
                    <img
                      src={item.imageDataUrl}
                      alt={item.title}
                      className="h-full w-full object-contain p-1 transition duration-200 group-hover:scale-[1.02]"
                    />
                  ) : item.kind === "builtin" && item.builtinArtId ? (
                    <BuiltinInfographicArt
                      artId={item.builtinArtId}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="h-full w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950 p-4 text-left text-xs text-slate-200">
                      <div className="mb-2 inline-flex items-center gap-1 rounded bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-300">
                        <Sparkles className="h-3 w-3" />
                        Structured Exam Note Board
                      </div>
                      <div className="line-clamp-6 text-slate-300">
                        {item.notes.replace(/[#*$`|]/g, " ").trim() || item.title}
                      </div>
                    </div>
                  )}

                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2 py-1 text-[11px] font-semibold text-white opacity-90 backdrop-blur-xs transition group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" />
                    Inspect &amp; Notes
                  </span>
                </div>

                {/* Metadata & Actions Body */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold text-white"
                          style={{ backgroundColor: unitMeta.accentHex }}
                        >
                          {unitMeta.label}
                        </span>
                        <span className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {getExamBadgeLabel(item.examScope)}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            item.kind === "builtin"
                              ? "bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                              : "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                          }`}
                        >
                          {item.kind === "builtin"
                            ? "Built-in"
                            : item.kind === "image"
                              ? "My Image"
                              : "Note Board"}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleToggleStar(item)}
                        aria-label={
                          item.starred ? "Remove high-yield star" : "Star infographic"
                        }
                        className={`rounded-lg p-1.5 transition ${
                          item.starred
                            ? "bg-amber-50 text-amber-500 dark:bg-amber-950/50 dark:text-amber-400"
                            : "text-slate-400 hover:bg-zinc-100 hover:text-amber-500 dark:hover:bg-slate-800"
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${item.starred ? "fill-current" : ""}`}
                        />
                      </button>
                    </div>

                    <h2
                      onClick={() => {
                        setReaderZoom("fit");
                        setReaderItemId(item.id);
                      }}
                      className="mt-2.5 cursor-pointer text-base font-bold text-slate-900 hover:text-violet-700 dark:text-slate-100 dark:hover:text-violet-300"
                    >
                      {item.title}
                    </h2>

                    {item.notes && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.notes.replace(/[#*$`|]/g, " ").trim()}
                      </p>
                    )}

                    {item.tags.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {item.tags.slice(0, 4).map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setSearchQuery(tag)}
                            className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 hover:bg-violet-100 hover:text-violet-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-violet-950 dark:hover:text-violet-300"
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Footer Toolbar */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setReaderZoom("fit");
                        setReaderItemId(item.id);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:underline dark:text-violet-400"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Open Study View
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditComposer(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        title={
                          item.kind === "builtin"
                            ? "Clone into My Infographics to customize"
                            : "Edit title, image, tags, and notes"
                        }
                      >
                        {item.kind === "builtin" ? (
                          <>
                            <Copy className="h-3 w-3" />
                            Customize
                          </>
                        ) : (
                          <>
                            <Pencil className="h-3 w-3" />
                            Edit
                          </>
                        )}
                      </button>

                      {item.kind !== "builtin" &&
                        (isConfirmingDelete ? (
                          <button
                            type="button"
                            onClick={() => void handleDeleteItem(item.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-rose-700"
                          >
                            <Check className="h-3 w-3" />
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            aria-label={`Delete ${item.title}`}
                            className="rounded-lg border border-zinc-200 p-1 text-slate-400 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* ==================== MODAL 1: ADD / EDIT INFOGRAPHIC ==================== */}
      {composerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="composer-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setComposerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 dark:border-slate-800">
              <h2
                id="composer-title"
                className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50"
              >
                <ImagePlus className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                {draft.editingId ? "Edit Infographic & Notes" : "Add Exam Infographic / Visual Note"}
              </h2>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-slate-400 hover:bg-zinc-100 hover:text-slate-700 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveComposer} className="flex-1 space-y-4 overflow-y-auto p-5">
              {/* Image Upload / Drop / Paste Area */}
              <div>
                <input
                  ref={modalFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleFilesSelected([file]);
                    e.target.value = "";
                  }}
                />
                {draft.imageDataUrl ? (
                  <div className="relative overflow-hidden rounded-xl border border-zinc-200 bg-slate-950 dark:border-slate-700">
                    <img
                      src={draft.imageDataUrl}
                      alt="Selected infographic preview"
                      className="mx-auto max-h-60 w-auto object-contain p-2"
                    />
                    <div className="flex items-center justify-between border-t border-slate-800 bg-slate-900/90 px-3 py-2 text-xs text-slate-300">
                      <span>Image ready — will save in webapp folder (user-data/infographics/)</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => modalFileInputRef.current?.click()}
                          className="rounded-md bg-slate-800 px-2.5 py-1 font-semibold hover:bg-slate-700"
                        >
                          Replace Image
                        </button>
                        <button
                          type="button"
                          onClick={() => setDraft((d) => ({ ...d, imageDataUrl: "" }))}
                          className="rounded-md bg-rose-950/60 px-2.5 py-1 font-semibold text-rose-300 hover:bg-rose-900/60"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => modalFileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        modalFileInputRef.current?.click();
                      }
                    }}
                    className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50/70 px-4 py-6 text-center transition hover:border-violet-400 hover:bg-violet-50/30 dark:border-slate-700 dark:bg-slate-950/50 dark:hover:border-violet-600"
                  >
                    <Upload className="mb-2 h-6 w-6 text-violet-600 dark:text-violet-400" />
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      Click to upload PNG, JPG, WebP, or SVG infographic — or press Ctrl+V to paste
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Optional: skip image if you want a pure Markdown + KaTeX visual note board
                    </p>
                  </div>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                    placeholder="e.g., Slutsky vs Hicks Substitution Effect Flow"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Syllabus Subject / Unit
                  </label>
                  <select
                    value={draft.unitId}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        unitId: e.target.value as InfographicUnitId,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    {SYLLABUS_UNITS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.code}: {u.shortTitle}
                      </option>
                    ))}
                    <option value="general">General / Mixed Revision</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Exam Scope
                  </label>
                  <select
                    value={draft.examScope}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        examScope: e.target.value as InfographicExamScope,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    <option value="both">Both (CUET PG + UGC NET)</option>
                    <option value="cuet-pg">CUET PG (COQP10)</option>
                    <option value="ugc-net">UGC NET Economics</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={draft.tagsText}
                    onChange={(e) => setDraft((d) => ({ ...d, tagsText: e.target.value }))}
                    placeholder="e.g., Slutsky, Elasticity, 2025 PYQ"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Source / Reference (optional)
                  </label>
                  <input
                    type="text"
                    value={draft.sourceLabel}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, sourceLabel: e.target.value }))
                    }
                    placeholder="e.g., Varian Ch. 8 / Self Notebook"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
              </div>

              {/* Study Notes with Live KaTeX/Markdown Preview Toggle */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Study Notes, Key Takeaways &amp; Formulas (Markdown + $LaTeX$)
                  </label>
                  <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-950">
                    <button
                      type="button"
                      onClick={() => setNotesPreviewMode(false)}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 ${
                        !notesPreviewMode
                          ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-slate-100"
                          : "text-slate-500"
                      }`}
                    >
                      <Edit3 className="h-3 w-3" />
                      Write
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotesPreviewMode(true)}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 ${
                        notesPreviewMode
                          ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-slate-100"
                          : "text-slate-500"
                      }`}
                    >
                      <Eye className="h-3 w-3" />
                      Preview
                    </button>
                  </div>
                </div>

                {notesPreviewMode ? (
                  <div className="min-h-36 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200">
                    {draft.notes.trim() ? (
                      <RichMarkdown text={draft.notes} />
                    ) : (
                      <p className="text-slate-400">Nothing to preview yet.</p>
                    )}
                  </div>
                ) : (
                  <textarea
                    rows={5}
                    value={draft.notes}
                    onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
                    placeholder="Add exam tricks, definitions, tables, or formulas using $inline$ or $$display$$ math..."
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-slate-800">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={draft.starred}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, starred: e.target.checked }))
                    }
                    className="h-4 w-4 rounded accent-amber-500"
                  />
                  Star as High-Yield for Final Revision
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2 text-xs font-bold text-white hover:bg-violet-700 disabled:opacity-50"
                  >
                    <Check className="h-4 w-4" />
                    {saving
                      ? "Saving..."
                      : draft.editingId
                        ? "Update Infographic"
                        : "Save Infographic"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL 2: SPLIT-PANE FULLSCREEN STUDY READER ==================== */}
      {activeReaderItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-xs sm:p-5"
          onClick={() => setReaderItemId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            {/* Top Reader Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 dark:border-slate-800">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold text-white"
                  style={{ backgroundColor: getUnitMeta(activeReaderItem.unitId).accentHex }}
                >
                  {getUnitMeta(activeReaderItem.unitId).label}
                </span>
                <h2
                  id="reader-title"
                  className="truncate text-sm font-bold text-slate-900 sm:text-base dark:text-slate-50"
                >
                  {activeReaderItem.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {activeReaderIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setReaderItemId(filteredItems[activeReaderIndex - 1].id);
                      setReaderZoom("fit");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                )}
                {activeReaderIndex >= 0 &&
                  activeReaderIndex < filteredItems.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setReaderItemId(filteredItems[activeReaderIndex + 1].id);
                        setReaderZoom("fit");
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      Next
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  )}

                {activeReaderItem.imageDataUrl && (
                  <a
                    href={activeReaderItem.imageDataUrl}
                    download={`${activeReaderItem.title.replace(/[^a-z0-9-_]+/gi, "_")}.png`}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Save Image
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => openEditComposer(activeReaderItem)}
                  className="inline-flex items-center gap-1 rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700 hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-300"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  {activeReaderItem.kind === "builtin" ? "Customize Copy" : "Edit"}
                </button>

                <button
                  type="button"
                  onClick={() => setReaderItemId(null)}
                  aria-label="Close reader"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-zinc-100 hover:text-slate-700 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Split Reader Body */}
            <div className="grid flex-1 overflow-hidden lg:grid-cols-[minmax(0,1fr)_400px]">
              {/* Left Visual Canvas */}
              <div
                className={`relative flex flex-col overflow-hidden border-b border-zinc-200 lg:border-r lg:border-b-0 dark:border-slate-800 ${
                  readerDarkCanvas ? "bg-slate-950" : "bg-zinc-100"
                }`}
              >
                {/* Zoom & Backdrop Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/40 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-300">
                  <div className="flex items-center gap-1">
                    <ZoomOut className="h-3.5 w-3.5 text-slate-400" />
                    {(["fit", 100, 150, 200] as ZoomLevel[]).map((z) => (
                      <button
                        key={String(z)}
                        type="button"
                        onClick={() => setReaderZoom(z)}
                        className={`rounded px-2 py-0.5 font-mono font-semibold ${
                          readerZoom === z
                            ? "bg-violet-600 text-white"
                            : "hover:bg-slate-800"
                        }`}
                      >
                        {z === "fit" ? "Fit" : `${z}%`}
                      </button>
                    ))}
                    <ZoomIn className="h-3.5 w-3.5 text-slate-400" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setReaderDarkCanvas((v) => !v)}
                    className="rounded border border-slate-700 px-2 py-0.5 font-semibold hover:bg-slate-800"
                  >
                    Backdrop: {readerDarkCanvas ? "Dark" : "Light"}
                  </button>
                </div>

                <div className="thin-scrollbar flex flex-1 items-center justify-center overflow-auto p-4">
                  {activeReaderItem.imageDataUrl ? (
                    <img
                      src={activeReaderItem.imageDataUrl}
                      alt={activeReaderItem.title}
                      style={
                        readerZoom === "fit"
                          ? { maxHeight: "100%", maxWidth: "100%" }
                          : { width: `${readerZoom}%`, maxWidth: "none" }
                      }
                      className="rounded-lg shadow-lg"
                    />
                  ) : activeReaderItem.kind === "builtin" &&
                    activeReaderItem.builtinArtId ? (
                    <div
                      style={
                        readerZoom === "fit"
                          ? { width: "100%", maxWidth: "780px" }
                          : { width: `${readerZoom}%`, maxWidth: "none" }
                      }
                    >
                      <BuiltinInfographicArt
                        artId={activeReaderItem.builtinArtId}
                        className="h-auto w-full rounded-xl shadow-lg"
                      />
                    </div>
                  ) : (
                    <div className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-6 text-sm text-slate-100 shadow-lg">
                      <RichMarkdown text={activeReaderItem.notes} />
                    </div>
                  )}
                </div>
              </div>

              {/* Right Exam Notes Sidebar */}
              <aside className="thin-scrollbar flex flex-col overflow-y-auto bg-white p-5 dark:bg-slate-900">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Revision Notes &amp; Formulas
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleToggleStar(activeReaderItem)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold ${
                      activeReaderItem.starred
                        ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
                        : "border-zinc-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <Star
                      className={`h-3 w-3 ${
                        activeReaderItem.starred ? "fill-current text-amber-500" : ""
                      }`}
                    />
                    {activeReaderItem.starred ? "Starred" : "Star"}
                  </button>
                </div>

                {activeReaderItem.sourceLabel && (
                  <div className="mb-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    Source: {activeReaderItem.sourceLabel}
                  </div>
                )}

                {activeReaderItem.notes ? (
                  <div className="text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-200">
                    <RichMarkdown text={activeReaderItem.notes} />
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-zinc-300 p-5 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <p>No study notes attached yet.</p>
                    <button
                      type="button"
                      onClick={() => openEditComposer(activeReaderItem)}
                      className="mt-2 inline-flex items-center gap-1 font-semibold text-violet-600 hover:underline dark:text-violet-400"
                    >
                      <Pencil className="h-3 w-3" />
                      Add Markdown / LaTeX Notes
                    </button>
                  </div>
                )}

                {activeReaderItem.tags.length > 0 && (
                  <div className="mt-5 border-t border-zinc-100 pt-3 dark:border-slate-800">
                    <div className="mb-1.5 text-[11px] font-bold text-slate-500 uppercase">
                      Tags
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeReaderItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
