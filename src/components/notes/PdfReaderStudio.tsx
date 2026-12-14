"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  Edit3,
  FileDown,
  FileText,
  Highlighter,
  Layers,
  ListTree,
  Maximize2,
  MessageSquarePlus,
  MessageSquareText,
  Minimize2,
  Moon,
  PanelLeft,
  PanelRight,
  RotateCw,
  ScrollText,
  Search,
  Sparkles,
  Sun,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { RichMarkdown } from "@/components/math/RichMarkdown";
import { PdfPageCanvas } from "@/components/notes/PdfPageCanvas";
import { PdfThumbnailItem } from "@/components/notes/PdfThumbnailItem";
import {
  destroyPdfDocument,
  extractPdfAllPageTexts,
  openPdfDocument,
  renderPageThumbnailDataUrl,
  resolvePdfOutline,
} from "@/lib/pdfClient";
import { exportPdfStudyMarkdown, formatBytes } from "@/lib/pdfNotesDb";
import type {
  PdfHighlight,
  PdfHighlightColor,
  PdfNoteMeta,
  PdfOutlineNode,
  PdfPageBookmark,
  PdfPageNote,
  PdfReaderFitMode,
  PdfReaderTheme,
  PdfRectPercent,
} from "@/types/pdfNote";

type LeftDrawerTab = "thumbnails" | "outline" | "bookmarks";
type RightDrawerTab = "notes" | "highlights";

interface PdfReaderStudioProps {
  meta: PdfNoteMeta;
  buffer: ArrayBuffer;
  onUpdateMeta: (next: PdfNoteMeta) => void;
  onBackToLibrary: () => void;
}

interface SearchHit {
  page: number;
  snippet: string;
}

interface PageTurnAnimState {
  key: number;
  direction: "next" | "prev";
  snapshotUrl: string;
  width: number;
  height: number;
}

