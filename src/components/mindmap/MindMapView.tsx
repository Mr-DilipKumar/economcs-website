"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  Eye,
  EyeOff,
  HelpCircle,
  Layers,
  Network,
  Search,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import {
  branchMatchesCoverage,
  getEventPyqId,
  getMapsBySubject,
  isEventExtensionForBranch,
  MIND_MAP_BOOKREF,
  MIND_MAP_BY_ID,
  MIND_MAP_COVERAGE_LEGEND,
  MIND_MAP_DATASET,
  MIND_MAP_DISPLAY_ORDER,
  MIND_MAP_EVENTS,
  MIND_MAP_GROUPS,
  MIND_MAP_PAPERS,
  MIND_MAP_SHORT_PAPERS,
  MIND_MAP_SOURCES,
  MIND_MAP_SUBJECTS,
} from "@/data/mindMap";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import type {
  MindMapCoverageKey,
  MindMapEntry,
  MindMapStatus,
} from "@/types/mindMap";

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[–—−-]/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function getStatusBadgeClasses(status: MindMapStatus): string {
  switch (status) {
    case "PYQ extension":
      return "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70";
    case "Both + extension":
      return "bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/70";
    case "Syllabus only":
      return "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70";
    case "Study detail":
      return "bg-zinc-100 text-slate-600 border-zinc-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
    case "Syllabus + PYQ":
    default:
      return "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70";
  }
}

