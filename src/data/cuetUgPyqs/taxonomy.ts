import type { CUETUGFormat, CUETUGSubtopicDef } from "@/types/cuetUg";

/**
 * Planned & supported CUET UG Economics (309) exam years aligned to COQP10 (3rd Edition).
 * Future year drops (2025, 2024, 2023, 2022) register directly into CUET_UG_YEAR_BUNDLES.
 */
export const CUET_UG_TARGET_YEARS: number[] = [2026, 2025, 2024, 2023, 2022];

/**
 * Canonical COQP10 (3rd Edition) Subtopic taxonomy used across all CUET UG years.
 * Adding 2025/2024/2023/2022 questions automatically merges counts into these categories.
 */
export const CUET_UG_SUBTOPIC_CATALOG: CUETUGSubtopicDef[] = [
  {
    "code": "1.1",
    "title": "Consumer Theory or Behaviour",
    "unitId": "microeconomics",
    "unitCode": "(1)"
  },
  {
    "code": "1.2",
    "title": "Income and Substitution Effects",
    "unitId": "microeconomics",
    "unitCode": "(1)"
  },
  {
    "code": "1.3",
    "title": "Elasticity of Demand and Supply",
    "unitId": "microeconomics",
    "unitCode": "(1)"
  },
  {
    "code": "1.6",
    "title": "Production Theory",
    "unitId": "microeconomics",
    "unitCode": "(1)"
  },
  {
    "code": "1.7",
    "title": "Isoquants, MRTS and Producer Equilibrium",
    "unitId": "microeconomics",
    "unitCode": "(1)"
  },
  {
    "code": "1.8",
    "title": "Price and Output Determination in Market",
    "unitId": "microeconomics",
    "unitCode": "(1)"
  },
  {
    "code": "1.10",
    "title": "General Equilibrium, Efficiency and Welfare",
    "unitId": "microeconomics",
    "unitCode": "(1)"
  },
  {
    "code": "2.1",
    "title": "National Income Accounting",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.2",
    "title": "Income and Output Determination",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.3",
    "title": "IS-LM Model and Policy Multipliers",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.4",
    "title": "Money and Inflation",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.5",
    "title": "Theories of Demand for Money",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.6",
    "title": "Monetary Aggregates and Measures of Money Supply",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.7",
    "title": "Monetary Policy Framework in India",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.8",
    "title": "Unemployment",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.9",
    "title": "Price Indices, Stagflation, Okun's Law and Fisher Effect",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.10",
    "title": "Consumption and Investment Function",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.12",
    "title": "Open Economy Models",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.13",
    "title": "Sterilised Intervention and Central Bank Balance Sheet",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.15",
    "title": "Economic Development",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "2.16",
    "title": "History of Economic Thought",
    "unitId": "macroeconomics",
    "unitCode": "(2)"
  },
  {
    "code": "5.2",
    "title": "Macro Trends",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.3",
    "title": "Agriculture",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.4",
    "title": "Railways and Industry",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.5",
    "title": "Economy and State in the Imperial Context",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.7",
    "title": "New Economic Policy",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.8",
    "title": "Economic Planning",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.9",
    "title": "Industrial Policy",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.10",
    "title": "Agriculture since Independence",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.11",
    "title": "Land Reforms, Farm Size and Agricultural Credit",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.12",
    "title": "Poverty and Rural Development",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.13",
    "title": "Population and Demographics",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.14",
    "title": "Government Schemes and Recent Economic Measures",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "5.15",
    "title": "Financial and Regulatory Institutions and Reform Committees",
    "unitId": "indian-economy",
    "unitCode": "(5)"
  },
  {
    "code": "6.1",
    "title": "Public and Private Goods, Externalities, Budget, Deficits, Public Debt, Fiscal Federalism in India",
    "unitId": "public-economics",
    "unitCode": "(6)"
  },
  {
    "code": "6.4",
    "title": "FRBM Act (Fiscal Responsibility and Budget Management) and Fiscal Deficit Targets",
    "unitId": "public-economics",
    "unitCode": "(6)"
  },
  {
    "code": "6.6",
    "title": "Fiscal Stabilisation and Public Finance Principles",
    "unitId": "public-economics",
    "unitCode": "(6)"
  },
  {
    "code": "7.4",
    "title": "Trade Policy",
    "unitId": "international-economics",
    "unitCode": "(7)"
  },
  {
    "code": "7.8",
    "title": "International Monetary System and Global Economic Events",
    "unitId": "international-economics",
    "unitCode": "(7)"
  }
];

export const CUET_UG_FORMAT_META: Record<
  CUETUGFormat,
  { label: string; shortLabel: string }
> = {
  mcq: { label: "Single-Choice MCQ", shortLabel: "MCQ" },
  match: { label: "Match List-I & List-II", shortLabel: "Match-List" },
  "assertion-reason": {
    label: "Assertion–Reason",
    shortLabel: "Assertion–Reason",
  },
  statements: {
    label: "Multi-Statement Evaluation",
    shortLabel: "Statements",
  },
  chronology: {
    label: "Chronology / Sequence",
    shortLabel: "Chronology",
  },
  passage: {
    label: "Comprehension / Reference Data",
    shortLabel: "Passage / Data",
  },
  table: { label: "Data Table Calculation", shortLabel: "Data Table" },
};