function makeLocalId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function PdfReaderStudio({
  meta,
  buffer,
  onUpdateMeta,
  onBackToLibrary,
}: PdfReaderStudioProps) {
  const studioShellRef = useRef<HTMLDivElement>(null);
  const viewportScrollRef = useRef<HTMLDivElement>(null);
  const findInputRef = useRef<HTMLInputElement>(null);
  const pageElementsRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const visibilityRatiosRef = useRef<Map<number, number>>(new Map());
  const turnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const turnIdRef = useRef(0);
  const touchStartXRef = useRef<number | null>(null);
  const latestMetaRef = useRef<PdfNoteMeta>(meta);
  latestMetaRef.current = meta;

  const [pageTurnAnim, setPageTurnAnim] = useState<PageTurnAnimState | null>(null);

  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [outline, setOutline] = useState<PdfOutlineNode[]>([]);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [docError, setDocError] = useState<string | null>(null);
  const [indexingProgress, setIndexingProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);

  const [basePageSize, setBasePageSize] = useState<{ width: number; height: number }>({
    width: 595,
    height: 842,
  });
  const [viewportBox, setViewportBox] = useState<{ width: number; height: number }>({
    width: 820,
    height: 700,
  });

  // Active reader controls synced with persisted readingProgress
  const [currentPage, setCurrentPage] = useState(meta.readingProgress.lastPage);
  const [pageInput, setPageInput] = useState(String(meta.readingProgress.lastPage));
  const [zoom, setZoom] = useState(meta.readingProgress.zoom);
  const [fitMode, setFitMode] = useState<PdfReaderFitMode>(meta.readingProgress.fitMode);
  const [rotation, setRotation] = useState<0 | 90 | 180 | 270>(
    meta.readingProgress.rotation
  );
  const [viewMode, setViewMode] = useState(meta.readingProgress.viewMode);
  const [readerTheme, setReaderTheme] = useState<PdfReaderTheme>(
    meta.readingProgress.readerTheme
  );

  // Drawers & UI states
  const [leftOpen, setLeftOpen] = useState(true);
  const [leftTab, setLeftTab] = useState<LeftDrawerTab>("thumbnails");
  const [rightOpen, setRightOpen] = useState(true);
  const [rightTab, setRightTab] = useState<RightDrawerTab>("notes");
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Title rename inline
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(meta.title);

  // Find inside PDF
  const [findOpen, setFindOpen] = useState(false);
  const [findQuery, setFindQuery] = useState("");
  const [activeMatchIdx, setActiveMatchIdx] = useState(0);

  // Right Study Notes composer
  const [notesScope, setNotesScope] = useState<"page" | "all">("page");
  const [noteTitleDraft, setNoteTitleDraft] = useState("");
  const [noteContentDraft, setNoteContentDraft] = useState("");
  const [notePreview, setNotePreview] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  // Highlight filter & inline comment editor
  const [highlightColorFilter, setHighlightColorFilter] = useState<
    "all" | PdfHighlightColor
  >("all");
  const [editingHighlightNoteId, setEditingHighlightNoteId] = useState<string | null>(
    null
  );
  const [highlightNoteDraft, setHighlightNoteDraft] = useState("");

  // Load PDF document via PDF.js
  useEffect(() => {
    let active = true;
    let openedDoc: PDFDocumentProxy | null = null;
    setLoadingDoc(true);
    setDocError(null);

    openPdfDocument(buffer)
      .then(async (pdfDoc) => {
        if (!active) {
          await destroyPdfDocument(pdfDoc);
          return;
        }
        openedDoc = pdfDoc;
        setDoc(pdfDoc);
        setLoadingDoc(false);

        try {
          const p1 = await pdfDoc.getPage(1);
          const vp = p1.getViewport({ scale: 1 });
          if (active) {
            setBasePageSize({ width: vp.width, height: vp.height });
          }
          p1.cleanup();
        } catch {
          // Fallback A4 dimensions
        }

        const resolvedOutline = await resolvePdfOutline(pdfDoc);
        if (active) {
          setOutline(resolvedOutline);
        }

        // Auto-upgrade missing or older low-resolution cover thumbnails to crisp HiDPI WebP
        const curThumb = latestMetaRef.current.thumbnailDataUrl;
        const needsThumbUpgrade =
          !curThumb ||
          (curThumb.startsWith("data:image/jpeg") && curThumb.length < 32000);
        if (needsThumbUpgrade) {
          const freshThumb = await renderPageThumbnailDataUrl(pdfDoc, 1, 560);
          if (active && freshThumb) {
            onUpdateMeta({
              ...latestMetaRef.current,
              thumbnailDataUrl: freshThumb,
              updatedAt: new Date().toISOString(),
            });
          }
        }

        // Background full-text extraction for Ctrl+F & global library search
        if (!latestMetaRef.current.textIndexedAt && pdfDoc.numPages > 0) {
          setIndexingProgress({ done: 0, total: pdfDoc.numPages });
          const texts = await extractPdfAllPageTexts(pdfDoc, (done, total) => {
            if (active) setIndexingProgress({ done, total });
          });
          if (active) {
            setIndexingProgress(null);
            onUpdateMeta({
              ...latestMetaRef.current,
              pageCount: pdfDoc.numPages,
              extractedTextByPage: texts,
              textIndexedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            });
          }
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        setLoadingDoc(false);
        setDocError(
          err instanceof Error
            ? `Failed to render PDF: ${err.message}`
            : "Could not parse this PDF file."
        );
      });

    return () => {
      active = false;
      if (openedDoc) {
        destroyPdfDocument(openedDoc);
      }
    };
    // Intentionally load per document ID / binary buffer swap
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meta.id, buffer]);

  // Collapse sidebars gracefully on narrow viewports on initial mount
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setLeftOpen(false);
      setRightOpen(false);
    }
  }, []);

  // Measure center viewport for crisp Fit Width / Fit Page calculation
  useEffect(() => {
    const el = viewportScrollRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewportBox({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [leftOpen, rightOpen, findOpen]);

  // Effective scale derived from fitMode or custom zoom
  const effectiveScale = useMemo(() => {
    const isRotatedSideways = rotation === 90 || rotation === 270;
    const baseW = isRotatedSideways ? basePageSize.height : basePageSize.width;
    const baseH = isRotatedSideways ? basePageSize.width : basePageSize.height;

    if (fitMode === "width") {
      const availW = Math.max(260, viewportBox.width - 56);
      return Number(Math.min(2.6, Math.max(0.45, availW / baseW)).toFixed(3));
    }
    if (fitMode === "page") {
      const availW = Math.max(260, viewportBox.width - 56);
      const availH = Math.max(300, viewportBox.height - 64);
      const sW = availW / baseW;
      const sH = availH / baseH;
      return Number(Math.min(2.6, Math.max(0.45, Math.min(sW, sH))).toFixed(3));
    }
    return zoom;
  }, [fitMode, zoom, rotation, basePageSize, viewportBox]);

  // Sync page input field when currentPage changes
  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  // Persist readingProgress debounced cleanly
  useEffect(() => {
    const timer = setTimeout(() => {
      const cur = latestMetaRef.current;
      const clampedPage = Math.max(1, Math.min(cur.pageCount || 1, currentPage));
      const nextProgress = {
        lastPage: clampedPage,
        maxPageReached: Math.max(cur.readingProgress.maxPageReached, clampedPage),
        zoom,
        fitMode,
        rotation,
        viewMode,
        readerTheme,
      };
      const changed =
        cur.readingProgress.lastPage !== nextProgress.lastPage ||
        cur.readingProgress.maxPageReached !== nextProgress.maxPageReached ||
        cur.readingProgress.zoom !== nextProgress.zoom ||
        cur.readingProgress.fitMode !== nextProgress.fitMode ||
        cur.readingProgress.rotation !== nextProgress.rotation ||
        cur.readingProgress.viewMode !== nextProgress.viewMode ||
        cur.readingProgress.readerTheme !== nextProgress.readerTheme;

      if (changed) {
        onUpdateMeta({
          ...cur,
          readingProgress: nextProgress,
          lastOpenedAt: new Date().toISOString(),
        });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [currentPage, zoom, fitMode, rotation, viewMode, readerTheme, onUpdateMeta]);

  const scrollToPage = useCallback(
    (targetPage: number) => {
      const total = doc?.numPages ?? meta.pageCount;
      const clamped = Math.max(1, Math.min(total, Math.floor(targetPage)));

      if (viewMode !== "continuous" && clamped !== currentPage) {
        const direction: "next" | "prev" = clamped > currentPage ? "next" : "prev";
        const surfaceCanvas = pageElementsRef.current
          .get(currentPage)
          ?.querySelector("canvas") as HTMLCanvasElement | null;
        let snapshotUrl = "";
        let width = 0;
        let height = 0;
        if (surfaceCanvas && surfaceCanvas.width > 0 && surfaceCanvas.height > 0) {
          try {
            snapshotUrl = surfaceCanvas.toDataURL("image/jpeg", 0.88);
            width = surfaceCanvas.clientWidth || Math.round(surfaceCanvas.width);
            height = surfaceCanvas.clientHeight || Math.round(surfaceCanvas.height);
          } catch {
            snapshotUrl = "";
          }
        }
        if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
        setPageTurnAnim({
          key: ++turnIdRef.current,
          direction,
          snapshotUrl,
          width,
          height,
        });
        turnTimerRef.current = setTimeout(() => {
          setPageTurnAnim(null);
        }, 540);
      }

      setCurrentPage(clamped);
      if (viewMode === "continuous") {
        const node = pageElementsRef.current.get(clamped);
        if (node) {
          node.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        viewportScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [currentPage, doc?.numPages, meta.pageCount, viewMode]
  );

  useEffect(() => {
    return () => {
      if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
    };
  }, []);

  // Scroll to restored lastPage once document finishes initial load
  const restoredInitialPageRef = useRef<string | null>(null);
  useEffect(() => {
    if (!doc || loadingDoc) return;
    if (restoredInitialPageRef.current === meta.id) return;
    restoredInitialPageRef.current = meta.id;
    const savedPage = meta.readingProgress.lastPage;
    if (savedPage > 1 && viewMode === "continuous") {
      setTimeout(() => {
        const node = pageElementsRef.current.get(savedPage);
        node?.scrollIntoView({ behavior: "auto", block: "start" });
      }, 180);
    }
  }, [doc, loadingDoc, meta.id, meta.readingProgress.lastPage, viewMode]);

  const handleVisibilityChange = useCallback(
    (pageNumber: number, ratio: number) => {
      if (viewMode !== "continuous") return;
      visibilityRatiosRef.current.set(pageNumber, ratio);
      let bestPage = currentPage;
      let bestRatio = -1;
      for (const [p, r] of visibilityRatiosRef.current.entries()) {
        if (r > bestRatio) {
          bestRatio = r;
          bestPage = p;
        }
      }
      if (bestRatio > 0.12 && bestPage !== currentPage) {
        setCurrentPage(bestPage);
      }
    },
    [currentPage, viewMode]
  );

  const registerPageElement = useCallback(
    (page: number, el: HTMLDivElement | null) => {
      if (el) {
        pageElementsRef.current.set(page, el);
      } else {
        pageElementsRef.current.delete(page);
      }
    },
    []
  );

  // Search matches computed over indexed page text
  const searchHits = useMemo<SearchHit[]>(() => {
    const q = findQuery.trim().toLowerCase();
    const pages = meta.extractedTextByPage;
    if (!q || !pages || pages.length === 0) return [];
    const hits: SearchHit[] = [];
    for (let i = 0; i < pages.length; i++) {
      const txt = pages[i];
      if (!txt) continue;
      const lower = txt.toLowerCase();
      const idx = lower.indexOf(q);
      if (idx !== -1) {
        const start = Math.max(0, idx - 36);
        const end = Math.min(txt.length, idx + q.length + 56);
        const snippet =
          (start > 0 ? "..." : "") +
          txt.slice(start, end) +
          (end < txt.length ? "..." : "");
        hits.push({ page: i + 1, snippet });
      }
    }
    return hits;
  }, [findQuery, meta.extractedTextByPage]);

  useEffect(() => {
    setActiveMatchIdx(0);
    if (searchHits.length > 0) {
      scrollToPage(searchHits[0].page);
    }
    // Only auto-jump when query text changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [findQuery]);

  const jumpToSearchHit = useCallback(
    (direction: 1 | -1) => {
      if (searchHits.length === 0) return;
      const nextIdx =
        (activeMatchIdx + direction + searchHits.length) % searchHits.length;
      setActiveMatchIdx(nextIdx);
      scrollToPage(searchHits[nextIdx].page);
    },
    [activeMatchIdx, searchHits, scrollToPage]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        Boolean(target?.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f") {
        e.preventDefault();
        setFindOpen(true);
        setTimeout(() => findInputRef.current?.focus(), 20);
        return;
      }

      if (e.key === "Escape") {
        if (findOpen) {
          setFindOpen(false);
          setFindQuery("");
        }
        return;
      }

      if (isTyping) return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        scrollToPage(currentPage + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        scrollToPage(currentPage - 1);
      } else if (e.key === "=" || e.key === "+") {
        e.preventDefault();
        setFitMode("custom");
        setZoom((z) => Number(Math.min(2.6, (fitMode === "custom" ? z : effectiveScale) + 0.15).toFixed(2)));
      } else if (e.key === "-") {
        e.preventDefault();
        setFitMode("custom");
        setZoom((z) => Number(Math.max(0.5, (fitMode === "custom" ? z : effectiveScale) - 0.15).toFixed(2)));
      } else if (e.key.toLowerCase() === "b") {
        e.preventDefault();
        togglePageBookmark();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, findOpen, fitMode, effectiveScale, scrollToPage]);

  // Bookmark handlers
  const isCurrentBookmarked = useMemo(
    () => meta.bookmarks.some((b) => b.page === currentPage),
    [meta.bookmarks, currentPage]
  );

  const togglePageBookmark = useCallback(() => {
    const cur = latestMetaRef.current;
    const existing = cur.bookmarks.find((b) => b.page === currentPage);
    const nextBookmarks: PdfPageBookmark[] = existing
      ? cur.bookmarks.filter((b) => b.page !== currentPage)
      : [
          ...cur.bookmarks,
          {
            id: makeLocalId("bm"),
            page: currentPage,
            label: `Key Section · Page ${currentPage}`,
            createdAt: new Date().toISOString(),
          },
        ].sort((a, b) => a.page - b.page);

    onUpdateMeta({
      ...cur,
      bookmarks: nextBookmarks,
      updatedAt: new Date().toISOString(),
    });
  }, [currentPage, onUpdateMeta]);

  const handleRenameBookmark = (id: string, label: string) => {
    const clean = label.trim();
    if (!clean) return;
    onUpdateMeta({
      ...meta,
      bookmarks: meta.bookmarks.map((b) => (b.id === id ? { ...b, label: clean } : b)),
      updatedAt: new Date().toISOString(),
    });
  };

  // Highlight handlers
  const handleCreateHighlight = useCallback(
    (payload: {
      page: number;
      quote: string;
      color: PdfHighlightColor;
      rects: PdfRectPercent[];
    }) => {
      const cur = latestMetaRef.current;
      const newHl: PdfHighlight = {
        id: makeLocalId("hl"),
        page: payload.page,
        quote: payload.quote,
        color: payload.color,
        rects: payload.rects,
        createdAt: new Date().toISOString(),
      };
      onUpdateMeta({
        ...cur,
        highlights: [...cur.highlights, newHl].sort((a, b) => a.page - b.page),
        updatedAt: new Date().toISOString(),
      });
    },
    [onUpdateMeta]
  );

  const handleDeleteHighlight = useCallback(
    (highlightId: string) => {
      const cur = latestMetaRef.current;
      onUpdateMeta({
        ...cur,
        highlights: cur.highlights.filter((h) => h.id !== highlightId),
        updatedAt: new Date().toISOString(),
      });
    },
    [onUpdateMeta]
  );

  const handleSaveHighlightAnnotation = (highlightId: string) => {
    const cur = latestMetaRef.current;
    onUpdateMeta({
      ...cur,
      highlights: cur.highlights.map((h) =>
        h.id === highlightId ? { ...h, note: highlightNoteDraft.trim() || undefined } : h
      ),
      updatedAt: new Date().toISOString(),
    });
    setEditingHighlightNoteId(null);
    setHighlightNoteDraft("");
  };

  // Margin Notes handlers
  const handleCreateNoteFromSelection = useCallback(
    ({ page, quote }: { page: number; quote: string }) => {
      setCurrentPage(page);
      setRightOpen(true);
      setRightTab("notes");
      setNotesScope("page");
      setEditingNoteId(null);
      setNoteTitleDraft(`Excerpt Note · Page ${page}`);
      setNoteContentDraft(`> "${quote}"\n\n- **Key Takeaway:** `);
      setNotePreview(false);
    },
    []
  );

  const handleSavePageNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContentDraft.trim() && !noteTitleDraft.trim()) return;
    const now = new Date().toISOString();
    const cleanTitle =
      noteTitleDraft.trim() || `Study Note · Page ${currentPage}`;

    const nextNotes: PdfPageNote[] = editingNoteId
      ? meta.pageNotes.map((n) =>
          n.id === editingNoteId
            ? { ...n, title: cleanTitle, content: noteContentDraft, updatedAt: now }
            : n
        )
      : [
          ...meta.pageNotes,
          {
            id: makeLocalId("note"),
            page: currentPage,
            title: cleanTitle,
            content: noteContentDraft,
            tags: [],
            createdAt: now,
            updatedAt: now,
          },
        ].sort((a, b) => a.page - b.page);

    onUpdateMeta({
      ...meta,
      pageNotes: nextNotes,
      updatedAt: now,
    });
    setEditingNoteId(null);
    setNoteTitleDraft("");
    setNoteContentDraft("");
    setNotePreview(false);
  };

  const handleDeletePageNote = (noteId: string) => {
    onUpdateMeta({
      ...meta,
      pageNotes: meta.pageNotes.filter((n) => n.id !== noteId),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleCommitTitle = () => {
    setEditingTitle(false);
    const clean = titleDraft.trim();
    if (clean && clean !== meta.title) {
      onUpdateMeta({
        ...meta,
        title: clean,
        updatedAt: new Date().toISOString(),
      });
    } else {
      setTitleDraft(meta.title);
    }
  };

  const handleDownloadPdf = () => {
    const blob = new Blob([buffer], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = meta.fileName.endsWith(".pdf") ? meta.fileName : `${meta.title}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportMarkdown = () => {
    const md = exportPdfStudyMarkdown(meta);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${meta.title.replace(/[^a-z0-9-_]+/gi, "-").toLowerCase()}-notes.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleFullscreen = async () => {
    const el = studioShellRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fullscreen optional
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const totalPages = doc?.numPages ?? meta.pageCount;
  const visibleNotes = useMemo(
    () =>
      notesScope === "page"
        ? meta.pageNotes.filter((n) => n.page === currentPage)
        : meta.pageNotes,
    [meta.pageNotes, notesScope, currentPage]
  );

  const visibleHighlights = useMemo(
    () =>
      highlightColorFilter === "all"
        ? meta.highlights
        : meta.highlights.filter((h) => h.color === highlightColorFilter),
    [meta.highlights, highlightColorFilter]
  );

  const pageNums = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => i + 1),
    [totalPages]
  );

  const activeSearchPage =
    searchHits.length > 0 && searchHits[activeMatchIdx]
      ? searchHits[activeMatchIdx].page
      : -1;

  return (
    <div
      ref={studioShellRef}
      className={`flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm dark:border-slate-700 dark:bg-slate-950 ${
        isFullscreen ? "h-screen rounded-none" : "h-[calc(100vh-7.5rem)] min-h-[620px]"
      }`}
    >
      {/* ==================== TOP STUDIO COMMAND TOOLBAR ==================== */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
        {/* Left: Back + Title + Left Drawer Toggle */}
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-zinc-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Library</span>
          </button>

          <button
            type="button"
            onClick={() => setLeftOpen((v) => !v)}
            title="Toggle left sidebar (Pages, Outline & Bookmarks)"
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs transition ${
              leftOpen
                ? "border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                : "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          {editingTitle ? (
            <input
              type="text"
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={handleCommitTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCommitTitle();
                if (e.key === "Escape") {
                  setTitleDraft(meta.title);
                  setEditingTitle(false);
                }
              }}
              className="w-48 rounded-lg border border-sky-400 bg-white px-2 py-1 text-xs font-semibold text-slate-900 focus:outline-none sm:w-64 dark:bg-slate-950 dark:text-slate-100"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditingTitle(true)}
              title="Click to rename document"
              className="group flex min-w-0 items-center gap-1.5 rounded-lg px-1.5 py-1 text-left hover:bg-zinc-100 dark:hover:bg-slate-800"
            >
              <span className="max-w-[160px] truncate text-xs font-bold text-slate-900 sm:max-w-[240px] dark:text-slate-100">
                {meta.title}
              </span>
              <Edit3 className="h-3 w-3 shrink-0 text-slate-400 opacity-0 transition group-hover:opacity-100" />
            </button>
          )}

          <span className="hidden rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500 xl:inline-block dark:bg-slate-800 dark:text-slate-400">
            {totalPages}p · {formatBytes(meta.fileSize)}
          </span>
        </div>

        {/* Center: Page Controls + Zoom + Theme + Mode */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Page Jump */}
          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => scrollToPage(currentPage - 1)}
              title="Previous Page (Left Arrow)"
              className="rounded-md p-1 text-slate-600 transition hover:bg-white disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = Number(pageInput);
                if (Number.isFinite(parsed)) scrollToPage(parsed);
              }}
              className="flex items-center px-1 text-xs"
            >
              <input
                type="text"
                aria-label="Current page number"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                onBlur={() => {
                  const parsed = Number(pageInput);
                  if (Number.isFinite(parsed)) scrollToPage(parsed);
                  else setPageInput(String(currentPage));
                }}
                className="w-9 rounded border border-zinc-200 bg-white px-1 py-0.5 text-center font-mono text-[11px] font-bold text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              />
              <span className="ml-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                / {totalPages}
              </span>
            </form>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => scrollToPage(currentPage + 1)}
              title="Next Page (Right Arrow)"
              className="rounded-md p-1 text-slate-600 transition hover:bg-white disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => {
                setFitMode("custom");
                setZoom(
                  Number(Math.max(0.5, effectiveScale - 0.15).toFixed(2))
                );
              }}
              title="Zoom Out (-)"
              className="rounded-md p-1 text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <select
              aria-label="PDF zoom preset"
              value={
                fitMode === "width"
                  ? "fit-width"
                  : fitMode === "page"
                    ? "fit-page"
                    : String(Math.round(zoom * 100))
              }
              onChange={(e) => {
                const v = e.target.value;
                if (v === "fit-width") setFitMode("width");
                else if (v === "fit-page") setFitMode("page");
                else {
                  setFitMode("custom");
                  setZoom(Number(v) / 100);
                }
              }}
              className="bg-transparent px-1 font-mono text-[11px] font-semibold text-slate-700 focus:outline-none dark:text-slate-200"
            >
              <option value="fit-width">Fit Width</option>
              <option value="fit-page">Fit Page</option>
              <option value="75">75%</option>
              <option value="100">100%</option>
              <option value="125">125%</option>
              <option value="150">150%</option>
              <option value="200">200%</option>
              {fitMode === "custom" &&
                ![75, 100, 125, 150, 200].includes(Math.round(zoom * 100)) && (
                  <option value={String(Math.round(zoom * 100))}>
                    {Math.round(zoom * 100)}%
                  </option>
                )}
            </select>
            <button
              type="button"
              onClick={() => {
                setFitMode("custom");
                setZoom(
                  Number(Math.min(2.6, effectiveScale + 0.15).toFixed(2))
                );
              }}
              title="Zoom In (+)"
              className="rounded-md p-1 text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Page Flip vs Scroll Mode */}
          <div
            role="group"
            aria-label="Reader layout mode"
            className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-slate-700 dark:bg-slate-800"
          >
            <button
              type="button"
              onClick={() => setViewMode("flip")}
              title="3D Page-Turning Book View (use arrow keys or corner buttons)"
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                viewMode === "flip" || viewMode === "single"
                  ? "bg-white text-sky-700 shadow-2xs dark:bg-slate-900 dark:text-sky-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Page Flip</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPageTurnAnim(null);
                setViewMode("continuous");
              }}
              title="Continuous Vertical Scroll View"
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                viewMode === "continuous"
                  ? "bg-white text-sky-700 shadow-2xs dark:bg-slate-900 dark:text-sky-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300"
              }`}
            >
              <ScrollText className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Scroll</span>
            </button>
          </div>

          {/* Rotate */}
          <button
            type="button"
            onClick={() =>
              setRotation((r) => (((r + 90) % 360) as 0 | 90 | 180 | 270))
            }
            title="Rotate 90° clockwise"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>

          {/* Eye-Care Reader Theme */}
          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setReaderTheme("paper")}
              title="Crisp Paper mode"
              className={`rounded-md px-1.5 py-1 text-[10px] font-semibold ${
                readerTheme === "paper"
                  ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white"
                  : "text-slate-500"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setReaderTheme("sepia")}
              title="Warm Sepia eye-comfort filter"
              className={`rounded-md px-1.5 py-1 text-[10px] font-semibold ${
                readerTheme === "sepia"
                  ? "bg-amber-100 text-amber-900 shadow-2xs"
                  : "text-slate-500"
              }`}
            >
              Sepia
            </button>
            <button
              type="button"
              onClick={() => setReaderTheme("night")}
              title="Night Mode (smart inverted PDF canvas)"
              className={`rounded-md px-1.5 py-1 text-[10px] font-semibold ${
                readerTheme === "night"
                  ? "bg-slate-900 text-sky-300 shadow-2xs"
                  : "text-slate-500"
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Search, Bookmark, Exports, Companion Toggle, Fullscreen */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setFindOpen((v) => !v);
              setTimeout(() => findInputRef.current?.focus(), 20);
            }}
            title="Find text inside PDF (Ctrl+F)"
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
              findOpen
                ? "border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                : "border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Find</span>
          </button>

          <button
            type="button"
            onClick={togglePageBookmark}
            title="Bookmark current page (Shortcut: B)"
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
              isCurrentBookmarked
                ? "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
                : "border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isCurrentBookmarked ? "fill-current" : ""}`}
            />
          </button>

          <button
            type="button"
            onClick={handleExportMarkdown}
            title="Export Highlights & Study Notes (.md)"
            className="hidden items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <FileDown className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden xl:inline">.md</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            title="Download original PDF file"
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <Download className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 md:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setRightOpen((v) => !v)}
            title="Toggle Study Notes & Highlights panel"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              rightOpen
                ? "border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                : "border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <PanelRight className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Notes</span>
            {meta.pageNotes.length + meta.highlights.length > 0 && (
              <span className="rounded-full bg-sky-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                {meta.pageNotes.length + meta.highlights.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Optional Find Bar */}
      {findOpen && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 bg-amber-50/90 px-4 py-2 text-xs dark:border-amber-900/60 dark:bg-amber-950/40">
          <div className="flex flex-1 items-center gap-2">
            <Search className="h-3.5 w-3.5 text-amber-700 dark:text-amber-300" />
            <input
              ref={findInputRef}
              type="text"
              value={findQuery}
              onChange={(e) => setFindQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  jumpToSearchHit(e.shiftKey ? -1 : 1);
                }
              }}
              placeholder={
                meta.textIndexedAt
                  ? "Find text inside this PDF (Enter for next)..."
                  : "Indexing PDF pages for full-text search..."
              }
              className="w-full max-w-sm rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs text-slate-900 focus:border-amber-500 focus:outline-none dark:border-amber-800 dark:bg-slate-900 dark:text-slate-100"
            />
            {findQuery.trim() && (
              <span className="font-mono text-[11px] font-semibold text-amber-800 dark:text-amber-200">
                {searchHits.length > 0
                  ? `${activeMatchIdx + 1} / ${searchHits.length} pages matched`
                  : "0 matches"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={searchHits.length === 0}
              onClick={() => jumpToSearchHit(-1)}
              className="rounded-md border border-amber-300 bg-white p-1 text-amber-800 hover:bg-amber-100 disabled:opacity-40 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-200"
              title="Previous match"
            >
              <ChevronUp className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={searchHits.length === 0}
              onClick={() => jumpToSearchHit(1)}
              className="rounded-md border border-amber-300 bg-white p-1 text-amber-800 hover:bg-amber-100 disabled:opacity-40 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-200"
              title="Next match"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setFindOpen(false);
                setFindQuery("");
              }}
              className="ml-1 rounded-md p-1 text-amber-800 hover:bg-amber-200/60 dark:text-amber-300"
              aria-label="Close search bar"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== 3-PANE STUDIO WORKSPACE ==================== */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* LEFT SIDEBAR: Thumbnails | Outline | Bookmarks */}
        {leftOpen && (
          <aside className="flex w-64 shrink-0 flex-col border-r border-zinc-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-3 border-b border-zinc-200 text-[11px] font-semibold dark:border-slate-800">
              <button
                type="button"
                onClick={() => setLeftTab("thumbnails")}
                className={`flex items-center justify-center gap-1 py-2.5 transition ${
                  leftTab === "thumbnails"
                    ? "border-b-2 border-sky-600 text-sky-700 dark:text-sky-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Pages
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("outline")}
                className={`flex items-center justify-center gap-1 py-2.5 transition ${
                  leftTab === "outline"
                    ? "border-b-2 border-sky-600 text-sky-700 dark:text-sky-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                }`}
              >
                <ListTree className="h-3.5 w-3.5" />
                TOC
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("bookmarks")}
                className={`flex items-center justify-center gap-1 py-2.5 transition ${
                  leftTab === "bookmarks"
                    ? "border-b-2 border-sky-600 text-sky-700 dark:text-sky-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                Marks ({meta.bookmarks.length})
              </button>
            </div>

            <div className="thin-scrollbar flex-1 overflow-y-auto p-3">
              {leftTab === "thumbnails" && doc && (
                <div className="space-y-3">
                  {pageNums.map((p) => (
                    <PdfThumbnailItem
                      key={p}
                      doc={doc}
                      pageNumber={p}
                      isActive={p === currentPage}
                      isBookmarked={meta.bookmarks.some((b) => b.page === p)}
                      noteCount={meta.pageNotes.filter((n) => n.page === p).length}
                      highlightCount={meta.highlights.filter((h) => h.page === p).length}
                      isDarkCanvas={readerTheme === "night"}
                      onSelect={scrollToPage}
                    />
                  ))}
                </div>
              )}

              {leftTab === "outline" && (
                <div>
                  {outline.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-zinc-200 p-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      This PDF does not contain an embedded Table of Contents outline. Use{" "}
                      <strong className="text-slate-700 dark:text-slate-200">Pages</strong>{" "}
                      or <strong className="text-slate-700 dark:text-slate-200">Marks</strong>{" "}
                      to navigate sections!
                    </div>
                  ) : (
                    <OutlineTree
                      nodes={outline}
                      currentPage={currentPage}
                      onJump={scrollToPage}
                    />
                  )}
                </div>
              )}

              {leftTab === "bookmarks" && (
                <div className="space-y-2.5">
                  {findQuery.trim() && searchHits.length > 0 && (
                    <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50/70 p-2.5 dark:border-amber-900/60 dark:bg-amber-950/30">
                      <div className="mb-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                        Search Hits ({searchHits.length})
                      </div>
                      <div className="space-y-1.5">
                        {searchHits.map((hit, idx) => (
                          <button
                            key={hit.page}
                            type="button"
                            onClick={() => {
                              setActiveMatchIdx(idx);
                              scrollToPage(hit.page);
                            }}
                            className={`w-full rounded-lg border px-2 py-1.5 text-left text-[11px] transition ${
                              idx === activeMatchIdx
                                ? "border-amber-400 bg-white text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-slate-100"
                                : "border-transparent bg-white/70 text-slate-600 hover:bg-white dark:bg-slate-900/60 dark:text-slate-300"
                            }`}
                          >
                            <span className="font-mono font-bold text-amber-700 dark:text-amber-300">
                              p.{hit.page}:
                            </span>{" "}
                            <span className="line-clamp-2">{hit.snippet}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {meta.bookmarks.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-zinc-200 p-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      No bookmarked pages yet. Press{" "}
                      <kbd className="rounded border px-1 py-0.5 font-mono text-[10px]">
                        B
                      </kbd>{" "}
                      or click the Bookmark icon while reading!
                    </div>
                  ) : (
                    meta.bookmarks.map((bm) => (
                      <div
                        key={bm.id}
                        className={`rounded-xl border p-2.5 text-xs ${
                          bm.page === currentPage
                            ? "border-amber-300 bg-amber-50/60 dark:border-amber-800 dark:bg-amber-950/30"
                            : "border-zinc-200 bg-zinc-50/80 dark:border-slate-700 dark:bg-slate-800/60"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => scrollToPage(bm.page)}
                            className="font-mono text-[11px] font-bold text-sky-700 hover:underline dark:text-sky-300"
                          >
                            Page {bm.page} →
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateMeta({
                                ...meta,
                                bookmarks: meta.bookmarks.filter((x) => x.id !== bm.id),
                                updatedAt: new Date().toISOString(),
                              })
                            }
                            className="rounded p-1 text-slate-400 hover:text-rose-600"
                            title="Delete bookmark"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                        <input
                          type="text"
                          defaultValue={bm.label}
                          onBlur={(e) => handleRenameBookmark(bm.id, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handleRenameBookmark(bm.id, e.currentTarget.value);
                              e.currentTarget.blur();
                            }
                          }}
                          className="mt-1 w-full rounded border border-transparent bg-transparent px-1 py-0.5 text-xs font-medium text-slate-800 hover:border-zinc-300 focus:border-sky-400 focus:bg-white focus:outline-none dark:text-slate-100 dark:focus:bg-slate-900"
                        />
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {indexingProgress && (
              <div className="border-t border-zinc-200 bg-zinc-50 px-3 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400">
                Indexing text for search ({indexingProgress.done}/{indexingProgress.total})...
              </div>
            )}
          </aside>
        )}

        {/* CENTER VIEWPORT */}
        <main
          ref={viewportScrollRef}
          className={`thin-scrollbar relative flex-1 overflow-auto px-4 py-6 ${
            readerTheme === "night"
              ? "bg-slate-950"
              : readerTheme === "sepia"
                ? "bg-[#EFE7D6] dark:bg-slate-900"
                : "bg-zinc-200/70 dark:bg-slate-950"
          }`}
        >
          {loadingDoc && (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <FileText className="h-8 w-8 animate-pulse text-sky-500" />
              Loading PDF canvas &amp; interactive text layer...
            </div>
          )}

          {docError && (
            <div className="mx-auto max-w-md rounded-2xl border border-rose-200 bg-white p-6 text-center text-sm text-rose-700 shadow-xs dark:border-rose-900 dark:bg-slate-900 dark:text-rose-300">
              <p className="font-semibold">{docError}</p>
              <button
                type="button"
                onClick={onBackToLibrary}
                className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
              >
                Return to Notes Library
              </button>
            </div>
          )}

          {!loadingDoc && !docError && doc && viewMode === "continuous" && (
            <div className="space-y-6">
              {pageNums.map((p) => (
                <PdfPageCanvas
                  key={`${meta.id}-p-${p}`}
                  doc={doc}
                  pageNumber={p}
                  scale={effectiveScale}
                  rotation={rotation}
                  readerTheme={readerTheme}
                  highlights={meta.highlights.filter((h) => h.page === p)}
                  searchQuery={findQuery}
                  isActiveSearchPage={p === activeSearchPage}
                  isSingleMode={false}
                  onVisibilityChange={handleVisibilityChange}
                  onCreateHighlight={handleCreateHighlight}
                  onCreateNoteFromSelection={handleCreateNoteFromSelection}
                  onDeleteHighlight={handleDeleteHighlight}
                  registerPageElement={registerPageElement}
                />
              ))}
            </div>
          )}

          {!loadingDoc && !docError && doc && viewMode !== "continuous" && (
            <div
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartXRef.current;
                const endX = e.changedTouches[0]?.clientX;
                touchStartXRef.current = null;
                if (startX === null || typeof endX !== "number") return;
                const delta = endX - startX;
                if (delta < -55 && currentPage < totalPages) {
                  scrollToPage(currentPage + 1);
                } else if (delta > 55 && currentPage > 1) {
                  scrollToPage(currentPage - 1);
                }
              }}
              className="pdf-book-stage relative mx-auto flex min-h-full w-fit flex-col items-center justify-center py-2"
            >
              {/* Side Page-Turn Buttons flanking the sheet */}
              <div className="relative flex items-center gap-3">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => scrollToPage(currentPage - 1)}
                  title="Turn to previous page (Left Arrow)"
                  aria-label="Turn to previous page"
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300/90 bg-white/90 text-slate-700 shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-white disabled:pointer-events-none disabled:opacity-25 md:inline-flex dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {/* Active Book Sheet + 3D Turning Leaf Overlay */}
                <div className="relative">
                  {/* Underlay snapshot on backward page turn so old page clears cleanly as prev page sweeps over */}
                  {pageTurnAnim?.direction === "prev" && pageTurnAnim.snapshotUrl && (
                    <div
                      aria-hidden="true"
                      style={{
                        width: `${pageTurnAnim.width}px`,
                        height: `${pageTurnAnim.height}px`,
                      }}
                      className="pointer-events-none absolute top-0 left-1/2 z-0 -translate-x-1/2 overflow-hidden rounded-lg border border-zinc-300/90 bg-white shadow-md dark:border-slate-700"
                    >
                      <img
                        src={pageTurnAnim.snapshotUrl}
                        alt=""
                        className={`h-full w-full object-fill ${
                          readerTheme === "night"
                            ? "pdf-theme-night"
                            : readerTheme === "sepia"
                              ? "pdf-theme-sepia"
                              : ""
                        }`}
                      />
                    </div>
                  )}

                  {/* Active Page (sweeps back on prev turn, softly reveals underneath on next turn) */}
                  <div
                    key={
                      pageTurnAnim?.direction === "prev"
                        ? `flip-prev-${pageTurnAnim.key}`
                        : pageTurnAnim?.direction === "next"
                          ? `flip-next-base-${pageTurnAnim.key}`
                          : "flip-steady"
                    }
                    className={`relative z-10 ${
                      pageTurnAnim?.direction === "prev"
                        ? "pdf-animate-turn-prev-page"
                        : pageTurnAnim?.direction === "next"
                          ? "pdf-animate-reveal-under"
                          : ""
                    }`}
                  >
                    <PdfPageCanvas
                      key={`${meta.id}-p-${currentPage}`}
                      doc={doc}
                      pageNumber={currentPage}
                      scale={effectiveScale}
                      rotation={rotation}
                      readerTheme={readerTheme}
                      highlights={meta.highlights.filter((h) => h.page === currentPage)}
                      searchQuery={findQuery}
                      isActiveSearchPage={currentPage === activeSearchPage}
                      isSingleMode={true}
                      showBookChrome={totalPages > 1}
                      hasNextPage={currentPage < totalPages}
                      onTurnNext={() => scrollToPage(currentPage + 1)}
                      onVisibilityChange={handleVisibilityChange}
                      onCreateHighlight={handleCreateHighlight}
                      onCreateNoteFromSelection={handleCreateNoteFromSelection}
                      onDeleteHighlight={handleDeleteHighlight}
                      registerPageElement={registerPageElement}
                    />
                  </div>

                  {/* Turning Outgoing Page Leaf Overlay (Next page 3D flip across left spine) */}
                  {pageTurnAnim?.direction === "next" && pageTurnAnim.snapshotUrl && (
                    <div
                      key={`flip-leaf-${pageTurnAnim.key}`}
                      aria-hidden="true"
                      style={{
                        width: `${pageTurnAnim.width}px`,
                        height: `${pageTurnAnim.height}px`,
                      }}
                      className="pdf-animate-turn-next-leaf pointer-events-none absolute top-0 left-1/2 z-20 -translate-x-1/2 overflow-hidden rounded-lg border border-zinc-300 bg-white shadow-2xl"
                    >
                      <img
                        src={pageTurnAnim.snapshotUrl}
                        alt=""
                        className={`h-full w-full object-fill ${
                          readerTheme === "night"
                            ? "pdf-theme-night"
                            : readerTheme === "sepia"
                              ? "pdf-theme-sepia"
                              : ""
                        }`}
                      />
                      {/* Dynamic spine fold & page curl lighting gradient */}
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/20 via-transparent to-white/25" />
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => scrollToPage(currentPage + 1)}
                  title="Turn to next page (Right Arrow)"
                  aria-label="Turn to next page"
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300/90 bg-white/90 text-slate-700 shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-white disabled:pointer-events-none disabled:opacity-25 md:inline-flex dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile / Quick Floating Turn Controls */}
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-zinc-300/80 bg-white/90 px-3 py-1.5 text-xs shadow-sm backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/90">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => scrollToPage(currentPage - 1)}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold text-slate-700 hover:bg-zinc-100 disabled:opacity-35 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <span className="font-mono text-[11px] font-bold text-sky-700 dark:text-sky-300">
                  {currentPage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => scrollToPage(currentPage + 1)}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold text-slate-700 hover:bg-zinc-100 disabled:opacity-35 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </main>

        {/* RIGHT COMPANION DRAWER: Page Notes + Highlights */}
        {rightOpen && (
          <aside className="flex w-80 shrink-0 flex-col border-l border-zinc-200 bg-white lg:w-96 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-2 border-b border-zinc-200 text-xs font-semibold dark:border-slate-800">
              <button
                type="button"
                onClick={() => setRightTab("notes")}
                className={`flex items-center justify-center gap-1.5 py-2.5 transition ${
                  rightTab === "notes"
                    ? "border-b-2 border-sky-600 text-sky-700 dark:text-sky-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                }`}
              >
                <MessageSquareText className="h-3.5 w-3.5" />
                Margin Notes ({meta.pageNotes.length})
              </button>
              <button
                type="button"
                onClick={() => setRightTab("highlights")}
                className={`flex items-center justify-center gap-1.5 py-2.5 transition ${
                  rightTab === "highlights"
                    ? "border-b-2 border-amber-500 text-amber-700 dark:text-amber-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                }`}
              >
                <Highlighter className="h-3.5 w-3.5" />
                Highlights ({meta.highlights.length})
              </button>
            </div>

            {rightTab === "notes" && (
              <div className="flex min-h-0 flex-1 flex-col">
                {/* Note Composer */}
                <form
                  onSubmit={handleSavePageNote}
                  className="border-b border-zinc-200 bg-[#FAFAFA] p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
                      <MessageSquarePlus className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      {editingNoteId
                        ? "Edit Note"
                        : `Add Note on Page ${currentPage}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotePreview((v) => !v)}
                      className="inline-flex items-center gap-1 rounded border border-zinc-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      <Sparkles className="h-2.5 w-2.5 text-sky-500" />
                      {notePreview ? "Edit" : "Preview LaTeX"}
                    </button>
                  </div>

                  <input
                    type="text"
                    value={noteTitleDraft}
                    onChange={(e) => setNoteTitleDraft(e.target.value)}
                    placeholder={`Heading (default: Study Note · Page ${currentPage})`}
                    className="mb-2 w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />

                  {notePreview ? (
                    <div className="min-h-[84px] rounded-lg border border-zinc-200 bg-white p-2.5 text-xs dark:border-slate-700 dark:bg-slate-900">
                      {noteContentDraft.trim() ? (
                        <RichMarkdown text={noteContentDraft} />
                      ) : (
                        <span className="text-slate-400">
                          Nothing to preview yet.
                        </span>
                      )}
                    </div>
                  ) : (
                    <textarea
                      rows={3}
                      value={noteContentDraft}
                      onChange={(e) => setNoteContentDraft(e.target.value)}
                      placeholder="Write Markdown + LaTeX math (e.g. $MRS_{xy} = MU_x/MU_y$), key takeaways, or PYQ connections..."
                      className="w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  )}

                  <div className="mt-2 flex items-center justify-end gap-2">
                    {editingNoteId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNoteId(null);
                          setNoteTitleDraft("");
                          setNoteContentDraft("");
                        }}
                        className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      className="rounded-lg bg-sky-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-sky-700"
                    >
                      {editingNoteId ? "Update Note" : "Save Page Note"}
                    </button>
                  </div>
                </form>

                {/* Notes Filter Strip */}
                <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-2 text-[11px] dark:border-slate-800">
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setNotesScope("page")}
                      className={`rounded-md px-2 py-0.5 font-semibold ${
                        notesScope === "page"
                          ? "bg-sky-600 text-white"
                          : "bg-zinc-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      Page {currentPage}
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotesScope("all")}
                      className={`rounded-md px-2 py-0.5 font-semibold ${
                        notesScope === "all"
                          ? "bg-sky-600 text-white"
                          : "bg-zinc-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      All Pages ({meta.pageNotes.length})
                    </button>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    Tip: Select PDF text to quote
                  </span>
                </div>

                {/* Notes Feed */}
                <div className="thin-scrollbar flex-1 space-y-2.5 overflow-y-auto p-3">
                  {visibleNotes.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-zinc-200 p-5 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      {notesScope === "page"
                        ? `No margin notes saved on Page ${currentPage} yet.`
                        : "No margin notes saved in this PDF yet."}
                    </div>
                  ) : (
                    visibleNotes.map((note) => (
                      <div
                        key={note.id}
                        className="rounded-xl border border-zinc-200 bg-white p-3 shadow-2xs dark:border-slate-700 dark:bg-slate-800/60"
                      >
                        <div className="mb-1.5 flex items-start justify-between gap-2">
                          <div>
                            <button
                              type="button"
                              onClick={() => scrollToPage(note.page)}
                              className="font-mono text-[10px] font-bold text-sky-700 hover:underline dark:text-sky-300"
                            >
                              Page {note.page}
                            </button>
                            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                              {note.title}
                            </h4>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(note.id);
                                setNoteTitleDraft(note.title);
                                setNoteContentDraft(note.content);
                                setNotePreview(false);
                              }}
                              className="rounded p-1 text-slate-400 hover:text-sky-600"
                              title="Edit note"
                            >
                              <Edit3 className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePageNote(note.id)}
                              className="rounded p-1 text-slate-400 hover:text-rose-600"
                              title="Delete note"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <div className="text-xs text-slate-700 dark:text-slate-200">
                          <RichMarkdown text={note.content} />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {rightTab === "highlights" && (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-200 px-3 py-2 text-[11px] dark:border-slate-800">
                  {(["all", "yellow", "green", "blue", "pink"] as const).map(
                    (col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setHighlightColorFilter(col)}
                        className={`rounded-md px-2 py-0.5 font-semibold capitalize transition ${
                          highlightColorFilter === col
                            ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                            : "bg-zinc-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {col}
                      </button>
                    )
                  )}
                </div>

                <div className="thin-scrollbar flex-1 space-y-2.5 overflow-y-auto p-3">
                  {visibleHighlights.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-zinc-200 p-5 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      Drag-select any text on a PDF page to highlight excerpts in
                      4 colors or attach margin notes.
                    </div>
                  ) : (
                    visibleHighlights.map((hl) => (
                      <div
                        key={hl.id}
                        className="rounded-xl border border-zinc-200 bg-white p-3 text-xs shadow-2xs dark:border-slate-700 dark:bg-slate-800/60"
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => scrollToPage(hl.page)}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-sky-700 hover:underline dark:text-sky-300"
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                hl.color === "yellow"
                                  ? "bg-yellow-400"
                                  : hl.color === "green"
                                    ? "bg-emerald-400"
                                    : hl.color === "blue"
                                      ? "bg-sky-400"
                                      : "bg-pink-400"
                              }`}
                            />
                            Page {hl.page} →
                          </button>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingHighlightNoteId(hl.id);
                                setHighlightNoteDraft(hl.note ?? "");
                              }}
                              className="rounded p-1 text-slate-400 hover:text-sky-600"
                              title="Annotate highlight"
                            >
                              <Edit3 className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteHighlight(hl.id)}
                              className="rounded p-1 text-slate-400 hover:text-rose-600"
                              title="Remove highlight"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        <blockquote className="border-l-2 border-zinc-300 pl-2.5 text-slate-700 italic dark:border-slate-600 dark:text-slate-200">
                          &ldquo;{hl.quote}&rdquo;
                        </blockquote>

                        {editingHighlightNoteId === hl.id ? (
                          <div className="mt-2 space-y-1.5">
                            <input
                              type="text"
                              value={highlightNoteDraft}
                              onChange={(e) => setHighlightNoteDraft(e.target.value)}
                              placeholder="Add concise study note..."
                              className="w-full rounded-lg border border-sky-400 bg-white px-2 py-1 text-xs text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                            />
                            <div className="flex justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditingHighlightNoteId(null)}
                                className="rounded px-2 py-0.5 text-[10px] font-semibold text-slate-500"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSaveHighlightAnnotation(hl.id)}
                                className="rounded bg-sky-600 px-2 py-0.5 text-[10px] font-semibold text-white"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        ) : hl.note ? (
                          <p className="mt-1.5 rounded-lg bg-zinc-50 px-2 py-1 text-[11px] text-slate-600 dark:bg-slate-900/70 dark:text-slate-300">
                            {hl.note}
                          </p>
                        ) : null}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}

function OutlineTree({
  nodes,
  currentPage,
  onJump,
  depth = 0,
}: {
  nodes: PdfOutlineNode[];
  currentPage: number;
  onJump: (page: number) => void;
  depth?: number;
}) {
  return (
    <ul className={depth > 0 ? "mt-1 space-y-1 border-l border-zinc-200 pl-2.5 dark:border-slate-700" : "space-y-1"}>
      {nodes.map((node, idx) => (
        <li key={`${depth}-${idx}-${node.title}`}>
          <button
            type="button"
            disabled={node.pageNumber === null}
            onClick={() => node.pageNumber && onJump(node.pageNumber)}
            className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition ${
              node.pageNumber === currentPage
                ? "bg-sky-50 font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
                : "text-slate-700 hover:bg-zinc-100 dark:text-slate-200 dark:hover:bg-slate-800"
            } disabled:opacity-50`}
          >
            <span className="truncate">{node.title}</span>
            {node.pageNumber !== null && (
              <span className="shrink-0 font-mono text-[10px] text-slate-400">
                p.{node.pageNumber}
              </span>
            )}
          </button>
          {node.items.length > 0 && (
            <OutlineTree
              nodes={node.items}
              currentPage={currentPage}
              onJump={onJump}
              depth={depth + 1}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
