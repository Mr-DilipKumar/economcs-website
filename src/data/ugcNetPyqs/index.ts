import type { UGCNETFormat, UGCNETPaperMeta, UGCNETQuestion, UGCNETSubtopic } from "@/types/ugcNet";
import type { UnitId } from "@/types/syllabus";
import { UGC_NET_UNIT_1 } from "./unit1";
import { UGC_NET_UNIT_2 } from "./unit2";
import { UGC_NET_UNIT_3 } from "./unit3";
import { UGC_NET_UNIT_4 } from "./unit4";
import { UGC_NET_UNIT_5 } from "./unit5";
import { UGC_NET_UNIT_6 } from "./unit6";
import { UGC_NET_UNIT_7 } from "./unit7";

export const UGC_NET_PAPERS: UGCNETPaperMeta[] = [
  {
    "id": "ugc-2026-jun-s1",
    "title": "UGC-NET June 2026 · Shift 1",
    "shortLabel": "Jun 2026 · S1",
    "dateLabel": "June 2026",
    "year": 2026,
    "retainedCount": 91
  },
  {
    "id": "ugc-2026-jan-s1",
    "title": "UGC-NET Jan 2026 · Shift 1",
    "shortLabel": "Jan 2026 · S1",
    "dateLabel": "7 Jan 2026",
    "year": 2026,
    "retainedCount": 96
  },
  {
    "id": "ugc-2025-jun-s2",
    "title": "UGC-NET Jun 2025 · Shift 2",
    "shortLabel": "Jun 2025 · S2",
    "dateLabel": "29 Jun 2025",
    "year": 2025,
    "retainedCount": 95
  },
  {
    "id": "ugc-2025-jan-s2",
    "title": "UGC-NET January 2025 · Shift 2",
    "shortLabel": "Jan 2025 · S2",
    "dateLabel": "Jan 2025",
    "year": 2025,
    "retainedCount": 90
  },
  {
    "id": "ugc-2024-aug-s1",
    "title": "UGC-NET Aug 2024 · Shift 1",
    "shortLabel": "Aug 2024 · S1",
    "dateLabel": "28 Aug 2024",
    "year": 2024,
    "retainedCount": 85
  },
  {
    "id": "ugc-2023-dec-s1",
    "title": "UGC-NET Dec 2023 · Shift 1",
    "shortLabel": "Dec 2023 · S1",
    "dateLabel": "12 Dec 2023",
    "year": 2023,
    "retainedCount": 90
  },
  {
    "id": "ugc-2023-jun-s1",
    "title": "UGC-NET Jun 2023 · Shift 1",
    "shortLabel": "Jun 2023 · S1",
    "dateLabel": "20 Jun 2023",
    "year": 2023,
    "retainedCount": 86
  },
  {
    "id": "ugc-2023-mar-s2",
    "title": "UGC-NET Mar 2023 · Shift 2",
    "shortLabel": "Mar 2023 · S2",
    "dateLabel": "2 Mar 2023",
    "year": 2023,
    "retainedCount": 94
  },
  {
    "id": "ugc-2023-mar-s1",
    "title": "UGC-NET Mar 2023 · Shift 1",
    "shortLabel": "Mar 2023 · S1",
    "dateLabel": "2 Mar 2023",
    "year": 2023,
    "retainedCount": 92
  },
  {
    "id": "ugc-2022-oct-s2",
    "title": "UGC-NET Oct 2022 · Shift 2",
    "shortLabel": "Oct 2022 · S2",
    "dateLabel": "8 Oct 2022",
    "year": 2022,
    "retainedCount": 93
  },
  {
    "id": "ugc-2021-nov-s1",
    "title": "UGC-NET Nov 2021 · Shift 1",
    "shortLabel": "Nov 2021 · S1",
    "dateLabel": "24 Nov 2021",
    "year": 2021,
    "retainedCount": 94
  },
  {
    "id": "ugc-2020-sep",
    "title": "UGC-NET Sep 2020 · Economics",
    "shortLabel": "Sep 2020",
    "dateLabel": "30 Sep 2020",
    "year": 2020,
    "retainedCount": 82
  },
  {
    "id": "ugc-2019-dec-s1",
    "title": "UGC-NET Dec 2019 · Shift 1",
    "shortLabel": "Dec 2019 · S1",
    "dateLabel": "3 Dec 2019",
    "year": 2019,
    "retainedCount": 92
  },
  {
    "id": "ugc-2019-jun-s1",
    "title": "UGC-NET Jun 2019 · Shift 1",
    "shortLabel": "Jun 2019 · S1",
    "dateLabel": "21 Jun 2019",
    "year": 2019,
    "retainedCount": 87
  }
];

