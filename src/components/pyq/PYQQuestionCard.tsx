"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Lightbulb,
  NotebookPen,
  Sigma,
  Sparkles,
  XCircle,
} from "lucide-react";
import { MathBlock, RichText } from "@/components/math/MathRenderer";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { PYQ_FORMAT_META } from "@/data/pyqs";
import { TOPIC_BY_ID, UNIT_BY_ID } from "@/data/syllabus";
import type { MistakeErrorTag, PYQQuestion } from "@/types/pyq";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const ERROR_TAG_LABELS: Record<MistakeErrorTag, string> = {
  conceptual: "Conceptual Gap",
  formula: "Formula / Math Slip",
  "silly-error": "Silly Read Error",
  "elimination-trap": "NTA Option Trap",
};

interface PYQQuestionCardProps {
  question: PYQQuestion;
  displayIndex?: number;
  selectedOption?: number | null;
  onSelectOption?: (optionIdx: number) => void;
  revealAnswer?: boolean;
  allowShowAnswer?: boolean;
  disabled?: boolean;
  showUnitAndTopic?: boolean;
  showTopperActions?: boolean;
  isFlaggedForReview?: boolean;
  headerRightExtra?: React.ReactNode;
  mistakeFooter?: React.ReactNode;
  compact?: boolean;
}

