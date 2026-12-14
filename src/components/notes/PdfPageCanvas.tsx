"use client";

import React, { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, PDFPageProxy, RenderTask, TextLayer } from "pdfjs-dist";
import { Check, Copy, Highlighter, MessageSquarePlus, Trash2, X } from "lucide-react";
import { getPdfJs } from "@/lib/pdfClient";
import type {
  PdfHighlight,
  PdfHighlightColor,
  PdfReaderTheme,
  PdfRectPercent,
} from "@/types/pdfNote";

interface SelectionPopupState {
  quote: string;
  rects: PdfRectPercent[];
  anchorX: number;
  anchorY: number;
}

interface PdfPageCanvasProps {
  doc: PDFDocumentProxy;
  pageNumber: number;
  scale: number;
  rotation: 0 | 90 | 180 | 270;
  readerTheme: PdfReaderTheme;
  highlights: PdfHighlight[];
  searchQuery: string;
  isActiveSearchPage: boolean;
  isSingleMode: boolean;
  showBookChrome?: boolean;
  hasNextPage?: boolean;
  onTurnNext?: () => void;
  onVisibilityChange?: (pageNumber: number, ratio: number) => void;
  onCreateHighlight: (payload: {
    page: number;
    quote: string;
    color: PdfHighlightColor;
    rects: PdfRectPercent[];
  }) => void;
  onCreateNoteFromSelection: (payload: { page: number; quote: string }) => void;
  onDeleteHighlight: (highlightId: string) => void;
  registerPageElement?: (page: number, el: HTMLDivElement | null) => void;
}

const HIGHLIGHT_BG: Record<PdfHighlightColor, string> = {
  yellow: "rgba(250, 204, 21, 0.36)",
  green: "rgba(52, 211, 153, 0.34)",
  blue: "rgba(56, 189, 248, 0.34)",
  pink: "rgba(244, 114, 182, 0.34)",
};

const COLOR_DOT: Record<PdfHighlightColor, string> = {
  yellow: "bg-yellow-400 hover:bg-yellow-500",
  green: "bg-emerald-400 hover:bg-emerald-500",
  blue: "bg-sky-400 hover:bg-sky-500",
  pink: "bg-pink-400 hover:bg-pink-500",
};

function mergeClientRects(
  clientRects: DOMRectList,
  containerRect: DOMRect
): PdfRectPercent[] {
  if (containerRect.width <= 0 || containerRect.height <= 0) return [];
  const raw: PdfRectPercent[] = [];
  for (let i = 0; i < clientRects.length; i++) {
    const r = clientRects[i];
    if (r.width < 2 || r.height < 2) continue;
    const leftPct = Math.max(
      0,
      Math.min(100, ((r.left - containerRect.left) / containerRect.width) * 100)
    );
    const topPct = Math.max(
      0,
      Math.min(100, ((r.top - containerRect.top) / containerRect.height) * 100)
    );
    const widthPct = Math.max(
      0.2,
      Math.min(100 - leftPct, (r.width / containerRect.width) * 100)
    );
    const heightPct = Math.max(
      0.2,
      Math.min(100 - topPct, (r.height / containerRect.height) * 100)
    );
    raw.push({
      leftPct: Number(leftPct.toFixed(2)),
      topPct: Number(topPct.toFixed(2)),
      widthPct: Number(widthPct.toFixed(2)),
      heightPct: Number(heightPct.toFixed(2)),
    });
  }
  // Deduplicate virtually identical overlapping boxes
  const unique: PdfRectPercent[] = [];
  for (const r of raw) {
    const duplicate = unique.some(
      (u) =>
        Math.abs(u.leftPct - r.leftPct) < 0.25 &&
        Math.abs(u.topPct - r.topPct) < 0.25 &&
        Math.abs(u.widthPct - r.widthPct) < 0.25 &&
        Math.abs(u.heightPct - r.heightPct) < 0.25
    );
    if (!duplicate) unique.push(r);
  }
  return unique.slice(0, 64);
}

