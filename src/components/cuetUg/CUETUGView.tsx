"use client";

import { QuestionFilters } from "@/components/layout/QuestionFilters";
import { excludeAnsweredQuestions, sampleQuestions, shouldShowInDrillList } from "@/lib/sprint";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Filter,
  Flame,
  Layers,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { CUETUGQuestionCard } from "@/components/cuetUg/CUETUGQuestionCard";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { SYLLABUS_UNITS, UNIT_BY_ID } from "@/data/syllabus";
import {
  CUET_UG_AVAILABLE_YEARS,
  CUET_UG_BY_ID,
  CUET_UG_EXCLUSIONS_BY_YEAR,
  CUET_UG_FORMAT_META,
  CUET_UG_PAPERS,
  CUET_UG_PAPER_BY_ID,
  CUET_UG_PYQS,
  CUET_UG_SUBTOPICS,
  CUET_UG_TARGET_YEARS,
  CUET_UG_UNIT_STATS,
  CUET_UG_YEAR_BUNDLES,
  CUET_UG_YEAR_STATS,
} from "@/data/cuetUgPyqs";
import type { CUETUGFormat, CUETUGQuestion } from "@/types/cuetUg";
import type { UnitId } from "@/types/syllabus";

type CuetUgTabMode = "drill" | "sprint" | "coverage";
type DrillStatusFilter =
  | "all"
  | "unattempted"
  | "practiced"
  | "wrong"
  | "correct"
  | "bookmarked";

const PAGE_SIZE = 20;

