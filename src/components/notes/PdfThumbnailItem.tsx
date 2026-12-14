"use client";

import React, { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { Bookmark, MessageSquareText } from "lucide-react";

interface PdfThumbnailItemProps {
  doc: PDFDocumentProxy;
  pageNumber: number;
  isActive: boolean;
  isBookmarked: boolean;
  noteCount: number;
  highlightCount: number;
  isDarkCanvas: boolean;
  onSelect: (pageNumber: number) => void;
}

export function PdfThumbnailItem({
  doc,
  pageNumber,
  isActive,
  isBookmarked,
  noteCount,
  highlightCount,
  isDarkCanvas,
  onSelect,
}: PdfThumbnailItemProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inView, setInView] = useState(pageNumber <= 6);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { rootMargin: "220px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    let task: RenderTask | null = null;

    (async () => {
      try {
        const page = await doc.getPage(pageNumber);
        if (cancelled) return;
        const base = page.getViewport({ scale: 1 });
        const scale = 176 / Math.max(1, base.width);
        const viewport = page.getViewport({ scale });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(viewport.width * dpr));
        canvas.height = Math.max(1, Math.floor(viewport.height * dpr));
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const transform = dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined;
        task = page.render({ canvas, viewport, transform });
        await task.promise;
        if (!cancelled) {
          setRendered(true);
        }
      } catch {
        // Ignore cancelled renders on fast scroll
      }
    })();

    return () => {
      cancelled = true;
      try {
        task?.cancel();
      } catch {
        // Ignore
      }
    };
  }, [doc, pageNumber, inView]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(pageNumber)}
      className={`group relative flex w-full flex-col items-center rounded-xl border p-2.5 transition ${
        isActive
          ? "border-sky-500 bg-sky-50/80 ring-2 ring-sky-500/25 dark:border-sky-500 dark:bg-sky-950/40"
          : "border-zinc-200/90 bg-zinc-50/70 hover:border-zinc-300 hover:bg-white dark:border-slate-700/80 dark:bg-slate-900/60 dark:hover:border-slate-600 dark:hover:bg-slate-900"
      }`}
    >
      <div className="relative overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition group-hover:shadow-md dark:border-slate-700">
        {!rendered && (
          <div className="flex h-[220px] w-[166px] items-center justify-center bg-zinc-100 text-[11px] font-mono text-slate-400 dark:bg-slate-800">
            p.{pageNumber}
          </div>
        )}
        <canvas
          ref={canvasRef}
          className={`block ${rendered ? "" : "hidden"} ${
            isDarkCanvas ? "pdf-theme-night" : ""
          }`}
        />
        {isBookmarked && (
          <span
            title="Bookmarked page"
            className="absolute top-1.5 right-1.5 rounded bg-amber-500 p-1 text-white shadow-xs"
          >
            <Bookmark className="h-2.5 w-2.5 fill-current" />
          </span>
        )}
      </div>

      <div className="mt-1.5 flex w-full items-center justify-between px-1 text-[11px]">
        <span
          className={`font-mono font-semibold ${
            isActive
              ? "text-sky-700 dark:text-sky-300"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          Page {pageNumber}
        </span>
        <span className="flex items-center gap-1.5 text-[10px] text-slate-400">
          {highlightCount > 0 && (
            <span className="rounded bg-amber-100 px-1 py-0.5 font-mono font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              {highlightCount}H
            </span>
          )}
          {noteCount > 0 && (
            <span className="inline-flex items-center gap-0.5 rounded bg-sky-100 px-1 py-0.5 font-mono font-semibold text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
              <MessageSquareText className="h-2.5 w-2.5" />
              {noteCount}
            </span>
          )}
        </span>
      </div>
    </button>
  );
}
