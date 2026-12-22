"use client";

import { QuestionFilters } from "@/components/layout/QuestionFilters";
import { excludeAnsweredQuestions, sampleQuestions, shouldShowInDrillList } from "@/lib/sprint";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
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
  Sparkles,
  X,
} from "lucide-react";
import { UGCNETQuestionCard } from "@/components/ugc/UGCNETQuestionCard";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { SYLLABUS_UNITS, UNIT_BY_ID } from "@/data/syllabus";
import {
  UGC_NET_BY_ID,
  UGC_NET_FORMAT_META,
  UGC_NET_PAPERS,
  UGC_NET_PYQS,
  UGC_NET_SUBTOPICS,
  UGC_NET_UNIT_STATS,
} from "@/data/ugcNetPyqs";
import type { UnitId } from "@/types/syllabus";
import type { UGCNETFormat, UGCNETQuestion } from "@/types/ugcNet";

type UgcTabMode = "drill" | "sprint" | "coverage";
type DrillStatusFilter = "all" | "unattempted" | "wrong" | "correct" | "bookmarked";

const PAGE_SIZE = 20;

export function UGCNETView() {
  const searchParams = useSearchParams();
  const { state, saveUgcPracticeAnswer, clearBankPracticeAnswers } = useStudyStore();

  const [mode, setMode] = useState<UgcTabMode>("drill");

  // Drill filters
  const [searchQuery, setSearchQuery] = useState("");
  const [unitFilter, setUnitFilter] = useState<"all" | UnitId>("all");
  const [subtopicFilter, setSubtopicFilter] = useState<string>("all");
  const [paperFilter, setPaperFilter] = useState<string>("all");
  const [formatFilter, setFormatFilter] = useState<"all" | UGCNETFormat>("all");
  const [statusFilter, setStatusFilter] = useState<DrillStatusFilter>("unattempted");
  const [focusedUgcId, setFocusedUgcId] = useState<string | null>(null);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [sessionAnsweredIds, setSessionAnsweredIds] = useState<Set<string>>(() => new Set());
  const [page, setPage] = useState(1);

  // Quick Timed Sprint state
  const [sprintScope, setSprintScope] = useState<"all" | "unattempted" | "wrong" | UnitId>("all");
  const [sprintPaper, setSprintPaper] = useState<string>("all");
  const [sprintCount, setSprintCount] = useState<10 | 20 | 30>(20);
  const [sprintSkipAnswered, setSprintSkipAnswered] = useState<boolean>(true);
  const [sprintTimed, setSprintTimed] = useState<boolean>(true);
  const [sprintQuestions, setSprintQuestions] = useState<UGCNETQuestion[] | null>(null);
  const [sprintAnswers, setSprintAnswers] = useState<Record<string, number>>({});
  const [sprintSecondsLeft, setSprintSecondsLeft] = useState<number>(24 * 60);
  const [sprintSubmitted, setSprintSubmitted] = useState<boolean>(false);
  const [sprintReviewFilter, setSprintReviewFilter] = useState<"all" | "wrong" | "correct">("all");

  // Sync URL query params (?qId=..., ?unit=..., ?paper=...)
  useEffect(() => {
    clearFilters("unattempted");
    setMode("drill");
    const qIdParam = searchParams.get("qId");
    const unitParam = searchParams.get("unit") as UnitId | null;
    const paperParam = searchParams.get("paper");
    const subtopicParam = searchParams.get("subtopic");

    if (qIdParam && UGC_NET_BY_ID[qIdParam]) {
      setMode("drill");
      setFocusedUgcId(qIdParam);
      setPage(1);
      return;
    }

    if (unitParam || paperParam || subtopicParam) {
      setMode("drill");
      setFocusedUgcId(null);
      if (unitParam && UNIT_BY_ID[unitParam]) setUnitFilter(unitParam);
      if (paperParam) setPaperFilter(paperParam);
      if (subtopicParam) setSubtopicFilter(subtopicParam);
      setPage(1);
    }
  }, [searchParams]);

  // Clean React 19 timer setup using effect separation
  const finishSprint = () => {
    if (sprintSubmitted) return;
    setSprintSubmitted(true);
  };

  const finishSprintRef = useRef(finishSprint);
  finishSprintRef.current = finishSprint;

  useEffect(() => {
    if (!sprintQuestions || sprintQuestions.length === 0 || sprintSubmitted || !sprintTimed) {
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

  const { sprintPool, sprintSkippedCount } = useMemo(() => {
    let pool = [...UGC_NET_PYQS];
    if (sprintPaper !== "all") {
      pool = pool.filter((q) => q.paperId === sprintPaper);
    }
    if (sprintScope === "unattempted") {
      pool = pool.filter((q) => !state.ugcPracticeAnswers[q.id]);
    } else if (sprintScope === "wrong") {
      pool = pool.filter((q) => {
        const a = state.ugcPracticeAnswers[q.id];
        return Boolean(a && !a.isCorrect);
      });
    } else if (sprintScope !== "all") {
      pool = pool.filter((q) => q.unitId === sprintScope);
    }

    const effectiveSkip =
      sprintSkipAnswered && sprintScope !== "wrong" && sprintScope !== "unattempted";
    const { eligible, skippedCount } = excludeAnsweredQuestions(
      pool,
      state.ugcPracticeAnswers,
      effectiveSkip
    );
    return { sprintPool: eligible, sprintSkippedCount: skippedCount };
  }, [sprintScope, sprintPaper, sprintSkipAnswered, state.ugcPracticeAnswers]);
  const sprintSize = Math.min(sprintCount, sprintPool.length);

  const startSprint = () => {
    if (!sprintSize) return;
    const picked = sampleQuestions(sprintPool, sprintSize);
    const budgetSeconds = picked.length * 72; // 1.2 min/Q UGC/NTA pace
    setSprintQuestions(picked);
    setSprintAnswers({});
    setSprintSecondsLeft(budgetSeconds);
    setSprintSubmitted(false);
    setSprintReviewFilter("all");
  };

  const overallStats = useMemo(() => {
    const entries = Object.values(state.ugcPracticeAnswers);
    const attempted = entries.length;
    const correct = entries.filter((e) => e.isCorrect).length;
    const wrong = attempted - correct;
    const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return {
      attempted,
      correct,
      wrong,
      accuracyPct,
      bookmarkedCount: state.bookmarkedUgcIds.length,
    };
  }, [state.ugcPracticeAnswers, state.bookmarkedUgcIds]);

  const availableSubtopics = useMemo(() => {
    if (unitFilter === "all") return UGC_NET_SUBTOPICS;
    return UGC_NET_SUBTOPICS.filter((s) => s.unitId === unitFilter);
  }, [unitFilter]);

  const filteredQuestions = useMemo(() => {
    if (focusedUgcId && UGC_NET_BY_ID[focusedUgcId]) {
      return [UGC_NET_BY_ID[focusedUgcId]];
    }
    const qLower = searchQuery.trim().toLowerCase();
    const terms = qLower ? qLower.split(/\s+/) : [];

    return UGC_NET_PYQS.filter((item) => {
      if (unitFilter !== "all" && item.unitId !== unitFilter) return false;
      if (subtopicFilter !== "all" && item.subtopicCode !== subtopicFilter) return false;
      if (paperFilter !== "all" && item.paperId !== paperFilter) return false;
      if (formatFilter !== "all" && item.format !== formatFilter) return false;

      const practice = state.ugcPracticeAnswers[item.id];
      if (!shouldShowInDrillList(item.id, statusFilter, state.ugcPracticeAnswers, sessionAnsweredIds)) {
        return false;
      }
      if (statusFilter === "wrong" && (!practice || practice.isCorrect)) return false;
      if (statusFilter === "correct" && (!practice || !practice.isCorrect)) return false;
      if (
        statusFilter === "bookmarked" &&
        !state.bookmarkedUgcIds.includes(item.id)
      ) {
        return false;
      }

      if (terms.length > 0) {
        const hay = `${item.id} q${item.qIndex} ${item.paperTitle} ${item.subtopicCode} ${item.subtopicTitle} ${item.prompt} ${item.options.join(" ")} ${item.explanation} ${item.readingPassage ?? ""}`.toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }, [
    focusedUgcId,
    searchQuery,
    unitFilter,
    subtopicFilter,
    paperFilter,
    formatFilter,
    statusFilter,
    state.ugcPracticeAnswers,
    sessionAnsweredIds,
    state.bookmarkedUgcIds,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedQuestions = filteredQuestions.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const clearFilters = (nextStatus: DrillStatusFilter = "all") => {
    setSearchQuery("");
    setUnitFilter("all");
    setSubtopicFilter("all");
    setPaperFilter("all");
    setFormatFilter("all");
    setStatusFilter(nextStatus);
    setFocusedUgcId(null);
    setSessionAnsweredIds(new Set());
    setPage(1);
  };

  return (
    <div className="ap-arena">
      <section className="bank-head">
        <h1 className="exam-title">UGC NET Economics</h1>
        <p>{UGC_NET_PYQS.length.toLocaleString("en-IN")} questions across {UGC_NET_PAPERS.length} papers · 2019–2026 · COQP10 syllabus</p>
        <div className="bank-stats">
          <span>{overallStats.attempted} practiced</span>
          <span>{Math.max(0, UGC_NET_PYQS.length - overallStats.attempted)} left</span>
          <span>{overallStats.attempted ? overallStats.accuracyPct + "%" : "—"} accuracy</span>
          <span>{overallStats.bookmarkedCount} saved</span>
        </div>
      </section>
      <div className="mode-nav bank-modes" aria-label="Practice modes">
        <button aria-pressed={mode === "drill"} onClick={() => setMode("drill")}><Layers/>Questions</button>
        <button aria-pressed={mode === "sprint"} onClick={() => setMode("sprint")}><Flame/>Sprint</button>
        <button aria-pressed={mode === "coverage"} onClick={() => setMode("coverage")}><FileSpreadsheet/>Syllabus</button>
      </div>

      {/* ==================== MODE 1: DRILL & BROWSE ALL 1267 Qs ==================== */}
      {mode === "drill" && (
        <section className="mx-auto w-full max-w-5xl space-y-5">
          {focusedUgcId && UGC_NET_BY_ID[focusedUgcId] && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 dark:border-amber-800 dark:bg-amber-950/40">
              <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Focused Question from Search: Q{UGC_NET_BY_ID[focusedUgcId].qIndex} ({UGC_NET_BY_ID[focusedUgcId].paperTitle} · Q{UGC_NET_BY_ID[focusedUgcId].paperQNum})
              </div>
              <button
                type="button"
                onClick={() => setFocusedUgcId(null)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-amber-800 shadow-2xs dark:bg-slate-900 dark:text-amber-300"
              >
                <X className="h-3.5 w-3.5" />
                Browse All {UGC_NET_PYQS.length} Qs
              </button>
            </div>
          )}

          <QuestionFilters count={filteredQuestions.length}>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs sm:p-5 dark:border-slate-700 dark:bg-slate-900/75">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
              {/* Search Box */}
              <div className="relative md:col-span-2 lg:col-span-2">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setFocusedUgcId(null);
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Search this question bank"
                  placeholder="Search keyword, theorist, formula, or Q#..."
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              {/* Unit Filter */}
              <select
                value={unitFilter}
                onChange={(e) => {
                  const val = e.target.value as "all" | UnitId;
                  setUnitFilter(val);
                  setSubtopicFilter("all");
                  setFocusedUgcId(null);
                  setPage(1);
                }}
                aria-label="Filter by Unit"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">All 7 Units ({UGC_NET_PYQS.length})</option>
                {SYLLABUS_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.code}: {u.shortTitle} ({UGC_NET_UNIT_STATS[u.id] ?? 0})
                  </option>
                ))}
              </select>

              {/* Subtopic Filter */}
              <select
                value={subtopicFilter}
                onChange={(e) => {
                  setSubtopicFilter(e.target.value);
                  setFocusedUgcId(null);
                  setPage(1);
                }}
                aria-label="Filter by Subtopic"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">
                  All Subtopics ({availableSubtopics.length})
                </option>
                {availableSubtopics.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.code} {st.title} ({st.questionCount})
                  </option>
                ))}
              </select>

              {/* Source Paper Filter */}
              <select
                value={paperFilter}
                onChange={(e) => {
                  setPaperFilter(e.target.value);
                  setFocusedUgcId(null);
                  setPage(1);
                }}
                aria-label="Filter by Exam Paper"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">All 14 Papers (2019–2026)</option>
                {UGC_NET_PAPERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortLabel} ({p.retainedCount} Qs)
                  </option>
                ))}
              </select>

              {/* Question Format Filter */}
              <select
                value={formatFilter}
                onChange={(e) => {
                  setFormatFilter(e.target.value as "all" | UGCNETFormat);
                  setFocusedUgcId(null);
                  setPage(1);
                }}
                aria-label="Filter by Format"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">All Formats</option>
                {(Object.keys(UGC_NET_FORMAT_META) as UGCNETFormat[]).map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {UGC_NET_FORMAT_META[fmt].shortLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* Secondary Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: "All Status" },
                    { id: "unattempted", label: "Unattempted" },
                    { id: "wrong", label: "Wrong Only" },
                    { id: "correct", label: "Correct Only" },
                    { id: "bookmarked", label: "Bookmarked" },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setStatusFilter(st.id);
                      setFocusedUgcId(null);
                      setPage(1);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      statusFilter === st.id
                        ? "bg-teal-600 text-white"
                        : "bg-zinc-100 text-slate-600 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {st.label}
                  </button>
                ))}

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

                <button
                  type="button"
                  onClick={() => clearFilters("all")}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:text-teal-600 dark:text-slate-400"
                >
                  <Filter className="h-3 w-3" />
                  Reset Filters
                </button>
              </div>

              <div className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                Showing {filteredQuestions.length} of {UGC_NET_PYQS.length} PYQs
              </div>
            </div>
          </div>

          </QuestionFilters>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
            <span>
              {statusFilter === "unattempted"
                ? `Hiding ${Math.max(0, overallStats.attempted - sessionAnsweredIds.size)} already answered · ${Math.max(0, UGC_NET_PYQS.length - overallStats.attempted)} unanswered left`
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
                  className="rounded-md bg-teal-600 px-2 py-0.5 font-semibold text-white hover:bg-teal-700"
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
                className="font-semibold text-teal-600 hover:underline dark:text-teal-400"
              >
                {statusFilter === "unattempted" ? "Show answered" : "Hide answered"}
              </button>
              {overallStats.attempted > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Reset all practiced answers for UGC NET PYQs so every question shows up as new?")) {
                      clearBankPracticeAnswers("ugc");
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
                  ? "You have answered every matching UGC NET question in this view."
                  : "No UGC NET questions match your selected filters."}
              </p>
              <button
                type="button"
                onClick={() => clearFilters("all")}
                className="mt-3 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
              >
                Show All {UGC_NET_PYQS.length} Questions
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedQuestions.map((q) => {
                const practice = state.ugcPracticeAnswers[q.id];
                const isRevealed = Boolean(practice);

                return (
                  <UGCNETQuestionCard
                    key={q.id}
                    question={q}
                    selectedOption={practice ? practice.selectedIndex : null}
                    onSelectOption={(optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      setSessionAnsweredIds((prev) => {
                        if (prev.has(q.id)) return prev;
                        const next = new Set(prev);
                        next.add(q.id);
                        return next;
                      });
                      saveUgcPracticeAnswer(q.id, optIdx, isCorrect);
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
                  Page <strong className="text-slate-800 dark:text-slate-200">{safePage}</strong> of{" "}
                  <strong className="text-slate-800 dark:text-slate-200">{totalPages}</strong>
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
                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
                      <option key={pNum} value={pNum}>
                        Page {pNum}
                      </option>
                    ))}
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

      {/* ==================== MODE 2: QUICK TIMED SPRINT ==================== */}
      {mode === "sprint" && (
        <section className="mx-auto w-full max-w-5xl space-y-5">
          {!sprintQuestions ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100">
                    <Sparkles className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                    Custom UGC NET COQP10-Aligned Sprint
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Assemble a timed or untimed random drill set from any COQP10 Unit or UGC NET Paper (1.2 min/question).
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Unit / Smart Pool
                  </label>
                  <select
                    value={sprintScope}
                    onChange={(e) => setSprintScope(e.target.value as typeof sprintScope)}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="all">All 7 COQP10 Units (1,267 Qs)</option>
                    <option value="unattempted">Unattempted Questions Only</option>
                    <option value="wrong">Wrong Review Pool</option>
                    {SYLLABUS_UNITS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.code}: {u.shortTitle} ({UGC_NET_UNIT_STATS[u.id] ?? 0})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Source Exam Paper
                  </label>
                  <select
                    value={sprintPaper}
                    onChange={(e) => setSprintPaper(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="all">All 14 Papers Mixed</option>
                    {UGC_NET_PAPERS.map((p) => (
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
                            ? "border-teal-600 bg-teal-600 text-white"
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
                          ? "border-teal-600 bg-teal-600 text-white"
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
                          ? "border-teal-600 bg-teal-600 text-white"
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
                        className="font-semibold text-teal-600 underline dark:text-teal-400"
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
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-teal-700"
                >
                  <Play className="h-4 w-4" />
                  Launch {sprintSize}Q UGC NET Sprint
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
                          : "bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      {String(Math.floor(sprintSecondsLeft / 60)).padStart(2, "0")}:
                      {String(sprintSecondsLeft % 60).padStart(2, "0")}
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
                      Submit &amp; Grade Sprint
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSprintQuestions(null)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-teal-700"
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
              {sprintSubmitted && (() => {
                let right = 0;
                let wrong = 0;
                for (const q of sprintQuestions) {
                  const a = sprintAnswers[q.id];
                  if (typeof a !== "number") continue;
                  if (a === q.correctIndex) right++;
                  else wrong++;
                }
                const unattempted = sprintQuestions.length - right - wrong;
                const score = right * 4 - wrong;
                const maxScore = sprintQuestions.length * 4;
                return (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900 dark:bg-emerald-950/20">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-300">
                          UGC NET Sprint Scorecard (NTA +4/−1 Scale)
                        </div>
                        <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-50">
                          {score} / {maxScore}{" "}
                          <span className="text-sm font-semibold text-slate-500">
                            ({right} right · {wrong} wrong · {unattempted} skipped)
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-1.5">
                        {(["all", "wrong", "correct"] as const).map((rf) => (
                          <button
                            key={rf}
                            type="button"
                            onClick={() => setSprintReviewFilter(rf)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${
                              sprintReviewFilter === rf
                                ? "bg-emerald-600 text-white"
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
                    if (!sprintSubmitted || sprintReviewFilter === "all") return true;
                    const chosen = sprintAnswers[q.id];
                    if (sprintReviewFilter === "correct") {
                      return chosen === q.correctIndex;
                    }
                    return typeof chosen === "number" && chosen !== q.correctIndex;
                  })
                  .map((q, idx) => (
                    <UGCNETQuestionCard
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
                              saveUgcPracticeAnswer(
                                q.id,
                                optIdx,
                                optIdx === q.correctIndex
                              );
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

      {/* ==================== MODE 3: SYLLABUS & PAPER COVERAGE MATRIX ==================== */}
      {mode === "coverage" && (
        <section className="grid gap-6 lg:grid-cols-2">
          {/* 14 Source Papers Table */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
              <FileSpreadsheet className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              14 Source UGC NET Papers (2019–2026)
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Click any exam paper to immediately drill its retained COQP10-aligned questions.
            </p>
            <div className="mt-4 space-y-2">
              {UGC_NET_PAPERS.map((paper) => (
                <div
                  key={paper.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-[#FAFAFA] px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {paper.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {paper.retainedCount} in-syllabus · {100 - paper.retainedCount} out-of-syllabus excluded
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      clearFilters("unattempted");
                      setPaperFilter(paper.id);
                      setMode("drill");
                    }}
                    className="shrink-0 rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-teal-700"
                  >
                    Drill {paper.retainedCount} Qs
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 7 COQP10 Units & 73 Subtopics Breakdown */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
              <CheckCircle2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              73 COQP10 Subtopics Across 7 Units
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Click any subtopic pill to jump directly into filtered practice.
            </p>
            <div className="mt-4 space-y-4">
              {SYLLABUS_UNITS.map((unit) => {
                const unitSubs = UGC_NET_SUBTOPICS.filter((s) => s.unitId === unit.id);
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
                      <button
                        type="button"
                        onClick={() => {
                          clearFilters("unattempted");
                          setUnitFilter(unit.id);
                          setMode("drill");
                        }}
                        className="font-mono text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        {UGC_NET_UNIT_STATS[unit.id]} Qs →
                      </button>
                    </div>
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
                          title={st.scope || st.title}
                          className="rounded-lg border border-zinc-200 bg-white px-2 py-1 text-[11px] text-slate-700 transition hover:border-teal-400 hover:bg-teal-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-600"
                        >
                          <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
                            {st.code}
                          </span>{" "}
                          {st.title}{" "}
                          <span className="font-mono text-slate-400">({st.questionCount})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
