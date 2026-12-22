"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  Calculator,
  CheckCircle2,
  Clock,
  Eraser,
  Flag,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";
import { PYQQuestionCard } from "@/components/pyq/PYQQuestionCard";
import { CBTCalculatorWidget } from "@/components/pyq/CBTCalculatorWidget";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import {
  PYQ_FORMAT_META,
  PYQ_PAPER_BY_ID,
  PYQS_BY_PAPER,
} from "@/data/pyqs";
import { SYLLABUS_UNITS, UNIT_BY_ID } from "@/data/syllabus";
import type { PYQFormat, PYQPaperId, PYQQuestion } from "@/types/pyq";

type PaletteFilter = "all" | "answered" | "unanswered" | "review";
type ReviewFilter = "all" | "wrong" | "correct" | "skipped" | "flagged";

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(
    secs
  ).padStart(2, "0")}`;
}

function getTargetBand(score: number): {
  label: string;
  tone: string;
  advice: string;
} {
  if (score >= 235) {
    return {
      label: "DSE / JNU / IGIDR Top-Tier Zone (235+)",
      tone: "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200",
      advice:
        "Elite accuracy and risk control. Focus on maintaining 90%+ strike rate in Econometrics & Math to seal Top-50 ranks.",
    };
  }
  if (score >= 200) {
    return {
      label: "JNU / BHU / HCU Strong Call Zone (200–234)",
      tone: "border-indigo-300 bg-indigo-50 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200",
      advice:
        "Very competitive score. Trimming 3–4 negative guesswork attempts and locking repeated Match-List anchors pushes you past 235.",
    };
  }
  if (score >= 165) {
    return {
      label: "Solid Central University Cutoff Zone (165–199)",
      tone: "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200",
      advice:
        "Good base. Send your wrong answers to the Mistake Notebook and drill your lowest-scoring unit in Topic Drill mode.",
    };
  }
  return {
    label: "Foundation Building Phase (< 165)",
    tone: "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200",
    advice:
      "Prioritize reading high-weightage Micro/Macro/Stats chapters and solving High-Yield Repeat PYQs before taking full mocks.",
  };
}

export function NTAMockRunner({
  paperId,
  onExit,
}: {
  paperId: PYQPaperId;
  onExit: () => void;
}) {
  const paper = PYQ_PAPER_BY_ID[paperId];
  const questions: PYQQuestion[] = PYQS_BY_PAPER[paperId] ?? [];
  const totalSecondsBudget = (paper?.durationMinutes ?? 105) * 60;

  const {
    state,
    hydrated,
    savePyqMockAttempt,
    bulkSavePyqPracticeAnswers,
    resetPyqMockAttempt,
    bulkAddMistakes,
  } = useStudyStore();

  const saved = state.pyqMockAttempts[paperId];

  const [answers, setAnswers] = useState<Record<string, number>>(
    saved?.answers ?? {}
  );
  const [reviewFlags, setReviewFlags] = useState<string[]>(
    saved?.reviewFlags ?? []
  );
  const [visitedIds, setVisitedIds] = useState<string[]>(() => {
    if (saved?.visitedIds?.length) return saved.visitedIds;
    return questions[0] ? [questions[0].id] : [];
  });
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    saved?.elapsedSeconds ?? 0
  );
  const [submitted, setSubmitted] = useState<boolean>(saved?.submitted ?? false);
  const [currentIdx, setCurrentIdx] = useState(() => Math.min(saved?.currentIndex ?? 0, questions.length - 1));
  const [paused, setPaused] = useState<boolean>(false);
  const [restart, setRestart] = useState(0);
  const [paletteFilter, setPaletteFilter] = useState<PaletteFilter>("all");
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [mistakesSavedBanner, setMistakesSavedBanner] = useState<boolean>(false);
  const [submitModalOpen, setSubmitModalOpen] = useState<boolean>(false);
  const [calcOpen, setCalcOpen] = useState<boolean>(false);

  const lastSyncedKeyRef = useRef<string | null>(null);

  // Sync saved state when switching papers or finishing initial storage hydration
  useEffect(() => {
    const syncKey = `${hydrated}:${paperId}`;
    if (lastSyncedKeyRef.current === syncKey) return;
    lastSyncedKeyRef.current = syncKey;

    const nextSaved = state.pyqMockAttempts[paperId];
    setAnswers(nextSaved?.answers ?? {});
    setReviewFlags(nextSaved?.reviewFlags ?? []);
    setVisitedIds(
      nextSaved?.visitedIds?.length
        ? nextSaved.visitedIds
        : questions[0]
          ? [questions[0].id]
          : []
    );
    setElapsedSeconds(nextSaved?.elapsedSeconds ?? 0);
    setSubmitted(nextSaved?.submitted ?? false);
    setCurrentIdx(Math.min(nextSaved?.currentIndex ?? 0, questions.length - 1));
    setPaused(false);
    setMistakesSavedBanner(false);
  }, [hydrated, paperId, state.pyqMockAttempts, questions]);

  const currentQuestion = questions[currentIdx];

  // Track visited questions
  useEffect(() => {
    if (!currentQuestion || submitted) return;
    setVisitedIds((prev) =>
      prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
    );
  }, [currentQuestion, submitted]);

  // Countdown tick
  useEffect(() => {
    if (!hydrated || submitted || paused) return;
    const startedAt = Date.now() - (saved?.elapsedSeconds ?? 0) * 1000;
    const tick = () => setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000));
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [hydrated, submitted, paused, paperId, restart]);

  const computeScoreMetrics = (
    ansMap: Record<string, number>
  ): {
    score: number;
    maxPossibleScore: number;
    correct: number;
    wrong: number;
    unattempted: number;
    droppedCount: number;
    wrongIds: string[];
  } => {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    let droppedCount = 0;
    const wrongIds: string[] = [];

    for (const q of questions) {
      if (q.dropped || q.correctIndex === null) {
        droppedCount += 1;
        continue;
      }
      const chosen = ansMap[q.id];
      if (typeof chosen !== "number") {
        unattempted += 1;
      } else if (chosen === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
        wrongIds.push(q.id);
      }
    }

    const score = correct * 4 - wrong + droppedCount * 4;
    const maxPossibleScore = questions.length * 4;
    return {
      score,
      maxPossibleScore,
      correct,
      wrong,
      unattempted,
      droppedCount,
      wrongIds,
    };
  };

  const syncSubmittedAnswersToPractice = (ansMap: Record<string, number>) => {
    const entries: Array<{
      questionId: string;
      selectedIndex: number;
      isCorrect: boolean;
    }> = [];
    for (const q of questions) {
      const chosen = ansMap[q.id];
      if (typeof chosen !== "number") continue;
      const isDropped = Boolean(q.dropped || q.correctIndex === null);
      entries.push({
        questionId: q.id,
        selectedIndex: chosen,
        isCorrect: !isDropped && chosen === q.correctIndex,
      });
    }
    bulkSavePyqPracticeAnswers(entries);
  };

  const latestSnapshotRef = useRef({
    answers,
    reviewFlags,
    visitedIds,
    computeScoreMetrics,
    savePyqMockAttempt,
    syncSubmittedAnswersToPractice,
  });
  latestSnapshotRef.current = {
    answers,
    reviewFlags,
    visitedIds,
    computeScoreMetrics,
    savePyqMockAttempt,
    syncSubmittedAnswersToPractice,
  };

  // Auto-submit if time runs out
  useEffect(() => {
    if (!submitted && questions.length > 0 && elapsedSeconds >= totalSecondsBudget) {
      const snap = latestSnapshotRef.current;
      const m = snap.computeScoreMetrics(snap.answers);
      setSubmitted(true);
      snap.savePyqMockAttempt(paperId, {
        paperId,
        answers: snap.answers,
        reviewFlags: snap.reviewFlags,
        visitedIds: snap.visitedIds,
        submitted: true,
        elapsedSeconds: totalSecondsBudget,
        score: m.score,
        maxPossibleScore: m.maxPossibleScore,
        correct: m.correct,
        wrong: m.wrong,
        unattempted: m.unattempted,
      });
      snap.syncSubmittedAnswersToPractice(snap.answers);
    }
  }, [elapsedSeconds, totalSecondsBudget, submitted, paperId, questions.length]);

  const persistProgress = (
    nextAnswers: Record<string, number>,
    nextFlags: string[],
    nextVisited: string[],
    isSubmitted: boolean,
    nextElapsed = elapsedSeconds
  ) => {
    const m = computeScoreMetrics(nextAnswers);
    savePyqMockAttempt(paperId, {
      paperId,
      answers: nextAnswers,
      reviewFlags: nextFlags,
      visitedIds: nextVisited,
      currentIndex: currentIdx,
      submitted: isSubmitted,
      elapsedSeconds: nextElapsed,
      score: m.score,
      maxPossibleScore: m.maxPossibleScore,
      correct: m.correct,
      wrong: m.wrong,
      unattempted: m.unattempted,
    });
  };

  // Checkpoint navigation and elapsed time even if the student skips a question.
  useEffect(() => {
    if (!hydrated || submitted || elapsedSeconds >= totalSecondsBudget) return;
    const moved = currentIdx !== (saved?.currentIndex ?? 0);
    const due = elapsedSeconds - (saved?.elapsedSeconds ?? 0) >= 5;
    if (moved || due || (paused && saved?.elapsedSeconds !== elapsedSeconds)) {
      const visited = visitedIds.includes(currentQuestion.id) ? visitedIds : [...visitedIds, currentQuestion.id];
      persistProgress(answers, reviewFlags, visited, false);
    }
  }, [hydrated, currentIdx, elapsedSeconds, paused, submitted]);

  const handleSelectOption = (optionIdx: number) => {
    if (submitted || !currentQuestion) return;
    const nextAnswers = { ...answers, [currentQuestion.id]: optionIdx };
    setAnswers(nextAnswers);
    persistProgress(nextAnswers, reviewFlags, visitedIds, false);
  };

  const handleClearResponse = () => {
    if (submitted || !currentQuestion) return;
    const nextAnswers = { ...answers };
    delete nextAnswers[currentQuestion.id];
    setAnswers(nextAnswers);
    persistProgress(nextAnswers, reviewFlags, visitedIds, false);
  };

  const handleToggleReview = () => {
    if (submitted || !currentQuestion) return;
    const exists = reviewFlags.includes(currentQuestion.id);
    const nextFlags = exists
      ? reviewFlags.filter((id) => id !== currentQuestion.id)
      : [...reviewFlags, currentQuestion.id];
    setReviewFlags(nextFlags);
    persistProgress(answers, nextFlags, visitedIds, false);
  };

  const handleSubmitMock = () => {
    setSubmitModalOpen(false);
    setSubmitted(true);
    persistProgress(answers, reviewFlags, visitedIds, true);
    syncSubmittedAnswersToPractice(answers);
  };

  const keyActionRef = useRef({
    handleSelectOption,
    handleToggleReview,
  });
  keyActionRef.current = {
    handleSelectOption,
    handleToggleReview,
  };

  // Keyboard shortcuts during active CBT mock: 1-4 select option, Left/Right prev/next, R mark for review
  useEffect(() => {
    if (submitted || paused || submitModalOpen || calcOpen || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key >= "1" && e.key <= "4") {
        e.preventDefault();
        keyActionRef.current.handleSelectOption(Number(e.key) - 1);
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        keyActionRef.current.handleToggleReview();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [submitted, paused, submitModalOpen, calcOpen, currentQuestion, questions.length]);

  const handleResetMock = () => {
    if (!window.confirm("Restart this mock? This clears its saved answers, review flags and score.")) return;
    setAnswers({});
    setReviewFlags([]);
    setVisitedIds(questions[0] ? [questions[0].id] : []);
    setElapsedSeconds(0);
    setSubmitted(false);
    setCurrentIdx(0);
    setPaused(false);
    setMistakesSavedBanner(false);
    setRestart(value => value + 1);
    resetPyqMockAttempt(paperId);
  };

  const metrics = useMemo(
    () => computeScoreMetrics(answers),
    [answers, questions] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const unitBreakdown = useMemo(() => {
    return SYLLABUS_UNITS.map((unit) => {
      const unitQs = questions.filter((q) => q.unitId === unit.id);
      let correct = 0;
      let wrong = 0;
      let skipped = 0;
      let dropped = 0;
      for (const q of unitQs) {
        if (q.dropped || q.correctIndex === null) {
          dropped += 1;
          continue;
        }
        const a = answers[q.id];
        if (typeof a !== "number") skipped += 1;
        else if (a === q.correctIndex) correct += 1;
        else wrong += 1;
      }
      const attempted = correct + wrong;
      const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : null;
      const marks = correct * 4 - wrong + dropped * 4;
      return {
        unit,
        total: unitQs.length,
        correct,
        wrong,
        skipped,
        dropped,
        accuracyPct,
        marks,
      };
    }).filter((row) => row.total > 0);
  }, [questions, answers]);

  const formatBreakdown = useMemo(() => {
    return (Object.keys(PYQ_FORMAT_META) as PYQFormat[])
      .map((fmt) => {
        const qs = questions.filter((q) => q.format === fmt && !q.dropped && q.correctIndex !== null);
        let correct = 0;
        let wrong = 0;
        for (const q of qs) {
          const a = answers[q.id];
          if (typeof a !== "number") continue;
          if (a === q.correctIndex) correct += 1;
          else wrong += 1;
        }
        const attempted = correct + wrong;
        return {
          format: fmt,
          label: PYQ_FORMAT_META[fmt].shortLabel,
          total: qs.length,
          attempted,
          correct,
          wrong,
          accuracyPct: attempted > 0 ? Math.round((correct / attempted) * 100) : null,
        };
      })
      .filter((r) => r.total > 0);
  }, [questions, answers]);

  const filteredReviewQuestions = useMemo(() => {
    return questions.filter((q) => {
      const a = answers[q.id];
      const isDropped = Boolean(q.dropped || q.correctIndex === null);
      if (reviewFilter === "wrong") {
        return !isDropped && typeof a === "number" && a !== q.correctIndex;
      }
      if (reviewFilter === "correct") {
        return !isDropped && a === q.correctIndex;
      }
      if (reviewFilter === "skipped") {
        return !isDropped && typeof a !== "number";
      }
      if (reviewFilter === "flagged") {
        return reviewFlags.includes(q.id);
      }
      return true;
    });
  }, [questions, answers, reviewFlags, reviewFilter]);

  const answeredTotal = Object.keys(answers).length;
  const remainingSeconds = Math.max(0, totalSecondsBudget - elapsedSeconds);
  const timeCritical = remainingSeconds <= 600 && !submitted;

  if (!paper || questions.length === 0) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/30">
        <p className="text-sm font-semibold text-rose-800 dark:text-rose-200">
          This mock paper could not be loaded. Please return to PYQ Arena and choose an official shift paper.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to PYQ Arena
        </button>
      </div>
    );
  }

  // ========== SUBMITTED SCORECARD & FULL REVIEW VIEW ==========
  if (submitted) {
    const attemptedCount = metrics.correct + metrics.wrong;
    const accuracyPct =
      attemptedCount > 0
        ? Math.round((metrics.correct / attemptedCount) * 100)
        : 0;
    const targetBand = getTargetBand(metrics.score);
    const hypotheticalNoNegative = metrics.score + metrics.wrong;

    return (
      <div className="space-y-6">
        {/* Top Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/80">
          <div>
            <button
              type="button"
              onClick={onExit}
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All 7 Official Mocks
            </button>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {paper.title} · Official CBT Scorecard (+4 / -1)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Time taken: {formatClock(elapsedSeconds)} / {paper.durationMinutes} min ·{" "}
              {metrics.droppedCount > 0
                ? `${metrics.droppedCount} NTA dropped Qs credited +${metrics.droppedCount * 4}`
                : "No dropped questions"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {metrics.wrongIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  bulkAddMistakes(metrics.wrongIds, "conceptual");
                  setMistakesSavedBanner(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
              >
                <NotebookPen className="h-3.5 w-3.5" />
                {mistakesSavedBanner
                  ? `Saved ${metrics.wrongIds.length} Mistakes`
                  : `Send ${metrics.wrongIds.length} Wrong Qs to Mistake Notebook`}
              </button>
            )}
            <button
              type="button"
              onClick={handleResetMock}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Mock
            </button>
          </div>
        </div>

        {/* Target Rank Band Callout */}
        <div className={`rounded-2xl border p-4 ${targetBand.tone}`}>
          <div className="flex items-center gap-2 text-sm font-bold">
            <Award className="h-4 w-4 shrink-0" />
            {targetBand.label}
          </div>
          <p className="mt-1 text-xs leading-relaxed opacity-90">{targetBand.advice}</p>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/75">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Net NTA Score
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              {metrics.score}
              <span className="text-sm font-normal text-slate-400">
                {" "}
                / {metrics.maxPossibleScore}
              </span>
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {metrics.correct} Right (+{metrics.correct * 4}) · {metrics.wrong} Wrong (-
              {metrics.wrong})
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/75">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Strike Accuracy
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {accuracyPct}%
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Attempted {attemptedCount} of {questions.length - metrics.droppedCount} scorable Qs
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/75">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Negative-Mark Drag
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-rose-600 dark:text-rose-400">
              -{metrics.wrong} marks
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Zero-guess ceiling: {hypotheticalNoNegative}/{metrics.maxPossibleScore}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/75">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Skipped / Bonus Qs
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
              {metrics.unattempted}
              <span className="text-sm font-normal text-slate-400">
                {" "}
                skipped
              </span>
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {metrics.droppedCount} NTA dropped Qs (+{metrics.droppedCount * 4} bonus)
            </div>
          </div>
        </div>

        {/* Unit & Format Breakdowns */}
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900/75">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Target className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Unit-Wise Accuracy &amp; Marks Contribution
            </h3>
            <div className="space-y-2.5">
              {unitBreakdown.map((row) => (
                <div
                  key={row.unit.id}
                  className="rounded-xl border border-zinc-100 bg-zinc-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {row.unit.code}: {row.unit.shortTitle}
                    </span>
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                      {row.marks} / {row.total * 4} ({row.accuracyPct ?? 0}% acc)
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${row.accuracyPct ?? 0}%`,
                        backgroundColor: row.unit.accentHex,
                      }}
                    />
                  </div>
                  <div className="mt-1 flex gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Correct: {row.correct}</span>
                    <span>Wrong: {row.wrong}</span>
                    <span>Skipped: {row.skipped}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900/75">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              Question Format Diagnostic (Topper Elimination Check)
            </h3>
            <div className="space-y-2.5">
              {formatBreakdown.map((row) => (
                <div
                  key={row.format}
                  className="flex items-center justify-between gap-2 rounded-xl border border-zinc-100 bg-zinc-50/70 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      {row.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {row.attempted}/{row.total} attempted · {row.correct} right · {row.wrong} wrong
                    </div>
                  </div>
                  <span
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                      row.accuracyPct === null
                        ? "bg-zinc-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                        : row.accuracyPct >= 75
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : row.accuracyPct >= 50
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                            : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                    }`}
                  >
                    {row.accuracyPct === null ? "—" : `${row.accuracyPct}%`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Solution Review Filter */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Question-by-Question Official Solution Review ({filteredReviewQuestions.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: `All (${questions.length})` },
                  { id: "wrong", label: `Wrong (${metrics.wrong})` },
                  { id: "skipped", label: `Skipped (${metrics.unattempted})` },
                  { id: "correct", label: `Correct (${metrics.correct})` },
                  { id: "flagged", label: `Flagged (${reviewFlags.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    reviewFilter === tab.id
                      ? "bg-indigo-600 text-white"
                      : "border border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredReviewQuestions.map((q) => (
              <PYQQuestionCard
                key={q.id}
                question={q}
                displayIndex={q.qNum}
                selectedOption={
                  typeof answers[q.id] === "number" ? answers[q.id] : null
                }
                revealAnswer={true}
                isFlaggedForReview={reviewFlags.includes(q.id)}
                disabled={true}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ========== ACTIVE CBT MOCK SIMULATOR VIEW ==========
  if (!currentQuestion) return null;

  const isFlagged = reviewFlags.includes(currentQuestion.id);
  const selectedOpt =
    typeof answers[currentQuestion.id] === "number"
      ? answers[currentQuestion.id]
      : null;

  const visiblePaletteQuestions = questions.filter((q) => {
    const isAns = typeof answers[q.id] === "number";
    const isRev = reviewFlags.includes(q.id);
    if (paletteFilter === "answered") return isAns;
    if (paletteFilter === "unanswered") return !isAns;
    if (paletteFilter === "review") return isRev;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Top CBT Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-2xs sm:px-5 dark:border-slate-700 dark:bg-slate-900/85">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => { persistProgress(answers, reviewFlags, visitedIds, false); onExit(); }}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Papers
          </button>
          <div>
            <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
              {paper.title} · NTA CBT Simulator
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              +4 Correct · -1 Wrong · Answered {answeredTotal}/{questions.length} · Marked{" "}
              {reviewFlags.length}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-bold ${
              timeCritical
                ? "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                : "border-zinc-200 bg-zinc-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{formatClock(remainingSeconds)} left</span>
          </div>

          <button
            type="button"
            onClick={() => setCalcOpen((c) => !c)}
            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              calcOpen
                ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200"
                : "border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            Calc
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-600" />
                Resume
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" />
                Pause
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSubmitModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            <Send className="h-3.5 w-3.5" />
            Submit Paper
          </button>
        </div>
      </div>

      {/* Main Split: Active Question + NTA Palette */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          {paused ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900/75">
              <Clock className="mb-3 h-10 w-10 text-indigo-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Mock Timer Paused
              </h3>
              <p className="mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
                Your progress across all 75 questions is safely saved in local storage. Click Resume when ready to continue.
              </p>
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <Play className="h-3.5 w-3.5" />
                Resume Exam
              </button>
            </div>
          ) : (
            <PYQQuestionCard
              question={currentQuestion}
              displayIndex={currentQuestion.qNum}
              selectedOption={selectedOpt}
              onSelectOption={handleSelectOption}
              revealAnswer={false}
              allowShowAnswer={false}
              showUnitAndTopic={false}
              showTopperActions={false}
              isFlaggedForReview={isFlagged}
              headerRightExtra={
                <span className="font-mono text-[11px] font-semibold text-slate-400">
                  {currentIdx + 1} / {questions.length}
                </span>
              }
            />
          )}

          {/* CBT Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900/75">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleReview}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  isFlagged
                    ? "border-purple-400 bg-purple-50 text-purple-800 dark:border-purple-700 dark:bg-purple-950/60 dark:text-purple-200"
                    : "border-zinc-200 bg-white text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {isFlagged ? "Unmark Review" : "Mark for Review"}
              </button>

              <button
                type="button"
                disabled={selectedOpt === null}
                onClick={handleClearResponse}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear Response
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              <button
                type="button"
                onClick={() =>
                  setCurrentIdx((i) => (i < questions.length - 1 ? i + 1 : 0))
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
              >
                Save &amp; Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Authentic NTA Question Palette */}
        <aside className="min-w-0">
          <div className="sticky top-20 space-y-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs dark:border-slate-700 dark:bg-slate-900/80">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                Question Palette (1–{questions.length})
              </h3>
              <button
                type="button"
                onClick={handleResetMock}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>

            {/* NTA Legend */}
            <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-emerald-600" />
                Answered ({answeredTotal})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-purple-600" />
                Review ({reviewFlags.length})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded border border-rose-400 bg-rose-50 dark:bg-rose-950/40" />
                Visited Skipped
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded border border-zinc-300 bg-zinc-50 dark:border-slate-600 dark:bg-slate-800" />
                Not Visited
              </span>
            </div>

            {/* Palette Quick Filter */}
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "answered", label: "Answered" },
                  { id: "unanswered", label: "Unanswered" },
                  { id: "review", label: "Marked" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPaletteFilter(f.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                    paletteFilter === f.id
                      ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                      : "bg-zinc-100 text-slate-600 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Grid of Numbers */}
            <div className="thin-scrollbar grid max-h-[340px] grid-cols-5 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-5">
              {visiblePaletteQuestions.map((q) => {
                const realIdx = questions.findIndex((item) => item.id === q.id);
                const isActive = realIdx === currentIdx;
                const isAns = typeof answers[q.id] === "number";
                const isRev = reviewFlags.includes(q.id);
                const isVis = visitedIds.includes(q.id);

                let btnClass =
                  "border-zinc-300 bg-zinc-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";
                if (isRev && isAns) {
                  btnClass =
                    "border-emerald-500 bg-purple-600 text-white ring-1 ring-emerald-400";
                } else if (isRev) {
                  btnClass = "border-purple-600 bg-purple-600 text-white";
                } else if (isAns) {
                  btnClass = "border-emerald-600 bg-emerald-600 text-white";
                } else if (isVis) {
                  btnClass =
                    "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200";
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(realIdx)}
                    className={`relative h-8 rounded-lg border font-mono text-xs font-bold transition ${btnClass} ${
                      isActive
                        ? "ring-2 ring-indigo-500 ring-offset-1 dark:ring-offset-slate-900"
                        : ""
                    }`}
                  >
                    {q.qNum}
                  </button>
                );
              })}
            </div>

            {/* Pass-1 Topper Reminder */}
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-[11px] leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              <div className="mb-1 flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                Topper 3-Pass Rule · Shortcuts
              </div>
              Keys <kbd className="rounded border px-1 font-mono">1–4</kbd> pick option, <kbd className="rounded border px-1 font-mono">←/→</kbd> navigate, <kbd className="rounded border px-1 font-mono">R</kbd> mark review.
            </div>
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {submitModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setSubmitModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Confirm paper submission"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
              Submit {paper.title}?
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Once submitted, your score (+4 / -1) and full solution review will be generated.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950/40">
                <div className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300">
                  {answeredTotal}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">Answered</div>
              </div>
              <div className="rounded-xl bg-purple-50 p-3 dark:bg-purple-950/40">
                <div className="font-mono text-lg font-bold text-purple-700 dark:text-purple-300">
                  {reviewFlags.length}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">Marked</div>
              </div>
              <div className="rounded-xl bg-zinc-100 p-3 dark:bg-slate-800">
                <div className="font-mono text-lg font-bold text-slate-700 dark:text-slate-200">
                  {questions.length - answeredTotal}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">Skipped</div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSubmitModalOpen(false)}
                className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-zinc-50 dark:border-slate-700 dark:text-slate-200"
              >
                Continue Test
              </button>
              <button
                type="button"
                onClick={handleSubmitMock}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Send className="h-3.5 w-3.5" />
                Submit &amp; Score
              </button>
            </div>
          </div>
        </div>
      )}
      <CBTCalculatorWidget open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
}
