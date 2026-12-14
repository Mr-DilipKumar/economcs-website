import { SYLLABUS_UNITS } from "@/data/syllabus";
import { PYQ_2022 } from "@/data/pyqs/pyq2022";
import { PYQ_2023_S1 } from "@/data/pyqs/pyq2023s1";
import { PYQ_2023_S2 } from "@/data/pyqs/pyq2023s2";
import { PYQ_2024 } from "@/data/pyqs/pyq2024";
import { PYQ_2025 } from "@/data/pyqs/pyq2025";
import { PYQ_2026_S1 } from "@/data/pyqs/pyq2026s1";
import { PYQ_2026_S2 } from "@/data/pyqs/pyq2026s2";
import type { PYQFormat, PYQPaperId, PYQPaperMeta, PYQQuestion } from "@/types/pyq";
import type { UnitId } from "@/types/syllabus";

const RAW_PAPERS: Array<{
  meta: Omit<PYQPaperMeta, "totalQuestions" | "maxMarks" | "droppedCount">;
  questions: PYQQuestion[];
}> = [
  {
    meta: {
      id: "2026-s2",
      title: "CUET PG 2026 (Shift 2)",
      year: 2026,
      shiftLabel: "Shift 2",
      dateLabel: "30 Mar 2026",
      durationMinutes: 90,
      highlightNote:
        "Latest NTA paper featuring Cournot-Nash oligopoly numerics, Mundell-Fleming, Econometrics statement pairs, and chronology drills.",
    },
    questions: PYQ_2026_S2,
  },
  {
    meta: {
      id: "2026-s1",
      title: "CUET PG 2026 (Shift 1)",
      year: 2026,
      shiftLabel: "Shift 1",
      dateLabel: "Mar 2026",
      durationMinutes: 90,
      highlightNote:
        "Heavy on public finance sequencing, five-year plans, Slutsky/Marshallian elasticities, and includes 5 officially dropped questions.",
    },
    questions: PYQ_2026_S1,
  },
  {
    meta: {
      id: "2025",
      title: "CUET PG 2025",
      year: 2025,
      shiftLabel: "Official Final Key",
      dateLabel: "Mar 2025",
      durationMinutes: 90,
      highlightNote:
        "Balanced multi-statement paper testing IS-LM policy effectiveness, Solow/Harrod-Domar growth, probability & production functions.",
    },
    questions: PYQ_2025,
  },
  {
    meta: {
      id: "2024",
      title: "CUET PG 2024",
      year: 2024,
      shiftLabel: "Final Answer Key",
      dateLabel: "Mar 2024",
      durationMinutes: 90,
      highlightNote:
        "Pure domain 75-question pattern debut (no General Part A); includes Prisoner's Dilemma payoff table and 2 dropped questions.",
    },
    questions: PYQ_2024,
  },
  {
    meta: {
      id: "2023-s2",
      title: "CUET PG 2023 (Shift 2)",
      year: 2023,
      shiftLabel: "Shift 2",
      dateLabel: "Jun 2023",
      durationMinutes: 90,
      highlightNote:
        "Strong quantitative focus on Solow residual accounting, OLS regression intercepts, IS curve derivations, and convex sets.",
    },
    questions: PYQ_2023_S2,
  },
  {
    id_placeholder: undefined,
    meta: {
      id: "2023-s1",
      title: "CUET PG 2023 (Shift 1)",
      year: 2023,
      shiftLabel: "Shift 1",
      dateLabel: "Jun 2023",
      durationMinutes: 90,
      highlightNote:
        "Classic conceptual paper testing Cournot reaction curves, definite integrals, comparative statics $dy/di$, and trade books.",
    },
    questions: PYQ_2023_S1,
  } as {
    meta: Omit<PYQPaperMeta, "totalQuestions" | "maxMarks" | "droppedCount">;
    questions: PYQQuestion[];
  },
  {
    meta: {
      id: "2022",
      title: "CUET PG 2022",
      year: 2022,
      shiftLabel: "First CUET Edition",
      dateLabel: "Sep 2022",
      durationMinutes: 90,
      highlightNote:
        "Inaugural CUET PG Economics Part-B set covering classical trade theorems, Giffen Engel curves, Leibenstein effects, and key commissions.",
    },
    questions: PYQ_2022,
  },
];