export function MindMapView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { state, hydrated } = useStudyStore();

  const subjectParam = searchParams.get("subject");
  const topicParam = searchParams.get("topic");
  const nodeParam = searchParams.get("node");
  const extraParam = searchParams.get("extra");
  const coverageParam = searchParams.get("coverage");
  const queryParam = searchParams.get("q");

  const [searchInput, setSearchInput] = useState(queryParam ?? "");

  useEffect(() => {
    setSearchInput(queryParam ?? "");
  }, [queryParam]);

  const activeSubject: string | null = useMemo(() => {
    if (subjectParam === null) return null;
    const idx = Number(subjectParam);
    if (!Number.isInteger(idx) || idx < 0 || idx >= MIND_MAP_SUBJECTS.length) {
      return null;
    }
    return MIND_MAP_SUBJECTS[idx];
  }, [subjectParam]);

  const activeTopic: MindMapEntry | null = useMemo(() => {
    if (topicParam === null) return null;
    const id = Number(topicParam);
    if (!Number.isInteger(id)) return null;
    return MIND_MAP_BY_ID[id] ?? null;
  }, [topicParam]);

  const focusedNodeIdx: number | null = useMemo(() => {
    if (nodeParam === null) return null;
    const idx = Number(nodeParam);
    if (!Number.isInteger(idx) || idx < 0 || idx > 5) return null;
    return idx;
  }, [nodeParam]);

  const extraOnly = extraParam === "1" || extraParam === "true";

  const activeCoverage: MindMapCoverageKey | null = useMemo(() => {
    if (coverageParam === "both" || coverageParam === "extra" || coverageParam === "syll") {
      return coverageParam;
    }
    return null;
  }, [coverageParam]);

  const trimmedQuery = searchInput.trim();
  const isSearchMode = trimmedQuery.length > 0;

  // Per-topic expand/collapse subtopics & recall reveal state
  const [openBranches, setOpenBranches] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
    true,
  ]);
  const [openEvidence, setOpenEvidence] = useState<boolean[]>(() =>
    Array.from({ length: 6 }, (_, idx) => focusedNodeIdx === idx)
  );
  const [recallOpen, setRecallOpen] = useState(false);

  useEffect(() => {
    setOpenBranches([true, true, true, true, true, true]);
    setOpenEvidence(
      Array.from({ length: 6 }, (_, idx) => focusedNodeIdx === idx)
    );
    setRecallOpen(false);
  }, [activeTopic?.id, focusedNodeIdx]);

  // Overall stats across Mind Map PYQ links
  const solvedCountAcrossMap = useMemo(() => {
    if (!hydrated) return 0;
    let count = 0;
    for (const ev of MIND_MAP_EVENTS) {
      const pyqId = getEventPyqId(ev);
      if (pyqId && state.pyqPracticeAnswers[pyqId]) {
        count++;
      }
    }
    return count;
  }, [hydrated, state.pyqPracticeAnswers]);

  // Live search results across maps, branches, leaves, and 525 PYQ entries
  const searchResults = useMemo(() => {
    if (!isSearchMode) return [];
    const terms = normalizeSearchText(trimmedQuery).split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];
    const match = (hay: string) => terms.every((t) => hay.includes(t));
    const qNumMatch = trimmedQuery.match(/\bq(\d+)\b/i);
    const requestedQNum = qNumMatch ? qNumMatch[1] : null;

    const items: Array<{
      map: MindMapEntry;
      branchIdx: number | null;
      preview: string;
      pyqId: string | null;
    }> = [];

    for (const m of MIND_MAP_DATASET.maps) {
      if (match(normalizeSearchText(`${m.subject} ${m.title}`))) {
        items.push({
          map: m,
          branchIdx: null,
          preview: m.branches.map((b) => b.title).join(" · "),
          pyqId: null,
        });
        continue;
      }

      for (let j = 0; j < m.branches.length; j++) {
        const b = m.branches[j];
        const base = normalizeSearchText(`${m.title} ${m.subject} ${b.title}`);
        const matchingEvent = b.refs
          .map((refIdx) => MIND_MAP_EVENTS[refIdx])
          .find((ev) => {
            if (!ev) return false;
            const okQ = !requestedQNum || String(ev.n) === requestedQNum;
            return (
              okQ &&
              match(
                `${base} ${normalizeSearchText(
                  `${MIND_MAP_PAPERS[ev.p]} ${MIND_MAP_SHORT_PAPERS[ev.p]} Q${ev.n} ${ev.label}`
                )}`
              )
            );
          });

        const matchingLeaf = b.leaves.find((leaf) =>
          match(`${base} ${normalizeSearchText(leaf)}`)
        );

        if (matchingEvent || matchingLeaf || match(base)) {
          items.push({
            map: m,
            branchIdx: j,
            preview: matchingEvent
              ? `${MIND_MAP_PAPERS[matchingEvent.p]} · Q${matchingEvent.n} · ${matchingEvent.label}`
              : matchingLeaf || b.title,
            pyqId: matchingEvent ? getEventPyqId(matchingEvent) : null,
          });
        }
      }
    }
    return items;
  }, [isSearchMode, trimmedQuery]);

  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    const params = new URLSearchParams(searchParams.toString());
    if (val.trim()) {
      params.set("q", val.trim());
    } else {
      params.delete("q");
    }
    const qs = params.toString();
    router.replace(qs ? `/mind-map?${qs}` : "/mind-map", { scroll: false });
  };

  const countSolvedForRefs = (refs: number[]) => {
    if (!hydrated) return 0;
    let count = 0;
    for (const refIdx of refs) {
      const ev = MIND_MAP_EVENTS[refIdx];
      if (!ev) continue;
      const pyqId = getEventPyqId(ev);
      if (pyqId && state.pyqPracticeAnswers[pyqId]) count++;
    }
    return count;
  };

  // Current subject accent color when inside subject or topic view
  const activeAccentHex = useMemo(() => {
    if (activeTopic) return MIND_MAP_GROUPS[activeTopic.subject]?.[0] ?? "#157766";
    if (activeSubject) return MIND_MAP_GROUPS[activeSubject]?.[0] ?? "#157766";
    return "#166b5d";
  }, [activeSubject, activeTopic]);

  const allBranchesExpanded = openBranches.every(Boolean);

  return (
    <div className="w-full space-y-6 px-4 py-7 sm:px-6 lg:px-8">
      {/* Top Hero & Integrated Search / Coverage Toolbar */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Network className="h-3.5 w-3.5" />
              COQP10 Visual Knowledge Tree · {MIND_MAP_SUBJECTS.length} Subjects ·{" "}
              {MIND_MAP_DATASET.maps.length} Topic Maps ·{" "}
              {MIND_MAP_EVENTS.length} Linked PYQs
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              CUET PG Economics — Preparation Mind Map
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
              Study every syllabus concept visually through{" "}
              {MIND_MAP_SUBJECTS.length} subject branches and{" "}
              {MIND_MAP_DATASET.maps.length} topic maps mapped directly to all{" "}
              {MIND_MAP_EVENTS.length} official 2022–2026 PYQ entries (
              {hydrated ? `${solvedCountAcrossMap}/${MIND_MAP_EVENTS.length}` : `0/${MIND_MAP_EVENTS.length}`}{" "}
              practiced).
            </p>
          </div>

          {/* Search Mind Map */}
          <div className="relative w-full sm:w-80 lg:w-96">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search topic, concept, author, or 2025 Q24..."
              aria-label="Search preparation mind map"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pr-9 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Clear mind map search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Source Coverage Filter Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/mind-map"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                !isSearchMode && !activeCoverage && !activeSubject && !activeTopic
                  ? "bg-emerald-700 text-white shadow-xs dark:bg-emerald-600"
                  : "border border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <Network className="h-3.5 w-3.5" />
              All 8 Subjects Tree
            </Link>

            {(Object.keys(MIND_MAP_COVERAGE_LEGEND) as MindMapCoverageKey[]).map(
              (key) => {
                const active = !isSearchMode && activeCoverage === key;
                return (
                  <Link
                    key={key}
                    href={`/mind-map?coverage=${key}`}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-emerald-700 text-white shadow-xs dark:bg-emerald-600"
                        : "border border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {MIND_MAP_COVERAGE_LEGEND[key].title}
                  </Link>
                );
              }
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <a
              href={MIND_MAP_SOURCES["NTA syllabus"]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Official NTA Syllabus
              <ExternalLink className="h-3 w-3" />
            </a>
            <Link
              href="/?tab=drill"
              className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Open PYQ Drill (525 Qs)
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Centered Mind Map Canvas */}
      <div className="mx-auto w-full max-w-6xl space-y-6">
        {/* Breadcrumb Navigation Bar (shown on nested views & search) */}
        {(activeSubject || activeTopic || activeCoverage || isSearchMode) && (
          <nav
            aria-label="Mind Map Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Link
              href="/mind-map"
              className="text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Subject map
            </Link>
            {activeTopic && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <Link
                  href={`/mind-map?subject=${MIND_MAP_SUBJECTS.indexOf(activeTopic.subject)}`}
                  className="text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  {activeTopic.subject}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {activeTopic.title}
                </span>
              </>
            )}
            {!activeTopic && activeSubject && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {activeSubject}
                </span>
              </>
            )}
            {!activeTopic && !activeSubject && activeCoverage && !isSearchMode && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {MIND_MAP_COVERAGE_LEGEND[activeCoverage].title}
                </span>
              </>
            )}
            {isSearchMode && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Search: &ldquo;{trimmedQuery}&rdquo;
                </span>
              </>
            )}
          </nav>
        )}

        {/* ==================== VIEW A: LIVE SEARCH RESULTS ==================== */}
        {isSearchMode && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                  Topic &amp; PYQ Search
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                  {searchResults.length}{" "}
                  {searchResults.length === 1 ? "matching branch" : "matching branches"}{" "}
                  for &ldquo;{trimmedQuery}&rdquo;
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Exit Search
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  No matching branches or PYQ references found.
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Try a concept (&ldquo;big push&rdquo;, &ldquo;trade policy&rdquo;), an economist, or a question code (&ldquo;2025 Q24&rdquo;).
                </p>
              </div>
            ) : (
              <div className="grid gap-3">
                {searchResults.map((res, idx) => {
                  const accent =
                    MIND_MAP_GROUPS[res.map.subject]?.[0] ?? "#157766";
                  const targetHref =
                    res.branchIdx === null
                      ? `/mind-map?topic=${res.map.id}`
                      : `/mind-map?topic=${res.map.id}&node=${res.branchIdx}`;

                  return (
                    <div
                      key={`${res.map.id}-${res.branchIdx ?? "all"}-${idx}`}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs transition hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-900/75 dark:hover:border-emerald-700"
                      style={{ borderLeftWidth: "4px", borderLeftColor: accent }}
                    >
                      <Link href={targetHref} className="min-w-0 flex-1">
                        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {res.map.subject} · {res.map.title}
                        </div>
                        <h3 className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                          {res.branchIdx === null
                            ? res.map.title
                            : res.map.branches[res.branchIdx].title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                          {res.preview}
                        </p>
                      </Link>
                      {res.pyqId && (
                        <Link
                          href={`/?tab=drill&qId=${encodeURIComponent(res.pyqId)}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                        >
                          Practice PYQ
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ==================== VIEW B: COVERAGE FILTER ==================== */}
        {!isSearchMode && activeCoverage && !activeTopic && !activeSubject && (
          <section className="space-y-6">
            <div>
              <div className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                Browse by Source Coverage
              </div>
              <h2 className="mt-0.5 text-2xl font-bold text-slate-900 dark:text-slate-50">
                {MIND_MAP_COVERAGE_LEGEND[activeCoverage].title}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {MIND_MAP_COVERAGE_LEGEND[activeCoverage].description}
              </p>
            </div>

            {MIND_MAP_SUBJECTS.map((subj) => {
              const entries = getMapsBySubject(subj).flatMap((m) =>
                m.branches
                  .map((b, j) => ({ m, b, j }))
                  .filter(({ b }) => branchMatchesCoverage(b, activeCoverage))
              );
              if (entries.length === 0) return null;
              const accent = MIND_MAP_GROUPS[subj]?.[0] ?? "#157766";

              return (
                <div key={subj} className="space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    {subj}
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      ({entries.length})
                    </span>
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {entries.map(({ m, b, j }) => (
                      <Link
                        key={`${m.id}-${j}`}
                        href={`/mind-map?topic=${m.id}&node=${j}${activeCoverage === "extra" ? "&extra=1" : ""}`}
                        className="rounded-xl border border-zinc-200 bg-white p-3.5 shadow-2xs transition hover:border-emerald-300 hover:bg-emerald-50/30 dark:border-slate-700 dark:bg-slate-900/75 dark:hover:border-emerald-700 dark:hover:bg-slate-800/80"
                        style={{ borderLeftWidth: "3px", borderLeftColor: accent }}
                      >
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {b.title}
                        </div>
                        <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                          {m.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* ==================== VIEW C: TOPIC MAP DETAIL TREE ==================== */}
        {!isSearchMode && activeTopic && (() => {
          const displayIdx = MIND_MAP_DISPLAY_ORDER.indexOf(activeTopic.id);
          const prevTopicId =
            displayIdx > 0 ? MIND_MAP_DISPLAY_ORDER[displayIdx - 1] : null;
          const nextTopicId =
            displayIdx >= 0 && displayIdx < MIND_MAP_DISPLAY_ORDER.length - 1
              ? MIND_MAP_DISPLAY_ORDER[displayIdx + 1]
              : null;
          const refSourceName = MIND_MAP_BOOKREF[String(activeTopic.id)];
          const refSourceUrl = refSourceName ? MIND_MAP_SOURCES[refSourceName] : null;
          const topicSolved = countSolvedForRefs(activeTopic.refs);

          return (
            <section className="space-y-5">
              {/* Topic Summary Header */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-bold text-white"
                        style={{ backgroundColor: activeAccentHex }}
                      >
                        {activeTopic.subject}
                      </span>
                      {activeTopic.extra && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/60 dark:text-amber-300">
                          <Sparkles className="h-3 w-3" />
                          PYQ Extension Topic
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-50">
                      {activeTopic.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      <strong className="text-slate-800 dark:text-slate-200">
                        Syllabus connection:
                      </strong>{" "}
                      {activeTopic.anchor}
                    </p>
                  </div>

                  {refSourceUrl && refSourceName && (
                    <a
                      href={refSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-zinc-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      {refSourceName}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3.5 dark:border-slate-800">
                  <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {activeTopic.refs.length} distinct PYQ entries across this map
                    {hydrated && activeTopic.refs.length > 0
                      ? ` · ${topicSolved} practiced`
                      : ""}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      const nextVal = !allBranchesExpanded;
                      setOpenBranches(Array.from({ length: 6 }, () => nextVal));
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    {allBranchesExpanded ? (
                      <>
                        <ChevronsDownUp className="h-3.5 w-3.5" />
                        Collapse all subtopics
                      </>
                    ) : (
                      <>
                        <ChevronsUpDown className="h-3.5 w-3.5" />
                        Expand all subtopics
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Tree Root Pill */}
              <div
                className="mx-auto w-max max-w-full rounded-lg px-4 py-1.5 text-center text-xs font-bold tracking-wide text-white shadow-xs"
                style={{ backgroundColor: activeAccentHex }}
              >
                Subtopics and PYQ Evidence
              </div>

              {/* 2-Column Mind Map Spine & Subtopic Branches */}
              <div
                className="mindmap-tree"
                style={{ "--mm-accent": activeAccentHex } as React.CSSProperties}
              >
                {activeTopic.branches.map((branch, bIdx) => {
                  const isBranchOpen = openBranches[bIdx] ?? true;
                  const isEvidenceOpen = openEvidence[bIdx] ?? false;
                  const isHighlighted = focusedNodeIdx === bIdx;

                  return (
                    <div
                      key={`${activeTopic.id}-${bIdx}`}
                      id={`node-${bIdx}`}
                      className={`mindmap-branch rounded-xl border bg-white shadow-2xs transition dark:bg-slate-900/80 ${
                        isHighlighted
                          ? "border-emerald-500 ring-2 ring-emerald-500/30 dark:border-emerald-400"
                          : "border-zinc-200 dark:border-slate-700"
                      }`}
                      style={{
                        borderLeftWidth: "4px",
                        borderLeftColor: activeAccentHex,
                      }}
                    >
                      {/* Subtopic Header Toggle */}
                      <button
                        type="button"
                        onClick={() =>
                          setOpenBranches((prev) =>
                            prev.map((v, i) => (i === bIdx ? !v : v))
                          )
                        }
                        aria-expanded={isBranchOpen}
                        className="flex w-full items-center justify-between gap-2 px-4 py-3.5 text-left"
                      >
                        <span className="flex items-center gap-2 text-sm font-bold text-slate-900 sm:text-base dark:text-slate-50">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: activeAccentHex }}
                          />
                          {branch.title}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-slate-400">
                            {branch.refs.length} PYQs
                          </span>
                          {isBranchOpen ? (
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          )}
                        </span>
                      </button>

                      {isBranchOpen && (
                        <div className="px-4 pb-4">
                          <span
                            className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(
                              branch.status
                            )}`}
                          >
                            {branch.status}
                          </span>

                          {/* Concept Leaves */}
                          <ul className="mindmap-leaves mt-3 text-slate-700 dark:text-slate-200">
                            {branch.leaves.map((leaf, lIdx) => (
                              <li key={lIdx}>{leaf}</li>
                            ))}
                          </ul>

                          {/* Expandable PYQ Evidence Drawer */}
                          {branch.refs.length > 0 ? (
                            <div className="mt-3 border-t border-zinc-200/80 pt-2.5 dark:border-slate-800">
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenEvidence((prev) =>
                                    prev.map((v, i) => (i === bIdx ? !v : v))
                                  )
                                }
                                aria-expanded={isEvidenceOpen}
                                className="flex w-full items-center justify-between py-1 text-left text-xs font-bold text-emerald-700 hover:underline dark:text-emerald-400"
                              >
                                <span>
                                  {branch.refs.length}{" "}
                                  {branch.refs.length === 1
                                    ? "question reference"
                                    : "question references"}
                                </span>
                                {isEvidenceOpen ? (
                                  <ChevronDown className="h-3.5 w-3.5" />
                                ) : (
                                  <ChevronRight className="h-3.5 w-3.5" />
                                )}
                              </button>

                              {isEvidenceOpen && (
                                <ul className="mt-2 divide-y divide-zinc-200/70 dark:divide-slate-800">
                                  {branch.refs.map((refIdx) => {
                                    const ev = MIND_MAP_EVENTS[refIdx];
                                    if (!ev) return null;
                                    const isExt = isEventExtensionForBranch(
                                      ev,
                                      activeTopic.id,
                                      bIdx
                                    );
                                    const pyqId = getEventPyqId(ev);
                                    const practice =
                                      hydrated && pyqId
                                        ? state.pyqPracticeAnswers[pyqId]
                                        : undefined;

                                    return (
                                      <li
                                        key={refIdx}
                                        className={`py-2 text-xs ${
                                          extraOnly && isExt
                                            ? "rounded-lg bg-amber-50/70 px-2 dark:bg-amber-950/30"
                                            : ""
                                        }`}
                                      >
                                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                                          <div className="flex flex-wrap items-center gap-1.5">
                                            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                                              {MIND_MAP_PAPERS[ev.p]} · Q{ev.n}
                                            </span>
                                            {ev.orig !== null && ev.orig !== ev.n && (
                                              <span className="text-[11px] text-slate-400">
                                                Original Q{ev.orig}
                                              </span>
                                            )}
                                            {isExt && (
                                              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                                                Extension
                                              </span>
                                            )}
                                            {ev.d && (
                                              <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-rose-950/70 dark:text-rose-300">
                                                Marked dropped
                                              </span>
                                            )}
                                            {practice && (
                                              <span
                                                className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                                  practice.isCorrect
                                                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                                                    : "bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300"
                                                }`}
                                              >
                                                {practice.isCorrect ? (
                                                  <>
                                                    <CheckCircle2 className="h-2.5 w-2.5" />
                                                    Solved
                                                  </>
                                                ) : (
                                                  <>
                                                    <XCircle className="h-2.5 w-2.5" />
                                                    Wrong
                                                  </>
                                                )}
                                              </span>
                                            )}
                                          </div>

                                          {pyqId && (
                                            <Link
                                              href={`/?tab=drill&qId=${encodeURIComponent(pyqId)}`}
                                              className="inline-flex items-center gap-0.5 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                                            >
                                              Solve Q
                                              <ArrowRight className="h-3 w-3" />
                                            </Link>
                                          )}
                                        </div>
                                        <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                                          {ev.label}
                                        </p>
                                      </li>
                                    );
                                  })}
                                </ul>
                              )}
                            </div>
                          ) : (
                            <p className="mt-3 border-t border-zinc-200/80 pt-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                              {branch.status === "Syllabus only"
                                ? "Retain this named NTA topic in your revision."
                                : "Supporting study detail with no direct question indexed."}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Test Your Recall Card */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                <div className="flex items-start gap-2.5">
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                      Test your recall
                    </h3>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                      {activeTopic.q}
                    </p>
                    <button
                      type="button"
                      onClick={() => setRecallOpen((v) => !v)}
                      aria-expanded={recallOpen}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-slate-800"
                    >
                      {recallOpen ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          Hide answer
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          Show answer
                        </>
                      )}
                    </button>
                    {recallOpen && (
                      <p className="mt-3 border-t border-emerald-200/80 pt-2.5 text-sm font-medium text-emerald-900 dark:border-emerald-900/60 dark:text-emerald-200">
                        {activeTopic.a}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Topic Stepper Links */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-semibold sm:text-sm">
                <Link
                  href={`/mind-map?subject=${MIND_MAP_SUBJECTS.indexOf(activeTopic.subject)}`}
                  className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  All topics in {activeTopic.subject.toLowerCase()}
                </Link>

                <div className="flex flex-wrap items-center gap-4">
                  {prevTopicId !== null && MIND_MAP_BY_ID[prevTopicId] && (
                    <Link
                      href={`/mind-map?topic=${prevTopicId}`}
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-emerald-700 hover:underline dark:text-slate-300 dark:hover:text-emerald-400"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Previous: {MIND_MAP_BY_ID[prevTopicId].title}
                    </Link>
                  )}
                  {nextTopicId !== null && MIND_MAP_BY_ID[nextTopicId] ? (
                    <Link
                      href={`/mind-map?topic=${nextTopicId}`}
                      className="inline-flex items-center gap-1 text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      Next topic: {MIND_MAP_BY_ID[nextTopicId].title}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <Link
                      href="/mind-map"
                      className="inline-flex items-center gap-1 text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      Back to subject map
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </section>
          );
        })()}

        {/* ==================== VIEW D: SUBJECT TOPICS TREE ==================== */}
        {!isSearchMode && !activeTopic && activeSubject && (() => {
          const subjectMaps = getMapsBySubject(activeSubject);
          const groupMeta = MIND_MAP_GROUPS[activeSubject];
          return (
            <section className="space-y-5">
              <div>
                <div className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                  {subjectMaps.length} Topic Maps
                </div>
                <h2 className="mt-0.5 text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {activeSubject}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {groupMeta?.[2]}
                </p>
              </div>

              <div
                className="mx-auto w-max max-w-full rounded-lg px-4 py-1.5 text-center text-xs font-bold tracking-wide text-white shadow-xs"
                style={{ backgroundColor: activeAccentHex }}
              >
                Topics in {activeSubject}
              </div>

              <div
                className="mindmap-tree"
                style={{ "--mm-accent": activeAccentHex } as React.CSSProperties}
              >
                {subjectMaps.map((m) => {
                  const solved = countSolvedForRefs(m.refs);
                  return (
                    <div
                      key={m.id}
                      className="mindmap-branch rounded-xl border border-zinc-200 bg-white shadow-2xs transition hover:border-emerald-300 hover:bg-emerald-50/25 dark:border-slate-700 dark:bg-slate-900/75 dark:hover:border-emerald-700 dark:hover:bg-slate-800/80"
                      style={{
                        borderLeftWidth: "4px",
                        borderLeftColor: activeAccentHex,
                      }}
                    >
                      <Link href={`/mind-map?topic=${m.id}`} className="block p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: activeAccentHex }}
                            />
                            {m.title}
                          </h3>
                          {m.extra && (
                            <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                              Extension
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {m.branches.map((b) => b.title).join(" · ")}
                        </p>
                        <div className="mt-3 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {m.refs.length} linked question entries
                          {hydrated && m.refs.length > 0 ? ` · ${solved} practiced` : ""}
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })()}

        {/* ==================== VIEW E: HOME COQP10 SUBJECT TREE ==================== */}
        {!isSearchMode && !activeTopic && !activeSubject && !activeCoverage && (
          <section className="space-y-6">
            <div className="mx-auto w-max max-w-full rounded-lg bg-slate-900 px-5 py-1.5 text-center text-xs font-bold tracking-wider text-white shadow-xs dark:bg-emerald-700">
              COQP10
            </div>

            <div className="mindmap-tree">
              {MIND_MAP_SUBJECTS.map((subj, idx) => {
                const [color, , desc] = MIND_MAP_GROUPS[subj];
                const subjMaps = getMapsBySubject(subj);
                return (
                  <div
                    key={subj}
                    className="mindmap-branch rounded-xl border border-zinc-200 bg-white shadow-2xs transition hover:border-emerald-300 hover:bg-emerald-50/25 dark:border-slate-700 dark:bg-slate-900/75 dark:hover:border-emerald-700 dark:hover:bg-slate-800/80"
                    style={{ borderLeftWidth: "4px", borderLeftColor: color }}
                  >
                    <Link
                      href={`/mind-map?subject=${idx}`}
                      className="block p-4 sm:p-5"
                    >
                      <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        {subj}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {desc}
                      </p>
                      <div className="mt-2.5 font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                        {subjMaps.length} topic maps · {subjMaps.reduce((s, m) => s + m.refs.length, 0)} refs
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>

            <aside className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/25">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                How the two sources fit together
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                The official outline names broad areas. The question collection also tests topics such as development models, trade contracts, book chronology and specific years of Indian data. Source labels apply to each subtopic. &ldquo;Study detail&rdquo; identifies a supporting revision prompt without a direct question link. A mixed label means the branch contains both a syllabus application and an extension.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                Paper and set labels match the official 2022–2026 sets. A question may link to several branches. The ten entries the collection marks as dropped remain available for concept revision and are labelled individually — and every PYQ link jumps straight into interactive Drill Mode.
              </p>
            </aside>
          </section>
        )}
      </div>
    </div>
  );
}
