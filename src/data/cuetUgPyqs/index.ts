import type {
  CUETUGExclusionSummary,
  CUETUGPaperMeta,
  CUETUGQuestion,
  CUETUGSubtopicDef,
  CUETUGSubtopicStats,
  CUETUGYearBundle,
} from "@/types/cuetUg";
import type { UnitId } from "@/types/syllabus";
import {
  CUET_UG_FORMAT_META,
  CUET_UG_SUBTOPIC_CATALOG,
  CUET_UG_TARGET_YEARS,
} from "./taxonomy";
import { CUET_UG_2026_BUNDLE } from "./y2026";

export {
  CUET_UG_FORMAT_META,
  CUET_UG_SUBTOPIC_CATALOG,
  CUET_UG_TARGET_YEARS,
};

/**
 * Add future parsed year bundles (2025, 2024, 2023, 2022) to this array.
 * Every filter, paper matrix, year breakdown, and subtopic count updates dynamically.
 */
export const CUET_UG_YEAR_BUNDLES: CUETUGYearBundle[] = [
  CUET_UG_2026_BUNDLE,
];

export const CUET_UG_AVAILABLE_YEARS: number[] = CUET_UG_YEAR_BUNDLES.map(
  (b) => b.year
).sort((a, b) => b - a);

export const CUET_UG_PAPERS: CUETUGPaperMeta[] = CUET_UG_YEAR_BUNDLES.flatMap(
  (b) => b.papers
);

export const CUET_UG_PAPER_BY_ID: Record<string, CUETUGPaperMeta> =
  Object.fromEntries(CUET_UG_PAPERS.map((p) => [p.id, p]));

export const CUET_UG_PYQS: CUETUGQuestion[] = CUET_UG_YEAR_BUNDLES.flatMap(
  (b) => b.questions
);

export const CUET_UG_BY_ID: Record<string, CUETUGQuestion> = Object.fromEntries(
  CUET_UG_PYQS.map((q) => [q.id, q])
);

export const CUET_UG_EXCLUSIONS_BY_YEAR: Record<number, CUETUGExclusionSummary> =
  CUET_UG_YEAR_BUNDLES.reduce(
    (acc, bundle) => {
      if (bundle.exclusionSummary) {
        acc[bundle.year] = bundle.exclusionSummary;
      }
      return acc;
    },
    {} as Record<number, CUETUGExclusionSummary>
  );

export const CUET_UG_UNIT_STATS: Record<UnitId, number> = CUET_UG_PYQS.reduce(
  (acc, q) => {
    acc[q.unitId] = (acc[q.unitId] ?? 0) + 1;
    return acc;
  },
  {
    microeconomics: 0,
    macroeconomics: 0,
    "statistics-econometrics": 0,
    "mathematical-methods": 0,
    "indian-economy": 0,
    "public-economics": 0,
    "international-economics": 0,
  } as Record<UnitId, number>
);

export const CUET_UG_YEAR_STATS: Record<number, number> = CUET_UG_PYQS.reduce(
  (acc, q) => {
    acc[q.year] = (acc[q.year] ?? 0) + 1;
    return acc;
  },
  {} as Record<number, number>
);

export const CUET_UG_SUBTOPICS: CUETUGSubtopicStats[] = (() => {
  const byCode = new Map<string, CUETUGSubtopicStats>();
  for (const def of CUET_UG_SUBTOPIC_CATALOG) {
    byCode.set(def.code, { ...def, count: 0, countByYear: {} });
  }
  const unitCodeNum: Record<UnitId, string> = {
    microeconomics: "(1)",
    macroeconomics: "(2)",
    "statistics-econometrics": "(3)",
    "mathematical-methods": "(4)",
    "indian-economy": "(5)",
    "public-economics": "(6)",
    "international-economics": "(7)",
  };
  for (const q of CUET_UG_PYQS) {
    let entry = byCode.get(q.subtopicCode);
    if (!entry) {
      const created: CUETUGSubtopicDef = {
        code: q.subtopicCode,
        title: q.subtopicTitle,
        unitId: q.unitId,
        unitCode: unitCodeNum[q.unitId],
      };
      entry = { ...created, count: 0, countByYear: {} };
      byCode.set(q.subtopicCode, entry);
    }
    entry.count++;
    entry.countByYear[q.year] = (entry.countByYear[q.year] ?? 0) + 1;
  }
  return [...byCode.values()].sort((a, b) => {
    const [aM, aS] = a.code.split(".").map(Number);
    const [bM, bS] = b.code.split(".").map(Number);
    return aM !== bM ? aM - bM : aS - bS;
  });
})();