export const PYQ_PAPERS: PYQPaperMeta[] = RAW_PAPERS.map(({ meta, questions }) => {
  const droppedCount = questions.filter((q) => q.dropped || q.correctIndex === null).length;
  return {
    ...meta,
    totalQuestions: questions.length,
    maxMarks: questions.length * 4,
    droppedCount,
  };
});

export const PYQ_PAPER_BY_ID: Record<PYQPaperId, PYQPaperMeta> = PYQ_PAPERS.reduce(
  (acc, paper) => {
    acc[paper.id] = paper;
    return acc;
  },
  {} as Record<PYQPaperId, PYQPaperMeta>
);

export const PYQS_BY_PAPER: Record<PYQPaperId, PYQQuestion[]> = RAW_PAPERS.reduce(
  (acc, entry) => {
    acc[entry.meta.id] = entry.questions;
    return acc;
  },
  {} as Record<PYQPaperId, PYQQuestion[]>
);

export const ALL_PYQS: PYQQuestion[] = RAW_PAPERS.flatMap((entry) => entry.questions);

export const PYQ_BY_ID: Record<string, PYQQuestion> = ALL_PYQS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, PYQQuestion>
);

export const PYQS_BY_UNIT: Record<UnitId, PYQQuestion[]> = SYLLABUS_UNITS.reduce(
  (acc, unit) => {
    acc[unit.id] = ALL_PYQS.filter((q) => q.unitId === unit.id);
    return acc;
  },
  {} as Record<UnitId, PYQQuestion[]>
);

export const PYQS_BY_TOPIC: Record<string, PYQQuestion[]> = ALL_PYQS.reduce(
  (acc, q) => {
    if (!acc[q.topicId]) acc[q.topicId] = [];
    acc[q.topicId].push(q);
    return acc;
  },
  {} as Record<string, PYQQuestion[]>
);

export const HIGH_YIELD_PYQS: PYQQuestion[] = ALL_PYQS.filter((q) => q.highYield);

export const PYQ_FORMAT_META: Record<
  PYQFormat,
  {
    label: string;
    shortLabel: string;
    topperRule: string;
  }
> = {
  mcq: {
    label: "Single Best MCQ",
    shortLabel: "Single MCQ",
    topperRule: "Solve Pass-1 direct definitions & 30-second derivatives first; skip multi-step algebra to Pass-2.",
  },
  "match-following": {
    label: "Match List I & List II",
    shortLabel: "Match List",
    topperRule: "Anchor the ONE book/economist/year you are 100% certain of first—it eliminates 2–3 options instantly in >80% of NTA lists.",
  },
  statement: {
    label: "Two-Statement Evaluation",
    shortLabel: "Statements I & II",
    topperRule: "Verify Statement I and Statement II completely independently; look for absolute qualifiers ('always', 'never', 'only', swapped dates).",
  },
  "assertion-reason": {
    label: "Assertion & Reason",
    shortLabel: "Assertion-Reason",
    topperRule: "Test A alone and R alone first. If both are true, insert the word 'BECAUSE' between A and R to separate Option 1 from Option 2.",
  },
  "multi-statement": {
    label: "Multiple Correct Codes (A, B, C...)",
    shortLabel: "Multi-Code",
    topperRule: "Identify ONE undeniably FALSE item (outlier) and strike every option containing that letter—faster than proving all true statements.",
  },
  chronology: {
    label: "Chronology / Logical Sequence",
    shortLabel: "Chronology",
    topperRule: "Pin only the EARLIEST and LATEST items first (endpoint bracketing) to lock the right code in under 15 seconds.",
  },
};

export interface UnitPYQStat {
  unitId: UnitId;
  title: string;
  shortTitle: string;
  code: string;
  accentHex: string;
  count: number;
  sharePct: number;
  highYieldCount: number;
  avgPerPaper: number;
  perPaperCounts: Record<PYQPaperId, number>;
}

export const UNIT_PYQ_STATS: UnitPYQStat[] = SYLLABUS_UNITS.map((unit) => {
  const unitQuestions = PYQS_BY_UNIT[unit.id] ?? [];
  const perPaperCounts = PYQ_PAPERS.reduce(
    (acc, paper) => {
      acc[paper.id] = unitQuestions.filter((q) => q.paperId === paper.id).length;
      return acc;
    },
    {} as Record<PYQPaperId, number>
  );
  return {
    unitId: unit.id,
    title: unit.title,
    shortTitle: unit.shortTitle,
    code: unit.code,
    accentHex: unit.accentHex,
    count: unitQuestions.length,
    sharePct: Number(((unitQuestions.length / ALL_PYQS.length) * 100).toFixed(1)),
    highYieldCount: unitQuestions.filter((q) => q.highYield).length,
    avgPerPaper: Number((unitQuestions.length / PYQ_PAPERS.length).toFixed(1)),
    perPaperCounts,
  };
}).sort((a, b) => b.count - a.count);

