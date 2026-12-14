"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, History, Search, X } from "lucide-react";
import { UNIT_BY_ID } from "@/data/syllabus";
import { ALL_PYQS } from "@/data/pyqs";
import { CUET_UG_PYQS } from "@/data/cuetUgPyqs";
import { UGC_NET_PYQS } from "@/data/ugcNetPyqs";

interface PyqSearchResult {
  id: string;
  source: "cuet" | "ugc" | "cuet-ug";
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  keywords: string;
}

export function QuickSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState<
    "all" | "cuet" | "ugc" | "cuet-ug"
  >("all");
  const totalPyqsCount =
    ALL_PYQS.length + UGC_NET_PYQS.length + CUET_UG_PYQS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);

  useEffect(() => {
    if (open) {
      setHasOpenedOnce(true);
      setQuery("");
      setActiveIndex(0);
      const dialog = dialogRef.current!;
      dialog.showModal();
      inputRef.current?.focus();
      return () => dialog.close();
    }
  }, [open]);

  // Lazily build PYQ search index only on first modal open
  const indexItems = useMemo<PyqSearchResult[]>(() => {
    if (!hasOpenedOnce) return [];
    const cuetItems: PyqSearchResult[] = ALL_PYQS.map((pyq) => {
      const unit = UNIT_BY_ID[pyq.unitId];
      const cleanPrompt = pyq.prompt.replace(/\$/g, "");
      return {
        id: pyq.id,
        source: "cuet",
        title: `${pyq.year} ${pyq.shiftLabel} Q${pyq.qNum}: ${cleanPrompt}`,
        subtitle: `${unit?.shortTitle ?? ""} · ${pyq.explanation.replace(/\$/g, "").slice(0, 95)}`,
        badge: pyq.highYield ? "CUET PG · High-Yield" : "CUET PG",
        href: `/?tab=drill&qId=${encodeURIComponent(pyq.id)}`,
        keywords: `${pyq.id} cuet pg ${pyq.year} ${pyq.shiftLabel} q${pyq.qNum} ${pyq.prompt} ${pyq.assertion ?? ""} ${pyq.reason ?? ""} ${pyq.statements?.join(" ") ?? ""} ${pyq.explanation} ${pyq.options.join(" ")} ${unit?.title ?? ""}`.toLowerCase(),
      };
    });

    const ugcItems: PyqSearchResult[] = UGC_NET_PYQS.map((pyq) => {
      const unit = UNIT_BY_ID[pyq.unitId];
      const cleanPrompt = pyq.prompt.replace(/\$/g, "");
      return {
        id: pyq.id,
        source: "ugc",
        title: `Q${pyq.qIndex} (${pyq.paperTitle}): ${cleanPrompt}`,
        subtitle: `${unit?.shortTitle ?? ""} · ${pyq.subtopicCode} ${pyq.subtopicTitle}`,
        badge: "UGC NET",
        href: `/ugc-net?qId=${encodeURIComponent(pyq.id)}`,
        keywords: `${pyq.id} q${pyq.qIndex} ugc net ${pyq.paperTitle} ${pyq.subtopicCode} ${pyq.subtopicTitle} ${pyq.prompt} ${pyq.explanation} ${pyq.options.join(" ")} ${unit?.title ?? ""}`.toLowerCase(),
      };
    });

    const cuetUgItems: PyqSearchResult[] = CUET_UG_PYQS.map((pyq) => {
      const unit = UNIT_BY_ID[pyq.unitId];
      const cleanPrompt = pyq.prompt.replace(/\$/g, "");
      return {
        id: pyq.id,
        source: "cuet-ug",
        title: `${pyq.year} Paper ${pyq.paperNumber} Q${pyq.paperQNum}: ${cleanPrompt}`,
        subtitle: `${unit?.shortTitle ?? ""} · ${pyq.subtopicCode} ${pyq.subtopicTitle}`,
        badge: `CUET UG · ${pyq.year}`,
        href: `/cuet-ug?qId=${encodeURIComponent(pyq.id)}`,
        keywords: `${pyq.id} cuet ug ${pyq.year} ${pyq.paperTitle} q${pyq.paperQNum} q${pyq.subtopicQNum} ${pyq.subtopicCode} ${pyq.subtopicTitle} ${pyq.prompt} ${pyq.contextPassage ?? ""} ${pyq.options.join(" ")} ${unit?.title ?? ""}`.toLowerCase(),
      };
    });

    return [...cuetItems, ...ugcItems, ...cuetUgItems];
  }, [hasOpenedOnce]);

  const filtered = useMemo(() => {
    const base =
      sourceFilter === "all"
        ? indexItems
        : indexItems.filter((item) => item.source === sourceFilter);
    const q = query.trim().toLowerCase();
    if (!q) {
      return base.slice(0, 12);
    }
    const terms = q.split(/\s+/);
    return base
      .filter((item) => terms.every((t) => item.keywords.includes(t)))
      .slice(0, 20);
  }, [indexItems, query, sourceFilter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, sourceFilter]);

  useEffect(() => {
    if (document.activeElement === inputRef.current) {
      dialogRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({block: "nearest"});
    }
  }, [activeIndex, filtered]);

  if (!open) return null;

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.target !== inputRef.current) return;
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      navigateTo(filtered[activeIndex].href);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="ap-search-dialog"
      onCancel={onClose}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search PYQs"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            aria-label="Search all questions"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded="true"
            aria-controls="question-results"
            aria-activedescendant={filtered[activeIndex] ? "result-" + activeIndex : undefined}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={"Search " + totalPyqsCount.toLocaleString() + " questions…"}
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-slate-400 hover:bg-zinc-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-100 bg-zinc-50/70 px-4 py-2 text-[11px] dark:border-slate-800 dark:bg-slate-950/40">
          {(
            [
              { id: "all", label: `All (${totalPyqsCount})` },
              { id: "cuet", label: `CUET PG (${ALL_PYQS.length})` },
              { id: "ugc", label: `UGC NET (${UGC_NET_PYQS.length})` },
              { id: "cuet-ug", label: `CUET UG (${CUET_UG_PYQS.length})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSourceFilter(f.id)}
              className={`rounded-md px-2 py-0.5 font-semibold transition ${
                sourceFilter === f.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-zinc-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div id="question-results" role="listbox" aria-label="Question results" className="thin-scrollbar max-h-[55dvh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching PYQs found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      id={"result-" + idx}
                      data-active={isActive}
                      role="option"
                      aria-selected={isActive}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateTo(item.href)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isActive
                          ? "bg-indigo-50 text-indigo-950 dark:bg-indigo-950/60 dark:text-indigo-50"
                          : "hover:bg-zinc-50 dark:hover:bg-slate-800/60"
                      }`}
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <History className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                            {item.title}
                          </span>
                          <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {item.badge}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                          {item.subtitle}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" /> Open PYQ
            </span>
            <span>Esc Close</span>
          </div>
          <span className="hidden sm:inline">Question search</span>
        </div>
      </div>
    </dialog>
  );
}