export const UGC_NET_PAPER_BY_ID: Record<string, UGCNETPaperMeta> =
  Object.fromEntries(UGC_NET_PAPERS.map((p) => [p.id, p]));

export const UGC_NET_SUBTOPICS: UGCNETSubtopic[] = [
  {
    "code": "1.1",
    "unitId": "microeconomics",
    "title": "Consumer Theory or Behaviour",
    "scope": "Demand, Utility, Indifference Curve, Revealed Preference Theory, Consumer Surplus",
    "questionCount": 32
  },
  {
    "code": "1.2",
    "unitId": "microeconomics",
    "title": "Income and Substitution Effects",
    "scope": "Slutsky and Hicks Decompositions, Price and Income Consumption Curves and Engel Curves",
    "questionCount": 7
  },
  {
    "code": "1.3",
    "unitId": "microeconomics",
    "title": "Choice under Uncertainty",
    "scope": "Expected Utility Theory, Risk Aversion, Risk Neutrality and Risk Premium",
    "questionCount": 9
  },
  {
    "code": "1.4",
    "unitId": "microeconomics",
    "title": "Expenditure Function and Duality",
    "scope": "Hicksian Compensated Demand, Marshallian Demand and Compensating Variation",
    "questionCount": 6
  },
  {
    "code": "1.5",
    "unitId": "microeconomics",
    "title": "Production Theory",
    "scope": "Production Function, Law of Variable Proportions, Returns to Scale, Cost Function, Types and Concepts",
    "questionCount": 31
  },
  {
    "code": "1.6",
    "unitId": "microeconomics",
    "title": "Isoquants, MRTS and Producer Equilibrium",
    "scope": "Marginal Rate of Technical Substitution, Isoquant-Isocost Tangency and Expansion Path",
    "questionCount": 6
  },
  {
    "code": "1.7",
    "unitId": "microeconomics",
    "title": "Price and Output Determination in Market",
    "scope": "Perfect and Imperfect Competition (Monopoly, Price Discrimination, Monopolistic Competition, Duopoly and Oligopoly Models)",
    "questionCount": 50
  },
  {
    "code": "1.8",
    "unitId": "microeconomics",
    "title": "Game Theory",
    "scope": "Nash Equilibrium, Dominant Strategies and Prisoner's Dilemma",
    "questionCount": 19
  },
  {
    "code": "1.9",
    "unitId": "microeconomics",
    "title": "General Equilibrium, Efficiency and Welfare",
    "scope": "Equilibrium and Efficiency under Pure Exchange and Production; Overall Efficiency and Welfare Economics; Externalities",
    "questionCount": 33
  },
  {
    "code": "1.10",
    "unitId": "microeconomics",
    "title": "Market Failure and Asymmetric Information",
    "scope": "Adverse Selection, Moral Hazard and Incomplete Markets",
    "questionCount": 12
  },
  {
    "code": "2.1",
    "unitId": "macroeconomics",
    "title": "National Income Accounting",
    "scope": "",
    "questionCount": 23
  },
  {
    "code": "2.2",
    "unitId": "macroeconomics",
    "title": "Income and Output Determination",
    "scope": "Aggregate Demand and Aggregate Supply, Effective Demand Principle, Classical and Keynesian Theory",
    "questionCount": 34
  },
  {
    "code": "2.3",
    "unitId": "macroeconomics",
    "title": "IS-LM Model and Policy Multipliers",
    "scope": "Goods and Money Market Equilibrium, Liquidity Trap, Crowding Out, Fiscal and Monetary Policy Multipliers",
    "questionCount": 33
  },
  {
    "code": "2.4",
    "unitId": "macroeconomics",
    "title": "Money and Inflation",
    "scope": "Demand and Supply of Money, Money Multiplier and High-Powered Money, Credit Creation, Role of Reserve Bank of India and Commercial Banks, Quantitative Theories of Money, Phillips Curve, Monetary and Fiscal Policy of India and Its Role",
    "questionCount": 73
  },
  {
    "code": "2.5",
    "unitId": "macroeconomics",
    "title": "Theories of Demand for Money",
    "scope": "Baumol-Tobin Inventory Approach and Tobin's Portfolio Balance Model",
    "questionCount": 5
  },
  {
    "code": "2.6",
    "unitId": "macroeconomics",
    "title": "Monetary Aggregates and Measures of Money Supply",
    "scope": "M0-M4 and NM1-NM3",
    "questionCount": 8
  },
  {
    "code": "2.7",
    "unitId": "macroeconomics",
    "title": "Monetary Policy Framework in India",
    "scope": "Repo Rate as Policy Instrument, Inflation Targeting and Monetary Policy Committee",
    "questionCount": 23
  },
  {
    "code": "2.8",
    "unitId": "macroeconomics",
    "title": "Unemployment",
    "scope": "Types of Unemployment, Natural Rate of Unemployment and NAIRU",
    "questionCount": 9
  },
  {
    "code": "2.9",
    "unitId": "macroeconomics",
    "title": "Price Indices, Stagflation, Okun's Law and Fisher Effect",
    "scope": "CPI, GDP Deflator, Core vs Headline Inflation and Real Interest Rate",
    "questionCount": 7
  },
  {
    "code": "2.10",
    "unitId": "macroeconomics",
    "title": "Consumption and Investment Function",
    "scope": "Permanent, Relative and Life-Cycle Hypotheses; Determinants of Business Fixed Investment; Residential Investment and Inventory Investment; Multiplier and Accelerator",
    "questionCount": 27
  },
  {
    "code": "2.11",
    "unitId": "macroeconomics",
    "title": "User Cost of Capital and Tobin's q",
    "scope": "Neoclassical Theory of Investment",
    "questionCount": 2
  },
  {
    "code": "2.12",
    "unitId": "macroeconomics",
    "title": "Open Economy Models",
    "scope": "Mundell and Fleming Model (IS, LM and BP Curves), Balance of Payments, Exchange-Rate Determination, Purchasing Power Parity",
    "questionCount": 25
  },
  {
    "code": "2.13",
    "unitId": "macroeconomics",
    "title": "Sterilised Intervention and Central Bank Balance Sheet",
    "scope": "Foreign Exchange Intervention, Net Foreign Assets and Monetary Base",
    "questionCount": 2
  },
  {
    "code": "2.14",
    "unitId": "macroeconomics",
    "title": "Economic Growth",
    "scope": "Harrod-Domar Model, Solow Model",
    "questionCount": 27
  },
  {
    "code": "2.15",
    "unitId": "macroeconomics",
    "title": "Economic Development",
    "scope": "Theories of Development and Underdevelopment, Inequality (Lorenz Curve, Gini Coefficient, Kuznets Curve) and Sustainable Development Goals",
    "questionCount": 69
  },
  {
    "code": "2.16",
    "unitId": "macroeconomics",
    "title": "History of Economic Thought",
    "scope": "Classic Books, Thinkers and Their Contributions",
    "questionCount": 60
  },
  {
    "code": "3.1",
    "unitId": "statistics-econometrics",
    "title": "Mean, Mode, Median, Dispersion, Skewness, Quartile Deviation, Average Deviation, Standard Deviation",
    "scope": "",
    "questionCount": 7
  },
  {
    "code": "3.3",
    "unitId": "statistics-econometrics",
    "title": "Geometric, Harmonic and Weighted Means",
    "scope": "Including the Grand Mean of Combined Data",
    "questionCount": 3
  },
  {
    "code": "3.4",
    "unitId": "statistics-econometrics",
    "title": "Kurtosis",
    "scope": "",
    "questionCount": 1
  },
  {
    "code": "3.5",
    "unitId": "statistics-econometrics",
    "title": "Correlation",
    "scope": "",
    "questionCount": 3
  },
  {
    "code": "3.6",
    "unitId": "statistics-econometrics",
    "title": "Simple Regression Model",
    "scope": "",
    "questionCount": 11
  },
  {
    "code": "3.7",
    "unitId": "statistics-econometrics",
    "title": "Classical Linear Regression Model",
    "scope": "Gauss-Markov Theorem, Multicollinearity, Heteroscedasticity and Autocorrelation",
    "questionCount": 27
  },
  {
    "code": "3.8",
    "unitId": "statistics-econometrics",
    "title": "Probability Distribution",
    "scope": "",
    "questionCount": 17
  },
  {
    "code": "3.9",
    "unitId": "statistics-econometrics",
    "title": "Sampling",
    "scope": "",
    "questionCount": 3
  },
  {
    "code": "3.10",
    "unitId": "statistics-econometrics",
    "title": "Sampling Distributions, Standard Error and Point Estimation",
    "scope": "Student's t-Distribution, Precision of Estimates and Consistency",
    "questionCount": 11
  },
  {
    "code": "3.11",
    "unitId": "statistics-econometrics",
    "title": "Statistical Inference",
    "scope": "Hypothesis Testing, Type I and Type II Errors and Power of a Test",
    "questionCount": 14
  },
  {
    "code": "3.13",
    "unitId": "statistics-econometrics",
    "title": "Time Series Analysis",
    "scope": "Trend, Seasonal and Cyclical Components",
    "questionCount": 1
  },
  {
    "code": "4.1",
    "unitId": "mathematical-methods",
    "title": "Sets and Vectors",
    "scope": "",
    "questionCount": 5
  },
  {
    "code": "4.2",
    "unitId": "mathematical-methods",
    "title": "Mathematical Logic, Quadratic Equations and Algebraic Inequalities",
    "scope": "Propositions, Necessary and Sufficient Conditions and Complex Roots",
    "questionCount": 1
  },
  {
    "code": "4.3",
    "unitId": "mathematical-methods",
    "title": "Functions of One and Several Real Variables",
    "scope": "",
    "questionCount": 5
  },
  {
    "code": "4.4",
    "unitId": "mathematical-methods",
    "title": "Series",
    "scope": "Binomial Theorem and Taylor Series Expansion",
    "questionCount": 2
  },
  {
    "code": "4.5",
    "unitId": "mathematical-methods",
    "title": "Convexity and Concavity",
    "scope": "Convex Sets, Quasi-Concave and Quasi-Convex Functions",
    "questionCount": 3
  },
  {
    "code": "4.6",
    "unitId": "mathematical-methods",
    "title": "Homogeneous Functions",
    "scope": "Degree of Homogeneity and Euler's Theorem",
    "questionCount": 5
  },
  {
    "code": "4.7",
    "unitId": "mathematical-methods",
    "title": "Single-Variable and Multivariable Optimization",
    "scope": "",
    "questionCount": 9
  },
  {
    "code": "4.8",
    "unitId": "mathematical-methods",
    "title": "Integration of Functions",
    "scope": "",
    "questionCount": 10
  },
  {
    "code": "4.9",
    "unitId": "mathematical-methods",
    "title": "Difference Equations",
    "scope": "",
    "questionCount": 4
  },
  {
    "code": "4.10",
    "unitId": "mathematical-methods",
    "title": "Matrices and Determinants",
    "scope": "",
    "questionCount": 12
  },
  {
    "code": "4.12",
    "unitId": "mathematical-methods",
    "title": "Linear Programming",
    "scope": "",
    "questionCount": 8
  },
  {
    "code": "4.14",
    "unitId": "mathematical-methods",
    "title": "Probability",
    "scope": "",
    "questionCount": 19
  },
  {
    "code": "5.2",
    "unitId": "indian-economy",
    "title": "Macro Trends",
    "scope": "National Income; Population; Occupational Structure",
    "questionCount": 2
  },
  {
    "code": "5.3",
    "unitId": "indian-economy",
    "title": "Agriculture",
    "scope": "Agrarian Structure and Land Relations; Agricultural Markets and Institutions—Credit, Commerce and Technology; Trends in Performance and Productivity; Famines",
    "questionCount": 1
  },
  {
    "code": "5.6",
    "unitId": "indian-economy",
    "title": "New Economic Policy",
    "scope": "",
    "questionCount": 4
  },
  {
    "code": "5.7",
    "unitId": "indian-economy",
    "title": "Economic Planning",
    "scope": "Five-Year Plans, Planning Commission and NITI Aayog",
    "questionCount": 2
  },
  {
    "code": "5.8",
    "unitId": "indian-economy",
    "title": "Industrial Policy",
    "scope": "Industrial Policy Resolutions, Public Sector, MRTP Act, Competition Act and Insolvency and Bankruptcy Code",
    "questionCount": 8
  },
  {
    "code": "5.9",
    "unitId": "indian-economy",
    "title": "Agriculture since Independence",
    "scope": "Green Revolution, Minimum Support Price, Food Corporation of India and Public Distribution System",
    "questionCount": 14
  },
  {
    "code": "5.10",
    "unitId": "indian-economy",
    "title": "Land Reforms, Farm Size and Agricultural Credit",
    "scope": "Landholding Patterns, Fragmentation of Holdings and Kisan Credit Card (KCC)",
    "questionCount": 2
  },
  {
    "code": "5.11",
    "unitId": "indian-economy",
    "title": "Poverty and Rural Development",
    "scope": "Poverty Line Estimation and Poverty Alleviation and Employment Guarantee Programmes (MGNREGA)",
    "questionCount": 21
  },
  {
    "code": "5.12",
    "unitId": "indian-economy",
    "title": "Population and Demographics",
    "scope": "Demographic Transition Model, Dependency Ratio and Demographic Dividend",
    "questionCount": 25
  },
  {
    "code": "5.13",
    "unitId": "indian-economy",
    "title": "Government Schemes and Recent Economic Measures",
    "scope": "Jan Dhan Yojana, Digital India, Ayushman Bharat, UPI, PLI Scheme, Demonetisation and GST",
    "questionCount": 32
  },
  {
    "code": "5.14",
    "unitId": "indian-economy",
    "title": "Financial and Regulatory Institutions and Reform Committees",
    "scope": "SEBI, NABARD, IDBI, EXIM Bank, Narasimham Committee and Raghavan Committee",
    "questionCount": 35
  },
  {
    "code": "5.15",
    "unitId": "indian-economy",
    "title": "Union Budget Highlights and Recent Macro Indicators",
    "scope": "",
    "questionCount": 47
  },
  {
    "code": "6.1",
    "unitId": "public-economics",
    "title": "Public and Private Goods, Externalities, Budget, Deficits, Public Debt, Fiscal Federalism in India",
    "scope": "",
    "questionCount": 65
  },
  {
    "code": "6.2",
    "unitId": "public-economics",
    "title": "Coase Theorem and Pigouvian Corrective Taxes",
    "scope": "Property Rights, Zero Transaction Costs and Internalising Externalities",
    "questionCount": 16
  },
  {
    "code": "6.3",
    "unitId": "public-economics",
    "title": "Club Goods and Common Pool Resources",
    "scope": "",
    "questionCount": 6
  },
  {
    "code": "6.4",
    "unitId": "public-economics",
    "title": "Taxation",
    "scope": "Its Economic Effects; Deadweight Loss and Distortion; Efficiency and Equity Considerations; Tax Incidence; Optimal Taxation",
    "questionCount": 28
  },
  {
    "code": "6.6",
    "unitId": "public-economics",
    "title": "Finance Commissions and Centre-State Tax Devolution",
    "scope": "Constitutional Provisions (Article 280), Tax Sharing Criteria and Finance Commission Chairmen",
    "questionCount": 14
  },
  {
    "code": "7.1",
    "unitId": "international-economics",
    "title": "International Trade Theories",
    "scope": "Adam Smith, Ricardo, Heckscher-Ohlin Model and New Trade Theories",
    "questionCount": 37
  },
  {
    "code": "7.2",
    "unitId": "international-economics",
    "title": "Intra-Industry Trade Measurement and Grubel-Lloyd Index",
    "scope": "Formula and Product Differentiation",
    "questionCount": 1
  },
  {
    "code": "7.3",
    "unitId": "international-economics",
    "title": "Haberler's Opportunity Cost Theory, Mill's Reciprocal Demand and Offer Curves",
    "scope": "",
    "questionCount": 11
  },
  {
    "code": "7.4",
    "unitId": "international-economics",
    "title": "Trade Policy",
    "scope": "Tariffs, Quotas, Non-Tariff Barriers, Free Trade versus Protection, Economic Integration (Customs Union, Common Market) and WTO",
    "questionCount": 55
  },
  {
    "code": "7.6",
    "unitId": "international-economics",
    "title": "Foreign Exchange Markets and Instruments",
    "scope": "Forward, Futures, Swaps and Hedging",
    "questionCount": 7
  },
  {
    "code": "7.7",
    "unitId": "international-economics",
    "title": "Exchange Rate Dynamics",
    "scope": "Marshall-Lerner Condition, J-Curve Effect and Dornbusch Overshooting Model",
    "questionCount": 8
  },
  {
    "code": "7.8",
    "unitId": "international-economics",
    "title": "International Monetary System and Global Economic Events",
    "scope": "Gold Standard, Great Depression, Bretton Woods and Major Financial Crises",
    "questionCount": 13
  }
];

