"use client";

import { QuestionFilters } from "@/components/layout/QuestionFilters";
import { excludeAnsweredQuestions, sampleQuestions, shouldShowInDrillList } from "@/lib/sprint";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BarChart3,
  Bookmark,
  CheckCircle2,
  Eye,
  EyeOff,
  Filter,
  Flame,
  NotebookPen,
  Play,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { NTAMockRunner } from "@/components/pyq/NTAMockRunner";
import { PYQQuestionCard } from "@/components/pyq/PYQQuestionCard";
import { RichText } from "@/components/math/MathRenderer";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import {
  ALL_PYQS,
  PYQ_BY_ID,
  PYQ_FORMAT_META,
  PYQ_PAPERS,
  REPEAT_CONCEPT_CLUSTERS,
} from "@/data/pyqs";
import { ALL_TOPICS, SYLLABUS_UNITS, TOPIC_BY_ID, UNIT_BY_ID } from "@/data/syllabus";
import type { MistakeErrorTag, PYQFormat, PYQPaperId, PYQQuestion } from "@/types/pyq";
import type { UnitId } from "@/types/syllabus";

import { ExamOverview, PaperLibrary, type ArenaTab } from "./ExamOverview";
type DrillStatusFilter = "all" | "unattempted" | "wrong" | "bookmarked";
type MistakeFilter = "unresolved" | "resolved" | "all";

const PAGE_SIZE = 15;

const MISTAKE_TAGS: Array<{ id: MistakeErrorTag; label: string }> = [
  { id: "conceptual", label: "Conceptual Gap" },
  { id: "formula", label: "Formula / Math Slip" },
  { id: "silly-error", label: "Silly Read Error" },
  { id: "elimination-trap", label: "NTA Option Trap" },
];