export function CUETUGView() {
  const searchParams = useSearchParams();
  const { state, saveCuetUgPracticeAnswer, clearBankPracticeAnswers } = useStudyStore();

  const [mode, setMode] = useState<CuetUgTabMode>("drill");

  // Drill filters (year-first for multi-year scaling: 2026 live, 2025-2022 ready)
  const [searchQuery, setSearchQuery] = useState("");
  const [yearFilter, setYearFilter] = useState<"all" | number>("all");
  const [unitFilter, setUnitFilter] = useState<"all" | UnitId>("all");
  const [subtopicFilter, setSubtopicFilter] = useState<string>("all");
  const [paperFilter, setPaperFilter] = useState<string>("all");
  const [formatFilter, setFormatFilter] = useState<"all" | CUETUGFormat>("all");
  const [statusFilter, setStatusFilter] = useState<DrillStatusFilter>("unattempted");
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(
    null
  );
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [sessionAnsweredIds, setSessionAnsweredIds] = useState<Set<string>>(() => new Set());
  const [page, setPage] = useState(1);

  // Quick Timed Sprint state
  const [sprintYear, setSprintYear] = useState<"all" | number>("all");
  const [sprintScope, setSprintScope] = useState<
    "all" | "unattempted" | "wrong" | UnitId
  >("all");
  const [sprintPaper, setSprintPaper] = useState<string>("all");
  const [sprintCount, setSprintCount] = useState<10 | 20 | 30>(20);
  const [sprintSkipAnswered, setSprintSkipAnswered] = useState<boolean>(true);
  const [sprintTimed, setSprintTimed] = useState<boolean>(true);
  const [sprintQuestions, setSprintQuestions] = useState<
    CUETUGQuestion[] | null
  >(null);
  const [sprintAnswers, setSprintAnswers] = useState<Record<string, number>>(
    {}
  );
  const [sprintSecondsLeft, setSprintSecondsLeft] = useState<number>(24 * 60);
  const [sprintSubmitted, setSprintSubmitted] = useState<boolean>(false);
  const [sprintReviewFilter, setSprintReviewFilter] = useState<
    "all" | "answered" | "wrong" | "correct"
  >("all");

  // Sync URL query params (?qId=..., ?year=..., ?unit=..., ?paper=..., ?subtopic=...)
  useEffect(() => {
    clearFilters("unattempted");
    setMode("drill");
    const qIdParam = searchParams.get("qId");
    const yearParam = searchParams.get("year");
    const unitParam = searchParams.get("unit") as UnitId | null;
    const paperParam = searchParams.get("paper");
    const subtopicParam = searchParams.get("subtopic");

    if (qIdParam && CUET_UG_BY_ID[qIdParam]) {
      setMode("drill");
      setFocusedQuestionId(qIdParam);
      setPage(1);
      return;
    }

    if (yearParam || unitParam || paperParam || subtopicParam) {
      setMode("drill");
      setFocusedQuestionId(null);
      if (yearParam) {
        const parsedYear = Number(yearParam);
        if (CUET_UG_YEAR_STATS[parsedYear] > 0) {
          setYearFilter(parsedYear);
        }
      }
      if (unitParam && UNIT_BY_ID[unitParam]) setUnitFilter(unitParam);
      if (paperParam && CUET_UG_PAPER_BY_ID[paperParam]) {
        setPaperFilter(paperParam);
      }
      if (subtopicParam) setSubtopicFilter(subtopicParam);
      setPage(1);
    }
  }, [searchParams]);

  const finishSprint = () => {
    if (sprintSubmitted) return;
    setSprintSubmitted(true);
  };

  const finishSprintRef = useRef(finishSprint);
  finishSprintRef.current = finishSprint;

  useEffect(() => {
    if (
      !sprintQuestions ||
      sprintQuestions.length === 0 ||
      sprintSubmitted ||
      !sprintTimed
    ) {
      return;
    }
    const startedAt = Date.now();
    const initialRemaining = sprintQuestions.length * 72;
    const timer = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      setSprintSecondsLeft(Math.max(0, initialRemaining - elapsed));
    }, 500);
    return () => window.clearInterval(timer);
  }, [sprintQuestions, sprintSubmitted, sprintTimed]);

  useEffect(() => {
    if (
      sprintQuestions &&
      sprintQuestions.length > 0 &&
      sprintTimed &&
      !sprintSubmitted &&
      sprintSecondsLeft === 0
    ) {
      finishSprintRef.current();
    }
  }, [sprintQuestions, sprintTimed, sprintSubmitted, sprintSecondsLeft]);

  const hasAnyKeyedQuestions = useMemo(
    () =>
      CUET_UG_PYQS.some(
        (q) => typeof q.correctIndex === "number" || Boolean(q.explanation)
      ),
    []
  );

  const overallStats = useMemo(() => {
    const entries = Object.entries(state.cuetUgPracticeAnswers);
    const attempted = entries.length;
    let keyedAttempted = 0;
    let correct = 0;
    let wrong = 0;

    for (const [qId, ans] of entries) {
      const q = CUET_UG_BY_ID[qId];
      if (q && typeof q.correctIndex === "number") {
        keyedAttempted++;
        if (ans.selectedIndex === q.correctIndex) {
          correct++;
        } else {
          wrong++;
        }
      }
    }

    const accuracyPct =
      keyedAttempted > 0 ? Math.round((correct / keyedAttempted) * 100) : 0;

    return {
      attempted,
      keyedAttempted,
      correct,
      wrong,
      accuracyPct,
      bookmarkedCount: state.bookmarkedCuetUgIds.length,
    };
  }, [state.cuetUgPracticeAnswers, state.bookmarkedCuetUgIds]);

  const visiblePapers = useMemo(() => {
    if (yearFilter === "all") return CUET_UG_PAPERS;
    return CUET_UG_PAPERS.filter((p) => p.year === yearFilter);
  }, [yearFilter]);

  const unitCountsForYear = useMemo(() => {
    if (yearFilter === "all") return CUET_UG_UNIT_STATS;
    const map: Record<UnitId, number> = {
      microeconomics: 0,
      macroeconomics: 0,
      "statistics-econometrics": 0,
      "mathematical-methods": 0,
      "indian-economy": 0,
      "public-economics": 0,
      "international-economics": 0,
    };
    for (const q of CUET_UG_PYQS) {
      if (q.year === yearFilter) {
        map[q.unitId] = (map[q.unitId] ?? 0) + 1;
      }
    }
    return map;
  }, [yearFilter]);

  const availableSubtopics = useMemo(() => {
    if (unitFilter === "all") return CUET_UG_SUBTOPICS;
    return CUET_UG_SUBTOPICS.filter((s) => s.unitId === unitFilter);
  }, [unitFilter]);

  const sprintAvailablePapers = useMemo(() => {
    if (sprintYear === "all") return CUET_UG_PAPERS;
    return CUET_UG_PAPERS.filter((p) => p.year === sprintYear);
  }, [sprintYear]);

  const { sprintPool, sprintSkippedCount } = useMemo(() => {
    let pool = [...CUET_UG_PYQS];
    if (sprintYear !== "all") {
      pool = pool.filter((q) => q.year === sprintYear);
    }
    if (sprintPaper !== "all") {
      pool = pool.filter((q) => q.paperId === sprintPaper);
    }
    if (sprintScope === "unattempted") {
      pool = pool.filter((q) => !state.cuetUgPracticeAnswers[q.id]);
    } else if (sprintScope === "wrong") {
      pool = pool.filter((q) => {
        const a = state.cuetUgPracticeAnswers[q.id];
        return (
          Boolean(a) &&
          typeof q.correctIndex === "number" &&
          a.selectedIndex !== q.correctIndex
        );
      });
    } else if (sprintScope !== "all") {
      pool = pool.filter((q) => q.unitId === sprintScope);
    }

    const effectiveSkip =
      sprintSkipAnswered && sprintScope !== "wrong" && sprintScope !== "unattempted";
    const { eligible, skippedCount } = excludeAnsweredQuestions(
      pool,
      state.cuetUgPracticeAnswers,
      effectiveSkip
    );
    return { sprintPool: eligible, sprintSkippedCount: skippedCount };
  }, [sprintYear, sprintScope, sprintPaper, sprintSkipAnswered, state.cuetUgPracticeAnswers]);
  const sprintSize = Math.min(sprintCount, sprintPool.length);

  const startSprint = () => {
    if (!sprintSize) return;
    const picked = sampleQuestions(sprintPool, sprintSize);
    const budgetSeconds = picked.length * 72; // 1.2 min/Q NTA pace
    setSprintQuestions(picked);
    setSprintAnswers({});
    setSprintSecondsLeft(budgetSeconds);
    setSprintSubmitted(false);
    setSprintReviewFilter("all");
  };

  const filteredQuestions = useMemo(() => {
    if (focusedQuestionId && CUET_UG_BY_ID[focusedQuestionId]) {
      return [CUET_UG_BY_ID[focusedQuestionId]];
    }
    const qLower = searchQuery.trim().toLowerCase();
    const terms = qLower ? qLower.split(/\s+/) : [];

    return CUET_UG_PYQS.filter((item) => {
      if (yearFilter !== "all" && item.year !== yearFilter) return false;
      if (unitFilter !== "all" && item.unitId !== unitFilter) return false;
      if (subtopicFilter !== "all" && item.subtopicCode !== subtopicFilter) {
        return false;
      }
      if (paperFilter !== "all" && item.paperId !== paperFilter) return false;
      if (formatFilter !== "all" && item.format !== formatFilter) return false;

      const practice = state.cuetUgPracticeAnswers[item.id];
      const hasKey = typeof item.correctIndex === "number";
      if (!shouldShowInDrillList(item.id, statusFilter, state.cuetUgPracticeAnswers, sessionAnsweredIds)) {
        return false;
      }
      if (statusFilter === "practiced" && !practice) return false;
      if (
        statusFilter === "wrong" &&
        (!practice || !hasKey || practice.selectedIndex === item.correctIndex)
      ) {
        return false;
      }
      if (
        statusFilter === "correct" &&
        (!practice || !hasKey || practice.selectedIndex !== item.correctIndex)
      ) {
        return false;
      }
      if (
        statusFilter === "bookmarked" &&
        !state.bookmarkedCuetUgIds.includes(item.id)
      ) {
        return false;
      }

      if (terms.length > 0) {
        const hay =
          `${item.id} ${item.year} q${item.subtopicQNum} q${item.paperQNum} ${item.paperTitle} ${item.subtopicCode} ${item.subtopicTitle} ${item.prompt} ${item.options.join(" ")} ${item.contextPassage ?? ""} ${item.explanation ?? ""}`.toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }, [
    focusedQuestionId,
    searchQuery,
    yearFilter,
    unitFilter,
    subtopicFilter,
    paperFilter,
    formatFilter,
    statusFilter,
    state.cuetUgPracticeAnswers,
    sessionAnsweredIds,
    state.bookmarkedCuetUgIds,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredQuestions.length / PAGE_SIZE)
  );
  const safePage = Math.min(page, totalPages);
  const paginatedQuestions = filteredQuestions.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const clearFilters = (nextStatus: DrillStatusFilter = "all") => {
    setSearchQuery("");
    setYearFilter("all");
    setUnitFilter("all");
    setSubtopicFilter("all");
    setPaperFilter("all");
    setFormatFilter("all");
    setStatusFilter(nextStatus);
    setFocusedQuestionId(null);
    setSessionAnsweredIds(new Set());
    setPage(1);
  };

  const yearRangeLabel =
    CUET_UG_AVAILABLE_YEARS.length === 1
      ? `${CUET_UG_AVAILABLE_YEARS[0]}`
      : `${CUET_UG_AVAILABLE_YEARS[CUET_UG_AVAILABLE_YEARS.length - 1]}–${CUET_UG_AVAILABLE_YEARS[0]}`;

  return (
    <div className="ap-arena">
      <section className="bank-head">
        <h1 className="exam-title">CUET UG Economics</h1>
        <p>{CUET_UG_PYQS.length.toLocaleString("en-IN")} questions across {CUET_UG_PAPERS.length} papers · {yearRangeLabel} · COQP10 syllabus</p>
        <div className="bank-stats">
          <span>{overallStats.attempted} practiced</span>
          <span>{Math.max(0, CUET_UG_PYQS.length - overallStats.attempted)} left</span>
          <span>{overallStats.keyedAttempted ? overallStats.accuracyPct + "%" : "—"} accuracy</span>
          <span>{overallStats.bookmarkedCount} saved</span>
        </div>
      </section>
      <div className="mode-nav bank-modes" aria-label="Practice modes">
        <button aria-pressed={mode === "drill"} onClick={() => setMode("drill")}><Layers/>Questions</button>
        <button aria-pressed={mode === "sprint"} onClick={() => setMode("sprint")}><Flame/>Sprint</button>
        <button aria-pressed={mode === "coverage"} onClick={() => setMode("coverage")}><FileSpreadsheet/>Syllabus</button>
      </div>

      {/* ==================== MODE 1: CENTERED DRILL & BROWSE ==================== */}
      {mode === "drill" && (
        <section className="mx-auto w-full max-w-5xl space-y-5">
          {focusedQuestionId && CUET_UG_BY_ID[focusedQuestionId] && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 dark:border-amber-800 dark:bg-amber-950/40">
              <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Focused Question from Search:{" "}
                {CUET_UG_BY_ID[focusedQuestionId].year} · Paper{" "}
                {CUET_UG_BY_ID[focusedQuestionId].paperNumber} · Q
                {CUET_UG_BY_ID[focusedQuestionId].paperQNum} (Subtopic{" "}
                {CUET_UG_BY_ID[focusedQuestionId].subtopicCode})
              </div>
              <button
                type="button"
                onClick={() => setFocusedQuestionId(null)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-amber-800 shadow-2xs dark:bg-slate-900 dark:text-amber-300"
              >
                <X className="h-3.5 w-3.5" />
                Browse All {CUET_UG_PYQS.length} Qs
              </button>
            </div>
          )}

          <QuestionFilters count={filteredQuestions.length}>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs sm:p-5 dark:border-slate-700 dark:bg-slate-900/75">
            {/* Multi-Year Filter Strip (2026 live, 2025-2022 structured for uploads) */}
            <div className="mb-3.5 flex flex-wrap items-center gap-2 border-b border-zinc-100 pb-3 dark:border-slate-800">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                Exam Year:
              </span>
              <button
                type="button"
                onClick={() => {
                  setYearFilter("all");
                  setFocusedQuestionId(null);
                  setPage(1);
                }}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  yearFilter === "all"
                    ? "bg-orange-600 text-white"
                    : "bg-zinc-100 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                All ({CUET_UG_PYQS.length})
              </button>
              {CUET_UG_TARGET_YEARS.map((yr) => {
                const count = CUET_UG_YEAR_STATS[yr] ?? 0;
                const isAvailable = count > 0;
                const isActive = yearFilter === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    disabled={!isAvailable}
                    title={
                      isAvailable
                        ? `Filter CUET UG ${yr} papers (${count} Qs)`
                        : `${yr} papers pending upload — schema ready`
                    }
                    onClick={() => {
                      setYearFilter(yr);
                      if (
                        paperFilter !== "all" &&
                        CUET_UG_PAPER_BY_ID[paperFilter]?.year !== yr
                      ) {
                        setPaperFilter("all");
                      }
                      setFocusedQuestionId(null);
                      setPage(1);
                    }}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                      !isAvailable
                        ? "cursor-not-allowed border border-dashed border-zinc-200 bg-zinc-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-600"
                        : isActive
                          ? "bg-orange-600 text-white"
                          : "bg-zinc-100 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {yr} {isAvailable ? `(${count})` : "(Soon)"}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
              {/* Search Box */}
              <div className="relative md:col-span-2 lg:col-span-2">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setFocusedQuestionId(null);
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Search this question bank"
                  placeholder="Search keyword, table, formula, or Q#..."
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              {/* Unit Filter */}
              <select
                value={unitFilter}
                onChange={(e) => {
                  const val = e.target.value as "all" | UnitId;
                  setUnitFilter(val);
                  setSubtopicFilter("all");
                  setFocusedQuestionId(null);
                  setPage(1);
                }}
                aria-label="Filter by Unit"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">
                  All COQP10 Units (
                  {yearFilter === "all"
                    ? CUET_UG_PYQS.length
                    : (CUET_UG_YEAR_STATS[yearFilter] ?? 0)}
                  )
                </option>
                {SYLLABUS_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.code}: {u.shortTitle} ({unitCountsForYear[u.id] ?? 0})
                  </option>
                ))}
              </select>

              {/* Subtopic Filter */}
              <select
                value={subtopicFilter}
                onChange={(e) => {
                  setSubtopicFilter(e.target.value);
                  setFocusedQuestionId(null);
                  setPage(1);
                }}
                aria-label="Filter by Subtopic"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">
                  All Subtopics ({availableSubtopics.length})
                </option>
                {availableSubtopics.map((st) => {
                  const cnt =
                    yearFilter === "all"
                      ? st.count
                      : (st.countByYear[yearFilter] ?? 0);
                  return (
                    <option key={st.code} value={st.code}>
                      {st.code} {st.title} ({cnt})
                    </option>
                  );
                })}
              </select>

              {/* Paper / Shift Filter */}
              <select
                value={paperFilter}
                onChange={(e) => {
                  setPaperFilter(e.target.value);
                  setFocusedQuestionId(null);
                  setPage(1);
                }}
                aria-label="Filter by Paper"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">
                  All Papers ({visiblePapers.length})
                </option>
                {visiblePapers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortLabel} ({p.retainedCount} Qs)
                  </option>
                ))}
              </select>

              {/* Format Filter */}
              <select
                value={formatFilter}
                onChange={(e) => {
                  setFormatFilter(e.target.value as "all" | CUETUGFormat);
                  setFocusedQuestionId(null);
                  setPage(1);
                }}
                aria-label="Filter by Format"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">All Formats</option>
                {(Object.keys(CUET_UG_FORMAT_META) as CUETUGFormat[]).map(
                  (fmt) => (
                    <option key={fmt} value={fmt}>
                      {CUET_UG_FORMAT_META[fmt].shortLabel}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* Secondary Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: "All Status" },
                    { id: "unattempted", label: "Unattempted" },
                    { id: "practiced", label: "Attempted" },
                    ...(hasAnyKeyedQuestions
                      ? ([
                          { id: "wrong", label: "Wrong Only" },
                          { id: "correct", label: "Correct Only" },
                        ] as const)
                      : []),
                    { id: "bookmarked", label: "Bookmarked" },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setStatusFilter(st.id);
                      setFocusedQuestionId(null);
                      setPage(1);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      statusFilter === st.id
                        ? "bg-orange-600 text-white"
                        : "bg-zinc-100 text-slate-600 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {st.label}
                  </button>
                ))}

                {hasAnyKeyedQuestions && (
                  <button
                    type="button"
                    onClick={() => setShowAllAnswers((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      showAllAnswers
                        ? "border-indigo-500 bg-indigo-600 text-white"
                        : "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {showAllAnswers ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Hide Answers
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        Show Answers
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => clearFilters("all")}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:text-orange-600 dark:text-slate-400"
                >
                  <Filter className="h-3 w-3" />
                  Reset Filters
                </button>
              </div>

              <div className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                Showing {filteredQuestions.length} of {CUET_UG_PYQS.length} PYQs
              </div>
            </div>
          </div>

          </QuestionFilters>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
            <span>
              {statusFilter === "unattempted"
                ? `Hiding ${Math.max(0, overallStats.attempted - sessionAnsweredIds.size)} already answered · ${Math.max(0, CUET_UG_PYQS.length - overallStats.attempted)} unanswered left`
                : `Showing ${filteredQuestions.length} questions (${overallStats.attempted} answered total)`}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {statusFilter === "unattempted" && sessionAnsweredIds.size > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSessionAnsweredIds(new Set());
                    setPage(1);
                  }}
                  className="rounded-md bg-orange-600 px-2 py-0.5 font-semibold text-white hover:bg-orange-700"
                >
                  Hide {sessionAnsweredIds.size} answered
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setStatusFilter((cur) => (cur === "unattempted" ? "all" : "unattempted"));
                  setSessionAnsweredIds(new Set());
                  setPage(1);
                }}
                className="font-semibold text-orange-600 hover:underline dark:text-orange-400"
              >
                {statusFilter === "unattempted" ? "Show answered" : "Hide answered"}
              </button>
              {overallStats.attempted > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Reset all practiced answers for CUET UG PYQs so every question shows up as new?")) {
                      clearBankPracticeAnswers("cuetUg");
                      setSessionAnsweredIds(new Set());
                      setPage(1);
                    }
                  }}
                  className="font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
                >
                  Reset progress
                </button>
              )}
            </div>
          </div>
          {paginatedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {statusFilter === "unattempted"
                  ? "You have answered every matching CUET UG question in this view."
                  : "No CUET UG questions match your selected filters."}
              </p>
              <button
                type="button"
                onClick={() => clearFilters("all")}
                className="mt-3 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
              >
                Show All {CUET_UG_PYQS.length} Questions
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedQuestions.map((q) => {
                const practice = state.cuetUgPracticeAnswers[q.id];
                const hasKey = typeof q.correctIndex === "number";
                const isRevealed = hasKey && Boolean(practice);

                return (
                  <CUETUGQuestionCard
                    key={q.id}
                    question={q}
                    selectedOption={practice ? practice.selectedIndex : null}
                    onSelectOption={(optIdx) => {
                      const isCorrect =
                        typeof q.correctIndex === "number"
                          ? optIdx === q.correctIndex
                          : false;
                      setSessionAnsweredIds((prev) => {
                        if (prev.has(q.id)) return prev;
                        const next = new Set(prev);
                        next.add(q.id);
                        return next;
                      });
                      saveCuetUgPracticeAnswer(q.id, optIdx, isCorrect);
                    }}
                    revealAnswer={isRevealed || showAllAnswers}
                  />
                );
              })}
            </div>
          )}

          {/* Pagination Bar */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900/75">
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Page{" "}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {safePage}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {totalPages}
                  </strong>
                </span>
                <label className="hidden items-center gap-1.5 sm:inline-flex">
                  <span>Jump:</span>
                  <select
                    value={safePage}
                    onChange={(e) => {
                      setPage(Number(e.target.value));
                      setSessionAnsweredIds(new Set());
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    aria-label="Jump to page"
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                      (pNum) => (
                        <option key={pNum} value={pNum}>
                          Page {pNum}
                        </option>
                      )
                    )}
                  </select>
                </label>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    setSessionAnsweredIds(new Set());
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Previous {PAGE_SIZE}
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    setSessionAnsweredIds(new Set());
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Next {PAGE_SIZE}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ==================== MODE 2: CENTERED TIMED SPRINT ==================== */}
      {mode === "sprint" && (
        <section className="mx-auto w-full max-w-5xl space-y-5">
          {!sprintQuestions ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100">
                  <Sparkles className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  Custom CUET UG COQP10-Aligned Sprint
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Assemble a timed or untimed random drill set filtered by Exam
                  Year, COQP10 Unit, or Paper Shift (1.2 min/question pace).
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Exam Year
                  </label>
                  <select
                    value={String(sprintYear)}
                    onChange={(e) => {
                      const val =
                        e.target.value === "all"
                          ? "all"
                          : Number(e.target.value);
                      setSprintYear(val);
                      setSprintPaper("all");
                    }}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="all">
                      All Years ({CUET_UG_PYQS.length} Qs)
                    </option>
                    {CUET_UG_AVAILABLE_YEARS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr} ({CUET_UG_YEAR_STATS[yr]} Qs)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Unit / Smart Pool
                  </label>
                  <select
                    value={sprintScope}
                    onChange={(e) =>
                      setSprintScope(e.target.value as typeof sprintScope)
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="all">All COQP10 Units</option>
                    <option value="unattempted">
                      Unattempted Questions Only
                    </option>
                    {hasAnyKeyedQuestions && (
                      <option value="wrong">Wrong Review Pool</option>
                    )}
                    {SYLLABUS_UNITS.filter(
                      (u) => (CUET_UG_UNIT_STATS[u.id] ?? 0) > 0
                    ).map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.code}: {u.shortTitle} ({CUET_UG_UNIT_STATS[u.id]})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Source Paper
                  </label>
                  <select
                    value={sprintPaper}
                    onChange={(e) => setSprintPaper(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="all">
                      All Papers ({sprintAvailablePapers.length})
                    </option>
                    {sprintAvailablePapers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.shortLabel} ({p.retainedCount})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Questions
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([10, 20, 30] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setSprintCount(cnt)}
                        className={`rounded-xl border py-2 font-mono text-xs font-bold transition ${
                          sprintCount === cnt
                            ? "border-orange-600 bg-orange-600 text-white"
                            : "border-zinc-200 bg-zinc-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        }`}
                      >
                        {cnt} Qs
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Clock Mode
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSprintTimed(true)}
                      className={`rounded-xl border py-2 text-xs font-semibold transition ${
                        sprintTimed
                          ? "border-orange-600 bg-orange-600 text-white"
                          : "border-zinc-200 bg-zinc-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      }`}
                    >
                      Timed
                    </button>
                    <button
                      type="button"
                      onClick={() => setSprintTimed(false)}
                      className={`rounded-xl border py-2 text-xs font-semibold transition ${
                        !sprintTimed
                          ? "border-orange-600 bg-orange-600 text-white"
                          : "border-zinc-200 bg-zinc-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      }`}
                    >
                      Untimed
                    </button>
                  </div>
                </div>
              </div>

              {(sprintSize < sprintCount || sprintSkippedCount > 0) && (
                <p className="mt-3 text-sm text-[var(--copy)]" role="status">
                  {sprintSize === 0 && sprintSkippedCount > 0 ? (
                    <>
                      All {sprintSkippedCount} matching questions are already answered.{" "}
                      <button
                        type="button"
                        onClick={() => setSprintSkipAnswered(false)}
                        className="font-semibold text-orange-600 underline dark:text-orange-400"
                      >
                        Include answered to review
                      </button>
                    </>
                  ) : sprintSize ? (
                    <>
                      {sprintSkippedCount > 0 ? `Skipping ${sprintSkippedCount} already-answered. ` : ""}
                      {sprintSize < sprintCount ? `Only ${sprintSize} fresh questions available; sprint will use all of them.` : ""}
                    </>
                  ) : (
                    "No matching questions. Try a different subject or filter."
                  )}
                </p>
              )}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {sprintScope !== "wrong" && sprintScope !== "unattempted" ? (
                  <button
                    type="button"
                    onClick={() => setSprintSkipAnswered((v) => !v)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      sprintSkipAnswered
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                        : "border-zinc-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {sprintSkipAnswered ? "Skip answered: ON" : "Skip answered: OFF"}
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={startSprint}
                  disabled={!sprintSize}
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-orange-700"
                >
                  <Play className="h-4 w-4" />
                  Launch {sprintSize}Q CUET UG Sprint
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Sprint Header Bar */}
              <div className="sticky top-16 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-100">
                    {sprintSubmitted
                      ? "Sprint Completed"
                      : `${Object.keys(sprintAnswers).length} / ${sprintQuestions.length} Answered`}
                  </span>
                  {sprintTimed && !sprintSubmitted && (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                        sprintSecondsLeft <= 120
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                          : "bg-orange-50 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300"
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      {String(Math.floor(sprintSecondsLeft / 60)).padStart(
                        2,
                        "0"
                      )}
                      :{String(sprintSecondsLeft % 60).padStart(2, "0")}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!sprintSubmitted ? (
                    <button
                      type="button"
                      onClick={finishSprint}
                      className="rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      Complete Sprint
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSprintQuestions(null)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-orange-700"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      New Sprint
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSprintQuestions(null)}
                    className="rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    Exit
                  </button>
                </div>
              </div>

              {/* Submitted Summary */}
              {sprintSubmitted &&
                (() => {
                  const answeredCount = sprintQuestions.filter(
                    (q) => typeof sprintAnswers[q.id] === "number"
                  ).length;
                  const skippedCount = sprintQuestions.length - answeredCount;
                  const keyedQuestions = sprintQuestions.filter(
                    (q) => typeof q.correctIndex === "number"
                  );

                  let right = 0;
                  let wrong = 0;
                  for (const q of keyedQuestions) {
                    const a = sprintAnswers[q.id];
                    if (typeof a !== "number") continue;
                    if (a === q.correctIndex) right++;
                    else wrong++;
                  }
                  const hasKeys = keyedQuestions.length > 0;
                  const score = right * 4 - wrong;
                  const maxScore = keyedQuestions.length * 4;

                  return (
                    <div className="rounded-2xl border border-orange-200 bg-orange-50/40 p-5 dark:border-orange-900 dark:bg-orange-950/20">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold tracking-wider text-orange-700 uppercase dark:text-orange-300">
                            {hasKeys
                              ? "CUET UG Sprint Scorecard (NTA +4/−1 Scale)"
                              : "CUET UG Self-Practice Sprint Completed"}
                          </div>
                          <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-50">
                            {hasKeys
                              ? `${score} / ${maxScore}`
                              : `${answeredCount} / ${sprintQuestions.length} Attempted`}{" "}
                            <span className="text-sm font-semibold text-slate-500">
                              {hasKeys
                                ? `(${right} right · ${wrong} wrong · ${skippedCount} skipped)`
                                : `(${skippedCount} skipped · unkeyed 2026 source)`}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          {(hasKeys
                            ? (["all", "wrong", "correct"] as const)
                            : (["all", "answered"] as const)
                          ).map((rf) => (
                            <button
                              key={rf}
                              type="button"
                              onClick={() => setSprintReviewFilter(rf)}
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${
                                sprintReviewFilter === rf
                                  ? "bg-orange-600 text-white"
                                  : "bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                              }`}
                            >
                              {rf}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}

              {/* Sprint Question Cards */}
              <div className="space-y-4">
                {sprintQuestions
                  .filter((q) => {
                    if (!sprintSubmitted || sprintReviewFilter === "all") {
                      return true;
                    }
                    const chosen = sprintAnswers[q.id];
                    if (sprintReviewFilter === "answered") {
                      return typeof chosen === "number";
                    }
                    if (typeof q.correctIndex !== "number") return false;
                    if (sprintReviewFilter === "correct") {
                      return chosen === q.correctIndex;
                    }
                    return (
                      typeof chosen === "number" && chosen !== q.correctIndex
                    );
                  })
                  .map((q, idx) => (
                    <CUETUGQuestionCard
                      key={q.id}
                      question={q}
                      displayIndex={idx + 1}
                      selectedOption={sprintAnswers[q.id] ?? null}
                      onSelectOption={
                        sprintSubmitted
                          ? undefined
                          : (optIdx) => {
                              setSprintAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }));
                              const isCorrect =
                                typeof q.correctIndex === "number"
                                  ? optIdx === q.correctIndex
                                  : false;
                              saveCuetUgPracticeAnswer(q.id, optIdx, isCorrect);
                            }
                      }
                      revealAnswer={sprintSubmitted}
                      allowShowAnswer={sprintSubmitted}
                    />
                  ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ==================== MODE 3: YEARS, PAPERS & SYLLABUS MATRIX ==================== */}
      {mode === "coverage" && (
        <section className="space-y-6">
          {/* Multi-Year Roadmap */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
              <Calendar className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              Multi-Year CUET UG Archive Architecture (2026–2022)
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Each exam year maintains isolated paper shifts while merging into
              the shared 7-unit COQP10 taxonomy so future uploads for 2025,
              2024, 2023, and 2022 slot cleanly into filters and topic counts.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {CUET_UG_TARGET_YEARS.map((yr) => {
                const bundle = CUET_UG_YEAR_BUNDLES.find((b) => b.year === yr);
                const count = CUET_UG_YEAR_STATS[yr] ?? 0;
                const isLive = count > 0 && Boolean(bundle);
                return (
                  <div
                    key={yr}
                    className={`rounded-xl border p-3.5 ${
                      isLive
                        ? "border-orange-200 bg-orange-50/40 dark:border-orange-900/70 dark:bg-orange-950/20"
                        : "border-dashed border-zinc-200 bg-zinc-50/70 dark:border-slate-800 dark:bg-slate-950/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-base font-extrabold text-slate-900 dark:text-slate-100">
                        CUET UG {yr}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          isLive
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                            : "bg-zinc-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                        }`}
                      >
                        {isLive ? "Live" : "Pending"}
                      </span>
                    </div>
                    <div className="mt-2 font-mono text-xs font-bold text-orange-700 dark:text-orange-300">
                      {isLive ? `${count} Retained Qs` : "0 Qs (Awaiting MD)"}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {bundle
                        ? `${bundle.papers.length} shifts · ${bundle.exclusionSummary?.removedCount ?? 0} NCERT · ${bundle.exclusionSummary?.duplicateRemovedCount ?? 0} dups`
                        : "Ready for COQP10 import"}
                    </div>
                    {isLive && (
                      <button
                        type="button"
                        onClick={() => {
                          clearFilters("unattempted");
                          setYearFilter(yr);
                          setMode("drill");
                        }}
                        className="mt-3 w-full rounded-lg bg-orange-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-orange-700"
                      >
                        Drill {yr} Qs →
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Papers List */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
                  <FileSpreadsheet className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  Exam Papers &amp; Shifts ({CUET_UG_PAPERS.length} Papers)
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Click any paper shift to practice its COQP10-aligned
                  questions.
                </p>
                <div className="mt-4 space-y-2">
                  {CUET_UG_PAPERS.map((paper) => (
                    <div
                      key={paper.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-[#FAFAFA] px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {paper.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {paper.retainedCount} unique
                          {typeof paper.removedCount === "number"
                            ? ` · ${paper.removedCount} NCERT excluded`
                            : ""}
                          {typeof paper.duplicateRemovedCount === "number" &&
                          paper.duplicateRemovedCount > 0
                            ? ` · ${paper.duplicateRemovedCount} duplicates merged`
                            : ""}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          clearFilters("unattempted");
                          setYearFilter(paper.year);
                          setPaperFilter(paper.id);
                          setMode("drill");
                        }}
                        className="shrink-0 rounded-lg bg-orange-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-orange-700"
                      >
                        Drill {paper.retainedCount} Qs
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Excluded Questions Log */}
              {Object.values(CUET_UG_EXCLUSIONS_BY_YEAR).map((excl) => (
                <div
                  key={excl.year}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    CUET UG {excl.year} Out-of-COQP10 Exclusions (
                    {excl.removedCount} of {excl.totalAnalysed})
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Questions pruned during syllabus filtering for strictly
                    falling outside COQP10:
                  </p>
                  <div className="mt-3 space-y-2">
                    {excl.categories.map((cat) => (
                      <div
                        key={cat.category}
                        className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div className="flex items-center justify-between gap-2 font-semibold text-slate-800 dark:text-slate-200">
                          <span>{cat.category}</span>
                          <span className="shrink-0 rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                            {cat.count} Qs
                          </span>
                        </div>
                        <div className="mt-1.5 font-mono text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                          {cat.removedQuestionIds.join(", ")}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* COQP10 Units & Subtopics Breakdown */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                {CUET_UG_SUBTOPICS.length} COQP10 Subtopics Across 7 Units
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Click any unit or subtopic pill to jump directly into filtered
                practice. Units (3) and (4) have 0 questions in CUET UG 2026.
              </p>
              <div className="mt-4 space-y-4">
                {SYLLABUS_UNITS.map((unit) => {
                  const unitSubs = CUET_UG_SUBTOPICS.filter(
                    (s) => s.unitId === unit.id
                  );
                  const unitTotal = CUET_UG_UNIT_STATS[unit.id] ?? 0;
                  return (
                    <div
                      key={unit.id}
                      className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: unit.accentHex }}
                          />
                          <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                            {unit.code}: {unit.title}
                          </span>
                        </div>
                        {unitTotal > 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              clearFilters("unattempted");
                              setUnitFilter(unit.id);
                              setMode("drill");
                            }}
                            className="font-mono text-[11px] font-bold text-orange-600 hover:underline dark:text-orange-400"
                          >
                            {unitTotal} Qs →
                          </button>
                        ) : (
                          <span className="font-mono text-[11px] text-slate-400">
                            0 Qs in 2026
                          </span>
                        )}
                      </div>
                      {unitSubs.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {unitSubs.map((st) => (
                            <button
                              key={st.code}
                              type="button"
                              onClick={() => {
                                clearFilters("unattempted");
                                setUnitFilter(unit.id);
                                setSubtopicFilter(st.code);
                                setMode("drill");
                              }}
                              className="rounded-lg border border-zinc-200 bg-white px-2 py-1 text-[11px] text-slate-700 transition hover:border-orange-400 hover:bg-orange-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-orange-600"
                            >
                              <span className="font-mono font-bold text-orange-700 dark:text-orange-400">
                                {st.code}
                              </span>{" "}
                              {st.title}{" "}
                              <span className="font-mono text-slate-400">
                                ({st.count})
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
