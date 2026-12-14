"use client";

import React, { useEffect, useState } from "react";
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  XCircle,
} from "lucide-react";
import { RichText } from "@/components/math/MathRenderer";
import { RichMarkdown } from "@/components/math/RichMarkdown";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { UNIT_BY_ID } from "@/data/syllabus";
import { UGC_NET_FORMAT_META } from "@/data/ugcNetPyqs";
import type { UGCNETQuestion } from "@/types/ugcNet";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

interface UGCNETQuestionCardProps {
  question: UGCNETQuestion;
  displayIndex?: number;
  selectedOption?: number | null;
  onSelectOption?: (optionIdx: number) => void;
  revealAnswer?: boolean;
  allowShowAnswer?: boolean;
  disabled?: boolean;
  showBookmarkButton?: boolean;
}

export function UGCNETQuestionCard({
  question,
  displayIndex,
  selectedOption = null,
  onSelectOption,
  revealAnswer = false,
  allowShowAnswer = true,
  disabled = false,
  showBookmarkButton = true,
}: UGCNETQuestionCardProps) {
  const { state, toggleUgcBookmark } = useStudyStore();

  const [manualReveal, setManualReveal] = useState<"default" | "show" | "hide">(
    "default"
  );
  const [passageExpanded, setPassageExpanded] = useState<boolean>(true);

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
  const formatMeta = UGC_NET_FORMAT_META[question.format];
  const isBookmarked = state.bookmarkedUgcIds.includes(question.id);
  const hasSelected = typeof selectedOption === "number";
  const isCorrect = hasSelected && selectedOption === question.correctIndex;

  return (
    <div
      id={question.id}
      className={`rounded-2xl border p-4 transition sm:p-5 ${
        effectiveReveal && hasSelected
          ? isCorrect
            ? "border-emerald-200 bg-emerald-50/25 dark:border-emerald-900/60 dark:bg-emerald-950/10"
            : "border-rose-200 bg-rose-50/25 dark:border-rose-900/60 dark:bg-rose-950/10"
          : "border-zinc-200 bg-white dark:border-slate-700/90 dark:bg-slate-900/75"
      }`}
    >
      {/* Header Metadata */}
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-900 px-1.5 font-mono text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
            Q{typeof displayIndex === "number" ? displayIndex : question.qIndex}
          </span>
          <span className="inline-flex items-center rounded-md bg-teal-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
            {question.paperTitle} · Q{question.paperQNum}
          </span>
          <span className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {formatMeta.shortLabel}
          </span>
          {unit && (
            <span
              className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold text-white"
              style={{ backgroundColor: unit.accentHex }}
            >
              {unit.shortTitle}
            </span>
          )}
        </div>

        {showBookmarkButton && (
          <button
            type="button"
            onClick={() => toggleUgcBookmark(question.id)}
            aria-label={isBookmarked ? "Remove UGC NET bookmark" : "Bookmark UGC NET PYQ"}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
              isBookmarked
                ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                : "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            <Bookmark className={`h-3 w-3 ${isBookmarked ? "fill-current" : ""}`} />
            {isBookmarked ? "Saved" : "Save"}
          </button>
        )}
      </div>

      {/* Subtopic Breadcrumb */}
      <div className="mb-3 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
        <BookOpen className="h-3 w-3 shrink-0 text-slate-400" />
        <span>COQP10 Subtopic {question.subtopicCode}:</span>
        <span className="font-medium text-indigo-600 dark:text-indigo-400">
          {question.subtopicTitle}
        </span>
      </div>

      {/* Optional Reading Passage */}
      {question.readingPassage && (
        <div className="mb-3.5 rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-3 dark:border-indigo-900/70 dark:bg-indigo-950/25">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-300">
              <FileText className="h-3.5 w-3.5" />
              Reading Passage / Case Context ({question.paperTitle})
            </span>
            <button
              type="button"
              onClick={() => setPassageExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100/70 dark:text-indigo-300 dark:hover:bg-indigo-900/40"
            >
              {passageExpanded ? (
                <>
                  <ChevronUp className="h-3 w-3" /> Collapse
                </>
              ) : (
                <>
                  <ChevronDown className="h-3 w-3" /> Expand
                </>
              )}
            </button>
          </div>
          {passageExpanded && (
            <div className="mt-2 border-t border-indigo-200/60 pt-2 text-xs text-slate-700 sm:text-[13px] dark:border-indigo-900/50 dark:text-slate-200">
              <RichMarkdown text={question.readingPassage} />
            </div>
          )}
        </div>
      )}

      {/* Prompt (with tables, equations, and structured statements) */}
      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
        <RichMarkdown text={question.prompt} />
      </div>

      {/* Options */}
      <div className="mt-3.5 grid gap-2">
        {question.options.map((opt, optIdx) => {
          const isChosen = selectedOption === optIdx;
          const isRightOption = question.correctIndex === optIdx;

          let optionStyle =
            "border-zinc-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-700";

          if (!effectiveReveal && isChosen) {
            optionStyle =
              "border-indigo-500 bg-indigo-50 text-indigo-950 ring-1 ring-indigo-500 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-100";
          } else if (effectiveReveal) {
            if (isRightOption) {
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
                      : effectiveReveal && isChosen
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
              {effectiveReveal && isChosen && !isRightOption && (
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

      {/* Answer & Explanation Panel */}
      {effectiveReveal && (
        <div className="mt-3.5 rounded-xl border border-zinc-200 bg-zinc-50/90 px-4 py-3.5 text-[13px] leading-relaxed text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/75 dark:text-slate-200">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-2 dark:border-slate-700/80">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              <BookOpen className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              Answer Explanation
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              Official Key: Option ({OPTION_LETTERS[question.correctIndex]})
            </span>
          </div>
          <RichMarkdown text={question.explanation} />
        </div>
      )}
    </div>
  );
}