export function PYQArenaView() {
  const searchParams = useSearchParams();
  const {
    state,
    hydrated,
    savePyqPracticeAnswer,
    bulkSavePyqPracticeAnswers,
    clearBankPracticeAnswers,
    upsertMistakeEntry,
    bulkAddMistakes,
    removeMistakeEntry,
    setPreferredTargetScore,
    recordSprintResult,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<ArenaTab>("mocks");
  const [activeMockPaperId, setActiveMockPaperId] = useState<PYQPaperId | null>(null);

  // Drill filters
  const [searchQuery, setSearchQuery] = useState("");
  const [unitFilter, setUnitFilter] = useState<"all" | UnitId>("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [paperFilter, setPaperFilter] = useState<"all" | PYQPaperId>("all");
  const [formatFilter, setFormatFilter] = useState<"all" | PYQFormat>("all");
  const [statusFilter, setStatusFilter] = useState<DrillStatusFilter>("unattempted");
  const [highYieldOnly, setHighYieldOnly] = useState(false);
  const [clusterIdFilter, setClusterIdFilter] = useState<string | null>(null);
  const [focusedPyqId, setFocusedPyqId] = useState<string | null>(null);
  const [showAllDrillAnswers, setShowAllDrillAnswers] = useState(false);
  const [sessionAnsweredIds, setSessionAnsweredIds] = useState<Set<string>>(() => new Set());
  const [page, setPage] = useState(1);

  // Quick Custom Sprint / Mini-Mock state
  const [sprintScope, setSprintScope] = useState<"all" | "high-yield" | "unattempted" | "wrong" | UnitId>("all");
  const [sprintCount, setSprintCount] = useState<10 | 15 | 25>(15);
  const [sprintFormat, setSprintFormat] = useState<"all" | PYQFormat>("all");
  const [sprintSkipAnswered, setSprintSkipAnswered] = useState<boolean>(true);
  const [sprintTimed, setSprintTimed] = useState<boolean>(true);
  const [sprintQuestions, setSprintQuestions] = useState<PYQQuestion[] | null>(null);
  const [sprintAnswers, setSprintAnswers] = useState<Record<string, number>>({});
  const [sprintSecondsLeft, setSprintSecondsLeft] = useState<number>(18 * 60);
  const [sprintTotalSeconds, setSprintTotalSeconds] = useState<number>(18 * 60);
  const [sprintSubmitted, setSprintSubmitted] = useState<boolean>(false);
  const [sprintReviewFilter, setSprintReviewFilter] = useState<"all" | "wrong" | "correct">("all");
  const [sprintMistakesSaved, setSprintMistakesSaved] = useState<boolean>(false);

  const finishSprint = (questionsList: PYQQuestion[], ansMap: Record<string, number>, secsLeft: number) => {
    if (sprintSubmitted) return;
    setSprintSubmitted(true);
    let right = 0;
    let wrong = 0;
    for (const q of questionsList) {
      const a = ansMap[q.id];
      if (typeof a !== "number") continue;
      if (a === q.correctIndex) right++;
      else wrong++;
    }
    const net = right * 4 - wrong;
    const scopeLabel =
      sprintScope === "all"
        ? "All 7 Units"
        : sprintScope === "high-yield"
          ? "High-Yield"
          : sprintScope === "unattempted"
            ? "Unattempted"
            : sprintScope === "wrong"
              ? "Wrong Review"
              : UNIT_BY_ID[sprintScope]?.shortTitle ?? sprintScope;
    recordSprintResult({
      label: `${questionsList.length}Q · ${scopeLabel}`,
      score: net,
      maxScore: questionsList.length * 4,
      correct: right,
      wrong,
      total: questionsList.length,
      durationSeconds: sprintTimed ? Math.max(0, sprintTotalSeconds - secsLeft) : 0,
    });
  };

  const sprintExpiryRef = useRef({
    answers: sprintAnswers,
    finishSprint,
  });
  sprintExpiryRef.current = {
    answers: sprintAnswers,
    finishSprint,
  };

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
      sprintExpiryRef.current.finishSprint(
        sprintQuestions,
        sprintExpiryRef.current.answers,
        0
      );
    }
  }, [sprintQuestions, sprintTimed, sprintSubmitted, sprintSecondsLeft]);

  // One-time backfill: ensure questions answered in previously submitted full mocks
  // are counted in pyqPracticeAnswers so they don't keep repeating as unattempted.
  const backfilledMocksRef = useRef(false);
  useEffect(() => {
    if (!hydrated || backfilledMocksRef.current) return;
    backfilledMocksRef.current = true;
    const toSync: Array<{ questionId: string; selectedIndex: number; isCorrect: boolean }> = [];
    for (const attempt of Object.values(state.pyqMockAttempts)) {
      if (!attempt.submitted) continue;
      for (const [qId, selectedIndex] of Object.entries(attempt.answers)) {
        if (state.pyqPracticeAnswers[qId]) continue;
        const q = PYQ_BY_ID[qId];
        if (!q) continue;
        const isDropped = Boolean(q.dropped || q.correctIndex === null);
        toSync.push({
          questionId: qId,
          selectedIndex,
          isCorrect: !isDropped && selectedIndex === q.correctIndex,
        });
      }
    }
    if (toSync.length > 0) {
      bulkSavePyqPracticeAnswers(toSync);
    }
  }, [hydrated, state.pyqMockAttempts, state.pyqPracticeAnswers, bulkSavePyqPracticeAnswers]);

  const { sprintPool, sprintSkippedCount } = useMemo(() => {
    let pool = ALL_PYQS.filter((q) => !q.dropped && q.correctIndex !== null);
    if (sprintScope === "high-yield") {
      pool = pool.filter((q) => q.highYield);
    } else if (sprintScope === "unattempted") {
      pool = pool.filter((q) => !state.pyqPracticeAnswers[q.id]);
    } else if (sprintScope === "wrong") {
      pool = pool.filter((q) => {
        const a = state.pyqPracticeAnswers[q.id];
        return Boolean(a && !a.isCorrect);
      });
    } else if (sprintScope !== "all") {
      pool = pool.filter((q) => q.unitId === sprintScope);
    }
    if (sprintFormat !== "all") {
      pool = pool.filter((q) => q.format === sprintFormat);
    }
    const effectiveSkip =
      sprintSkipAnswered && sprintScope !== "wrong" && sprintScope !== "unattempted";
    const { eligible, skippedCount } = excludeAnsweredQuestions(
      pool,
      state.pyqPracticeAnswers,
      effectiveSkip
    );
    return { sprintPool: eligible, sprintSkippedCount: skippedCount };
  }, [sprintScope, sprintFormat, sprintSkipAnswered, state.pyqPracticeAnswers]);
  const sprintSize = Math.min(sprintCount, sprintPool.length);

  const startQuickSprint = () => {
    if (!sprintSize) return;
    const shuffled = sampleQuestions(sprintPool, sprintSize);
    const budgetSeconds = Math.round(shuffled.length * 72); // 1.2 min/Q NTA pace
    setSprintQuestions(shuffled);
    setSprintAnswers({});
    setSprintTotalSeconds(budgetSeconds);
    setSprintSecondsLeft(budgetSeconds);
    setSprintSubmitted(false);
    setSprintReviewFilter("all");
    setSprintMistakesSaved(false);
  };

  // Mistake Notebook controls
  const [mistakeStatusFilter, setMistakeStatusFilter] =
    useState<MistakeFilter>("unresolved");
  const [mistakeTagFilter, setMistakeTagFilter] = useState<"all" | MistakeErrorTag>(
    "all"
  );
  const [redoIds, setRedoIds] = useState<Record<string, boolean>>({});
  const [redoSelections, setRedoSelections] = useState<Record<string, number>>({});

  // Hydrate initial state from query params (e.g. QuickSearch or Strategy Hub)
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    const practiceId = searchParams.get("practice") as PYQPaperId | null;
    setActiveMockPaperId(null);
    setActiveTab("mocks");
    clearDrillFilters("unattempted");
    setShowAllDrillAnswers(false);
    const paperParam = searchParams.get("paper") as PYQPaperId | null;
    const unitParam = searchParams.get("unit") as UnitId | null;
    const topicParam = searchParams.get("topic");
    const clusterParam = searchParams.get("cluster");
    const qIdParam = searchParams.get("qId");
    const qParam = searchParams.get("q");
    const hyParam = searchParams.get("hy");

    if (paperParam && PYQ_PAPERS.some((p) => p.id === paperParam)) {
      setActiveTab("mocks");
      setActiveMockPaperId(paperParam);
      return;
    }

    if (tabParam === "mistakes") {
      setActiveTab("mistakes");
      setActiveMockPaperId(null);
      return;
    }

    if (tabParam === "sprint") {
      setActiveTab("sprint");
      setActiveMockPaperId(null);
      return;
    }

    if (
      tabParam === "drill" || practiceId ||
      unitParam ||
      topicParam ||
      clusterParam ||
      qIdParam ||
      qParam ||
      hyParam
    ) {
      setActiveTab("drill");
      setActiveMockPaperId(null);
      setFocusedPyqId(qIdParam && PYQ_BY_ID[qIdParam] ? qIdParam : null);
      if (practiceId && PYQ_PAPERS.some(p => p.id === practiceId)) setPaperFilter(practiceId);
      const resolvedUnitParam = unitParam;
      if (resolvedUnitParam && UNIT_BY_ID[resolvedUnitParam]) setUnitFilter(resolvedUnitParam);
      if (topicParam && TOPIC_BY_ID[topicParam]) setTopicFilter(topicParam);
      if (clusterParam) setClusterIdFilter(clusterParam);
      if (qParam) setSearchQuery(qParam);
      if (hyParam === "1") setHighYieldOnly(true);
      setPage(1);
    }
  }, [searchParams]);

  const completedMocks = Object.values(state.pyqMockAttempts).filter(a => a.submitted).length;

  const availableTopics = useMemo(() => {
    if (unitFilter === "all") return ALL_TOPICS;
    return ALL_TOPICS.filter((t) => t.unitId === unitFilter);
  }, [unitFilter]);

  const activeCluster = useMemo(
    () => REPEAT_CONCEPT_CLUSTERS.find((c) => c.id === clusterIdFilter) ?? null,
    [clusterIdFilter]
  );

  // Filtered Drill Questions
  const filteredDrillQuestions = useMemo(() => {
    if (focusedPyqId && PYQ_BY_ID[focusedPyqId]) {
      return [PYQ_BY_ID[focusedPyqId]];
    }
    const qLower = searchQuery.trim().toLowerCase();
    const terms = qLower ? qLower.split(/\s+/) : [];
    const clusterSet = activeCluster
      ? new Set(activeCluster.questionIds)
      : null;

    return ALL_PYQS.filter((item) => {
      if (clusterSet && !clusterSet.has(item.id)) return false;
      if (unitFilter !== "all" && item.unitId !== unitFilter) return false;
      if (topicFilter !== "all" && item.topicId !== topicFilter) return false;
      if (paperFilter !== "all" && item.paperId !== paperFilter) return false;
      if (formatFilter !== "all" && item.format !== formatFilter) return false;
      if (highYieldOnly && !item.highYield) return false;

      const practice = state.pyqPracticeAnswers[item.id];
      if (!shouldShowInDrillList(item.id, statusFilter, state.pyqPracticeAnswers, sessionAnsweredIds)) {
        return false;
      }
      if (statusFilter === "wrong" && (!practice || practice.isCorrect)) return false;
      if (
        statusFilter === "bookmarked" &&
        !state.bookmarkedPyqIds.includes(item.id)
      ) {
        return false;
      }

      if (terms.length > 0) {
        const hay = `${item.prompt} ${item.explanation} ${item.options.join(" ")} ${
          item.statements?.join(" ") ?? ""
        } ${item.assertion ?? ""} ${item.reason ?? ""} ${
          item.shiftLabel
        } ${TOPIC_BY_ID[item.topicId]?.title ?? ""}`.toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return false;
      }

      return true;
    });
  }, [
    focusedPyqId,
    activeCluster,
    unitFilter,
    topicFilter,
    paperFilter,
    formatFilter,
    highYieldOnly,
    statusFilter,
    searchQuery,
    state.pyqPracticeAnswers,
    sessionAnsweredIds,
    state.bookmarkedPyqIds,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDrillQuestions.length / PAGE_SIZE)
  );
  const safePage = Math.min(page, totalPages);
  const paginatedQuestions = filteredDrillQuestions.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  // Mistake Notebook entries joined with PYQ questions
  const mistakeRows = useMemo(() => {
    return Object.values(state.mistakeNotebook)
      .map((entry) => ({
        entry,
        question: PYQ_BY_ID[entry.questionId],
      }))
      .filter((row): row is { entry: typeof row.entry; question: NonNullable<typeof row.question> } =>
        Boolean(row.question)
      )
      .filter((row) => {
        if (mistakeStatusFilter === "unresolved" && row.entry.resolved) return false;
        if (mistakeStatusFilter === "resolved" && !row.entry.resolved) return false;
        if (mistakeTagFilter !== "all" && row.entry.errorTag !== mistakeTagFilter) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.entry.updatedAt.localeCompare(a.entry.updatedAt));
  }, [state.mistakeNotebook, mistakeStatusFilter, mistakeTagFilter]);

  const mistakeTagSummary = useMemo(() => {
    const counts: Record<MistakeErrorTag, number> = {
      conceptual: 0,
      formula: 0,
      "silly-error": 0,
      "elimination-trap": 0,
    };
    for (const entry of Object.values(state.mistakeNotebook)) {
      counts[entry.errorTag] = (counts[entry.errorTag] ?? 0) + 1;
    }
    return counts;
  }, [state.mistakeNotebook]);

  const clearDrillFilters = (nextStatus: DrillStatusFilter = "all") => {
    setSearchQuery("");
    setUnitFilter("all");
    setTopicFilter("all");
    setPaperFilter("all");
    setFormatFilter("all");
    setStatusFilter(nextStatus);
    setHighYieldOnly(false);
    setClusterIdFilter(null);
    setFocusedPyqId(null);
    setSessionAnsweredIds(new Set());
    setPage(1);
  };

  function navigate(query: string) {
    window.history.pushState(null, "", window.location.pathname + query);
    window.scrollTo({top: 0, behavior: "instant"});
  }
  function change(tab: ArenaTab) {
    if (tab === "mocks" && activeTab === "mocks") {
      document.getElementById("papers")?.scrollIntoView({block: "start"});
    } else if (tab !== activeTab) navigate(tab === "mocks" ? "" : "?tab=" + tab);
  }
  const launch = (id: PYQPaperId) => navigate("?paper=" + id);
  const practice = (id?: PYQPaperId) => navigate(id ? "?tab=drill&practice=" + id : "?tab=drill");

  // If currently inside a CBT Mock Paper, render dedicated CBT Simulator
  if (activeMockPaperId && !hydrated) return null;
  if (activeMockPaperId) {
    return (
      <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <NTAMockRunner
          paperId={activeMockPaperId}
          key={activeMockPaperId}
          onExit={() => navigate("")}
        />
      </div>
    );
  }

  return (
    <div className="ap-arena">
      <ExamOverview active={activeTab} change={change} practice={practice} launch={launch}/>

      {/* ==================== TAB 1: NTA CBT MOCKS ==================== */}
      {activeTab === "mocks" && (
        <>
          {hydrated && completedMocks > 0 && (
            <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <BarChart3 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  Submitted Mock Performance vs Target ({state.preferredTargetScore}/300)
                </h2>
                <div className="flex items-center gap-1 text-[11px]">
                  <span className="mr-1 text-slate-500 dark:text-slate-400">Target:</span>
                  {[180, 220, 250].map((targetScore) => (
                    <button
                      key={targetScore}
                      type="button"
                      onClick={() => setPreferredTargetScore(targetScore)}
                      className={`rounded-md px-2 py-0.5 font-mono font-semibold transition ${
                        state.preferredTargetScore === targetScore
                          ? "bg-teal-600 text-white"
                          : "border border-zinc-200 bg-zinc-50 text-slate-600 hover:bg-zinc-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {targetScore}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
                {PYQ_PAPERS.map((paper) => {
                  const att = state.pyqMockAttempts[paper.id];
                  const sub = att?.submitted;
                  const pct = sub ? Math.max(4, Math.min(100, Math.round((att.score / 300) * 100))) : 0;
                  const meetsTarget = sub && att.score >= state.preferredTargetScore;
                  return (
                    <div
                      key={paper.id}
                      className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-slate-700 dark:text-slate-200">
                          {paper.dateLabel}
                        </span>
                        <span
                          className={`font-bold ${
                            !sub
                              ? "text-slate-400"
                              : meetsTarget
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-indigo-600 dark:text-indigo-400"
                          }`}
                        >
                          {sub ? `${att.score}/300` : "—"}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full ${
                            meetsTarget ? "bg-emerald-500" : "bg-indigo-500"
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
          <PaperLibrary launch={launch} practice={practice}/>
        </>
      )}

      {/* ==================== TAB 2: TOPIC & FORMAT DRILL ==================== */}
      {activeTab === "drill" && (
        <section className="mx-auto w-full max-w-5xl space-y-5">
          {/* Direct Search PYQ Focus Banner */}
          {focusedPyqId && PYQ_BY_ID[focusedPyqId] && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 dark:border-amber-800 dark:bg-amber-950/40">
              <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Focused PYQ from Quick Search ({PYQ_BY_ID[focusedPyqId].year}{" "}
                {PYQ_BY_ID[focusedPyqId].shiftLabel} Q{PYQ_BY_ID[focusedPyqId].qNum})
              </div>
              <button
                type="button"
                onClick={() => setFocusedPyqId(null)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-amber-800 shadow-2xs dark:bg-slate-900 dark:text-amber-300"
              >
                <X className="h-3.5 w-3.5" />
                Browse All PYQs
              </button>
            </div>
          )}

          {/* Active Cluster Callout */}
          {activeCluster && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-300 bg-indigo-50/70 px-4 py-3 dark:border-indigo-800 dark:bg-indigo-950/40">
              <div>
                <div className="text-xs font-bold text-indigo-800 dark:text-indigo-200">
                  Concept Cluster Filter: {activeCluster.title} (
                  {activeCluster.questionIds.length} PYQs across{" "}
                  {activeCluster.papersCovered}/7 papers)
                </div>
                <div className="text-[11px] text-indigo-700/90 dark:text-indigo-300">
                  {activeCluster.whyToppersMasterIt}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setClusterIdFilter(null)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs dark:bg-slate-900 dark:text-indigo-300"
              >
                <X className="h-3.5 w-3.5" />
                Clear Cluster
              </button>
            </div>
          )}

          <QuestionFilters count={filteredDrillQuestions.length}>
          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs sm:p-5 dark:border-slate-700 dark:bg-slate-900/75">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
              <div className="relative md:col-span-2 lg:col-span-4">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Search this question bank"
                  placeholder="Search keyword, theorist, formula, year..."
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <select
                value={unitFilter}
                onChange={(e) => {
                  const val = e.target.value as "all" | UnitId;
                  setUnitFilter(val);
                  setTopicFilter("all");
                  setPage(1);
                }}
                aria-label="Filter by Unit"
                className="rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none lg:col-span-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="all">All 7 Subjects</option>
                {SYLLABUS_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.code}: {u.shortTitle}
                  </option>
                ))}
              </select>

              <select
                value={topicFilter}
                onChange={(e) => {
                  setTopicFilter(e.target.value);
                  setPage(1);
                }}
                aria-label="Filter by Chapter"
                className="rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none lg:col-span-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="all">All {availableTopics.length} Subtopics</option>
                {availableTopics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.syllabusCode} · {t.title}
                  </option>
                ))}
              </select>

              <select
                value={paperFilter}
                onChange={(e) => {
                  setPaperFilter(e.target.value as "all" | PYQPaperId);
                  setPage(1);
                }}
                aria-label="Filter by Year"
                className="rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none lg:col-span-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="all">All 7 Papers (2022–26)</option>
                {PYQ_PAPERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>

              <select
                value={formatFilter}
                onChange={(e) => {
                  setFormatFilter(e.target.value as "all" | PYQFormat);
                  setPage(1);
                }}
                aria-label="Filter by Question Format"
                className="rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none lg:col-span-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="all">All NTA Formats</option>
                {(Object.keys(PYQ_FORMAT_META) as PYQFormat[]).map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {PYQ_FORMAT_META[fmt].shortLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* Secondary Quick Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setHighYieldOnly((v) => !v);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    highYieldOnly
                      ? "border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      : "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  <Flame className="h-3.5 w-3.5" />
                  High-Yield Repeats Only
                </button>

                {(
                  [
                    { id: "all", label: "All Status" },
                    { id: "unattempted", label: "Unattempted" },
                    { id: "wrong", label: "Wrong Only" },
                    { id: "bookmarked", label: "Bookmarked" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setStatusFilter(s.id);
                      setPage(1);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      statusFilter === s.id
                        ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                        : "border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setShowAllDrillAnswers((s) => !s)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    showAllDrillAnswers
                      ? "border-indigo-500 bg-indigo-600 text-white"
                      : "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {showAllDrillAnswers ? (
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
                  onClick={() => clearDrillFilters("all")}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:text-indigo-600 dark:text-slate-400"
                >
                  <Filter className="h-3 w-3" />
                  Reset Filters
                </button>
              </div>

              <div className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                Showing {filteredDrillQuestions.length} of {ALL_PYQS.length} PYQs
              </div>
            </div>
          </div>

          </QuestionFilters>
          {hydrated && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
              <span>
                {statusFilter === "unattempted"
                  ? `Hiding ${Object.keys(state.pyqPracticeAnswers).filter((id) => !sessionAnsweredIds.has(id) && Boolean(PYQ_BY_ID[id])).length} already answered · ${ALL_PYQS.length - Object.keys(state.pyqPracticeAnswers).filter((id) => Boolean(PYQ_BY_ID[id])).length} unanswered left`
                  : `Showing ${filteredDrillQuestions.length} questions (${Object.keys(state.pyqPracticeAnswers).filter((id) => Boolean(PYQ_BY_ID[id])).length} answered total)`}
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
                  className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {statusFilter === "unattempted" ? "Show answered" : "Hide answered"}
                </button>
                {Object.keys(state.pyqPracticeAnswers).length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm("Reset all practiced answers for CUET PG PYQs so every question shows up as new?")) {
                        clearBankPracticeAnswers("pyq");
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
          )}
          {paginatedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {statusFilter === "unattempted"
                  ? "You have answered every matching PYQ in this view."
                  : "No PYQs match the selected filters."}
              </p>
              <button
                type="button"
                onClick={() => clearDrillFilters("all")}
                className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Show All {ALL_PYQS.length} PYQs
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedQuestions.map((q) => {
                const practice = state.pyqPracticeAnswers[q.id];
                const isRevealed = Boolean(practice);

                return (
                  <PYQQuestionCard
                    key={q.id}
                    question={q}
                    selectedOption={practice ? practice.selectedIndex : null}
                    onSelectOption={(optIdx) => {
                      const isDropped = Boolean(q.dropped || q.correctIndex === null);
                      const isCorrect = !isDropped && optIdx === q.correctIndex;
                      setSessionAnsweredIds((prev) => {
                        if (prev.has(q.id)) return prev;
                        const next = new Set(prev);
                        next.add(q.id);
                        return next;
                      });
                      savePyqPracticeAnswer(q.id, optIdx, isCorrect);
                    }}
                    revealAnswer={isRevealed || showAllDrillAnswers}
                  />
                );
              })}
            </div>
          )}

          {/* Pagination */}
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
                  Previous 15
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    setSessionAnsweredIds(new Set());
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
                >
                  Next 15
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB 2B: CUSTOM TIMED SPRINT & MINI-MOCK ==================== */}
      {activeTab === "sprint" && (
        <section className="mx-auto w-full max-w-5xl space-y-5">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/75">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
                  <Flame className="h-4 w-4 text-amber-500" />
                  Custom sprint
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Choose a subject and format. Timed sprints allow 72 seconds per question. Correct answers earn 4 marks and mistakes cost 1.
                </p>
              </div>

              <fieldset className="flex min-w-0 flex-wrap items-center gap-2" disabled={!!sprintQuestions && !sprintSubmitted}>
                <select
                  value={sprintCount}
                  onChange={(e) => setSprintCount(Number(e.target.value) as 10 | 15 | 25)}
                  aria-label="Select question count"
                  className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  <option value={10}>10 Questions (12 min)</option>
                  <option value={15}>15 Questions (18 min)</option>
                  <option value={25}>25 Questions (30 min)</option>
                </select>

                <select
                  value={sprintScope}
                  onChange={(e) =>
                    setSprintScope(
                      e.target.value as "all" | "high-yield" | "unattempted" | "wrong" | UnitId
                    )
                  }
                  aria-label="Select sprint scope"
                  className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  <option value="all">All 7 Units (Random Mix)</option>
                  <option value="high-yield">High-Yield Repeats Only</option>
                  <option value="unattempted">Unattempted PYQs Only</option>
                  <option value="wrong">Wrong PYQs Re-Drill</option>
                  {SYLLABUS_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.code}: {u.shortTitle}
                    </option>
                  ))}
                </select>

                <select
                  value={sprintFormat}
                  onChange={(e) => setSprintFormat(e.target.value as "all" | PYQFormat)}
                  aria-label="Select question format"
                  className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  <option value="all">All NTA Formats</option>
                  {(Object.keys(PYQ_FORMAT_META) as PYQFormat[]).map((fmt) => (
                    <option key={fmt} value={fmt}>
                      {PYQ_FORMAT_META[fmt].shortLabel}
                    </option>
                  ))}
                </select>

                {sprintScope !== "wrong" && sprintScope !== "unattempted" && (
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
                )}

                <button
                  type="button"
                  onClick={() => setSprintTimed((t) => !t)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    sprintTimed
                      ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                      : "border-zinc-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {sprintTimed ? "Timed" : "Untimed"}
                </button>

                <button
                  type="button"
                  onClick={startQuickSprint}
                  disabled={!sprintSize}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                >
                  <Play className="h-3.5 w-3.5" />
                  {sprintSubmitted ? "New sprint" : sprintQuestions ? "In progress" : "Start sprint"} · {sprintQuestions && !sprintSubmitted ? sprintQuestions.length : sprintSize} Q
                </button>
              </fieldset>
              {(!sprintQuestions || sprintSubmitted) && (sprintSize < sprintCount || sprintSkippedCount > 0) && (
                <p className="mt-3 text-sm text-[var(--copy)]" role="status">
                  {sprintSize === 0 && sprintSkippedCount > 0 ? (
                    <>
                      All {sprintSkippedCount} matching questions are already answered.{" "}
                      <button
                        type="button"
                        onClick={() => setSprintSkipAnswered(false)}
                        className="font-semibold text-indigo-600 underline dark:text-indigo-400"
                      >
                        Include answered to review
                      </button>
                    </>
                  ) : sprintSize ? (
                    <>
                      {sprintSkippedCount > 0 ? `Skipping ${sprintSkippedCount} already-answered. ` : ""}
                      {sprintSize < sprintCount ? `Only ${sprintSize} fresh questions match; sprint will use every match.` : ""}
                    </>
                  ) : (
                    "No matching questions. Try a different subject or filter."
                  )}
                </p>
              )}
            </div>

            {hydrated && state.sprintHistory.length > 0 && (
              <div className="mt-4 border-t border-zinc-100 pt-3 dark:border-slate-800">
                <div className="mb-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Recent Custom Sprint Scores
                </div>
                <div className="flex flex-wrap gap-2">
                  {state.sprintHistory.slice(0, 5).map((h) => (
                    <span
                      key={h.id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-2.5 py-1 text-[11px] dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {h.label}
                      </span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {h.score}/{h.maxScore}
                      </span>
                      <span className="text-slate-400">
                        ({h.correct}✓/{h.wrong}✗)
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {sprintQuestions && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  {sprintTimed && (
                    <span className="rounded-lg bg-zinc-100 px-2.5 py-1 font-mono font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                      {String(Math.floor(sprintSecondsLeft / 60)).padStart(2, "0")}:
                      {String(sprintSecondsLeft % 60).padStart(2, "0")} left
                    </span>
                  )}
                  <span className="text-slate-500 dark:text-slate-400">
                    Answered: {Object.keys(sprintAnswers).length}/{sprintQuestions.length}
                  </span>
                </div>

                {!sprintSubmitted ? (
                  <button
                    type="button"
                    onClick={() => finishSprint(sprintQuestions, sprintAnswers, sprintSecondsLeft)}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Submit Sprint &amp; Check Score
                  </button>
                ) : (
                  (() => {
                    let right = 0;
                    let wrong = 0;
                    const wrongIds: string[] = [];
                    for (const q of sprintQuestions) {
                      const a = sprintAnswers[q.id];
                      if (typeof a !== "number") continue;
                      if (a === q.correctIndex) right++;
                      else {
                        wrong++;
                        wrongIds.push(q.id);
                      }
                    }
                    const net = right * 4 - wrong;
                    return (
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-lg bg-emerald-50 px-3 py-1 font-mono font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Net Score: {net} / {sprintQuestions.length * 4} ({right}✓ · {wrong}✗)
                        </span>
                        {wrongIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              bulkAddMistakes(wrongIds, "conceptual");
                              setSprintMistakesSaved(true);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1 font-semibold text-white transition hover:bg-rose-700"
                          >
                            <NotebookPen className="h-3 w-3" />
                            {sprintMistakesSaved
                              ? `Saved ${wrongIds.length} Wrong Qs`
                              : `Log ${wrongIds.length} Wrong Qs`}
                          </button>
                        )}
                        <div className="flex items-center gap-1">
                          {(["all", "wrong", "correct"] as const).map((rf) => (
                            <button
                              key={rf}
                              type="button"
                              onClick={() => setSprintReviewFilter(rf)}
                              className={`rounded-md px-2 py-1 text-[11px] font-semibold capitalize ${
                                sprintReviewFilter === rf
                                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                                  : "border border-zinc-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                              }`}
                            >
                              {rf}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>
            )}
          </div>

          {sprintQuestions && (
            <div className="space-y-4">
              {sprintQuestions
                .filter((q) => {
                  if (!sprintSubmitted || sprintReviewFilter === "all") return true;
                  const a = sprintAnswers[q.id];
                  const isCorrect = typeof a === "number" && a === q.correctIndex;
                  if (sprintReviewFilter === "wrong") {
                    return typeof a === "number" && !isCorrect;
                  }
                  return isCorrect;
                })
                .map((q, idx) => {
                  const chosen =
                    typeof sprintAnswers[q.id] === "number" ? sprintAnswers[q.id] : null;
                  return (
                    <PYQQuestionCard
                      key={q.id}
                      question={q}
                      displayIndex={idx + 1}
                      selectedOption={chosen}
                      onSelectOption={
                        sprintSubmitted
                          ? undefined
                          : (optIdx) => {
                              setSprintAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                              const isDropped = Boolean(q.dropped || q.correctIndex === null);
                              savePyqPracticeAnswer(
                                q.id,
                                optIdx,
                                !isDropped && optIdx === q.correctIndex
                              );
                            }
                      }
                      revealAnswer={sprintSubmitted}
                      allowShowAnswer={sprintSubmitted}
                      disabled={sprintSubmitted}
                    />
                  );
                })}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB 3: TOPPER'S MISTAKE NOTEBOOK ==================== */}
      {activeTab === "mistakes" && (
        <section className="mx-auto w-full max-w-5xl space-y-5">
          {/* Top Error Pattern Bar */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {MISTAKE_TAGS.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() =>
                  setMistakeTagFilter((cur) => (cur === tag.id ? "all" : tag.id))
                }
                className={`rounded-2xl border p-4 text-left transition ${
                  mistakeTagFilter === tag.id
                    ? "border-indigo-500 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/40"
                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-slate-700 dark:bg-slate-900/75"
                }`}
              >
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {tag.label}
                </div>
                <div className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-100">
                  {mistakeTagSummary[tag.id]}
                </div>
              </button>
            ))}
          </div>

          {/* Mistake Status Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900/75">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "unresolved", label: "Unresolved Mistakes" },
                  { id: "resolved", label: "Resolved" },
                  { id: "all", label: "All Logged" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMistakeStatusFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    mistakeStatusFilter === tab.id
                      ? "bg-indigo-600 text-white"
                      : "border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400">
              Choose a mistake type above to filter your notebook.
            </div>
          </div>

          {mistakeRows.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
              <Bookmark className="mx-auto mb-2 h-8 w-8 text-slate-400" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                No mistakes in this view yet
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Use &ldquo;Log Mistake&rdquo; during practice or add incorrect answers from a mock scorecard.
              </p>
              <button
                type="button"
                onClick={() => change("drill")}
                className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Start Practicing PYQs
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {mistakeRows.map(({ entry, question }) => {
                const isRedoing = Boolean(redoIds[question.id]);
                const redoChoice = redoSelections[question.id];
                const redoAnswered = typeof redoChoice === "number";

                return (
                  <PYQQuestionCard
                    key={question.id}
                    question={question}
                    selectedOption={
                      isRedoing ? (redoAnswered ? redoChoice : null) : null
                    }
                    onSelectOption={
                      isRedoing
                        ? (idx) =>
                            setRedoSelections((prev) => ({
                              ...prev,
                              [question.id]: idx,
                            }))
                        : undefined
                    }
                    revealAnswer={isRedoing ? redoAnswered : true}
                    disabled={isRedoing ? redoAnswered : true}
                    showTopperActions={false}
                    mistakeFooter={
                      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-3.5 dark:border-slate-700 dark:bg-slate-950/60">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              Error Type:
                            </span>
                            {MISTAKE_TAGS.map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() =>
                                  upsertMistakeEntry(question.id, {
                                    errorTag: t.id,
                                  })
                                }
                                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition ${
                                  entry.errorTag === t.id
                                    ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                                    : "border border-zinc-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                }`}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setRedoIds((prev) => ({
                                  ...prev,
                                  [question.id]: !isRedoing,
                                }));
                                setRedoSelections((prev) => {
                                  const next = { ...prev };
                                  delete next[question.id];
                                  return next;
                                });
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
                            >
                              <RotateCcw className="h-3 w-3" />
                              {isRedoing ? "Show Full Note" : "Redo Blind"}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                upsertMistakeEntry(question.id, {
                                  resolved: !entry.resolved,
                                })
                              }
                              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                                entry.resolved
                                  ? "bg-emerald-600 text-white"
                                  : "border border-emerald-300 bg-white text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300"
                              }`}
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              {entry.resolved ? "Resolved" : "Mark Resolved"}
                            </button>

                            <button
                              type="button"
                              onClick={() => removeMistakeEntry(question.id)}
                              title="Remove from Mistake Notebook"
                              aria-label="Remove from Mistake Notebook"
                              className="rounded-lg border border-zinc-200 p-1.5 text-slate-400 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                            1-Line Topper Rule / Why I Got This Wrong:
                          </label>
                          <input
                            type="text"
                            value={entry.takeaway}
                            onChange={(e) =>
                              upsertMistakeEntry(question.id, {
                                takeaway: e.target.value,
                              })
                            }
                            placeholder="e.g., Always check MC rising (SOC) or Slutsky substitution term sign <= 0..."
                            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                          />
                        </div>
                      </div>
                    }
                  />
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
