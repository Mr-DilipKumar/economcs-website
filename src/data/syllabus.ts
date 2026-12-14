import type { Topic, Unit, UnitId } from "@/types/syllabus";
import { STUDY_NOTES } from "@/data/studyNotes";

/* ───── New deep-content topic imports (Part1 + Part2 per subject) ───── */
import { MICROECONOMICS_PART1 } from "@/data/topics/microeconomicsPart1";
import { MICROECONOMICS_PART2 } from "@/data/topics/microeconomicsPart2";
import { MACROECONOMICS_PART1 } from "@/data/topics/macroeconomicsPart1";
import { MACROECONOMICS_PART2 } from "@/data/topics/macroeconomicsPart2";
import { STATISTICAL_METHODS_PART1 } from "@/data/topics/statisticalMethodsPart1";
import { STATISTICAL_METHODS_PART2 } from "@/data/topics/statisticalMethodsPart2";
import { MATHEMATICAL_METHODS_PART1 } from "@/data/topics/mathematicalMethodsPart1";
import { MATHEMATICAL_METHODS_PART2 } from "@/data/topics/mathematicalMethodsPart2";
import { INDIAN_ECONOMY_PART1 } from "@/data/topics/indianEconomyPart1";
import { INDIAN_ECONOMY_PART2 } from "@/data/topics/indianEconomyPart2";
import { PUBLIC_ECONOMICS_TOPICS } from "@/data/topics/publicEconomics";
import { INTERNATIONAL_ECONOMICS_TOPICS } from "@/data/topics/internationalEconomics";

const sortByOrder = (topics: Topic[]) =>
  [...topics].sort((a, b) => a.order - b.order);

const withUpdatedStudyNotes = (topics: Topic[]) =>
  topics.map((topic) => {
    const sections = STUDY_NOTES[topic.id];
    return sections ? { ...topic, sections } : topic;
  });

