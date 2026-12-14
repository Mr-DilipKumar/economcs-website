"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bookmark,
  BookOpen,
  Check,
  Database,
  Edit3,
  FileDown,
  FileJson,
  FilePlus2,
  FileText,
  FolderOpen,
  HardDrive,
  Highlighter,
  MessageSquareText,
  Pin,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { PdfReaderStudio } from "@/components/notes/PdfReaderStudio";
import { SYLLABUS_UNITS, UNIT_BY_ID } from "@/data/syllabus";
import { destroyPdfDocument, openPdfDocument, renderPageThumbnailDataUrl } from "@/lib/pdfClient";
import {
  buildSampleEconomicsPdfBytes,
  computeFileFingerprint,
  deletePdfNote,
  exportPdfAnnotationsBackupJson,
  exportPdfStudyMarkdown,
  formatBytes,
  getStorageEstimate,
  isValidPdfBytes,
  loadAllPdfNoteMetas,
  loadPdfBinary,
  requestPersistentStorage,
  sanitizePdfExamScope,
  sanitizePdfUnitId,
  saveUploadedPdfNote,
  upsertPdfNoteMeta,
} from "@/lib/pdfNotesDb";
import type {
  PdfExamScope,
  PdfNoteMeta,
  PdfUnitId,
} from "@/types/pdfNote";

type SortMode = "last-opened" | "newest" | "title" | "most-annotated";

interface UploadDraftState {
  fileName: string;
  buffer: ArrayBuffer;
  fileHash: string;
  pageCount: number;
  thumbnailDataUrl?: string;
  title: string;
  unitId: PdfUnitId;
  examScope: PdfExamScope;
  folder: string;
  tagsText: string;
  isDuplicateOf?: PdfNoteMeta;
}

interface EditMetaDraft {
  id: string;
  title: string;
  unitId: PdfUnitId;
  examScope: PdfExamScope;
  folder: string;
  tagsText: string;
}

const DEFAULT_FOLDERS = [
  "Lecture Notes",
  "Formula Sheets",
  "NCERT & Textbooks",
  "PYQ Papers",
  "General Notes",
];

function cleanFilenameToTitle(name: string): string {
  return (
    name
      .replace(/\.pdf$/i, "")
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "Untitled Economics PDF"
  );
}

function getExamBadge(scope: PdfExamScope): string {
  if (scope === "cuet-pg") return "CUET PG · COQP10";
  if (scope === "ugc-net") return "UGC NET";
  if (scope === "cuet-ug") return "CUET UG";
  if (scope === "both") return "CUET PG + NET";
  return "All Economics";
}