export function PdfPageCanvas({
  doc,
  pageNumber,
  scale,
  rotation,
  readerTheme,
  highlights,
  searchQuery,
  isActiveSearchPage,
  isSingleMode,
  showBookChrome = false,
  hasNextPage = false,
  onTurnNext,
  onVisibilityChange,
  onCreateHighlight,
  onCreateNoteFromSelection,
  onDeleteHighlight,
  registerPageElement,
}: PdfPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(isSingleMode || pageNumber <= 2);
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({
    width: Math.round(595 * scale),
    height: Math.round(842 * scale),
  });
  const [rendered, setRendered] = useState(false);
  const [selectionPopup, setSelectionPopup] = useState<SelectionPopupState | null>(null);
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [activeHighlightId, setActiveHighlightId] = useState<string | null>(null);

  useEffect(() => {
    registerPageElement?.(pageNumber, wrapperRef.current);
    return () => {
      registerPageElement?.(pageNumber, null);
    };
  }, [pageNumber, registerPageElement]);

  // Track viewport visibility for lazy rendering & active page telemetry
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    if (isSingleMode) {
      setInView(true);
      onVisibilityChange?.(pageNumber, 1);
      return;
    }

    const lazyObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "700px 0px" }
    );
    lazyObs.observe(el);

    const activeObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          onVisibilityChange?.(pageNumber, entry.intersectionRatio);
        }
      },
      { threshold: [0, 0.15, 0.35, 0.55, 0.8] }
    );
    activeObs.observe(el);

    return () => {
      lazyObs.disconnect();
      activeObs.disconnect();
    };
  }, [pageNumber, isSingleMode, onVisibilityChange]);

  // Render PDF Canvas + TextLayer whenever page enters view or viewport/scale/rotation changes
  useEffect(() => {
    let cancelled = false;
    let renderTask: RenderTask | null = null;
    let textLayerInstance: TextLayer | null = null;
    let pageProxy: PDFPageProxy | null = null;

    (async () => {
      try {
        pageProxy = await doc.getPage(pageNumber);
        if (cancelled) return;

        const viewport = pageProxy.getViewport({ scale, rotation });
        const cssW = Math.max(1, Math.round(viewport.width));
        const cssH = Math.max(1, Math.round(viewport.height));
        setDimensions({ width: cssW, height: cssH });

        if (!inView) {
          setRendered(false);
          return;
        }

        const canvas = canvasRef.current;
        const textDiv = textLayerRef.current;
        if (!canvas || !textDiv) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        canvas.width = Math.max(1, Math.floor(viewport.width * dpr));
        canvas.height = Math.max(1, Math.floor(viewport.height * dpr));
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const transform = dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined;
        renderTask = pageProxy.render({ canvas, viewport, transform });

        const pdfjs = await getPdfJs();
        if (cancelled) return;

        textDiv.innerHTML = "";
        textDiv.style.width = `${cssW}px`;
        textDiv.style.height = `${cssH}px`;
        textDiv.style.setProperty("--total-scale-factor", String(viewport.scale));

        const textContent = await pageProxy.getTextContent();
        if (cancelled) return;

        textLayerInstance = new pdfjs.TextLayer({
          textContentSource: textContent,
          container: textDiv,
          viewport,
        });

        await Promise.all([renderTask.promise, textLayerInstance.render()]);
        if (!cancelled) {
          setRendered(true);
        }
      } catch {
        // Ignore RenderingCancelledException on fast zoom / scroll
      }
    })();

    return () => {
      cancelled = true;
      try {
        renderTask?.cancel();
      } catch {
        // Ignore
      }
      try {
        textLayerInstance?.cancel();
      } catch {
        // Ignore
      }
    };
  }, [doc, pageNumber, scale, rotation, inView]);

  // Apply search hit styling across rendered textLayer spans
  useEffect(() => {
    const textDiv = textLayerRef.current;
    if (!textDiv || !rendered) return;
    const needle = searchQuery.trim().toLowerCase();
    const spans = textDiv.querySelectorAll("span");
    spans.forEach((span) => {
      span.classList.remove("pdf-search-match", "pdf-search-match-active");
      if (!needle) return;
      const content = (span.textContent ?? "").toLowerCase();
      if (content.includes(needle)) {
        span.classList.add(
          isActiveSearchPage ? "pdf-search-match-active" : "pdf-search-match"
        );
      }
    });
  }, [searchQuery, isActiveSearchPage, rendered]);

  const handleMouseUp = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      setSelectionPopup(null);
      return;
    }
    const quote = sel.toString().replace(/\s+/g, " ").trim();
    if (!quote || quote.length < 2) {
      setSelectionPopup(null);
      return;
    }
    const surface = surfaceRef.current;
    const textDiv = textLayerRef.current;
    if (!surface || !textDiv) return;

    const range = sel.getRangeAt(0);
    if (!textDiv.contains(range.commonAncestorContainer)) {
      setSelectionPopup(null);
      return;
    }

    const surfaceRect = surface.getBoundingClientRect();
    const rects = mergeClientRects(range.getClientRects(), surfaceRect);
    if (rects.length === 0) {
      setSelectionPopup(null);
      return;
    }

    const rangeRect = range.getBoundingClientRect();
    const anchorX = Math.max(
      90,
      Math.min(
        surfaceRect.width - 90,
        rangeRect.left - surfaceRect.left + rangeRect.width / 2
      )
    );
    const anchorY = Math.max(12, rangeRect.top - surfaceRect.top - 10);

    setSelectionPopup({ quote, rects, anchorX, anchorY });
    setCopiedQuote(false);
  };

  const triggerHighlight = (color: PdfHighlightColor) => {
    if (!selectionPopup) return;
    onCreateHighlight({
      page: pageNumber,
      quote: selectionPopup.quote,
      color,
      rects: selectionPopup.rects,
    });
    window.getSelection()?.removeAllRanges();
    setSelectionPopup(null);
  };

  const triggerNoteFromSelection = () => {
    if (!selectionPopup) return;
    onCreateNoteFromSelection({
      page: pageNumber,
      quote: selectionPopup.quote,
    });
    window.getSelection()?.removeAllRanges();
    setSelectionPopup(null);
  };

  const copySelection = async () => {
    if (!selectionPopup) return;
    try {
      await navigator.clipboard.writeText(selectionPopup.quote);
      setCopiedQuote(true);
      setTimeout(() => setCopiedQuote(false), 1500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const themeClass =
    readerTheme === "night"
      ? "pdf-theme-night"
      : readerTheme === "sepia"
        ? "pdf-theme-sepia"
        : "";

  return (
    <div
      ref={wrapperRef}
      data-page-number={pageNumber}
      className="relative mx-auto flex flex-col items-center"
    >
      <div
        ref={surfaceRef}
        onMouseUp={handleMouseUp}
        style={{
          width: `${dimensions.width}px`,
          height: `${dimensions.height}px`,
        }}
        className={`relative overflow-visible rounded-lg border transition-shadow ${
          showBookChrome ? "pdf-page-stack-depth" : "shadow-md"
        } ${
          isActiveSearchPage
            ? "border-amber-400 ring-2 ring-amber-400/50"
            : "border-zinc-300/90 dark:border-slate-700"
        } bg-white`}
      >
        {!rendered && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-100/80 text-xs font-medium text-slate-400 dark:bg-slate-800/80">
            Rendering Page {pageNumber}...
          </div>
        )}

        <canvas
          ref={canvasRef}
          className={`block rounded-lg ${themeClass}`}
        />

        {/* Persisted Visual Highlights Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
        >
          {highlights.map((hl) => (
            <React.Fragment key={hl.id}>
              {hl.rects.map((rect, idx) => (
                <button
                  key={`${hl.id}-${idx}`}
                  type="button"
                  title={hl.quote || "Saved highlight (click to manage)"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHighlightId((prev) => (prev === hl.id ? null : hl.id));
                  }}
                  style={{
                    left: `${rect.leftPct}%`,
                    top: `${rect.topPct}%`,
                    width: `${rect.widthPct}%`,
                    height: `${rect.heightPct}%`,
                    backgroundColor: HIGHLIGHT_BG[hl.color],
                  }}
                  className={`pointer-events-auto absolute rounded-[2px] transition hover:brightness-95 ${
                    activeHighlightId === hl.id ? "ring-1 ring-slate-700" : ""
                  }`}
                />
              ))}
            </React.Fragment>
          ))}
        </div>

        {/* Interactive Selectable Text Layer */}
        <div ref={textLayerRef} className="pdf-textLayer" />

        {/* Clicked Highlight Delete Popover */}
        {activeHighlightId && (
          <div className="absolute top-3 right-3 z-30 flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/95 px-3 py-1.5 text-xs shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
            <Highlighter className="h-3.5 w-3.5 text-amber-500" />
            <span className="max-w-[180px] truncate text-slate-700 dark:text-slate-200">
              {highlights.find((h) => h.id === activeHighlightId)?.quote || "Highlight"}
            </span>
            <button
              type="button"
              onClick={() => {
                onDeleteHighlight(activeHighlightId);
                setActiveHighlightId(null);
              }}
              className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2 py-0.5 font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
            >
              <Trash2 className="h-3 w-3" /> Remove
            </button>
            <button
              type="button"
              onClick={() => setActiveHighlightId(null)}
              className="rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              aria-label="Close highlight action"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Text Selection Floating Action Bar */}
        {selectionPopup && (
          <div
            style={{
              left: `${selectionPopup.anchorX}px`,
              top: `${selectionPopup.anchorY}px`,
              transform: "translate(-50%, -100%)",
            }}
            onMouseDown={(e) => e.stopPropagation()}
            className="absolute z-30 flex items-center gap-1 rounded-xl border border-zinc-200 bg-white/95 px-2 py-1.5 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95"
          >
            {(["yellow", "green", "blue", "pink"] as PdfHighlightColor[]).map(
              (col) => (
                <button
                  key={col}
                  type="button"
                  title={`Highlight in ${col}`}
                  onClick={() => triggerHighlight(col)}
                  className={`h-5 w-5 rounded-full border border-black/15 transition hover:scale-110 ${COLOR_DOT[col]}`}
                />
              )
            )}
            <span className="mx-1 h-4 w-px bg-zinc-200 dark:bg-slate-700" />
            <button
              type="button"
              onClick={copySelection}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-zinc-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {copiedQuote ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Copy
                </>
              )}
            </button>
            <button
              type="button"
              onClick={triggerNoteFromSelection}
              className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-sky-700"
            >
              <MessageSquarePlus className="h-3 w-3" /> Margin Note
            </button>
            <button
              type="button"
              onClick={() => setSelectionPopup(null)}
              className="rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              aria-label="Dismiss selection bar"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {showBookChrome && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-[3] w-5 rounded-l-lg bg-gradient-to-r from-slate-900/12 via-slate-900/4 to-transparent"
          />
        )}

        {showBookChrome && hasNextPage && onTurnNext && (
          <button
            type="button"
            onClick={onTurnNext}
            title="Click corner to turn to next page →"
            aria-label="Turn page corner forward"
            className="group/corner absolute right-0 bottom-0 z-20 h-9 w-9 overflow-hidden rounded-br-lg focus:outline-none"
          >
            <span className="absolute right-0 bottom-0 h-0 w-0 border-t-[20px] border-r-[20px] border-t-transparent border-r-zinc-300/90 transition-all duration-200 group-hover/corner:border-t-[30px] group-hover/corner:border-r-[30px] group-hover/corner:border-r-sky-500/85 dark:border-r-slate-600/90" />
            <span className="absolute right-[5px] bottom-[5px] h-0 w-0 border-b-[15px] border-l-[15px] border-b-white/95 border-l-transparent shadow-xs transition-all duration-200 group-hover/corner:right-[7px] group-hover/corner:bottom-[7px] group-hover/corner:border-b-[22px] group-hover/corner:border-l-[22px]" />
          </button>
        )}
      </div>

      <div className="mt-1.5 font-mono text-[11px] text-slate-400 dark:text-slate-500">
        Page {pageNumber} of {doc.numPages}
      </div>
    </div>
  );
}