export const SYLLABUS_UNITS: Unit[] = [
  {
    id: "microeconomics",
    code: "Unit I",
    title: "Microeconomics",
    shortTitle: "Microeconomics",
    description:
      "Consumer Theory, Production & Costs, Market Structures, General Equilibrium, Welfare Economics, Game Theory & Asymmetric Information.",
    accentHex: "#4f46e5",
    expectedMarks: 60.6,
    pyqCount: 106,
    yearWiseCounts: {
      "2022": 11, "2023-s1": 14, "2023-s2": 15, "2024": 19, "2025": 11, "2026-s1": 18, "2026-s2": 18,
    },
    topics: withUpdatedStudyNotes(
      sortByOrder([...MICROECONOMICS_PART1, ...MICROECONOMICS_PART2]),
    ),
  },
  {
    id: "macroeconomics",
    code: "Unit II",
    title: "Macroeconomics",
    shortTitle: "Macroeconomics",
    description:
      "National Income Accounting, Classical vs. Keynesian Models, IS-LM, Money & Banking, Inflation & Unemployment, Growth Theory, and Open Economy / Mundell-Fleming.",
    accentHex: "#0d9488",
    expectedMarks: 80.6,
    pyqCount: 141,
    yearWiseCounts: {
      "2022": 23, "2023-s1": 19, "2023-s2": 18, "2024": 17, "2025": 24, "2026-s1": 21, "2026-s2": 19,
    },
    topics: withUpdatedStudyNotes(
      sortByOrder([...MACROECONOMICS_PART1, ...MACROECONOMICS_PART2]),
    ),
  },
  {
    id: "statistics-econometrics",
    code: "Unit III",
    title: "Statistics & Econometrics",
    shortTitle: "Stats & Econometrics",
    description:
      "Probability, Distributions, Sampling, Hypothesis Testing, Classical Linear Regression Model, Gauss-Markov Theorem, and Diagnostic Tests.",
    accentHex: "#0284c7",
    expectedMarks: 40.0,
    pyqCount: 70,
    yearWiseCounts: {
      "2022": 8, "2023-s1": 13, "2023-s2": 11, "2024": 12, "2025": 12, "2026-s1": 7, "2026-s2": 7,
    },
    topics: withUpdatedStudyNotes(
      sortByOrder([...STATISTICAL_METHODS_PART1, ...STATISTICAL_METHODS_PART2]),
    ),
  },
  {
    id: "mathematical-methods",
    code: "Unit IV",
    title: "Mathematical Methods in Economics",
    shortTitle: "Math for Economics",
    description:
      "Sets, Functions, Differential & Integral Calculus, Optimization (Lagrange/KKT), Matrix Algebra, Differential Equations, Input-Output Analysis, and Linear Programming.",
    accentHex: "#7c3aed",
    expectedMarks: 37.7,
    pyqCount: 66,
    yearWiseCounts: {
      "2022": 7, "2023-s1": 12, "2023-s2": 14, "2024": 7, "2025": 9, "2026-s1": 8, "2026-s2": 9,
    },
    topics: withUpdatedStudyNotes(
      sortByOrder([...MATHEMATICAL_METHODS_PART1, ...MATHEMATICAL_METHODS_PART2]),
    ),
  },
  {
    id: "indian-economy",
    code: "Unit V",
    title: "Indian Economy",
    shortTitle: "Indian Economy",
    description:
      "Pre & Post-Independence Overview, Five-Year Plans, 1991 LPG Reforms, Agriculture (Green Revolution, MSP), Industry Policy, Monetary & Fiscal Policy, Financial Institutions, and Current Economic Survey Highlights.",
    accentHex: "#d97706",
    expectedMarks: 35.4,
    pyqCount: 62,
    yearWiseCounts: {
      "2022": 12, "2023-s1": 8, "2023-s2": 9, "2024": 4, "2025": 9, "2026-s1": 10, "2026-s2": 10,
    },
    topics: withUpdatedStudyNotes(
      sortByOrder([...INDIAN_ECONOMY_PART1, ...INDIAN_ECONOMY_PART2]),
    ),
  },
  {
    id: "public-economics",
    code: "Unit VI",
    title: "Public Economics",
    shortTitle: "Public Economics",
    description:
      "Market Failure, Public Goods, Externalities (Pigouvian/Coase), Taxation (Incidence, Ramsey, DWL), Public Debt, Finance Commission, and Fiscal Federalism.",
    accentHex: "#059669",
    expectedMarks: 21.7,
    pyqCount: 38,
    yearWiseCounts: {
      "2022": 4, "2023-s1": 6, "2023-s2": 2, "2024": 8, "2025": 3, "2026-s1": 8, "2026-s2": 7,
    },
    topics: withUpdatedStudyNotes(sortByOrder(PUBLIC_ECONOMICS_TOPICS)),
  },
  {
    id: "international-economics",
    code: "Unit VII",
    title: "International Economics",
    shortTitle: "International Economics",
    description:
      "Ricardo/Heckscher-Ohlin/Stolper-Samuelson/Rybczynski Trade Theories, Tariffs & Quotas, Balance of Payments, Exchange Rates (PPP, Dornbusch), WTO/IMF, and Regional Integration.",
    accentHex: "#e11d48",
    expectedMarks: 24.0,
    pyqCount: 42,
    yearWiseCounts: {
      "2022": 10, "2023-s1": 3, "2023-s2": 6, "2024": 8, "2025": 7, "2026-s1": 3, "2026-s2": 5,
    },
    topics: withUpdatedStudyNotes(sortByOrder(INTERNATIONAL_ECONOMICS_TOPICS)),
  },
];

export const ALL_TOPICS: Topic[] = SYLLABUS_UNITS.flatMap((unit) => unit.topics);

export const UNIT_BY_ID: Record<UnitId, Unit> = SYLLABUS_UNITS.reduce(
  (acc, unit) => {
    acc[unit.id] = unit;
    return acc;
  },
  {} as Record<UnitId, Unit>
);

/**
 * Legacy mapping: PYQs use `"public-international"` as a combined unitId.
 * This maps it to the two separate units for display / filtering.
 */
export const LEGACY_UNIT_MAPPING: Record<string, UnitId[]> = {
  "public-international": ["public-economics", "international-economics"],
};

/**
 * Resolves a potentially legacy unitId to the array of actual UnitIds.
 * Returns a single-element array for standard unitIds.
 */
export function resolveUnitId(unitId: string): UnitId[] {
  if (LEGACY_UNIT_MAPPING[unitId]) return LEGACY_UNIT_MAPPING[unitId];
  return [unitId as UnitId];
}

export const TOPIC_BY_ID: Record<string, Topic> = ALL_TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<string, Topic>
);

export const DEFAULT_TOPIC_ID = "is-lm-model-policy-effectiveness";

export function getAdjacentTopics(topicId: string): {
  prev: Topic | null;
  next: Topic | null;
} {
  const idx = ALL_TOPICS.findIndex((t) => t.id === topicId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_TOPICS[idx - 1] : null,
    next: idx < ALL_TOPICS.length - 1 ? ALL_TOPICS[idx + 1] : null,
  };
}