export interface FormatPYQStat {
  format: PYQFormat;
  label: string;
  shortLabel: string;
  topperRule: string;
  count: number;
  sharePct: number;
}

export const FORMAT_PYQ_STATS: FormatPYQStat[] = (Object.keys(PYQ_FORMAT_META) as PYQFormat[])
  .map((format) => {
    const count = ALL_PYQS.filter((q) => q.format === format).length;
    return {
      format,
      label: PYQ_FORMAT_META[format].label,
      shortLabel: PYQ_FORMAT_META[format].shortLabel,
      topperRule: PYQ_FORMAT_META[format].topperRule,
      count,
      sharePct: Number(((count / ALL_PYQS.length) * 100).toFixed(1)),
    };
  })
  .sort((a, b) => b.count - a.count);

export interface YearPYQStat {
  paperId: PYQPaperId;
  title: string;
  year: number;
  droppedCount: number;
  highYieldCount: number;
  unitBreakdown: Record<UnitId, number>;
  formatBreakdown: Record<PYQFormat, number>;
}

export const YEAR_PYQ_STATS: YearPYQStat[] = PYQ_PAPERS.map((paper) => {
  const qs = PYQS_BY_PAPER[paper.id];
  const unitBreakdown = SYLLABUS_UNITS.reduce(
    (acc, u) => {
      acc[u.id] = qs.filter((q) => q.unitId === u.id).length;
      return acc;
    },
    {} as Record<UnitId, number>
  );
  const formatBreakdown = (Object.keys(PYQ_FORMAT_META) as PYQFormat[]).reduce(
    (acc, f) => {
      acc[f] = qs.filter((q) => q.format === f).length;
      return acc;
    },
    {} as Record<PYQFormat, number>
  );
  return {
    paperId: paper.id,
    title: paper.title,
    year: paper.year,
    droppedCount: paper.droppedCount,
    highYieldCount: qs.filter((q) => q.highYield).length,
    unitBreakdown,
    formatBreakdown,
  };
});

export interface RepeatConceptCluster {
  id: string;
  title: string;
  unitId: UnitId;
  topicId: string;
  whyToppersMasterIt: string;
  questionIds: string[];
  papersCovered: number;
}

interface ClusterRule {
  id: string;
  title: string;
  unitId: UnitId;
  topicId: string;
  whyToppersMasterIt: string;
  keywords: RegExp;
}