function getUnitBadge(unitId: PdfUnitId): { label: string; accentHex: string } {
  if (unitId === "general") {
    return { label: "General / Mixed", accentHex: "#0284c7" };
  }
  const u = UNIT_BY_ID[unitId];
  return {
    label: u ? `${u.code}: ${u.shortTitle}` : unitId,
    accentHex: u?.accentHex ?? "#0284c7",
  };
}

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `pdf-${crypto.randomUUID().slice(0, 10)}`;
  }
  return `pdf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function NotesWorkspaceView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const backupInputRef = useRef<HTMLInputElement>(null);

  const [metas, setMetas] = useState<PdfNoteMeta[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [storageInfo, setStorageInfo] = useState<{
    usageBytes: number;
    quotaBytes: number;
    persisted: boolean;
  } | null>(null);

  // Active reader state
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [activeBuffer, setActiveBuffer] = useState<ArrayBuffer | null>(null);
  const [openingDoc, setOpeningDoc] = useState(false);

  // Filters & search
  const [searchQuery, setSearchQuery] = useState("");
  const [folderFilter, setFolderFilter] = useState<string>("all");
  const [unitFilter, setUnitFilter] = useState<"all" | PdfUnitId>("all");
  const [examFilter, setExamFilter] = useState<"all" | PdfExamScope>("all");
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("last-opened");

  // Drag-and-drop & modals
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [processingUpload, setProcessingUpload] = useState(false);
  const [uploadDraft, setUploadDraft] = useState<UploadDraftState | null>(null);
  const [editDraft, setEditDraft] = useState<EditMetaDraft | null>(null);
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

  const refreshStorageEstimate = useCallback(async () => {
    const est = await getStorageEstimate();
    if (est) setStorageInfo(est);
  }, []);

  // Load saved PDF metadata list & storage status on mount
  useEffect(() => {
    let active = true;
    loadAllPdfNoteMetas().then((list) => {
      if (!active) return;
      setMetas(list);
      setHydrated(true);
      refreshStorageEstimate();
    });
    return () => {
      active = false;
    };
  }, [refreshStorageEstimate]);

  // Open specific PDF directly if ?doc=<id> query param is present
  const openPdfById = useCallback(
    async (id: string, currentMetas?: PdfNoteMeta[]) => {
      const targetList = currentMetas ?? metas;
      const found = targetList.find((m) => m.id === id);
      if (!found) return;
      setOpeningDoc(true);
      const bin = await loadPdfBinary(id);
      if (!bin) {
        setOpeningDoc(false);
        showNotice(
          "error",
          `Binary PDF data for "${found.title}" is missing from browser storage.`
        );
        return;
      }
      const openedAt = new Date().toISOString();
      const bumped: PdfNoteMeta = { ...found, lastOpenedAt: openedAt };
      await upsertPdfNoteMeta(bumped);
      setMetas((prev) => prev.map((m) => (m.id === id ? bumped : m)));
      setActiveBuffer(bin);
      setActiveDocId(id);
      setOpeningDoc(false);
      router.replace(`/notes?doc=${encodeURIComponent(id)}`, { scroll: false });
    },
    [metas, router, showNotice]
  );

  useEffect(() => {
    if (!hydrated) return;
    const docParam = searchParams.get("doc");
    if (docParam && docParam !== activeDocId) {
      openPdfById(docParam, metas);
    }
    // Only auto-open from URL once hydrated or URL changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const handleBackToLibrary = useCallback(() => {
    setActiveDocId(null);
    setActiveBuffer(null);
    router.replace("/notes", { scroll: false });
    refreshStorageEstimate();
  }, [router, refreshStorageEstimate]);

  const handleUpdateMeta = useCallback((nextMeta: PdfNoteMeta) => {
    setMetas((prev) => prev.map((m) => (m.id === nextMeta.id ? nextMeta : m)));
    upsertPdfNoteMeta(nextMeta);
  }, []);

  // Parse one or multiple uploaded PDF Files cleanly
  const ingestPdfFiles = useCallback(
    async (files: FileList | File[]) => {
      const pdfFiles = Array.from(files).filter(
        (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
      );
      if (pdfFiles.length === 0) {
        showNotice("error", "Please select valid .pdf documents.");
        return;
      }

      setProcessingUpload(true);
      await requestPersistentStorage();

      // Single PDF -> inspect header/pages/thumbnail & show clean confirmation composer
      if (pdfFiles.length === 1) {
        try {
          const file = pdfFiles[0];
          const buffer = await file.arrayBuffer();
          if (!isValidPdfBytes(buffer)) {
            setProcessingUpload(false);
            showNotice(
              "error",
              `"${file.name}" does not have a valid %PDF header.`
            );
            return;
          }
          const [fileHash, pdfDoc] = await Promise.all([
            computeFileFingerprint(buffer),
            openPdfDocument(buffer),
          ]);
          const pageCount = pdfDoc.numPages;
          const thumbnailDataUrl = await renderPageThumbnailDataUrl(pdfDoc, 1, 560);
          await destroyPdfDocument(pdfDoc);

          const duplicate = metas.find((m) => m.fileHash === fileHash);
          setUploadDraft({
            fileName: file.name,
            buffer,
            fileHash,
            pageCount,
            thumbnailDataUrl,
            title: cleanFilenameToTitle(file.name),
            unitId: "macroeconomics",
            examScope: "all",
            folder: "Lecture Notes",
            tagsText: "",
            isDuplicateOf: duplicate,
          });
          setProcessingUpload(false);
        } catch (err) {
          setProcessingUpload(false);
          showNotice(
            "error",
            err instanceof Error
              ? `Could not load PDF: ${err.message}`
              : "Failed to parse PDF file."
          );
        }
        return;
      }

      // Multiple PDFs -> batch inspect, deduplicate & save directly to IndexedDB
      let savedCount = 0;
      let skippedCount = 0;
      const newRecords: PdfNoteMeta[] = [];

      for (const file of pdfFiles) {
        try {
          const buffer = await file.arrayBuffer();
          if (!isValidPdfBytes(buffer)) {
            skippedCount++;
            continue;
          }
          const fileHash = await computeFileFingerprint(buffer);
          if (metas.some((m) => m.fileHash === fileHash)) {
            skippedCount++;
            continue;
          }
          const pdfDoc = await openPdfDocument(buffer);
          const pageCount = pdfDoc.numPages;
          const thumbnailDataUrl = await renderPageThumbnailDataUrl(pdfDoc, 1, 560);
          await destroyPdfDocument(pdfDoc);

          const now = new Date().toISOString();
          const newMeta: PdfNoteMeta = {
            id: createId(),
            title: cleanFilenameToTitle(file.name),
            fileName: file.name,
            fileSize: buffer.byteLength,
            fileHash,
            pageCount,
            unitId: "general",
            examScope: "all",
            folder: "Lecture Notes",
            tags: [],
            starred: false,
            pinned: false,
            thumbnailDataUrl,
            readingProgress: {
              lastPage: 1,
              maxPageReached: 1,
              zoom: 1.15,
              fitMode: "width",
              rotation: 0,
              viewMode: "flip",
              readerTheme: "paper",
            },
            bookmarks: [],
            highlights: [],
            pageNotes: [],
            createdAt: now,
            updatedAt: now,
            lastOpenedAt: now,
          };

          const ok = await saveUploadedPdfNote(newMeta, buffer);
          if (ok) {
            savedCount++;
            newRecords.push(newMeta);
          } else {
            skippedCount++;
          }
        } catch {
          skippedCount++;
        }
      }

      if (newRecords.length > 0) {
        setMetas((prev) => [...newRecords, ...prev]);
        refreshStorageEstimate();
      }
      setProcessingUpload(false);
      showNotice(
        savedCount > 0 ? "success" : "error",
        `Saved ${savedCount} PDF${savedCount === 1 ? "" : "s"} locally${
          skippedCount > 0 ? ` · ${skippedCount} duplicate/invalid skipped` : ""
        }.`
      );
    },
    [metas, refreshStorageEstimate, showNotice]
  );

  const handleConfirmSingleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadDraft) return;
    setProcessingUpload(true);

    const now = new Date().toISOString();
    const tags = uploadDraft.tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 15);

    const newMeta: PdfNoteMeta = {
      id: createId(),
      title: uploadDraft.title.trim() || cleanFilenameToTitle(uploadDraft.fileName),
      fileName: uploadDraft.fileName,
      fileSize: uploadDraft.buffer.byteLength,
      fileHash: uploadDraft.fileHash,
      pageCount: uploadDraft.pageCount,
      unitId: uploadDraft.unitId,
      examScope: uploadDraft.examScope,
      folder: uploadDraft.folder.trim() || "General Notes",
      tags,
      starred: false,
      pinned: false,
      thumbnailDataUrl: uploadDraft.thumbnailDataUrl,
      readingProgress: {
        lastPage: 1,
        maxPageReached: 1,
        zoom: 1.15,
        fitMode: "width",
        rotation: 0,
        viewMode: "flip",
        readerTheme: "paper",
      },
      bookmarks: [],
      highlights: [],
      pageNotes: [],
      createdAt: now,
      updatedAt: now,
      lastOpenedAt: now,
    };

    const bufferCopy = uploadDraft.buffer;
    const ok = await saveUploadedPdfNote(newMeta, bufferCopy);
    setProcessingUpload(false);
    if (!ok) {
      showNotice("error", "Could not persist PDF in browser storage (quota full?).");
      return;
    }

    const updatedMetas = [newMeta, ...metas];
    setMetas(updatedMetas);
    setUploadDraft(null);
    refreshStorageEstimate();
    // Open straight into reader studio so the user can read right away!
    setActiveBuffer(bufferCopy);
    setActiveDocId(newMeta.id);
    router.replace(`/notes?doc=${encodeURIComponent(newMeta.id)}`, { scroll: false });
  };

  const handleLoadSamplePdf = async () => {
    setProcessingUpload(true);
    try {
      await requestPersistentStorage();
      const bytes = buildSampleEconomicsPdfBytes();
      const buffer = bytes.buffer.slice(
        bytes.byteOffset,
        bytes.byteOffset + bytes.byteLength
      ) as ArrayBuffer;
      const fileHash = await computeFileFingerprint(buffer);
      const existing = metas.find((m) => m.fileHash === fileHash);
      if (existing) {
        setProcessingUpload(false);
        openPdfById(existing.id);
        return;
      }

      const pdfDoc = await openPdfDocument(buffer);
      const thumbnailDataUrl = await renderPageThumbnailDataUrl(pdfDoc, 1, 560);
      await destroyPdfDocument(pdfDoc);

      const now = new Date().toISOString();
      const sampleMeta: PdfNoteMeta = {
        id: createId(),
        title: "COQP10 Micro & Macro Formula Blueprint (Sample PDF)",
        fileName: "COQP10-Formula-Blueprint-Sample.pdf",
        fileSize: buffer.byteLength,
        fileHash,
        pageCount: 2,
        unitId: "macroeconomics",
        examScope: "cuet-pg",
        folder: "Formula Sheets",
        tags: ["coqp10", "formulas", "sample"],
        starred: true,
        pinned: true,
        thumbnailDataUrl,
        readingProgress: {
          lastPage: 1,
          maxPageReached: 1,
          zoom: 1.15,
          fitMode: "width",
          rotation: 0,
          viewMode: "flip",
          readerTheme: "paper",
        },
        bookmarks: [
          {
            id: "bm-sample-1",
            page: 2,
            label: "Mundell-Fleming & RBI Aggregates",
            createdAt: now,
          },
        ],
        highlights: [],
        pageNotes: [
          {
            id: "note-sample-1",
            page: 1,
            title: "Exam Reminder: Slutsky vs Hicks",
            content:
              "For Cobb-Douglas $U = x^\\alpha y^{1-\\alpha}$, Marshallian demand is $x^* = \\frac{\\alpha M}{P_x}$ — cross-price elasticity is identically $0$.",
            tags: ["micro"],
            createdAt: now,
            updatedAt: now,
          },
        ],
        createdAt: now,
        updatedAt: now,
        lastOpenedAt: now,
      };

      await saveUploadedPdfNote(sampleMeta, buffer);
      setMetas((prev) => [sampleMeta, ...prev]);
      setProcessingUpload(false);
      refreshStorageEstimate();
      setActiveBuffer(buffer);
      setActiveDocId(sampleMeta.id);
      router.replace(`/notes?doc=${encodeURIComponent(sampleMeta.id)}`, {
        scroll: false,
      });
    } catch (err) {
      setProcessingUpload(false);
      showNotice(
        "error",
        err instanceof Error ? err.message : "Failed to load sample PDF."
      );
    }
  };

  const handleDeleteNote = async (id: string) => {
    const ok = await deletePdfNote(id);
    if (!ok) {
      showNotice("error", "Could not delete PDF from storage.");
      return;
    }
    setMetas((prev) => prev.filter((m) => m.id !== id));
    setConfirmDeleteId(null);
    refreshStorageEstimate();
    showNotice("success", "Removed PDF and its saved annotations.");
  };

  const handleToggleStar = (meta: PdfNoteMeta) => {
    handleUpdateMeta({
      ...meta,
      starred: !meta.starred,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleTogglePin = (meta: PdfNoteMeta) => {
    handleUpdateMeta({
      ...meta,
      pinned: !meta.pinned,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSaveEditedDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDraft) return;
    const target = metas.find((m) => m.id === editDraft.id);
    if (!target) return;
    handleUpdateMeta({
      ...target,
      title: editDraft.title.trim() || target.title,
      unitId: editDraft.unitId,
      examScope: editDraft.examScope,
      folder: editDraft.folder.trim() || "General Notes",
      tags: editDraft.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 15),
      updatedAt: new Date().toISOString(),
    });
    setEditDraft(null);
    showNotice("success", "Updated PDF metadata.");
  };

  const handleExportAllAnnotationsBackup = () => {
    const json = exportPdfAnnotationsBackupJson(metas);
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `arthaprep-pdf-annotations-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportAnnotationsBackup = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as { items?: Array<Record<string, unknown>> };
      const items = Array.isArray(parsed?.items) ? parsed.items : [];
      if (items.length === 0) {
        showNotice("error", "Backup file contains no PDF annotation records.");
        return;
      }
      let mergedCount = 0;
      const nextList = [...metas];
      for (const entry of items) {
        const idx = nextList.findIndex(
          (m) => m.id === entry.id || (entry.fileHash && m.fileHash === entry.fileHash)
        );
        if (idx === -1) continue;
        const cur = nextList[idx];
        const merged: PdfNoteMeta = {
          ...cur,
          title: typeof entry.title === "string" && entry.title.trim() ? entry.title : cur.title,
          unitId: sanitizePdfUnitId(entry.unitId ?? cur.unitId),
          examScope: sanitizePdfExamScope(entry.examScope ?? cur.examScope),
          folder: typeof entry.folder === "string" && entry.folder.trim() ? entry.folder : cur.folder,
          tags: Array.isArray(entry.tags)
            ? entry.tags.filter((t): t is string => typeof t === "string")
            : cur.tags,
          bookmarks: Array.isArray(entry.bookmarks)
            ? (entry.bookmarks as PdfNoteMeta["bookmarks"])
            : cur.bookmarks,
          highlights: Array.isArray(entry.highlights)
            ? (entry.highlights as PdfNoteMeta["highlights"])
            : cur.highlights,
          pageNotes: Array.isArray(entry.pageNotes)
            ? (entry.pageNotes as PdfNoteMeta["pageNotes"])
            : cur.pageNotes,
          updatedAt: new Date().toISOString(),
        };
        nextList[idx] = merged;
        await upsertPdfNoteMeta(merged);
        mergedCount++;
      }
      setMetas(nextList);
      showNotice(
        mergedCount > 0 ? "success" : "error",
        mergedCount > 0
          ? `Restored notes & highlights across ${mergedCount} saved PDFs.`
          : "No matching saved PDFs found for this backup."
      );
    } catch {
      showNotice("error", "Invalid JSON backup file.");
    }
  };

  // Discover dynamic folders across saved PDFs
  const folders = useMemo(() => {
    const set = new Set<string>();
    for (const m of metas) {
      if (m.folder) set.add(m.folder);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [metas]);

  // Global stats across saved PDFs
  const stats = useMemo(() => {
    const totalPages = metas.reduce((s, m) => s + m.pageCount, 0);
    const totalAnnotations = metas.reduce(
      (s, m) => s + m.bookmarks.length + m.highlights.length + m.pageNotes.length,
      0
    );
    const totalBytes = metas.reduce((s, m) => s + m.fileSize, 0);
    return { totalPages, totalAnnotations, totalBytes };
  }, [metas]);

  // Filter + search across metadata AND indexed full-text pages
  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list: Array<{ meta: PdfNoteMeta; textMatch?: { page: number; snippet: string } }> = [];

    for (const m of metas) {
      if (folderFilter !== "all" && m.folder !== folderFilter) continue;
      if (unitFilter !== "all" && m.unitId !== unitFilter) continue;
      if (examFilter !== "all" && m.examScope !== examFilter) continue;
      if (onlyStarred && !m.starred) continue;

      let textMatch: { page: number; snippet: string } | undefined;
      if (q) {
        const metaHay = [
          m.title,
          m.fileName,
          m.folder,
          m.tags.join(" "),
          ...m.bookmarks.map((b) => b.label),
          ...m.highlights.map((h) => `${h.quote} ${h.note ?? ""}`),
          ...m.pageNotes.map((n) => `${n.title} ${n.content}`),
        ]
          .join(" ")
          .toLowerCase();

        const metaHit = metaHay.includes(q);
        if (m.extractedTextByPage) {
          for (let i = 0; i < m.extractedTextByPage.length; i++) {
            const pTxt = m.extractedTextByPage[i];
            const idx = pTxt.toLowerCase().indexOf(q);
            if (idx !== -1) {
              const s = Math.max(0, idx - 32);
              const e = Math.min(pTxt.length, idx + q.length + 52);
              textMatch = {
                page: i + 1,
                snippet: (s > 0 ? "..." : "") + pTxt.slice(s, e) + (e < pTxt.length ? "..." : ""),
              };
              break;
            }
          }
        }
        if (!metaHit && !textMatch) continue;
      }

      list.push({ meta: m, textMatch });
    }

    list.sort((a, b) => {
      if (a.meta.pinned !== b.meta.pinned) return a.meta.pinned ? -1 : 1;
      if (sortMode === "title") return a.meta.title.localeCompare(b.meta.title);
      if (sortMode === "newest") {
        return new Date(b.meta.createdAt).getTime() - new Date(a.meta.createdAt).getTime();
      }
      if (sortMode === "most-annotated") {
        const countA =
          a.meta.bookmarks.length + a.meta.highlights.length + a.meta.pageNotes.length;
        const countB =
          b.meta.bookmarks.length + b.meta.highlights.length + b.meta.pageNotes.length;
        return countB - countA;
      }
      return (
        new Date(b.meta.lastOpenedAt).getTime() - new Date(a.meta.lastOpenedAt).getTime()
      );
    });

    return list;
  }, [metas, searchQuery, folderFilter, unitFilter, examFilter, onlyStarred, sortMode]);

  const activeMeta = useMemo(
    () => (activeDocId ? metas.find((m) => m.id === activeDocId) ?? null : null),
    [activeDocId, metas]
  );

  // ==================== STUDIO READER VIEW ====================
  if (activeMeta && activeBuffer) {
    return (
      <div className="w-full px-3 py-4 sm:px-5 lg:px-6">
        <PdfReaderStudio
          meta={activeMeta}
          buffer={activeBuffer}
          onUpdateMeta={handleUpdateMeta}
          onBackToLibrary={handleBackToLibrary}
        />
      </div>
    );
  }

  // ==================== LIBRARY VIEW ====================
  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggingOver(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setIsDraggingOver(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDraggingOver(false);
        if (e.dataTransfer.files?.length) {
          ingestPdfFiles(e.dataTransfer.files);
        }
      }}
      className="relative w-full space-y-6 px-4 py-7 sm:px-6 lg:px-8"
    >
      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            ingestPdfFiles(e.target.files);
            e.target.value = "";
          }
        }}
      />
      <input
        ref={backupInputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            handleImportAnnotationsBackup(file);
            e.target.value = "";
          }
        }}
      />

      {/* Page-Wide Drag Overlay */}
      {isDraggingOver && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-sky-900/35 backdrop-blur-xs">
          <div className="rounded-3xl border-2 border-dashed border-sky-400 bg-white/95 px-10 py-8 text-center shadow-2xl dark:bg-slate-900/95">
            <Upload className="mx-auto h-10 w-10 text-sky-600 dark:text-sky-400" />
            <p className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
              Drop PDF(s) to Save into Notes Library
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Saved directly inside the webapp folder (user-data/pdfs/) with highlights, bookmarks &amp; full-text search
            </p>
          </div>
        </div>
      )}

      {/* Status Notice Toast */}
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

      {/* ==================== HERO HEADER & STORAGE TELEMETRY ==================== */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-300">
              <FileText className="h-3.5 w-3.5" />
              Industry PDF Notes Studio · Webapp Folder Storage (user-data/pdfs/)
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Economics PDF Notes &amp; Study Reader
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
              Upload and save textbooks, coaching PDFs, NCERT chapters, and formula
              sheets directly inside the webapp folder (`user-data/pdfs/`) so clearing
              browser data won&apos;t delete them. Read inside a 3-pane workspace with
              full-text{" "}
              <kbd className="rounded border px-1 py-0.5 font-mono text-[11px]">
                Ctrl+F
              </kbd>{" "}
              search, 4-color text highlights, page bookmarks, Night/Sepia eye-care
              themes, and LaTeX margin notes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={processingUpload}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-sky-700 disabled:opacity-50 sm:text-sm"
            >
              <Upload className="h-4 w-4" />
              {processingUpload ? "Processing PDF..." : "Upload PDF(s)"}
            </button>

            <button
              type="button"
              disabled={processingUpload}
              onClick={handleLoadSamplePdf}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Sparkles className="h-4 w-4 text-amber-500" />
              Load Sample PDF
            </button>

            {metas.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={handleExportAllAnnotationsBackup}
                  title="Backup bookmarks, highlights & margin notes as JSON"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <FileJson className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Backup Notes
                </button>
                <button
                  type="button"
                  onClick={() => backupInputRef.current?.click()}
                  title="Restore bookmarks, highlights & notes from backup JSON"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  Import Backup
                </button>
              </>
            )}
          </div>
        </div>

        {/* 4 Telemetry Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Saved PDF Library
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
              {hydrated ? metas.length : 0} PDFs
            </div>
            <div className="text-[11px] text-slate-400">
              {stats.totalPages} total pages indexed
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Saved Annotations
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-sky-600 dark:text-sky-400">
              {hydrated ? stats.totalAnnotations : 0}
            </div>
            <div className="text-[11px] text-slate-400">
              Highlights, bookmarks &amp; notes
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              PDF Vault Size
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-indigo-600 dark:text-indigo-400">
              {formatBytes(stats.totalBytes)}
            </div>
            <div className="text-[11px] text-slate-400">
              Webapp folder (user-data/pdfs/)
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span>Vault Persistence</span>
              <HardDrive className="h-3.5 w-3.5 text-emerald-500" />
            </div>
            <div className="mt-1 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
              Disk + Browser Cache
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {storageInfo?.persisted ? (
                <span>
                  Disk synced · {formatBytes(storageInfo.usageBytes)} cached
                </span>
              ) : (
                <span>
                  Saved in webapp `user-data/pdfs/` folder
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FILTERS & LIBRARY SHELF ==================== */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs sm:p-5 dark:border-slate-700 dark:bg-slate-900/75">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="relative md:col-span-2 lg:col-span-2">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search filenames, tags, margin notes, or full PDF text..."
              className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] py-2 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100"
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
            aria-label="Filter by COQP10 Unit"
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value as "all" | PdfUnitId)}
            className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-700 focus:border-sky-400 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200"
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
            onChange={(e) => setExamFilter(e.target.value as "all" | PdfExamScope)}
            className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-700 focus:border-sky-400 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200"
          >
            <option value="all">All Exams</option>
            <option value="cuet-pg">CUET PG · COQP10</option>
            <option value="ugc-net">UGC NET</option>
            <option value="cuet-ug">CUET UG</option>
            <option value="both">PG + NET Combined</option>
          </select>

          <select
            aria-label="Sort PDFs"
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-700 focus:border-sky-400 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200"
          >
            <option value="last-opened">Sort: Recently Opened</option>
            <option value="newest">Sort: Newly Uploaded</option>
            <option value="most-annotated">Sort: Most Annotated</option>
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

        {/* Folder Chips */}
        {folders.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-3 dark:border-slate-800">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              <FolderOpen className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              Folders:
            </span>
            <button
              type="button"
              onClick={() => setFolderFilter("all")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                folderFilter === "all"
                  ? "bg-sky-600 text-white"
                  : "bg-zinc-100 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              All ({metas.length})
            </button>
            {folders.map((folder) => (
              <button
                key={folder}
                type="button"
                onClick={() => setFolderFilter(folder)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  folderFilter === folder
                    ? "bg-sky-600 text-white"
                    : "bg-zinc-100 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {folder}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* ==================== EMPTY LIBRARY OR DOCUMENT GRID ==================== */}
      {hydrated && metas.length === 0 ? (
        <section
          onClick={() => fileInputRef.current?.click()}
          className="cursor-pointer rounded-2xl border-2 border-dashed border-zinc-300 bg-white/80 p-10 text-center transition hover:border-sky-400 hover:bg-sky-50/30 dark:border-slate-700 dark:bg-slate-900/50 dark:hover:border-sky-700 dark:hover:bg-sky-950/20"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-950/80 dark:text-sky-300">
            <FilePlus2 className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">
            Your PDF Notes Vault is Ready
          </h2>
          <p className="mx-auto mt-1.5 max-w-lg text-sm text-slate-500 dark:text-slate-400">
            Drag and drop any economics textbook, class handout, NCERT chapter, or
            PYQ booklet here — or click to browse multiple PDFs. Everything stays
            saved offline in your browser.
          </p>
          <div
            className="mt-5 flex flex-wrap justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-sky-700"
            >
              <Upload className="h-4 w-4" />
              Select PDF File(s)
            </button>
            <button
              type="button"
              onClick={handleLoadSamplePdf}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Sparkles className="h-4 w-4 text-amber-500" />
              Try Sample COQP10 Formula PDF
            </button>
          </div>
        </section>
      ) : (
        <section>
          {filteredResults.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-400">
              No saved PDFs match the current search or filters.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredResults.map(({ meta: item, textMatch }) => {
                const unitBadge = getUnitBadge(item.unitId);
                const progressPct = Math.min(
                  100,
                  Math.round(
                    (item.readingProgress.maxPageReached / Math.max(1, item.pageCount)) *
                      100
                  )
                );

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xs transition hover:border-sky-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-sky-700"
                  >
                    {/* Showcase Document Cover Stage */}
                    <div
                      onClick={() => openPdfById(item.id)}
                      style={{
                        backgroundImage: `radial-gradient(circle at 50% 0%, ${unitBadge.accentHex}22, transparent 72%)`,
                      }}
                      className="relative flex h-64 cursor-pointer flex-col items-center justify-end overflow-hidden border-b border-zinc-200/90 bg-slate-100/90 px-5 pt-11 pb-3.5 transition dark:border-slate-800 dark:bg-slate-950/90"
                    >
                      {/* Subtle Studio Top Bar (keeps cover title unobstructed) */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-3 py-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 shadow-2xs backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: unitBadge.accentHex }}
                          />
                          {item.pageCount}p · {formatBytes(item.fileSize)}
                        </span>

                        <div className="pointer-events-auto flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTogglePin(item);
                            }}
                            title={item.pinned ? "Unpin PDF" : "Pin to top"}
                            className={`rounded-lg border p-1.5 shadow-2xs backdrop-blur-md transition ${
                              item.pinned
                                ? "border-sky-600 bg-sky-600 text-white"
                                : "border-black/10 bg-white/90 text-slate-600 hover:bg-white dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300"
                            }`}
                          >
                            <Pin className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleStar(item);
                            }}
                            title={item.starred ? "Remove star" : "Star PDF"}
                            className={`rounded-lg border p-1.5 shadow-2xs backdrop-blur-md transition ${
                              item.starred
                                ? "border-amber-500 bg-amber-500 text-white"
                                : "border-black/10 bg-white/90 text-slate-600 hover:bg-white dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300"
                            }`}
                          >
                            <Star
                              className={`h-3.5 w-3.5 ${item.starred ? "fill-current" : ""}`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Elevated Paper Sheet Stack + Full Portrait Cover Sheet */}
                      <div className="relative flex h-[196px] w-[144px] items-center justify-center transition duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]">
                        {item.pageCount > 1 && (
                          <>
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 translate-x-2 translate-y-1 rotate-[3deg] rounded-lg border border-zinc-300/80 bg-white/75 shadow-xs dark:border-slate-700 dark:bg-slate-800/75"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 -translate-x-1.5 translate-y-0.5 -rotate-[2.5deg] rounded-lg border border-zinc-300/80 bg-white/85 shadow-xs dark:border-slate-700 dark:bg-slate-800/85"
                            />
                          </>
                        )}

                        <div className="relative z-10 h-full w-full overflow-hidden rounded-lg border border-zinc-300/90 bg-white shadow-[0_12px_28px_-8px_rgba(15,23,42,0.28)] ring-1 ring-black/5 transition duration-300 group-hover:shadow-[0_18px_34px_-10px_rgba(15,23,42,0.38)] dark:border-slate-600">
                          {item.thumbnailDataUrl ? (
                            <img
                              src={item.thumbnailDataUrl}
                              alt={`First page cover of ${item.title}`}
                              className="h-full w-full bg-white object-contain object-top"
                            />
                          ) : (
                            <div className="flex h-full flex-col justify-between bg-white p-3 text-left">
                              <div
                                className="h-1.5 w-10 rounded-full"
                                style={{ backgroundColor: unitBadge.accentHex }}
                              />
                              <div className="space-y-1.5">
                                <div className="line-clamp-3 text-[11px] leading-snug font-bold text-slate-800">
                                  {item.title}
                                </div>
                                <div className="font-mono text-[9px] text-slate-400">
                                  PDF · {item.pageCount}p
                                </div>
                              </div>
                              <div className="flex items-center justify-between border-t border-zinc-100 pt-1.5 text-[9px] text-slate-400">
                                <span>EconPrep</span>
                                <FileText className="h-3 w-3" />
                              </div>
                            </div>
                          )}

                          {/* Bottom Hover Action Sheen */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent px-2 pt-5 pb-2 opacity-0 transition duration-200 group-hover:opacity-100">
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-slate-900 shadow-sm">
                              <BookOpen className="h-2.5 w-2.5 text-sky-600" />
                              Open PDF
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Metadata Body */}
                    <div className="flex flex-1 flex-col p-4">
                      <div className="mb-2 flex flex-wrap items-center gap-1.5">
                        <span
                          className="rounded-md px-2 py-0.5 text-[10px] font-semibold text-white"
                          style={{ backgroundColor: unitBadge.accentHex }}
                        >
                          {unitBadge.label}
                        </span>
                        <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {item.folder}
                        </span>
                        <span className="rounded-md bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                          {getExamBadge(item.examScope)}
                        </span>
                      </div>

                      <h3
                        onClick={() => openPdfById(item.id)}
                        className="line-clamp-2 cursor-pointer text-sm font-bold text-slate-900 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
                      >
                        {item.title}
                      </h3>

                      {textMatch && (
                        <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 py-1.5 text-[11px] text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                          <span className="font-mono font-bold">p.{textMatch.page}:</span>{" "}
                          {textMatch.snippet}
                        </div>
                      )}

                      {item.tags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {item.tags.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Progress Bar & Counts */}
                      <div className="mt-auto pt-3">
                        <div className="mb-1 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="font-mono">
                            Resume p.{item.readingProgress.lastPage}/{item.pageCount}
                          </span>
                          <span className="font-mono font-semibold text-sky-700 dark:text-sky-300">
                            {progressPct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-sky-600 transition-all"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>

                        <div className="mt-2.5 flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Bookmark className="h-3 w-3 text-amber-500" />
                            {item.bookmarks.length}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Highlighter className="h-3 w-3 text-yellow-500" />
                            {item.highlights.length}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MessageSquareText className="h-3 w-3 text-sky-500" />
                            {item.pageNotes.length}
                          </span>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-slate-800">
                        <button
                          type="button"
                          disabled={openingDoc}
                          onClick={() => openPdfById(item.id)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 disabled:opacity-50"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {item.readingProgress.lastPage > 1 ? "Continue" : "Read PDF"}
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
                          title="Edit PDF title, folder, unit & tags"
                          className="rounded-xl border border-zinc-200 p-2 text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const md = exportPdfStudyMarkdown(item);
                            const blob = new Blob([md], {
                              type: "text/markdown;charset=utf-8",
                            });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `${item.title.replace(/[^a-z0-9-_]+/gi, "-").toLowerCase()}-notes.md`;
                            a.click();
                            URL.revokeObjectURL(url);
                          }}
                          title="Export saved highlights & notes (.md)"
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
                            title="Delete PDF & saved notes"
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

      {/* ==================== SINGLE PDF UPLOAD DETAILS MODAL ==================== */}
      {uploadDraft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleConfirmSingleUpload}
            className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3 border-b border-zinc-200 pb-3 dark:border-slate-800">
              <div>
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
                  <Database className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  Save PDF to Notes Vault
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {uploadDraft.fileName} · {uploadDraft.pageCount} pages ·{" "}
                  {formatBytes(uploadDraft.buffer.byteLength)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUploadDraft(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {uploadDraft.isDuplicateOf && (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                <span>
                  This exact PDF already exists as{" "}
                  <strong>&ldquo;{uploadDraft.isDuplicateOf.title}&rdquo;</strong>.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const existingId = uploadDraft.isDuplicateOf!.id;
                    setUploadDraft(null);
                    openPdfById(existingId);
                  }}
                  className="shrink-0 rounded-lg bg-amber-600 px-2.5 py-1 font-semibold text-white hover:bg-amber-700"
                >
                  Open Existing
                </button>
              </div>
            )}

            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              {uploadDraft.thumbnailDataUrl && (
                <div className="mx-auto flex shrink-0 flex-col items-center justify-center rounded-xl border border-zinc-200/90 bg-slate-100/90 p-3 dark:border-slate-700 dark:bg-slate-950/80">
                  <div className="relative h-36 w-26 overflow-hidden rounded-md border border-zinc-300 bg-white shadow-md">
                    <img
                      src={uploadDraft.thumbnailDataUrl}
                      alt={`Cover preview of ${uploadDraft.title}`}
                      className="h-full w-full object-contain object-top"
                    />
                  </div>
                  <span className="mt-1.5 font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    Page 1 Cover
                  </span>
                </div>
              )}

              <div className="min-w-0 flex-1 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Note Title
                </label>
                <input
                  type="text"
                  required
                  value={uploadDraft.title}
                  onChange={(e) =>
                    setUploadDraft({ ...uploadDraft, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-sm text-slate-900 focus:border-sky-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    COQP10 Syllabus Unit
                  </label>
                  <select
                    value={uploadDraft.unitId}
                    onChange={(e) =>
                      setUploadDraft({
                        ...uploadDraft,
                        unitId: e.target.value as PdfUnitId,
                      })
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-800 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
                    Target Exam
                  </label>
                  <select
                    value={uploadDraft.examScope}
                    onChange={(e) =>
                      setUploadDraft({
                        ...uploadDraft,
                        examScope: e.target.value as PdfExamScope,
                      })
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-800 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="all">All Economics Exams</option>
                    <option value="cuet-pg">CUET PG · COQP10</option>
                    <option value="ugc-net">UGC NET</option>
                    <option value="cuet-ug">CUET UG</option>
                    <option value="both">CUET PG + UGC NET</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Folder / Collection
                  </label>
                  <input
                    type="text"
                    list="pdf-folder-suggestions"
                    value={uploadDraft.folder}
                    onChange={(e) =>
                      setUploadDraft({ ...uploadDraft, folder: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-900 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <datalist id="pdf-folder-suggestions">
                    {Array.from(new Set([...DEFAULT_FOLDERS, ...folders])).map((f) => (
                      <option key={f} value={f} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={uploadDraft.tagsText}
                    onChange={(e) =>
                      setUploadDraft({ ...uploadDraft, tagsText: e.target.value })
                    }
                    placeholder="e.g. slutsky, is-lm, ncert"
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-900 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
              </div>
            </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-zinc-200 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setUploadDraft(null)}
                className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={processingUpload}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
              >
                <Check className="h-3.5 w-3.5" />
                Save &amp; Open Reader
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
                Edit PDF Note Details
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
                  onChange={(e) =>
                    setEditDraft({ ...editDraft, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
                        unitId: e.target.value as PdfUnitId,
                      })
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
                        examScope: e.target.value as PdfExamScope,
                      })
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="all">All Economics Exams</option>
                    <option value="cuet-pg">CUET PG · COQP10</option>
                    <option value="ugc-net">UGC NET</option>
                    <option value="cuet-ug">CUET UG</option>
                    <option value="both">CUET PG + UGC NET</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Folder
                </label>
                <input
                  type="text"
                  list="pdf-folder-suggestions"
                  value={editDraft.folder}
                  onChange={(e) =>
                    setEditDraft({ ...editDraft, folder: e.target.value })
                  }
                  className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
                  className="w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
                className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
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