export function PYQQuestionCard({
  question,
  displayIndex,
  selectedOption = null,
  onSelectOption,
  revealAnswer = false,
  allowShowAnswer = true,
  disabled = false,
  showUnitAndTopic = true,
  showTopperActions = true,
  isFlaggedForReview = false,
  headerRightExtra,
  mistakeFooter,
  compact = false,
}: PYQQuestionCardProps) {
  const {
    state,
    togglePyqBookmark,
    upsertMistakeEntry,
    removeMistakeEntry,
  } = useStudyStore();

  const [manualReveal, setManualReveal] = useState<"default" | "show" | "hide">(
    "default"
  );

  useEffect(() => {
    setManualReveal("default");
  }, [question.id, revealAnswer]);

  const effectiveReveal =
    manualReveal === "show"
      ? true
      : manualReveal === "hide"
        ? false
        : revealAnswer;

  const unit = UNIT_BY_ID[question.unitId];
  const topic = TOPIC_BY_ID[question.topicId];
  const formatMeta = PYQ_FORMAT_META[question.format];
  const isDropped = Boolean(question.dropped || question.correctIndex === null);
  const isBookmarked = state.bookmarkedPyqIds.includes(question.id);
  const mistakeEntry = state.mistakeNotebook[question.id];
  const hasSelected = typeof selectedOption === "number";
  const isCorrect =
    !isDropped && hasSelected && selectedOption === question.correctIndex;

  const handleToggleMistake = () => {
    if (mistakeEntry) {
      removeMistakeEntry(question.id);
    } else {
      upsertMistakeEntry(question.id, {
        errorTag:
          hasSelected && !isCorrect && !isDropped ? "conceptual" : "elimination-trap",
        resolved: false,
      });
    }
  };

  return (
    <div
      id={`pyq-${question.id}`}
      className={`rounded-2xl border transition ${
        compact ? "p-4" : "p-4 sm:p-5"
      } ${
        effectiveReveal && hasSelected && !isDropped
          ? isCorrect
            ? "border-emerald-200 bg-emerald-50/25 dark:border-emerald-900/60 dark:bg-emerald-950/10"
            : "border-rose-200 bg-rose-50/25 dark:border-rose-900/60 dark:bg-rose-950/10"
          : isFlaggedForReview
            ? "border-purple-300 bg-purple-50/20 dark:border-purple-800/70 dark:bg-purple-950/10"
            : "border-zinc-200 bg-white dark:border-slate-700/90 dark:bg-slate-900/75"
      }`}
    >
      {/* Card Header */}
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {typeof displayIndex === "number" && (
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-900 px-1.5 font-mono text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
              Q{displayIndex}
            </span>
          )}
          <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
            {question.shiftLabel} · #{question.qNum}
          </span>
          <span className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {formatMeta.shortLabel}
          </span>
          {showUnitAndTopic && unit && (
            <span
              className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold text-white"
              style={{ backgroundColor: unit.accentHex }}
            >
              {unit.shortTitle}
            </span>
          )}
          {question.highYield && (
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              <Flame className="h-3 w-3" />
              High-Yield Repeat
            </span>
          )}
          {isDropped && (
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              <AlertTriangle className="h-3 w-3" />
              NTA Dropped (+4 Bonus)
            </span>
          )}
          {isFlaggedForReview && (
            <span className="inline-flex items-center rounded-md bg-purple-100 px-2 py-0.5 text-[11px] font-semibold text-purple-800 dark:bg-purple-950/70 dark:text-purple-300">
              Marked for Review
            </span>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {headerRightExtra}

          {showTopperActions && (
            <>
              <button
                type="button"
                onClick={handleToggleMistake}
                title={
                  mistakeEntry
                    ? "Remove from Mistake Notebook"
                    : "Save to Topper's Mistake Notebook"
                }
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                  mistakeEntry
                    ? mistakeEntry.resolved
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                      : "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                    : "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                <NotebookPen className="h-3 w-3" />
                {mistakeEntry
                  ? mistakeEntry.resolved
                    ? "Resolved"
                    : ERROR_TAG_LABELS[mistakeEntry.errorTag]
                  : "Log Mistake"}
              </button>

              <button
                type="button"
                onClick={() => togglePyqBookmark(question.id)}
                title={isBookmarked ? "Remove PYQ Bookmark" : "Bookmark PYQ"}
                aria-label={isBookmarked ? "Remove PYQ Bookmark" : "Bookmark PYQ"}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                  isBookmarked
                    ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                    : "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                <Bookmark
                  className={`h-3 w-3 ${isBookmarked ? "fill-current" : ""}`}
                />
                {isBookmarked ? "Saved" : "Save"}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Topic Breadcrumb */}
      {showUnitAndTopic && topic && (
        <div className="mb-2.5 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          <BookOpen className="h-3 w-3 shrink-0 text-slate-400" />
          <span className="shrink-0">Chapter</span>
          <span className="font-medium text-indigo-600 dark:text-indigo-400">
            {topic.title}
          </span>
        </div>
      )}

      {/* Question Prompt */}
      <div className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
        <RichText text={question.prompt} />
      </div>

      {/* Assertion-Reason Block */}
      {question.format === "assertion-reason" &&
        question.assertion &&
        question.reason && (
          <div className="mt-3 space-y-2 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 text-xs sm:text-sm dark:border-slate-700 dark:bg-slate-800/45">
            <div>
              <span className="font-bold text-indigo-700 dark:text-indigo-300">
                Assertion (A):{" "}
              </span>
              <RichText text={question.assertion} />
            </div>
            <div>
              <span className="font-bold text-teal-700 dark:text-teal-300">
                Reason (R):{" "}
              </span>
              <RichText text={question.reason} />
            </div>
          </div>
        )}

      {/* Statements / Chronology / Multi-Statement Block */}
      {question.statements && question.statements.length > 0 && (
        <div className="mt-3 space-y-1.5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 text-xs sm:text-sm dark:border-slate-700 dark:bg-slate-800/45">
          {question.statements.map((stmt, idx) => (
            <div key={idx} className="leading-relaxed text-slate-800 dark:text-slate-200">
              <RichText text={stmt} />
            </div>
          ))}
        </div>
      )}

      {/* Match List-I & List-II Block */}
      {question.matchList && (
        <div className="mt-3 grid gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 text-xs sm:grid-cols-2 dark:border-slate-700 dark:bg-slate-800/45">
          <div>
            <p className="mb-1.5 font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {question.matchList.leftTitle}
            </p>
            <ul className="space-y-1">
              {question.matchList.leftItems.map((item) => (
                <li key={item.key} className="flex gap-1.5">
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    ({item.key})
                  </span>
                  <span className="text-slate-700 dark:text-slate-200">
                    <RichText text={item.text} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1.5 font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {question.matchList.rightTitle}
            </p>
            <ul className="space-y-1">
              {question.matchList.rightItems.map((item) => (
                <li key={item.key} className="flex gap-1.5">
                  <span className="font-mono font-bold text-teal-600 dark:text-teal-400">
                    ({item.key})
                  </span>
                  <span className="text-slate-700 dark:text-slate-200">
                    <RichText text={item.text} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Optional Data / Payoff Table */}
      {question.table && (
        <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-200 dark:border-slate-700">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-zinc-100/80 dark:bg-slate-800">
              <tr>
                {question.table.headers.map((head, idx) => (
                  <th
                    key={idx}
                    className="border-b border-zinc-200 px-3 py-2 font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
                  >
                    <RichText text={head} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {question.table.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b border-zinc-100 last:border-b-0 dark:border-slate-800"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3 py-2 text-slate-700 dark:text-slate-300"
                    >
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Options */}
      <div className="mt-3.5 grid gap-2">
        {question.options.map((opt, optIdx) => {
          const isChosen = selectedOption === optIdx;
          const isRightOption = !isDropped && question.correctIndex === optIdx;

          let optionStyle =
            "border-zinc-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-700";

          if (!effectiveReveal && isChosen) {
            optionStyle =
              "border-indigo-500 bg-indigo-50 text-indigo-950 ring-1 ring-indigo-500 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-100";
          } else if (effectiveReveal) {
            if (isDropped) {
              optionStyle = isChosen
                ? "border-amber-400 bg-amber-50/60 text-amber-950 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-100"
                : "border-zinc-200 bg-zinc-50/50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400";
            } else if (isRightOption) {
              optionStyle =
                "border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100";
            } else if (isChosen && !isRightOption) {
              optionStyle =
                "border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-100";
            } else {
              optionStyle =
                "border-zinc-200 bg-zinc-50/50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400";
            }
          }

          return (
            <button
              key={optIdx}
              type="button"
              disabled={disabled || !onSelectOption}
              onClick={() => {
                setManualReveal("default");
                onSelectOption?.(optIdx);
              }}
              className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs leading-relaxed transition sm:text-sm ${
                disabled || !onSelectOption ? "cursor-default" : "cursor-pointer"
              } ${optionStyle}`}
            >
              <span
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                  !effectiveReveal && isChosen
                    ? "bg-indigo-600 text-white"
                    : effectiveReveal && isRightOption
                      ? "bg-emerald-600 text-white"
                      : effectiveReveal && isChosen && !isDropped
                        ? "bg-rose-600 text-white"
                        : "bg-zinc-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {OPTION_LETTERS[optIdx]}
              </span>
              <span className="min-w-0 flex-1">
                <RichText text={opt} />
              </span>
              {effectiveReveal && isRightOption && (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {effectiveReveal && !isDropped && isChosen && !isRightOption && (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Show / Hide Answer Toggle Button */}
      {allowShowAnswer && (
        <div className="mt-3 flex items-center justify-end">
          <button
            type="button"
            onClick={() =>
              setManualReveal(effectiveReveal ? "hide" : "show")
            }
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              effectiveReveal
                ? "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                : "border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
            }`}
          >
            {effectiveReveal ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Hide Answer
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Show Answer
              </>
            )}
          </button>
        </div>
      )}

      {/* Solution & Topper Tip */}
      {effectiveReveal && (
        <div className="mt-3.5 space-y-2.5">
          {isDropped && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200">
              <span className="font-semibold">NTA Final Key Note: </span>
              This question was officially dropped. Under NTA scoring guidelines, full +4 marks are awarded to candidates.
            </div>
          )}

          <div className="rounded-xl border border-zinc-200 bg-zinc-50/90 px-4 py-3.5 text-[13px] leading-relaxed text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/75 dark:text-slate-200">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-2 dark:border-slate-700/80">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                <BookOpen className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                Full Step-by-Step Solution
              </span>
              {!isDropped && question.correctIndex !== null && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                  Official Key: Option ({OPTION_LETTERS[question.correctIndex]})
                </span>
              )}
            </div>

            {question.formulaLatex && (
              <div className="mb-3 rounded-lg border border-zinc-200/80 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950/70">
                <div className="mb-1 flex items-center gap-1 text-[10px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                  <Sigma className="h-3 w-3" />
                  Key Identity / Formula
                </div>
                <MathBlock latex={question.formulaLatex} />
              </div>
            )}

            <div className="space-y-2">
              {question.explanation.split(/\n{2,}/).map((block, bIdx) => {
                const lines = block
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean);
                const isListBlock =
                  lines.length > 0 && lines.every((l) => /^(-|•)\s+/.test(l));

                if (isListBlock) {
                  return (
                    <ul key={bIdx} className="space-y-1.5 pl-4">
                      {lines.map((line, lIdx) => (
                        <li
                          key={lIdx}
                          className="list-disc pl-0.5 marker:text-indigo-500 dark:marker:text-indigo-400"
                        >
                          <RichText text={line.replace(/^(-|•)\s+/, "")} />
                        </li>
                      ))}
                    </ul>
                  );
                }

                return (
                  <div key={bIdx} className="space-y-1">
                    {lines.map((line, lIdx) => {
                      const bulletMatch = line.match(/^(-|•)\s+(.*)$/);
                      if (bulletMatch) {
                        return (
                          <div key={lIdx} className="flex gap-2 pl-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                            <span>
                              <RichText text={bulletMatch[2]} />
                            </span>
                          </div>
                        );
                      }
                      return (
                        <p key={lIdx}>
                          <RichText text={line} />
                        </p>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {question.topperTip && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-indigo-950 dark:border-indigo-900/70 dark:bg-indigo-950/35 dark:text-indigo-200">
              <div className="mb-0.5 flex items-center gap-1.5 font-semibold text-indigo-700 dark:text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                Topper Elimination &amp; Speed Tip
              </div>
              <RichText text={question.topperTip} />
            </div>
          )}

          {!question.topperTip && (
            <div className="flex items-start gap-2 rounded-xl border border-dashed border-zinc-200 px-3 py-2 text-[11px] text-slate-500 dark:border-slate-700 dark:text-slate-400">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span>
                <strong className="text-slate-700 dark:text-slate-300">
                  {formatMeta.shortLabel} Strategy:{" "}
                </strong>
                {formatMeta.topperRule}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Optional Mistake Notebook Editor Slot */}
      {mistakeFooter && <div className="mt-3.5">{mistakeFooter}</div>}
    </div>
  );
}