export const UGC_NET_PYQS: UGCNETQuestion[] = [
  ...UGC_NET_UNIT_1,
  ...UGC_NET_UNIT_2,
  ...UGC_NET_UNIT_3,
  ...UGC_NET_UNIT_4,
  ...UGC_NET_UNIT_5,
  ...UGC_NET_UNIT_6,
  ...UGC_NET_UNIT_7,
];

export const UGC_NET_BY_ID: Record<string, UGCNETQuestion> =
  Object.fromEntries(UGC_NET_PYQS.map((q) => [q.id, q]));

export const UGC_NET_FORMAT_META: Record<
  UGCNETFormat,
  { label: string; shortLabel: string }
> = {
  mcq: { label: "Direct Concept & Numerical MCQ", shortLabel: "Direct MCQ" },
  "match-following": { label: "Match List-I & List-II", shortLabel: "Match List" },
  "assertion-reason": { label: "Assertion (A) & Reason (R)", shortLabel: "Assertion-Reason" },
  chronology: { label: "Chronology / Sequence", shortLabel: "Chronology" },
  "multi-statement": { label: "Multi-Statement Selection", shortLabel: "Multi-Statement" },
  passage: { label: "Reading Comprehension / Case Study", shortLabel: "Passage" },
};

export const UGC_NET_UNIT_STATS: Record<UnitId, number> = {
  microeconomics: UGC_NET_UNIT_1.length,
  macroeconomics: UGC_NET_UNIT_2.length,
  "statistics-econometrics": UGC_NET_UNIT_3.length,
  "mathematical-methods": UGC_NET_UNIT_4.length,
  "indian-economy": UGC_NET_UNIT_5.length,
  "public-economics": UGC_NET_UNIT_6.length,
  "international-economics": UGC_NET_UNIT_7.length,
};
