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
  Info,
  Sigma,
  Sparkles,
  XCircle,
} from "lucide-react";
import { MathBlock, RichText } from "@/components/math/MathRenderer";
import { RichMarkdown } from "@/components/math/RichMarkdown";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { UNIT_BY_ID } from "@/data/syllabus";
import { CUET_UG_FORMAT_META, CUET_UG_PAPER_BY_ID } from "@/data/cuetUgPyqs";
import type { CUETUGQuestion } from "@/types/cuetUg";

const OPTION_LABELS = ["1", "2", "3", "4"] as const;

interface CUETUGQuestionCardProps {
  question: CUETUGQuestion;
  displayIndex?: number;
  selectedOption?: number | null;
  onSelectOption?: (optionIdx: number) => void;
  revealAnswer?: boolean;
  allowShowAnswer?: boolean;
  disabled?: boolean;
  showBookmarkButton?: boolean;
}

export function CUETUGQuestionCard({
  question,
  displayIndex,
  selectedOption = null,
  onSelectOption,
  revealAnswer = false,
  allowShowAnswer = true,
  disabled = false,
  showBookmarkButton = true,
}: CUETUGQuestionCardProps) {
  const { state, toggleCuetUgBookmark } = useStudyStore();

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

  const hasOfficialKey = typeof question.correctIndex === "number";
  const isGraded = effectiveReveal && hasOfficialKey;

  const unit = UNIT_BY_ID[question.unitId];
  const paper = CUET_UG_PAPER_BY_ID[question.paperId];
  const formatMeta = CUET_UG_FORMAT_META[question.format];
  const isBookmarked = state.bookmarkedCuetUgIds.includes(question.id);
  const hasSelected = typeof selectedOption === "number";
  const isCorrect =
    hasSelected && hasOfficialKey && selectedOption === question.correctIndex;

  return (
    <div
      id={question.id}
      className={`rounded-2xl border p-4 transition sm:p-5 ${
        isGraded && hasSelected
          ? isCorrect
            ? "border-emerald-200 bg-emerald-50/25 dark:border-emerald-900/60 dark:bg-emerald-950/10"
            : "border-rose-200 bg-rose-50/25 dark:border-rose-900/60 dark:bg-rose-950/10"
          : hasSelected && !hasOfficialKey
            ? "border-orange-200/90 bg-orange-50/20 dark:border-orange-900/60 dark:bg-orange-950/10"
            : "border-zinc-200 bg-white dark:border-slate-700/90 dark:bg-slate-900/75"
      }`}
    >
      {/* Header Metadata */}
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-900 px-1.5 font-mono text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
            Q{typeof displayIndex === "number" ? displayIndex : question.subtopicQNum}
          </span>
          <span className="inline-flex items-center rounded-md bg-orange-100 px-2 py-0.5 font-mono text-[11px] font-bold text-orange-800 dark:bg-orange-950/80 dark:text-orange-300">
            {question.year}
          </span>
          <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            Paper {question.paperNumber}
            {paper ? ` · ${paper.shiftLabel}` : ""} · Q{question.paperQNum}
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
          {question.alsoInPapers && question.alsoInPapers.length > 0 && (
            <span
              title={`Duplicate repeat(s) merged from: ${question.alsoInPapers.join(", ")}`}
              className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:border-amber-800/80 dark:bg-amber-950/60 dark:text-amber-300"
            >
              Also in {question.alsoInPapers.map((p) => p.split(" ")[0]).join(", ")}
            </span>
          )}
        </div>

        {showBookmarkButton && (
          <button
            type="button"
            onClick={() => toggleCuetUgBookmark(question.id)}
            aria-label={
              isBookmarked ? "Remove CUET UG bookmark" : "Bookmark CUET UG PYQ"
            }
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
        <span className="font-medium text-orange-700 dark:text-orange-400">
          {question.subtopicTitle}
        </span>
      </div>

      {/* Optional Comprehension / Reference Data Passage */}
      {question.contextPassage && (
        <div className="mb-3.5 rounded-xl border border-orange-200/80 bg-orange-50/50 p-3 dark:border-orange-900/70 dark:bg-orange-950/25">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-900 dark:text-orange-300">
              <FileText className="h-3.5 w-3.5" />
              Comprehension / Reference Data ({question.year} · Paper{" "}
              {question.paperNumber})
            </span>
            <button
              type="button"
              onClick={() => setPassageExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-orange-800 hover:bg-orange-100/70 dark:text-orange-300 dark:hover:bg-orange-900/40"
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
            <div className="mt-2 border-t border-orange-200/60 pt-2 text-xs text-slate-700 sm:text-[13px] dark:border-orange-900/50 dark:text-slate-200">
              <RichMarkdown text={question.contextPassage} />
            </div>
          )}
        </div>
      )}

      {/* Prompt */}
      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
        <RichMarkdown text={question.prompt} />
      </div>

      {/* Options */}
      <div className="mt-3.5 grid gap-2">
        {question.options.map((opt, optIdx) => {
          const isChosen = selectedOption === optIdx;
          const isRightOption = hasOfficialKey && question.correctIndex === optIdx;

          let optionStyle =
            "border-zinc-200 bg-white text-slate-800 hover:border-orange-300 hover:bg-orange-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-orange-700";

          if (!isGraded && isChosen) {
            optionStyle =
              "border-orange-500 bg-orange-50 text-orange-950 ring-1 ring-orange-500 dark:border-orange-500 dark:bg-orange-950/50 dark:text-orange-100";
          } else if (isGraded) {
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
                  !isGraded && isChosen
                    ? "bg-orange-600 text-white"
                    : isGraded && isRightOption
                      ? "bg-emerald-600 text-white"
                      : isGraded && isChosen
                        ? "bg-rose-600 text-white"
                        : "bg-zinc-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {OPTION_LABELS[optIdx]}
              </span>
              <span className="min-w-0 flex-1">
                <RichText text={opt} />
              </span>
              {isGraded && isRightOption && (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {isGraded && isChosen && !isRightOption && (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Footer: Show Answer button when key/explanation exists, or honest self-practice badge */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-[11px] text-slate-500 dark:text-slate-400">
          {!hasOfficialKey && hasSelected ? (
            <span className="inline-flex items-center gap-1 font-medium text-orange-700 dark:text-orange-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {`Option (${OPTION_LABELS[selectedOption]}) saved for self-practice`}
            </span>
          ) : !hasOfficialKey ? (
            <span>
              {question.explanation
                ? "Self-practice · Concept note available (source diagram omitted)"
                : `Self-practice · No answer key bundled in ${question.year} source`}
            </span>
          ) : null}
        </div>

        {allowShowAnswer && (hasOfficialKey || Boolean(question.explanation)) && (
          <button
            type="button"
            onClick={() => setManualReveal(effectiveReveal ? "hide" : "show")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              effectiveReveal
                ? "border-zinc-200 bg-white text-slate-600 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                : "border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100 dark:border-orange-800 dark:bg-orange-950/60 dark:text-orange-300 dark:hover:bg-orange-900/60"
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
        )}
      </div>

      {/* Answer / Step-by-Step Solution & Topper Tip */}
      {effectiveReveal && (hasOfficialKey || Boolean(question.explanation)) && (
        <div className="mt-3.5 space-y-2.5">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/90 px-4 py-3.5 text-[13px] leading-relaxed text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/75 dark:text-slate-200">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-2 dark:border-slate-700/80">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                <BookOpen className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                Full Step-by-Step Solution
              </span>
              {hasOfficialKey && typeof question.correctIndex === "number" && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                  {`Verified Answer: Option (${OPTION_LABELS[question.correctIndex]})`}
                </span>
              )}
            </div>

            {question.formulaLatex && (
              <div className="mb-3 rounded-lg border border-zinc-200/80 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950/70">
                <div className="mb-1 flex items-center gap-1 text-[10px] font-bold tracking-wider text-orange-600 uppercase dark:text-orange-400">
                  <Sigma className="h-3 w-3" />
                  Key Identity / Formula
                </div>
                <MathBlock latex={question.formulaLatex} />
              </div>
            )}

            {question.explanation ? (
              <RichMarkdown text={question.explanation} />
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Answer key recorded above; detailed explanation pending.
              </p>
            )}
          </div>

          {question.topperTip && (
            <div className="rounded-xl border border-orange-200 bg-orange-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-orange-950 dark:border-orange-900/70 dark:bg-orange-950/35 dark:text-orange-200">
              <div className="mb-0.5 flex items-center gap-1.5 font-semibold text-orange-700 dark:text-orange-300">
                <Sparkles className="h-3.5 w-3.5" />
                Topper Elimination &amp; Speed Tip
              </div>
              <RichText text={question.topperTip} />
            </div>
          )}
        </div>
      )}

      {effectiveReveal && !hasOfficialKey && !question.explanation && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-300">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
          <span>
            No official NTA answer key or solution was bundled in the uploaded CUET UG{" "}
            {question.year} document. Your selected option is saved locally for self-practice.
          </span>
        </div>
      )}
    </div>
  );
}