const CLUSTER_RULES: ClusterRule[] = [
  {
    id: "cluster-islm-policy",
    title: "IS-LM, Liquidity Trap & Crowding Out",
    unitId: "macroeconomics",
    topicId: "is-lm-model-policy-effectiveness",
    whyToppersMasterIt:
      "Appears in almost every CUET PG shift via slope conditions, crowding out, and Mundell-Fleming extensions.",
    keywords: /\b(IS[\s-]LM|IS curve|LM curve|liquidity trap|crowding out|Mundell|monetary policy|fiscal policy)\b/i,
  },
  {
    id: "cluster-consumer-slutsky",
    title: "Slutsky, Hicks, Giffen & Elasticity",
    unitId: "microeconomics",
    topicId: "consumer-theory-slutsky-decomposition",
    whyToppersMasterIt:
      "Guaranteed 3–5 MCQs per paper on Engel curves, Slutsky symmetry/sign, Revealed Preference, and elasticity-revenue rules.",
    keywords: /\b(Slutsky|Hicks|Giffen|Engel|revealed preference|elasticity|MRS|indifference|Cobb-Douglas utility)\b/i,
  },
  {
    id: "cluster-oligopoly-market",
    title: "Cournot, Bertrand, Stackelberg & Monopoly",
    unitId: "microeconomics",
    topicId: "market-structures-monopoly-dwl",
    whyToppersMasterIt:
      "High-scoring numericals ($P = MC$, Cournot $Q = (a-c)/(3b)$) plus match-the-following on market theorists.",
    keywords: /\b(Cournot|Bertrand|Stackelberg|kinked|Sweezy|monopoly|Lerner|deadweight|price discrimination|duopoly|Prisoner)\b/i,
  },
  {
    id: "cluster-growth-models",
    title: "Solow, Golden Rule & Harrod-Domar Growth",
    unitId: "macroeconomics",
    topicId: "classical-keynesian-models",
    whyToppersMasterIt:
      "Recurring steady-state, warrant/natural growth, and Solow residual calculations directly decide DSE/JNU rank separation.",
    keywords: /\b(Solow|Golden Rule|Harrod|Domar|steady-state|steady state|multiplier|MPC|MPS|Keynesian cross|Phillips)\b/i,
  },
  {
    id: "cluster-clrm-gauss",
    title: "CLRM, Gauss-Markov, $R^2$ & Hypothesis Tests",
    unitId: "statistics-econometrics",
    topicId: "clrm-gauss-markov",
    whyToppersMasterIt:
      "Free +4s once you memorize BLUE conditions, heteroskedasticity/multicollinearity consequences, and $r^2 = b_{yx}b_{xy}$.",
    keywords: /\b(Gauss-Markov|BLUE|OLS|heterosked|multicollinear|autocorrel|Durbin|regression|coefficient of determination|Type I|Type II|p-value)\b/i,
  },
  {
    id: "cluster-trade-theorems",
    title: "Ricardo, Heckscher-Ohlin, Rybczynski & Tariffs",
    unitId: "international-economics",
    topicId: "trade-theories-ricardo-ho",
    whyToppersMasterIt:
      "Stolper-Samuelson, Rybczynski, Leontief Paradox, and Optimum Tariff form a staple match-list block across all 7 papers.",
    keywords: /\b(Ricardo|comparative advantage|Heckscher|Ohlin|Stolper|Rybczynski|Leontief|tariff|Haberler|terms of trade|Factor Price)\b/i,
  },
  {
    id: "cluster-public-goods-taxation",
    title: "Public Goods, Externalities, Coase & Fiscal Federalism",
    unitId: "public-economics",
    topicId: "public-goods-taxation",
    whyToppersMasterIt:
      "Samuelson condition, Pigouvian/Coase rules, Common-Pool vs Club goods, tax incidence, and Finance Commissions yield 5–8 clean marks per shift.",
    keywords: /\b(public good|club good|common[\s-]pool|externality|externalities|Pigou|Coase|tax incidence|Finance Commission|FRBM|revenue deficit|fiscal deficit)\b/i,
  },
  {
    id: "cluster-indian-plans-committees",
    title: "Five-Year Plans, RBI Committees & 1991 Reforms",
    unitId: "indian-economy",
    topicId: "indian-economy-planning-overview",
    whyToppersMasterIt:
      "Match-following and chronology goldmine—anchoring 2 dates locks 4 marks in under 15 seconds.",
    keywords: /\b(Five Year Plan|Mahalanobis|Narasimham|FRBM|Finance Commission|NITI|RLEGP|NREP|MRTP|1991|Tendulkar|Rangarajan|RBI)\b/i,
  },
  {
    id: "cluster-math-opt-matrix",
    title: "Maxima/Minima, Integrals, Matrices & LPP",
    unitId: "mathematical-methods",
    topicId: "unconstrained-optimization",
    whyToppersMasterIt:
      "Deterministic math problems have zero subjective ambiguity—20+ guaranteed marks if practiced under timed conditions.",
    keywords: /\b(matrix|determinant|eigen|integral|derivative|convex|Hessian|Lagrange|LPP|simplex|Euler|homogeneous)\b/i,
  },
];

export const REPEAT_CONCEPT_CLUSTERS: RepeatConceptCluster[] = CLUSTER_RULES.map(
  (rule) => {
    const matched = ALL_PYQS.filter((q) => {
      const haystack = `${q.prompt} ${q.explanation} ${q.statements?.join(" ") ?? ""} ${
        q.matchList
          ? [...q.matchList.leftItems, ...q.matchList.rightItems]
              .map((i) => i.text)
              .join(" ")
          : ""
      }`;
      return rule.keywords.test(haystack) || q.topicId === rule.topicId;
    });
    const papersCovered = new Set(matched.map((m) => m.paperId)).size;
    return {
      id: rule.id,
      title: rule.title,
      unitId: rule.unitId,
      topicId: rule.topicId,
      whyToppersMasterIt: rule.whyToppersMasterIt,
      questionIds: matched.map((m) => m.id),
      papersCovered,
    };
  }
);
