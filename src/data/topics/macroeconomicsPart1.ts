import type { Topic } from "@/types/syllabus";

export const MACROECONOMICS_PART1: Topic[] = [
  {
    id: "national-income-accounting",
    unitId: "macroeconomics",
    order: 1,
    syllabusCode: "2.1",
    syllabusOrigin: "official",
    expectedMarks: 6.9,
    pyqCount: 12,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 2,
      "2023-s2": 0,
      "2024": 2,
      "2025": 1,
      "2026-s1": 2,
      "2026-s2": 4,
    },
    title: "National Income Accounting & Macroeconomic Aggregates",
    subtitle:
      "Circular flow with injections & leakages, 3 measurement methods, GDP vs GNP, Basic Prices vs Factor Cost vs Market Prices, Personal/Disposable Income, Real vs Nominal & Green GDP.",
    estimatedMinutes: 22,
    tags: [
      "GDP",
      "GNP",
      "GVA Basic Prices",
      "Circular Flow",
      "Sectoral Balances",
      "Personal Income",
      "GDP Deflator",
      "Green GDP",
    ],
    sections: [],
    quiz: [
      {
        id: "t21-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Suppose in an economy, Gross Value Added at Factor Cost ($GVA_{FC}$) is $1000$, Production Taxes are $80$, Production Subsidies are $30$, Product Taxes are $150$, Product Subsidies are $50$, Consumption of Fixed Capital ($CFC$) is $100$, and $NFIA = -40$. What are $GDP_{MP}$ and National Income ($NNP_{FC}$) respectively?",
        options: [
          "$GDP_{MP} = 1150$ and $NNP_{FC} = 860$",
          "$GDP_{MP} = 1050$ and $NNP_{FC} = 940$",
          "$GDP_{MP} = 1150$ and $NNP_{FC} = 940$",
          "$GDP_{MP} = 1100$ and $NNP_{FC} = 860$",
        ],
        correctIndex: 0,
        explanation:
          "First compute $GVA_{BP} = GVA_{FC} + (\\text{Production Taxes} - \\text{Production Subsidies}) = 1000 + (80 - 30) = 1050$. Next, $GDP_{MP} = GVA_{BP} + (\\text{Product Taxes} - \\text{Product Subsidies}) = 1050 + (150 - 50) = 1150$. Finally, $NNP_{FC} = GVA_{FC} - CFC + NFIA = 1000 - 100 + (-40) = 860$ (equivalently $1150 - 100 - 40 - 150 = 860$).",
      },
      {
        id: "t21-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following two statements on macroeconomic price indices:",
        assertion:
          "The Consumer Price Index (CPI) generally overstates true cost-of-living inflation compared to the GDP Deflator.",
        reason:
          "CPI is constructed as a Laspeyres price index using fixed base-year consumption quantities, so it ignores consumers' ability to substitute away from goods whose relative prices rise.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Because CPI holds base-year weights $Q_0$ fixed (Laspeyres formula), it assigns too high a weight to goods whose prices have surged and neglects consumer substitution, imparting an upward **substitution bias**. By contrast, the GDP Deflator uses current-year quantities $Q_t$ (Paasche formula). Thus both (A) and (R) are true, and (R) explains (A).",
      },
      {
        id: "t21-q3",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Examine the following two statements on national income identities and variables:",
        statement1:
          "In an open economy, the sectoral balances identity implies that $(S - I) + (T - G) = NX$, so a government budget deficit accompanied by zero net private saving ($S = I$) corresponds to a current account deficit.",
        statement2:
          "Gross Domestic Product (GDP), Consumption of Fixed Capital (depreciation), and year-end Inventory Stock are all flow variables measured over an accounting year.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: from $Y = C + I + G + NX$ and $Y = C + S + T$, we obtain $(S - I) + (T - G) = NX$. If $S = I$ and $T - G < 0$, then $NX < 0$. Statement II is **incorrect**: while GDP and depreciation are **flows**, year-end **inventory stock** is a **stock** variable measured at a specific point in time (only the *change* in inventory is a flow).",
      },
      {
        id: "t21-q4",
        questionType: "match-following",
        yearTag: "PYQ Concept 2024",
        prompt: "Match List-I (Economic Transaction) with List-II (Treatment in India's National Income $NNP_{FC}$):",
        matchList: {
          leftTitle: "List-I (Transaction)",
          rightTitle: "List-II (National Income Treatment)",
          leftItems: [
            { key: "A", text: "Imputed rent of owner-occupied residential house" },
            { key: "B", text: "Brokerage commission on sale of a pre-owned car" },
            { key: "C", text: "Government old-age pension / scholarship transfer" },
            { key: "D", text: "Employer contribution to employee Provident Fund" },
          ],
          rightItems: [
            { key: "I", text: "Excluded from NI; added only when computing Personal Income" },
            { key: "II", text: "Included in NI under Compensation of Employees (COE)" },
            { key: "III", text: "Included in NI as current factor service of housing" },
            { key: "IV", text: "Included in NI as current productive service (car price excluded)" },
          ],
        },
        options: [
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-II, B-IV, C-I, D-III",
          "A-IV, B-III, C-I, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Imputed rent of owner-occupied dwellings reflects current housing services (A-III). While the principal resale value of a used car is excluded, current brokerage is newly created service value (B-IV). Government transfers do not correspond to current production and enter only PI (C-I). Employer PF/social security contributions form part of COE (D-II).",
      },
      {
        id: "t21-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "If an economy's Nominal GDP grows by $14\\%$ while its Real GDP grows by $8\\%$ in a given year, and Nordhaus-Tobin's Net Economic Welfare (NEW) adjusts GNP by adding leisure and subtracting pollution externalities, which statement is most accurate?",
        options: [
          "The GDP Deflator inflation rate is approximately $6\\%$, and NEW explicitly deducts urban disamenities and defensive expenditures",
          "The GDP Deflator inflation rate is approximately $22\\%$, and NEW excludes leisure",
          "Real GDP exceeds Nominal GDP whenever inflation is positive",
          "The GDP Deflator uses fixed base-year weights and includes imported consumer goods",
        ],
        correctIndex: 0,
        explanation:
          "Using the log growth identity, $\\pi \\approx \\%\\Delta \\text{Nominal GDP} - \\%\\Delta \\text{Real GDP} = 14\\% - 8\\% = 6\\%$. Further, Nordhaus & Tobin's MEW/NEW adds imputed leisure and household work while deducting environmental disamenities and regrettable/defensive expenditures.",
      },
    ],
  },
  {
    id: "classical-keynesian-models",
    unitId: "macroeconomics",
    order: 2,
    syllabusCode: "2.2",
    syllabusOrigin: "official",
    expectedMarks: 12.6,
    pyqCount: 22,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 6,
      "2023-s1": 2,
      "2023-s2": 1,
      "2024": 4,
      "2025": 5,
      "2026-s1": 3,
      "2026-s2": 1,
    },
    title: "Income & Output Determination: Classical vs. Keynesian Theory",
    subtitle:
      "Say's Law, Classical Labor Market & Dichotomy, Vertical vs Upward AS, Principle of Effective Demand, Keynesian Cross Multipliers (Government, Tax, Transfer, Balanced Budget) & Paradox of Thrift.",
    estimatedMinutes: 26,
    tags: [
      "Say's Law",
      "Classical Dichotomy",
      "Effective Demand",
      "Keynesian Cross",
      "Balanced Budget Multiplier",
      "AD-AS",
      "Pigou Effect",
      "Paradox of Thrift",
    ],
    sections: [],
    quiz: [
      {
        id: "t22-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "In an open Keynesian economy, the marginal propensity to consume is $c = 0.8$, the proportional income tax rate is $t = 0.25$, and the marginal propensity to import is $m = 0.10$. If government expenditure rises by $\\Delta G = 50$, what is the foreign trade multiplier and the resulting increase in equilibrium income $\\Delta Y$?",
        options: [
          "Multiplier $= 2.0$ and $\\Delta Y = 100$",
          "Multiplier $= 2.5$ and $\\Delta Y = 125$",
          "Multiplier $= 5.0$ and $\\Delta Y = 250$",
          "Multiplier $= 1.67$ and $\\Delta Y = 83.3$",
        ],
        correctIndex: 0,
        explanation:
          "The open-economy Keynesian multiplier is $\\alpha_G = \\frac{1}{1 - c(1 - t) + m} = \\frac{1}{1 - 0.8(1 - 0.25) + 0.10} = \\frac{1}{1 - 0.60 + 0.10} = \\frac{1}{0.50} = 2.0$. Thus $\\Delta Y = 2.0 \\times 50 = 100$.",
      },
      {
        id: "t22-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the following two statements regarding the Classical macroeconomic model:",
        assertion:
          "In the strict Classical system, an expansion in the nominal money supply $M$ leaves the equilibrium real wage $W/P$ and real output $Y$ unchanged.",
        reason:
          "Because the Classical labor supply depends strictly on the real wage $W/P$ (zero money illusion) and prices and nominal wages are completely flexible, the Aggregate Supply curve is vertical at full employment.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Under the Classical Dichotomy, real variables ($N^*, W/P, Y_f$) are determined entirely in the labor market and production function, producing a vertical LRAS. An increase in $M$ shifts AD up, raising $P$ and $W$ in exact proportion so $W/P$ and $Y_f$ do not change.",
      },
      {
        id: "t22-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "In a closed Keynesian economy where $C = 100 + 0.75 Y_d$ and taxes are proportional ($T = T_0 + 0.20 Y$), the government simultaneously increases spending and lump-sum taxes by an equal amount ($\\Delta G = \\Delta T_0 = 40$). What is the Balanced Budget Multiplier and the change in output $\\Delta Y$?",
        options: [
          "$\\alpha_{BB} = 0.625$ and $\\Delta Y = 25$",
          "$\\alpha_{BB} = 1.00$ and $\\Delta Y = 40$",
          "$\\alpha_{BB} = 2.50$ and $\\Delta Y = 100$",
          "$\\alpha_{BB} = 0.25$ and $\\Delta Y = 10$",
        ],
        correctIndex: 0,
        explanation:
          "With $c = 0.75$ and $t = 0.20$, $\\alpha_G = \\frac{1}{1 - 0.75(0.80)} = \\frac{1}{1 - 0.60} = 2.5$, and $\\alpha_{T_0} = -0.75 \\times 2.5 = -1.875$. Hence $\\alpha_{BB} = \\frac{1 - c}{1 - c(1 - t)} = \\frac{0.25}{0.40} = 0.625 < 1$, giving $\\Delta Y = 0.625 \\times 40 = 25$.",
      },
      {
        id: "t22-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Examine the following two statements on Aggregate Demand and Wage Cuts:",
        statement1:
          "According to Pigou's real-balance effect, a falling price level increases the real value of cash balances, stimulating consumption and ensuring a downward-sloping AD curve even inside a liquidity trap.",
        statement2:
          "Keynes supported across-the-board cuts in nominal money wages during a depression as a reliable way to expand aggregate demand and cure unemployment.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: Pigou showed that lower $P$ raises real money wealth ($M/P$), shifting IS rightward via higher consumption. Statement II is **incorrect**: Keynes strongly **criticized** money-wage cuts, noting that lower wages shrink worker purchasing power and trigger Fisher debt-deflation, potentially worsening a slump.",
      },
      {
        id: "t22-q5",
        questionType: "match-following",
        yearTag: "PYQ Concept 2025",
        prompt: "Match List-I (Macroeconomic Principle) with List-II (Core Mechanism / Result):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Paradox of Thrift (with $I = I_0 + vY, v > 0$)" },
            { key: "B", text: "Say's Law with Loanable Funds" },
            { key: "C", text: "Haavelmo's Balanced Budget Theorem ($t=0, m=0$)" },
            { key: "D", text: "Deflationary Gap at $Y_f$" },
          ],
          rightItems: [
            { key: "I", text: "Vertical shortfall $Y_f - AD(Y_f)$ requiring $\\Delta G = (Y_f - Y^*)/\\alpha_G$" },
            { key: "II", text: "Higher saving intention lowers $Y^*$ and actually reduces aggregate $S^*$" },
            { key: "III", text: "Flexible real interest rate equates $S(r) = I(r)$ at full employment" },
            { key: "IV", text: "Equal $\\Delta G = \\Delta T_0$ yields multiplier equal to exactly $1$" },
          ],
        },
        options: [
          "A-II, B-III, C-IV, D-I",
          "A-III, B-II, C-IV, D-I",
          "A-II, B-IV, C-III, D-I",
          "A-I, B-III, C-II, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "When investment is income-induced ($v > 0$), higher autonomous saving reduces $Y^*$ and thus lowers total equilibrium saving $S^* = I_0 + vY^*$ (A-II). Say's Law clears saving and investment via $r$ (B-III). Haavelmo's theorem gives $\\alpha_{BB} = 1$ (C-IV). The Deflationary Gap is the vertical shortfall at $Y_f$ (D-I).",
      },
    ],
  },
  {
    id: "is-lm-model-policy-effectiveness",
    unitId: "macroeconomics",
    order: 3,
    syllabusCode: "2.3",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 13.1,
    pyqCount: 23,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 5,
      "2023-s1": 3,
      "2023-s2": 5,
      "2024": 2,
      "2025": 2,
      "2026-s1": 4,
      "2026-s2": 2,
    },
    title: "IS-LM Model & Policy Multipliers",
    subtitle:
      "Goods & money market derivations, reduced-form fiscal & monetary multipliers, 4-quadrant disequilibrium, crowding out, liquidity trap, IS-LM simulator & policy mix.",
    estimatedMinutes: 26,
    tags: [
      "IS-LM",
      "Liquidity Trap",
      "Crowding Out",
      "Fiscal Policy",
      "Monetary Policy",
      "Disequilibrium",
      "Policy Mix",
      "Keynesian",
    ],
    sections: [],
    quiz: [
      {
        id: "t23-q1",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following two statements regarding monetary policy in the IS-LM framework:",
        assertion:
          "In a Keynesian liquidity trap, an expansionary monetary policy fails to raise equilibrium output.",
        reason:
          "In the liquidity trap region, the interest elasticity of demand for money approaches infinity, making the LM curve horizontal so that additional money balances are absorbed without lowering the interest rate.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "At the minimum interest rate $r_{\\min}$, investors expect bond prices to fall and treat money and bonds as perfect substitutes ($h \\to \\infty$). The LM curve becomes horizontal. Increasing $M/P$ leaves $r^*$ unchanged, so investment cannot rise and $\\Delta Y = 0$. Hence both (A) and (R) are true, and (R) directly explains (A).",
      },
      {
        id: "t23-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Suppose an economy is described by $C = 100 + 0.8Y_d$, $T = 0.25Y$, $I = 200 - 10r$, $G = 200$, $L = 0.2Y - 5r$, and $M/P = 150$ (where $r$ is in percentage points, e.g., $r = 5$ means $5\\%$). What is the equilibrium level of income $Y^*$?",
        options: ["$Y^* = 850$", "$Y^* = 1000$", "$Y^* = 900$", "$Y^* = 1250$"],
        correctIndex: 1,
        explanation:
          "First find the multiplier: $\\alpha_G = \\frac{1}{1 - c(1-t)} = \\frac{1}{1 - 0.8(0.75)} = \\frac{1}{1 - 0.6} = 2.5$. Autonomous spending $\\bar{A} = 100 + 200 + 200 = 500$, so IS is $Y = 2.5(500 - 10r) = 1250 - 25r$. From LM: $150 = 0.2Y - 5r \\implies 5r = 0.2Y - 150 \\implies 25r = Y - 750$. Substituting into IS gives $Y = 1250 - (Y - 750) \\implies 2Y = 2000 \\implies Y^* = 1000$ (with $r^* = 10\\%$).",
      },
      {
        id: "t23-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Parameter / Condition) with List-II (Policy Implication in IS-LM):",
        matchList: {
          leftTitle: "List-I (Model Condition)",
          rightTitle: "List-II (Policy Outcome)",
          leftItems: [
            { key: "A", text: "LM curve is vertical ($h = 0$)" },
            { key: "B", text: "IS curve is vertical ($b = 0$)" },
            { key: "C", text: "LM curve is horizontal ($h \\to \\infty$)" },
            { key: "D", text: "Balanced budget ($\\Delta G = \\Delta T$) with $b>0, h<\\infty$" },
          ],
          rightItems: [
            { key: "I", text: "Fiscal multiplier strictly between $0$ and $1$" },
            { key: "II", text: "100\\% crowding out of private investment" },
            { key: "III", text: "Monetary policy is completely ineffective; fiscal policy has full effect" },
            { key: "IV", text: "Both $b=0$ and liquidity trap share ineffective monetary policy" },
          ],
        },
        options: [
          "A-II, B-III, C-IV, D-I",
          "A-III, B-II, C-I, D-IV",
          "A-II, B-IV, C-III, D-I",
          "A-I, B-III, C-II, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "(A) When LM is vertical ($h=0$, Classical range), $\\Delta G$ pushes $r$ up until private investment falls by exactly $\\Delta G$ (100\\% crowding out $\\to$ II). (B) When IS is vertical ($b=0$), monetary policy has zero impact on investment while fiscal policy faces no crowding out ($\\to$ III). (C) Liquidity trap shares ineffective monetary policy with $b=0$ ($\\to$ IV). (D) In IS-LM with upward LM and downward IS, the balanced budget multiplier is strictly less than 1 ($\\to$ I).",
      },
      {
        id: "t23-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Read the two statements carefully and select the correct option:",
        statement1:
          "A point lying to the right of the IS curve and below the LM curve simultaneously exhibits Excess Supply of Goods (ESG) and Excess Demand for Money (EDM).",
        statement2:
          "If the central bank wants to increase output without changing the equilibrium interest rate, it must pursue an expansionary monetary policy alongside a contractionary fiscal policy.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: to the right of IS, income $Y$ exceeds planned aggregate demand ($Y > AD \\implies$ ESG); below LM, $r$ is too low for the given $Y$, causing Excess Demand for Money (EDM). Statement II is **incorrect**: to *increase* output at a constant $r$, expansionary fiscal policy (shifting IS right) must be accommodated by expansionary monetary policy (shifting LM right), not contractionary fiscal policy.",
      },
      {
        id: "t23-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Under what combination of parameters will expansionary fiscal policy experience the **smallest** crowding-out effect (while keeping $b > 0$ and $h < \\infty$)?",
        options: [
          "Small $b$ (interest sensitivity of investment) and large $h$ (interest sensitivity of money demand)",
          "Large $b$ and small $h$",
          "Large $k$ (income sensitivity of money demand) and small $h$",
          "Large marginal propensity to consume $c$ and small $h$",
        ],
        correctIndex: 0,
        explanation:
          "Crowding out is governed by the ratio $\\frac{kb\\alpha_G}{h}$ in the denominator of $\\gamma = \\frac{\\alpha_G}{1 + kb\\alpha_G/h}$. Crowding out is smallest when the IS curve is steep ($b$ is small, so higher $r$ barely hurts investment) and the LM curve is flat ($h$ is large, so higher $Y$ requires only a tiny increase in $r$).",
      },
    ],
  },
  {
    id: "money-banking-inflation-unemployment",
    unitId: "macroeconomics",
    order: 4,
    syllabusCode: "2.4",
    syllabusOrigin: "official",
    expectedMarks: 8,
    pyqCount: 14,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 3,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 3,
      "2025": 0,
      "2026-s1": 4,
      "2026-s2": 3,
    },
    title: "Money, Banking, QTM & Inflation / Phillips Curve",
    subtitle:
      "Money creation & High-Powered Money multiplier, RBI & Commercial Banking instruments (CRR, SLR, OMO), Classical QTM (Fisher vs Cambridge), Monetarism, Demand-Pull vs Cost-Push Inflation & Phillips Curve (SRPC vs LRPC).",
    estimatedMinutes: 28,
    tags: [
      "Money Multiplier",
      "High-Powered Money",
      "RBI Instruments",
      "QTM",
      "Fisher Equation",
      "Inflation",
      "Phillips Curve",
      "Rational Expectations",
    ],
    sections: [],
    quiz: [
      {
        id: "t24-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Suppose the public holds a currency-to-deposit ratio $c = 0.20$, the statutory required reserve ratio is $r_d = 0.10$, commercial banks hold an excess reserve ratio $e = 0.10$, and High-Powered Money is $H = 500$. What is the money multiplier $m$ and total money supply $M$?",
        options: [
          "$m = 3.0$ and $M = 1500$",
          "$m = 4.0$ and $M = 2000$",
          "$m = 2.5$ and $M = 1250$",
          "$m = 5.0$ and $M = 2500$",
        ],
        correctIndex: 0,
        explanation:
          "Using $m = \\frac{1 + c}{c + r_d + e} = \\frac{1 + 0.20}{0.20 + 0.10 + 0.10} = \\frac{1.20}{0.40} = 3.0$. Therefore, $M = m \\cdot H = 3.0 \\times 500 = 1500$. Notice that if $c$ rises to $0.40$, $m$ drops to $1.40 / 0.60 = 2.33$.",
      },
      {
        id: "t24-q2",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2026",
        prompt: "Consider the following statements regarding interest rates and inflation:",
        assertion:
          "The nominal interest rate can be a misleading guide to the true cost of borrowing, and unanticipated inflation transfers real wealth from creditors to debtors.",
        reason:
          "By the Fisher equation, the real cost of borrowing is $r = i - \\pi$, so when actual inflation $\\pi$ turns out higher than expected at loan origination, the ex-post real interest rate falls below the expected rate.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Borrowing decisions depend on the real interest rate $r \\approx i - \\pi^e$: a $5\\%$ nominal rate is expensive during $-2\\%$ deflation ($r = 7\\%$) and cheap during $8\\%$ inflation ($r = -3\\%$). Moreover, unexpected higher inflation reduces the ex-post real repayment value, benefiting borrowers (debtors) at lenders' (creditors') expense.",
      },
      {
        id: "t24-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Economist / School) with List-II (Inflation-Unemployment Contribution):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "A.W. Phillips (1958)" },
            { key: "B", text: "Milton Friedman & Edmund Phelps" },
            { key: "C", text: "Robert Lucas, Thomas Sargent & Neil Wallace" },
            { key: "D", text: "Finn Kydland & Edward Prescott" },
          ],
          rightItems: [
            { key: "I", text: "Policy Ineffectiveness Proposition (anticipated money neutral even in short run)" },
            { key: "II", text: "Dynamic time inconsistency creating an inflationary bias under discretion" },
            { key: "III", text: "Empirical inverse relationship between nominal wage growth and unemployment" },
            { key: "IV", text: "Expectations-augmented Phillips curve and vertical Long-Run Phillips Curve at $u_n$" },
          ],
        },
        options: [
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-I, B-IV, C-III, D-II",
        ],
        correctIndex: 0,
        explanation:
          "A.W. Phillips plotted nominal wage inflation vs unemployment (A-III). Friedman & Phelps introduced expectations and the vertical LRPC at $u_n$ (B-IV). Lucas and Sargent-Wallace proved the rational expectations Policy Ineffectiveness Proposition (C-I). Kydland & Prescott identified time inconsistency in discretionary policy (D-II).",
      },
      {
        id: "t24-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Read the following two statements on RBI credit control instruments:",
        statement1:
          "Commercial banks earn interest from the Reserve Bank of India on Cash Reserve Ratio (CRR) balances, whereas Statutory Liquidity Ratio (SLR) balances earn zero return.",
        statement2:
          "Qualitative credit controls such as margin requirements and moral suasion alter the sectoral allocation of bank credit without directly changing High-Powered Money ($H$).",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 3,
        explanation:
          "Statement I is **incorrect** (completely reversed!): CRR balances kept with RBI earn **zero interest**, whereas SLR assets kept by banks largely in government securities **earn interest**. Statement II is **correct**: qualitative/selective controls redirect credit across sectors rather than altering $H$.",
      },
      {
        id: "t24-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Suppose the Phillips Curve is $\\pi_t = \\pi_{t-1} - 0.5(u_t - u_n)$ and Okun's Law is $\\frac{Y - \\bar{Y}}{\\bar{Y}} = -2(u_t - u_n)$. To permanently reduce inflation by $3$ percentage points, what is the Sacrifice Ratio and the total cumulative percentage loss of potential GDP?",
        options: [
          "Sacrifice Ratio $= 4$ and cumulative GDP loss $= 12\\%$",
          "Sacrifice Ratio $= 2$ and cumulative GDP loss $= 6\\%$",
          "Sacrifice Ratio $= 1$ and cumulative GDP loss $= 3\\%$",
          "Sacrifice Ratio $= 6$ and cumulative GDP loss $= 18\\%$",
        ],
        correctIndex: 0,
        explanation:
          "From $\\Delta \\pi_t = -0.5(u_t - u_n)$, cutting inflation by $1$ percentage point requires $1 / 0.5 = 2$ point-years of excess unemployment. By Okun's Law ($\\beta = 2$), each point-year of excess unemployment costs $2\\%$ of potential GDP, so the Sacrifice Ratio is $\\beta / \\alpha = 2 / 0.5 = 4$. Reducing inflation by $3$ percentage points therefore costs $4 \\times 3\\% = 12\\%$ of annual GDP.",
      },
    ],
  },
  {
    id: "theories-of-demand-for-money",
    unitId: "macroeconomics",
    order: 5,
    syllabusCode: "2.5",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 3.4,
    pyqCount: 6,
    yearWiseCounts: {
      "2022": 2,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 2,
      "2026-s1": 1,
      "2026-s2": 0,
    },
    title: "Theories of Demand for Money",
    subtitle:
      "Keynes's 3 Motives, Baumol-Tobin Square-Root Inventory Model ($\\pm 0.5$ elasticities), Tobin's Risk-Averse Portfolio Balance Model (Separation Theorem) & Friedman's Modern Quantity Theory.",
    estimatedMinutes: 22,
    tags: [
      "Liquidity Preference",
      "Baumol-Tobin",
      "Tobin Portfolio Model",
      "Friedman Money Demand",
      "Speculative Motive",
      "Permanent Income",
    ],
    sections: [],
    quiz: [
      {
        id: "t25-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Under the Baumol-Tobin inventory model, an individual earns annual income $Y = 50{,}000$, faces a fixed transaction fee $b = 10$ per withdrawal, and can earn a nominal bond interest rate $i = 0.04$ ($4\\%$). What are the optimal withdrawal size $C^*$, average cash balance $M^*$, and number of trips $n^*$?",
        options: [
          "$C^* = 5{,}000$, $M^* = 2{,}500$, $n^* = 10$",
          "$C^* = 2{,}500$, $M^* = 1{,}250$, $n^* = 20$",
          "$C^* = 5{,}000$, $M^* = 5{,}000$, $n^* = 10$",
          "$C^* = 10{,}000$, $M^* = 5{,}000$, $n^* = 5$",
        ],
        correctIndex: 0,
        explanation:
          "Optimal withdrawal is $C^* = \\sqrt{\\frac{2bY}{i}} = \\sqrt{\\frac{2 \\times 10 \\times 50{,}000}{0.04}} = \\sqrt{\\frac{1{,}000{,}000}{0.04}} = \\sqrt{25{,}000{,}000} = 5{,}000$. Average cash holding is $M^* = C^*/2 = 2{,}500$, and optimal number of trips is $n^* = Y/C^* = 50{,}000 / 5{,}000 = 10$. (Note: brokerage cost $10 \\times 10 = 100$ equals foregone interest $0.04 \\times 2{,}500 = 100$.)",
      },
      {
        id: "t25-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements comparing Keynes's and Tobin's theories of speculative money demand:",
        assertion:
          "Unlike Keynes's speculative model where each individual holds either 100\\% cash or 100\\% bonds, Tobin's portfolio balance model explains why an individual simultaneously holds both money and bonds.",
        reason:
          "Tobin introduces risk aversion over uncertain bond capital gains, producing convex indifference curves in $(\\sigma_p, \\mu_p)$ space that yield an interior tangency along the opportunity locus.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "In Keynes's deterministic expectations model, an individual either holds all cash ($r < r_c$) or all bonds ($r > r_c$). Tobin (1958) showed that risk-averse investors trade off expected return $\\mu_p = wr$ against risk $\\sigma_p = w\\sigma_B$, choosing a diversified interior mix $0 < w < 1$. Thus both (A) and (R) are true and (R) explains (A).",
      },
      {
        id: "t25-q3",
        questionType: "match-following",
        yearTag: "PYQ Concept 2022",
        prompt: "Match List-I (Money Demand Model) with List-II (Signature Theoretical Result):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Keynes (1936)" },
            { key: "B", text: "Baumol (1952) & Tobin (1956)" },
            { key: "C", text: "Tobin (1958)" },
            { key: "D", text: "Friedman (1956)" },
          ],
          rightItems: [
            { key: "I", text: "Transactions demand exhibits $+0.5$ income elasticity and $-0.5$ interest elasticity" },
            { key: "II", text: "Money demand depends on permanent income $Y_p$ and yields on bonds, equities, and physical goods" },
            { key: "III", text: "Consol bond pricing $P_B = R/r$ and liquidity trap at minimum $r$" },
            { key: "IV", text: "Separation Theorem & mean-variance diversification of safe money and risky bonds" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-I, B-III, C-IV, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-II, B-I, C-IV, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Keynes introduced consol bond expectations and the liquidity trap (A-III). Baumol-Tobin derived the square-root transactions demand with $\\pm 0.5$ elasticities (B-I). Tobin (1958) developed mean-variance portfolio balance and the Separation Theorem (C-IV). Friedman restated QTM using permanent income $Y_p$ and competing asset yields (D-II).",
      },
      {
        id: "t25-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2025",
        prompt: "Evaluate the following two statements about Milton Friedman's Modern Quantity Theory:",
        statement1:
          "Friedman argued that the demand for real money balances depends primarily on permanent income ($Y_p$) rather than transient fluctuations in current income ($Y$).",
        statement2:
          "Friedman maintained that the velocity of money is an unchanging institutional constant that never varies with interest rates or expected inflation.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: permanent income $Y_p$ is the scale variable in Friedman's asset-demand function. Statement II is **incorrect**: Friedman explicitly rejected a mechanically constant velocity; instead, he argued velocity is a **stable, predictable function** of permanent income, interest spreads, and expected inflation.",
      },
      {
        id: "t25-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "In the Baumol-Tobin inventory model, if real income $Y$ quadruples ($4\\times$) while the real brokerage fee $b$ and nominal interest rate $i$ remain unchanged, what happens to optimal average real cash balances $M^*$ and transactions velocity $Y / M^*$?",
        options: [
          "Both $M^*$ and velocity $Y / M^*$ double ($2\\times$)",
          "$M^*$ quadruples ($4\\times$) and velocity remains constant",
          "$M^*$ increases by $50\\%$ and velocity triples",
          "$M^*$ remains unchanged and velocity quadruples",
        ],
        correctIndex: 0,
        explanation:
          "Since $M^* = \\sqrt{bY/(2i)}$, multiplying $Y$ by $4$ multiplies $M^*$ by $\\sqrt{4} = 2$ (a $100\\%$ increase, reflecting economies of scale). Consequently, velocity $V = Y / M^*$ changes by $4 / 2 = 2$ (it also doubles!).",
      },
    ],
  },
  {
    id: "monetary-aggregates-money-supply",
    unitId: "macroeconomics",
    order: 6,
    syllabusCode: "2.6",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 6.9,
    pyqCount: 12,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 2,
      "2024": 1,
      "2025": 5,
      "2026-s1": 2,
      "2026-s2": 1,
    },
    title: "Monetary Aggregates & Measures of Money Supply",
    subtitle:
      "RBI Old Aggregates ($M_1, M_2, M_3, M_4$), Y.V. Reddy Working Group (1998) New Monetary & Liquidity Aggregates ($NM_0, NM_1, NM_2, NM_3, L_1, L_2, L_3$) & Reserve Money ($M_0$) sources.",
    estimatedMinutes: 16,
    tags: [
      "Monetary Aggregates",
      "M1 M2 M3 M4",
      "NM3",
      "Liquidity Aggregates",
      "Reserve Money",
      "Y.V. Reddy Committee",
    ],
    sections: [],
    quiz: [
      {
        id: "t26-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Given the following monetary data (in ₹ crore): Currency with public $= 1200$, Net demand deposits with banks $= 800$, Other deposits with RBI $= 50$, Inter-bank deposits $= 150$, Net time deposits with banks $= 3000$, Post office savings bank deposits $= 200$, Total post office deposits (excl. NSCs) $= 450$. What are $M_1$, $M_3$, and $M_4$?",
        options: [
          "$M_1 = 2050$, $M_3 = 5050$, $M_4 = 5500$",
          "$M_1 = 2200$, $M_3 = 5200$, $M_4 = 5650$",
          "$M_1 = 2050$, $M_3 = 5250$, $M_4 = 5500$",
          "$M_1 = 2000$, $M_3 = 5000$, $M_4 = 5450$",
        ],
        correctIndex: 0,
        explanation:
          "Inter-bank deposits ($150$) are strictly excluded from all aggregates. Thus $M_1 = C + DD + OD = 1200 + 800 + 50 = 2050$. Adding Net Time Deposits gives $M_3 = 2050 + 3000 = 5050$. Adding total post office deposits (excl. NSCs) gives $M_4 = 5050 + 450 = 5500$ (note: $M_2 = 2050 + 200 = 2250$).",
      },
      {
        id: "t26-q2",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023",
        prompt: "Match List-I (Reddy Working Group Aggregate) with List-II (Coverage / Boundary):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "$NM_0$ (Reserve Money)" },
            { key: "B", text: "$NM_3$ (New Broad Money)" },
            { key: "C", text: "$L_1$ (Liquidity Aggregate 1)" },
            { key: "D", text: "$L_3$ (Liquidity Aggregate 3)" },
          ],
          rightItems: [
            { key: "I", text: "$L_2$ plus public deposits of NBFCs" },
            { key: "II", text: "$NM_3$ plus Post Office Savings deposits (excluding NSCs)" },
            { key: "III", text: "Currency in circulation plus bankers' and other deposits with RBI" },
            { key: "IV", text: "Residency-based broad money excluding repatriable FCNR(B) deposits" },
          ],
        },
        options: [
          "A-III, B-IV, C-II, D-I",
          "A-III, B-II, C-IV, D-I",
          "A-IV, B-III, C-II, D-I",
          "A-III, B-IV, C-I, D-II",
        ],
        correctIndex: 0,
        explanation:
          "$NM_0$ is Reserve Money (A-III); $NM_3$ enforces the residency criterion excluding FCNR(B) and adds call/term borrowings from FIs (B-IV); $L_1$ adds post office deposits excluding NSCs (C-II); $L_3$ adds public deposits of NBFCs on top of $L_2$ (D-I).",
      },
      {
        id: "t26-q3",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Examine the following two statements regarding Reserve Money ($M_0$) in India:",
        statement1:
          "From the sources side, an increase in the RBI's Net Foreign Exchange Assets (NFA) increases Reserve Money ($M_0$), whereas an increase in RBI's Net Non-Monetary Liabilities (RNML) reduces $M_0$.",
        statement2:
          "One-rupee notes and small coins issued by the Government of India are excluded from Reserve Money ($M_0$).",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: $M_0 = \\text{Net RBI Credit to Govt} + \\text{RBI Credit to Banks/Commercial} + NFA + \\text{Govt Currency Liabilities} - RNML$, so $NFA$ enters positively and $RNML$ is subtracted. Statement II is **incorrect**: Government's Currency Liabilities to the Public (₹1 notes and coins) are explicitly added as a source of $M_0$.",
      },
      {
        id: "t26-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements about the Y.V. Reddy Working Group (1998) reforms:",
        assertion:
          "Unlike the traditional aggregate $M_3$, the new broad money aggregate $NM_3$ excludes FCNR(B) deposits held by non-resident Indians.",
        reason:
          "The Reddy Working Group recommended compiling monetary aggregates strictly on a residency basis so that repatriable foreign currency liabilities held by non-residents are omitted from domestic money supply.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "In alignment with IMF compilation manuals, the 1998 Working Group applied the **residency criterion**, carving out FCNR(B) and similar NRI foreign-currency schemes from $NM_2$ and $NM_3$ (while retaining resident short- and long-term time deposits).",
      },
      {
        id: "t26-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Which of the following correctly arranges RBI's traditional monetary aggregates in **descending order of liquidity** (most liquid to least liquid)?",
        options: [
          "$M_1 > M_2 > M_3 > M_4$",
          "$M_4 > M_3 > M_2 > M_1$",
          "$M_3 > M_1 > M_2 > M_4$",
          "$M_1 > M_3 > M_2 > M_4$",
        ],
        correctIndex: 0,
        explanation:
          "Currency and demand deposits ($M_1$) are immediately spendable (**most liquid**). Post Office savings ($M_2$) are more liquid than bank term/time deposits ($M_3$), and total post office deposits ($M_4$) are the least liquid. Hence liquidity strictly follows $M_1 > M_2 > M_3 > M_4$.",
      },
    ],
  },
  {
    id: "monetary-policy-framework-india",
    unitId: "macroeconomics",
    order: 7,
    syllabusCode: "2.7",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 3.4,
    pyqCount: 6,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 2,
      "2023-s2": 1,
      "2024": 1,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Monetary Policy Framework in India (MPC & FIT)",
    subtitle:
      "Liquidity Adjustment Facility (LAF) corridor, Repo/SDF/MSF rates, Flexible Inflation Targeting ($4\\% \\pm 2\\%$), MPC institutional design (Section 45ZB/45ZN), and transmission channels.",
    estimatedMinutes: 22,
    tags: [
      "MPC",
      "Flexible Inflation Targeting",
      "LAF Corridor",
      "Repo Rate",
      "SDF",
      "MSF",
      "Monetary Transmission",
    ],
    sections: [],
    quiz: [
      {
        id: "t27-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "If the RBI's Monetary Policy Committee sets the Policy Repo Rate at $6.50\\%$ under its standard symmetric $50\\text{ bps}$ LAF corridor, what are the Standing Deposit Facility (SDF) rate and the Marginal Standing Facility (MSF) rate respectively?",
        options: [
          "$\\text{SDF} = 6.25\\%$ and $\\text{MSF} = 6.75\\%$",
          "$\\text{SDF} = 6.00\\%$ and $\\text{MSF} = 7.00\\%$",
          "$\\text{SDF} = 6.75\\%$ and $\\text{MSF} = 6.25\\%$",
          "$\\text{SDF} = 5.50\\%$ and $\\text{MSF} = 7.50\\%$",
        ],
        correctIndex: 0,
        explanation:
          "Under the RBI's symmetric $50\\text{ bps}$ LAF corridor centered on the Policy Repo Rate ($6.50\\%$), the floor is $\\text{SDF} = \\text{Repo} - 0.25\\% = 6.25\\%$ and the ceiling is $\\text{MSF} = \\text{Repo} + 0.25\\% = 6.75\\%$ (aligned with the Bank Rate).",
      },
      {
        id: "t27-q2",
        questionType: "statement",
        yearTag: "PYQ Concept 2023",
        prompt: "Read the following two statements regarding India's Monetary Policy Committee (MPC) under the RBI Act, 1934:",
        statement1:
          "Under Section 45ZB, the MPC has 6 members (3 RBI officials and 3 Central Government nominees serving a 4-year non-renewable term), and the RBI Governor holds a second/casting vote in the event of a tie.",
        statement2:
          "Under Section 45ZN, the RBI is considered to have failed to meet the inflation target whenever average CPI inflation breaches the $4\\% \\pm 2\\%$ band for two consecutive quarters.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: Section 45ZB creates the 6-member MPC with 3 internal + 3 external 4-year non-renewable members and grants the RBI Governor a casting vote in a tie (no veto). Statement II is **incorrect**: Section 45ZN defines failure as breaching the $2\\%$–$6\\%$ tolerance band for **three consecutive quarters**, not two.",
      },
      {
        id: "t27-q3",
        questionType: "match-following",
        yearTag: "PYQ Concept 2024",
        prompt: "Match List-I (Committee / Monetary Policy Milestone) with List-II (Core Recommendation / Feature):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Sukhamoy Chakravarty Committee (1985)" },
            { key: "B", text: "Multiple Indicator Approach (1998)" },
            { key: "C", text: "Urjit Patel Committee (2014)" },
            { key: "D", text: "EBLR Mandate (October 2019)" },
          ],
          rightItems: [
            { key: "I", text: "Replaced MCLR on new floating retail/MSME loans to speed up repo pass-through" },
            { key: "II", text: "Adopted CPI-Combined Flexible Inflation Targeting ($4\\% \\pm 2\\%$) and proposed MPC & SDF" },
            { key: "III", text: "Monetary targeting with feedback focusing on $M_3$ growth" },
            { key: "IV", text: "Evaluated multiple macro variables (credit, rates, forex, output) without a single anchor" },
          ],
        },
        options: [
          "A-III, B-IV, C-II, D-I",
          "A-IV, B-III, C-II, D-I",
          "A-III, B-II, C-IV, D-I",
          "A-II, B-IV, C-III, D-I",
        ],
        correctIndex: 0,
        explanation:
          "The Chakravarty Committee (1985) initiated monetary targeting with feedback (A-III); Bimal Jalan introduced the Multiple Indicator Approach in 1998 (B-IV); the Urjit Patel Committee (2014) laid the blueprint for CPI-based FIT, MPC, and SDF (C-II); and EBLR (2019) accelerated lending-rate transmission (D-I).",
      },
      {
        id: "t27-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the role of the Standing Deposit Facility (SDF) in India's LAF corridor:",
        assertion:
          "In April 2022, the RBI introduced the Standing Deposit Facility (SDF) to replace the Fixed-Rate Reverse Repo as the effective floor of the LAF corridor.",
        reason:
          "Unlike the Reverse Repo, the SDF allows the RBI to absorb surplus liquidity from banks without providing government securities as collateral.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "SDF removes the RBI's collateral constraint when draining large liquidity surpluses because it is uncollateralized, enabling a firm floor at $\\text{Repo} - 25\\text{ bps}$. Both (A) and (R) are true and (R) explains (A).",
      },
      {
        id: "t27-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Which of the following correctly identifies the **operating target** of monetary policy in India and the **financial accelerator** transmission mechanism?",
        options: [
          "Weighted Average Call Rate (WACR) is the operating target; higher borrower net worth lowers the external finance premium",
          "Broad money ($M_3$) is the operating target; higher CRR directly raises Tobin's $q$",
          "Wholesale Price Index (WPI) is the nominal anchor; banks hold zero excess reserves",
          "Fixed-Rate Reverse Repo is the ceiling of the LAF corridor; MSF is the floor",
        ],
        correctIndex: 0,
        explanation:
          "RBI targets the **Weighted Average Call Rate (WACR)** as its day-to-day operating target inside the SDF–MSF corridor. Meanwhile, under the Bernanke-Gertler **balance sheet / financial accelerator** channel, monetary easing raises borrower net worth and collateral values, reducing agency costs and the external finance premium.",
      },
    ],
  },
  {
    id: "unemployment-natural-rate-nairu",
    unitId: "macroeconomics",
    order: 8,
    syllabusCode: "2.8",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 2.3,
    pyqCount: 4,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 1,
      "2026-s1": 2,
      "2026-s2": 0,
    },
    title: "Unemployment, Natural Rate & NAIRU",
    subtitle:
      "Frictional, structural, cyclical, disguised & seasonal unemployment; Job-separation & job-finding steady-state math ($u^* = s/(s+f)$); Natural Rate vs NAIRU & Hysteresis.",
    estimatedMinutes: 18,
    tags: [
      "Natural Rate of Unemployment",
      "NAIRU",
      "Frictional Unemployment",
      "Structural Unemployment",
      "Disguised Unemployment",
      "Hysteresis",
      "PLFS India",
    ],
    sections: [],
    quiz: [
      {
        id: "t28-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In a steady-state labor market with a constant labor force, if $2\\%$ of employed workers separate from their jobs each month ($s = 0.02$) and $38\\%$ of unemployed workers find a job each month ($f = 0.38$), what is the steady-state natural rate of unemployment $u^*$?",
        options: ["$5.0\\%$", "$5.26\\%$", "$4.0\\%$", "$10.0\\%$"],
        correctIndex: 0,
        explanation:
          "Using the bathtub steady-state formula $u^* = \\frac{s}{s + f} = \\frac{0.02}{0.02 + 0.38} = \\frac{0.02}{0.40} = 0.05 = 5.0\\%$.",
      },
      {
        id: "t28-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "According to standard macroeconomic theory, the **Natural Rate of Unemployment ($u_n$)** equals the sum of which components, and what is the marginal product of labor ($MP_L$) under **Disguised Unemployment**?",
        options: [
          "Frictional + Structural unemployment; and $MP_L = 0$",
          "Cyclical + Structural unemployment; and $MP_L > W/P$",
          "Frictional + Cyclical unemployment; and $MP_L = 0$",
          "Seasonal + Cyclical unemployment; and $MP_L < 0$",
        ],
        correctIndex: 0,
        explanation:
          "At the natural rate of unemployment, cyclical unemployment is zero, leaving only **frictional and structural** unemployment ($u_n = u_{\\text{frictional}} + u_{\\text{structural}}$). In **disguised unemployment** (Joan Robinson / Nurkse / Lewis), surplus workers add zero output at the margin ($MP_L = 0$).",
      },
      {
        id: "t28-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding Efficiency Wage Theory:",
        assertion:
          "Under efficiency wage models, profit-maximizing firms deliberately pay a real wage strictly above the market-clearing level even in the presence of involuntary unemployment.",
        reason:
          "Higher real wages improve worker productivity by deterring shirking (Shapiro-Stiglitz), reducing costly labor turnover, and attracting higher-ability applicants.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "When worker effort, health, turnover, or applicant quality rises with the real wage, cutting wages toward the market-clearing level reduces firm profits. Hence firms keep $W/P > (W/P)^*$, generating structural/wait unemployment.",
      },
      {
        id: "t28-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2025",
        prompt: "Examine the following two statements on NAIRU and Hysteresis:",
        statement1:
          "Under adaptive expectations ($\\pi_t^e = \\pi_{t-1}$), maintaining actual unemployment below NAIRU ($u_t < u^*$) leads to continuously accelerating inflation.",
        statement2:
          "According to the Hysteresis hypothesis (Blanchard & Summers), the long-run NAIRU is completely invariant to past recessions and prolonged spells of high unemployment.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: from $\\pi_t - \\pi_{t-1} = -\\alpha(u_t - u^*)$, whenever $u_t < u^*$, $\\Delta \\pi_t > 0$ so inflation keeps accelerating. Statement II is **incorrect**: **Hysteresis** asserts the exact opposite—that prolonged recessions permanently raise NAIRU via skill erosion, stigma, and insider-outsider wage bargaining.",
      },
      {
        id: "t28-q5",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Labor Market Concept) with List-II (Analytical Definition):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Insider-Outsider Persistence" },
            { key: "B", text: "Discouraged Worker Effect" },
            { key: "C", text: "Current Daily Status (PLFS)" },
            { key: "D", text: "Frictional Unemployment" },
          ],
          rightItems: [
            { key: "I", text: "Jobless individuals stop searching and drop out of the labor force, lowering measured $u$" },
            { key: "II", text: "Employed unionized workers bargain high wages without internalizing unemployed outsiders" },
            { key: "III", text: "Temporary search/matching unemployment as workers transition between jobs" },
            { key: "IV", text: "Time-disposition survey over 7 days capturing both open unemployment and underemployment" },
          ],
        },
        options: [
          "A-II, B-I, C-IV, D-III",
          "A-I, B-II, C-IV, D-III",
          "A-II, B-IV, C-I, D-III",
          "A-III, B-I, C-IV, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Lindbeck-Snower insider-outsider theory explains wage persistence ignoring unemployed outsiders (A-II); discouraged workers leave the labor force during slumps (B-I); PLFS Current Daily Status captures person-days including underemployment (C-IV); frictional unemployment reflects normal job search transitions (D-III).",
      },
    ],
  },
];
