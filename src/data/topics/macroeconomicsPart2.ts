import type { Topic } from "@/types/syllabus";

export const MACROECONOMICS_PART2: Topic[] = [
  {
    id: "price-indices-stagflation-okun-fisher",
    unitId: "macroeconomics",
    order: 9,
    syllabusCode: "2.9",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 2.3,
    pyqCount: 4,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 2,
    },
    title: "Price Indices, Stagflation, Okun's Law & Fisher Effect",
    subtitle:
      "Laspeyres/Paasche/Fisher Ideal Index & Time/Factor Reversal Tests, CPI vs WPI vs GDP Deflator, Core vs Headline Inflation, Stagflation mechanics, Okun's Law & Fisher Effect.",
    estimatedMinutes: 18,
    tags: [
      "Price Indices",
      "Fisher Ideal Index",
      "CPI vs WPI",
      "Core Inflation",
      "Stagflation",
      "Okun's Law",
      "Fisher Effect",
    ],
    sections: [],
    quiz: [
      {
        id: "t29-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "If the Laspeyres Price Index for a basket of goods is $144$ and the Paasche Price Index is $100$, what is the value of Fisher's Ideal Price Index?",
        options: ["$122$", "$120$", "$118$", "$124$"],
        correctIndex: 1,
        explanation:
          "Fisher's Ideal Price Index is the geometric mean of Laspeyres and Paasche indices: $F = \\sqrt{L \\cdot P} = \\sqrt{144 \\times 100} = 12 \\times 10 = 120$. Note that $122 = (144 + 100)/2$ is the Bowley-Dorbish arithmetic mean index.",
      },
      {
        id: "t29-q2",
        questionType: "statement",
        yearTag: "PYQ Concept 2025",
        prompt: "Consider the following two statements on inflation indices in India:",
        statement1:
          "The Wholesale Price Index (WPI) tracks price movements of goods only and excludes all services.",
        statement2:
          "Under India's Flexible Inflation Targeting framework adopted in 2016, the Reserve Bank of India targets headline WPI inflation at $4\\% \\pm 2\\%$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct: WPI covers primary articles, fuel & power, and manufactured goods, completely omitting services. Statement II is incorrect: following the Urjit Patel Committee recommendations, the RBI targets **CPI-Combined** headline inflation at $4\\% \\pm 2\\%$, not WPI.",
      },
      {
        id: "t29-q3",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2026",
        prompt: "Evaluate the macroeconomic dynamics of stagflation:",
        assertion:
          "An adverse supply shock such as a sharp rise in global crude oil prices shifts the Short-Run Phillips Curve upward and rightward, generating stagflation.",
        reason:
          "Higher energy input costs raise firms' marginal production costs at every level of employment, causing the price level to rise even as real output falls and unemployment rises.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Supply shocks ($\\nu_t > 0$) raise production costs at any given unemployment rate, shifting SRAS left and SRPC right. This produces simultaneous inflation and stagnation (rising unemployment), breaking the stable demand-pull trade-off.",
      },
      {
        id: "t29-q4",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Using Okun's Law $\\frac{Y - \\bar{Y}}{\\bar{Y}} = -\\beta (u - u_n)$ with $\\beta = 2$, natural rate of unemployment $u_n = 5\\%$, and potential GDP $\\bar{Y} = 2000$, what is actual GDP $Y$ if actual unemployment rises to $8\\%$?",
        options: ["$1940$", "$1900$", "$1880$", "$1840$"],
        correctIndex: 2,
        explanation:
          "Unemployment exceeds the natural rate by $u - u_n = 8\\% - 5\\% = 3\\%$. By Okun's Law, the percentage output gap is $-2 \\times 3\\% = -6\\%$. Thus actual GDP is $Y = 2000 \\times (1 - 0.06) = 1880$.",
      },
      {
        id: "t29-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "If the nominal interest rate is $i = 15.5\\%$ and the expected inflation rate is $\\pi^e = 5\\%$, what is the **exact** ex-ante real interest rate $r$ from the Fisher relation $(1 + i) = (1 + r)(1 + \\pi^e)$?",
        options: ["$10.5\\%$", "$10.0\\%$", "$11.0\\%$", "$9.5\\%$"],
        correctIndex: 1,
        explanation:
          "Using the exact Fisher identity: $1 + r = \\frac{1 + i}{1 + \\pi^e} = \\frac{1.155}{1.05} = 1.10$, so $r = 10.0\\%$. The linear approximation $i - \\pi^e$ gives $10.5\\%$, which slightly overstates the exact real rate when inflation is positive.",
      },
    ],
  },
  {
    id: "consumption-investment-functions",
    unitId: "macroeconomics",
    order: 10,
    syllabusCode: "2.10",
    syllabusOrigin: "official",
    expectedMarks: 5.7,
    pyqCount: 10,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 2,
      "2024": 0,
      "2025": 3,
      "2026-s1": 1,
      "2026-s2": 3,
    },
    title: "Consumption & Investment Functions",
    subtitle:
      "Kuznets Consumption Puzzle, Keynesian AIH, Duesenberry RIH (Ratchet Effect), Friedman PIH, Modigliani Life-Cycle, Hall Random Walk, MEC vs MEI & Samuelson Multiplier-Accelerator.",
    estimatedMinutes: 26,
    tags: [
      "Consumption Function",
      "Kuznets Puzzle",
      "Permanent Income Hypothesis",
      "Life-Cycle Hypothesis",
      "Duesenberry",
      "MEC vs MEI",
      "Accelerator",
    ],
    sections: [],
    quiz: [
      {
        id: "t210-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Under Modigliani's Life-Cycle Hypothesis ($C = \\frac{W + R \\cdot Y}{T}$), a consumer has initial wealth $W = 120,000$, expects to work $R = 30$ years earning $Y = 36,000$ annually, and expects to live $T = 40$ more years (assuming $r = 0$). What are annual consumption $C$ and the MPC out of current labor income ($MPC_Y$)?",
        options: [
          "$C = 30,000$ and $MPC_Y = 0.75$",
          "$C = 30,000$ and $MPC_Y = 0.025$",
          "$C = 27,000$ and $MPC_Y = 0.75$",
          "$C = 36,000$ and $MPC_Y = 0.80$",
        ],
        correctIndex: 0,
        explanation:
          "Lifetime resources equal $W + R \\cdot Y = 120,000 + 30(36,000) = 1,200,000$. Spreading evenly over $T = 40$ years yields $C = 1,200,000 / 40 = 30,000$. The MPC out of current labor income is $R / T = 30 / 40 = 0.75$ (while $1/T = 0.025$ is the MPC out of wealth).",
      },
      {
        id: "t210-q2",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Consumption Hypothesis) with List-II (Core Analytical Prediction):",
        matchList: {
          leftTitle: "List-I (Hypothesis)",
          rightTitle: "List-II (Core Prediction)",
          leftItems: [
            { key: "A", text: "Keynesian Absolute Income Hypothesis" },
            { key: "B", text: "Duesenberry Relative Income Hypothesis" },
            { key: "C", text: "Friedman Permanent Income Hypothesis" },
            { key: "D", text: "Hall Random Walk Hypothesis" },
          ],
          rightItems: [
            { key: "I", text: "Transitory income and transitory consumption have zero correlation" },
            { key: "II", text: "$APC > MPC$ in the short run because $C_0 > 0$" },
            { key: "III", text: "Ratchet Effect prevents consumption from falling back proportionally in recessions" },
            { key: "IV", text: "Only unanticipated income shocks alter consumption when rational expectations hold" },
          ],
        },
        options: [
          "A-II, B-I, C-III, D-IV",
          "A-II, B-III, C-I, D-IV",
          "A-III, B-II, C-I, D-IV",
          "A-II, B-III, C-IV, D-I",
        ],
        correctIndex: 1,
        explanation:
          "Keynes's linear function implies $APC > MPC$ (A-II); Duesenberry's Ratchet Effect generates downward rigidity relative to $Y_{\\text{peak}}$ (B-III); Friedman assumes $\\text{Cov}(Y_t, C_t) = 0$ (C-I); and Hall's Euler equation shows $C_{t+1} = C_t + \\varepsilon_{t+1}$ (D-IV).",
      },
      {
        id: "t210-q3",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2024",
        prompt: "Evaluate tax policy effectiveness under the Permanent Income Hypothesis:",
        assertion:
          "Under Friedman's Permanent Income Hypothesis, a temporary one-year income tax cut stimulates current aggregate consumption far less than an equal-sized permanent tax cut.",
        reason:
          "Households treat a temporary tax cut as transitory income ($Y_t$), which is largely saved rather than raising permanent income ($Y_p$) and permanent consumption ($C_p = k Y_p$).",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Because consumption is anchored to permanent income $Y_p$, a temporary windfall raises lifetime wealth only slightly, leading households to save most of a temporary tax cut while adjusting consumption fully to a permanent tax cut.",
      },
      {
        id: "t210-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2026",
        prompt: "Examine the following two statements on investment theory:",
        statement1:
          "Abba Lerner's Marginal Efficiency of Investment (MEI) is a flow schedule linking net investment per period to the interest rate while accounting for rising supply prices of capital goods.",
        statement2:
          "Keynes's Marginal Efficiency of Capital (MEC) is identical to the MEI and does not shift or change as the aggregate capital stock expands.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct: MEI incorporates rising capital-goods supply costs per period, making it a steeper flow schedule. Statement II is incorrect: MEC is a stock concept determining desired capital $K^*$ (treating $C_s$ as fixed) and declines as the capital stock expands.",
      },
      {
        id: "t210-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "In Samuelson's multiplier-accelerator model ($C_t = \\alpha Y_{t-1}$ and $I_t = \\beta (C_t - C_{t-1})$), if $\\alpha = 0.6$ and $\\beta = 1.0$, what trajectory will national income follow after an autonomous spending shock?",
        options: [
          "Damped monotonic convergence without oscillations",
          "Explosive oscillatory cycles",
          "Constant-amplitude regular cycles",
          "Damped oscillatory cycles converging to equilibrium",
        ],
        correctIndex: 3,
        explanation:
          "Check the two Samuelson criteria: (1) $\\alpha(1 + \\beta)^2 = 0.6(1 + 1.0)^2 = 2.4 < 4\\beta = 4.0$, indicating **oscillatory (cyclical)** roots; (2) $\\alpha\\beta = 0.6 \\times 1.0 = 0.6 < 1$, indicating **damped** amplitude. Hence the economy experiences damped oscillatory cycles.",
      },
    ],
  },
  {
    id: "user-cost-of-capital-tobins-q",
    unitId: "macroeconomics",
    order: 11,
    syllabusCode: "2.11",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.1,
    pyqCount: 2,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Neoclassical Investment: User Cost of Capital & Tobin's q",
    subtitle:
      "Jorgenson's Neoclassical Model of Business Fixed Investment, real & nominal User Cost of Capital ($u_K$), desired capital stock $K^*$ adjustment, and Tobin's $q$ ratio.",
    estimatedMinutes: 16,
    tags: [
      "User Cost of Capital",
      "Jorgenson",
      "Tobin's q",
      "Hayashi Theorem",
      "Desired Capital Stock",
      "Neoclassical Investment",
    ],
    sections: [],
    quiz: [
      {
        id: "t211-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "A machine costs $P_K = 2,000$. The nominal interest rate is $i = 9\\%$, the expected rate of price appreciation of the machine is $\\pi_K^e = 4\\%$, and the annual depreciation rate is $\\delta = 10\\%$ (ignoring taxes). What is the annual nominal user cost of capital $u_K$?",
        options: ["$260$", "$300$", "$380$", "$460$"],
        correctIndex: 1,
        explanation:
          "Nominal user cost is $u_K = P_K (i - \\pi_K^e + \\delta) = 2,000(0.09 - 0.04 + 0.10) = 2,000 \\times 0.15 = 300$. Notice that expected appreciation of the machine's price lowers user cost.",
      },
      {
        id: "t211-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "A firm has production function $Y = A K^{0.25} L^{0.75}$ with $Y = 8,000$, relative capital price $P_K / P = 1$, real interest rate $r = 5\\%$, and depreciation $\\delta = 5\\%$. If existing capital is $K_{t-1} = 16,000$ and the partial adjustment speed is $\\lambda = 0.5$, what is **Gross Investment ($I_t$)**?",
        options: ["$2,000$", "$2,800$", "$3,000$", "$1,800$"],
        correctIndex: 1,
        explanation:
          "Real user cost is $r_K = (P_K/P)(r + \\delta) = 1(0.05 + 0.05) = 0.10$. Desired capital is $K^* = \\frac{\\alpha Y}{r_K} = \\frac{0.25 \\times 8,000}{0.10} = 20,000$. Net investment is $\\lambda(K^* - K_{t-1}) = 0.5(20,000 - 16,000) = 2,000$, and replacement depreciation is $\\delta K_{t-1} = 0.05(16,000) = 800$. Thus Gross Investment $I_t = 2,000 + 800 = 2,800$.",
      },
      {
        id: "t211-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate Tobin's $q$ investment rule:",
        assertion:
          "According to Tobin's $q$ theory of investment, a firm increases its physical capital stock through positive net investment whenever $q > 1$.",
        reason:
          "When $q > 1$, the stock market values an installed unit of capital higher than its current replacement cost, making new capital accumulation profitable for shareholders.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Since $q = \\text{Market Value} / \\text{Replacement Cost}$, $q > 1$ implies each rupee spent installing new capital adds more than one rupee to market capitalization, driving net positive investment until diminishing returns push $q \\to 1$.",
      },
      {
        id: "t211-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Read the following two statements on modern investment theory:",
        statement1:
          "Under Hayashi's Theorem (1982), observable average $q$ equals unobservable marginal $q$ when the firm is a competitive price taker with constant returns to scale in production and adjustment costs.",
        statement2:
          "In Jorgenson's neoclassical model, raising the corporate income tax rate $\\tau$ (when capital depreciation is less than $100\\%$ immediately expensed) lowers the user cost of capital and raises desired capital $K^*$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct (Hayashi's exact conditions for average $q$ = marginal $q$). Statement II is incorrect: raising $\\tau$ in $u_K^{\\text{tax}} = \\frac{P_K(r+\\delta)(1 - \\tau z)}{1 - \\tau}$ when $z < 1$ increases the user cost of capital (since $\\frac{1 - \\tau z}{1 - \\tau} > 1$ rises with $\\tau$), reducing desired capital $K^*$.",
      },
      {
        id: "t211-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Which of the following government tax policies lowers Jorgenson's tax-adjusted user cost of capital $u_K^{\\text{tax}}$ and shifts the business fixed investment curve rightward?",
        options: [
          "Eliminating depreciation tax deductions ($z \\to 0$)",
          "Increasing the corporate income tax rate $\\tau$ when $z < 1$",
          "Raising the real interest rate via tight monetary policy",
          "Introducing an Investment Tax Credit ($\\text{ITC} > 0$) or accelerated depreciation allowances (increasing $z$)",
        ],
        correctIndex: 3,
        explanation:
          "In $u_K^{\\text{tax}} = \\frac{P_K(r + \\delta)(1 - \\text{ITC} - \\tau z)}{1 - \\tau}$, either a higher $\\text{ITC}$ or a larger present value of depreciation allowances $z$ reduces the numerator, lowering $u_K^{\\text{tax}}$ and stimulating capital accumulation.",
      },
    ],
  },
  {
    id: "open-economy-mundell-fleming",
    unitId: "macroeconomics",
    order: 12,
    syllabusCode: "2.12",
    syllabusOrigin: "official",
    expectedMarks: 4.6,
    pyqCount: 8,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 3,
      "2024": 1,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 2,
    },
    title: "Open Economy Models: Mundell-Fleming, BoP & PPP",
    subtitle:
      "Balance of Payments accounting, IS-LM-BP model across zero/imperfect/perfect capital mobility, Fixed vs Floating exchange rate effectiveness, Impossible Trinity, UIP & PPP.",
    estimatedMinutes: 28,
    tags: [
      "Mundell-Fleming",
      "IS-LM-BP",
      "Balance of Payments",
      "Impossible Trinity",
      "PPP",
      "UIP",
      "Exchange Rates",
      "Marshall-Lerner",
    ],
    sections: [],
    quiz: [
      {
        id: "t212-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "In a small open economy, private saving $S_p = 650$, private investment $I = 500$, government spending $G = 400$, and tax revenue $T = 200$. Using national income identities, what is the Current Account balance ($CA$)?",
        options: [
          "Surplus of $350$",
          "Deficit of $50$",
          "Surplus of $50$",
          "Deficit of $200$",
        ],
        correctIndex: 1,
        explanation:
          "Using the twin-deficit identity $CA = (S_p - I) + (T - G)$, we get $CA = (650 - 500) + (200 - 400) = 150 - 200 = -50$. The private sector surplus of $150$ finances most of the $200$ fiscal deficit, leaving a Current Account deficit of $50$.",
      },
      {
        id: "t212-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Under **imperfect capital mobility** where the $BP$ curve is **steeper than the $LM$ curve** and the exchange rate is **flexible (floating)**, what happens following an expansionary fiscal policy ($\\uparrow G$)?",
        options: [
          "A BoP surplus occurs, appreciating the currency and fully crowding out output",
          "Interest rates fall below $r^*$, triggering infinite capital outflows",
          "Import growth outweighs capital inflows, causing a BoP deficit, currency depreciation, and a larger output expansion than in a closed IS-LM economy",
          "Output remains completely unchanged at its initial level",
        ],
        correctIndex: 2,
        explanation:
          "When $BP$ is steeper than $LM$, the new $IS\\text{-}LM$ intersection lies below/right of $BP$ (BoP deficit, because import demand from higher $Y$ exceeds capital inflows from higher $r$). Under floating rates, the resulting currency depreciation improves $NX$, shifting both $IS$ and $BP$ right and amplifying output growth.",
      },
      {
        id: "t212-q3",
        questionType: "match-following",
        yearTag: "PYQ Concept 2025",
        prompt: "Match List-I (Open Economy Theorem / Effect) with List-II (Core Proposition):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Impossible Trinity (Trilemma)" },
            { key: "B", text: "Balassa-Samuelson Effect" },
            { key: "C", text: "Dornbusch Overshooting" },
            { key: "D", text: "Marshall-Lerner Condition" },
          ],
          rightItems: [
            { key: "I", text: "Faster tradable productivity raises non-tradable prices and appreciates real exchange rate" },
            { key: "II", text: "$|\\varepsilon_X| + |\\varepsilon_M| > 1$ needed for depreciation to improve trade balance" },
            { key: "III", text: "Cannot combine fixed exchange rate, free capital flows, and independent monetary policy" },
            { key: "IV", text: "Sticky goods prices plus UIP force spot rate past long-run PPP after a monetary shock" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-III, B-II, C-IV, D-I",
          "A-I, B-III, C-IV, D-II",
          "A-IV, B-I, C-III, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Trilemma forbids holding all three regimes simultaneously (A-III); Balassa-Samuelson links tradable productivity to non-tradable inflation (B-I); Dornbusch combines sticky prices with UIP (C-IV); and Marshall-Lerner requires sum of trade elasticities $> 1$ (D-II).",
      },
      {
        id: "t212-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate Uncovered Interest Parity (UIP) in foreign exchange markets:",
        assertion:
          "Under Uncovered Interest Parity, if the domestic nominal interest rate exceeds the foreign nominal interest rate ($i > i^*$), the domestic currency is expected to depreciate.",
        reason:
          "Risk-neutral global investors require an expected currency depreciation equal to $(i - i^*)$ so that expected returns on domestic and foreign bonds equalize.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "By UIP, $i \\approx i^* + \\frac{E_{t+1}^e - E_t}{E_t}$. When $i > i^*$, $\\frac{E_{t+1}^e - E_t}{E_t} > 0$, meaning the domestic currency is expected to depreciate so arbitrage cannot yield riskless excess returns.",
      },
      {
        id: "t212-q5",
        questionType: "statement",
        yearTag: "PYQ Concept 2026",
        prompt: "Assess the correctness of the following two open-economy statements:",
        statement1:
          "Under a fixed exchange rate and perfect capital mobility, expansionary fiscal policy is highly effective because resulting capital inflows compel the central bank to buy foreign reserves and expand the domestic money supply.",
        statement2:
          "According to Relative Purchasing Power Parity, if domestic inflation is $9\\%$ and foreign inflation is $4\\%$, the domestic currency will appreciate by approximately $5\\%$ in nominal terms.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct: defending the peg against appreciation forces monetary accommodation (shifting LM right to restore $r = r^*$). Statement II is incorrect: under Relative PPP, $\\Delta E / E \\approx \\pi - \\pi^* = 9\\% - 4\\% = +5\\%$, meaning the higher-inflation domestic currency **depreciates** by about $5\\%$.",
      },
    ],
  },
  {
    id: "sterilised-intervention-central-bank",
    unitId: "macroeconomics",
    order: 13,
    syllabusCode: "2.13",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.1,
    pyqCount: 2,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 1,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Sterilised Intervention & Central Bank Balance Sheet",
    subtitle:
      "Central Bank Assets ($NFA + NDA$) vs Monetary Base ($H = C + R$), unsterilised vs sterilised FX intervention, Offset Coefficient, and limits of sterilisation in emerging economies.",
    estimatedMinutes: 15,
    tags: [
      "Sterilised Intervention",
      "Central Bank Balance Sheet",
      "NFA",
      "NDA",
      "Offset Coefficient",
      "Market Stabilization Scheme",
      "Monetary Base",
    ],
    sections: [],
    quiz: [
      {
        id: "t213-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Initially a central bank holds Net Foreign Assets $NFA = 1,200$ and Net Domestic Assets $NDA = 800$ (so $H = 2,000$). The bank buys foreign reserves worth $300$ and sterilises two-thirds of this purchase by selling domestic bonds via OMO. What are the new values of $NFA$, $NDA$, and $H$?",
        options: [
          "$NFA = 1,500$, $NDA = 600$, $H = 2,100$",
          "$NFA = 1,500$, $NDA = 800$, $H = 2,300$",
          "$NFA = 1,500$, $NDA = 500$, $H = 2,000$",
          "$NFA = 900$, $NDA = 1,000$, $H = 1,900$",
        ],
        correctIndex: 0,
        explanation:
          "Buying foreign reserves raises $NFA$ to $1,200 + 300 = 1,500$. Sterilising two-thirds ($2/3 \\times 300 = 200$) via OMO bond sales lowers $NDA$ to $800 - 200 = 600$. Thus $H = NFA + NDA = 1,500 + 600 = 2,100$ (only the unsterilised $100$ enters the monetary base).",
      },
      {
        id: "t213-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In a fixed exchange rate economy with **perfect capital mobility**, what is the value of the Kouri-Porter capital-flow Offset Coefficient $\\omega = -\\frac{\\Delta NFA}{\\Delta NDA}$ when the central bank attempts to expand domestic credit?",
        options: ["$0$", "$0.5$", "$1.0$", "$\\infty$"],
        correctIndex: 2,
        explanation:
          "Under perfect capital mobility and a fixed peg, every unit of domestic credit expansion ($\\Delta NDA > 0$) lowers domestic interest rates below $r^*$, causing an equal capital outflow and reserve loss ($\\Delta NFA = -\\Delta NDA$) until $H$ and $r$ return to initial levels. Hence $\\omega = 1.0$ ($100\\%$ offset).",
      },
      {
        id: "t213-q3",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2023",
        prompt: "Evaluate the limits of sterilised FX intervention in emerging economies:",
        assertion:
          "Prolonged sterilisation of large capital inflows exposes an emerging-market central bank to quasi-fiscal losses and Calvo's 'perils of sterilisation'.",
        reason:
          "Issuing high-yielding domestic bonds to buy low-yielding foreign reserves creates a negative interest spread, while keeping domestic interest rates elevated attracts further speculative carry-trade inflows.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Sterilisation pays higher domestic rates $i_{\\text{dom}}$ while earning lower foreign treasury yields $i^*$ (quasi-fiscal cost) and prevents $i_{\\text{dom}}$ from falling, which sustains the interest differential pulling more hot money inward.",
      },
      {
        id: "t213-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the following two statements on sterilisation instruments and channels:",
        statement1:
          "India's Market Stabilization Scheme (MSS, 2004) allows the RBI to issue special government securities to absorb excess liquidity from FX inflows while impounding the proceeds so the government cannot spend them.",
        statement2:
          "When domestic and foreign bonds are perfect substitutes, sterilised FX intervention still strongly changes the equilibrium exchange rate through the Portfolio Balance channel.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct: MSS bonds sterilise capital inflows without adding to budgetary fiscal spending. Statement II is incorrect: the Portfolio Balance channel operates **only** when domestic and foreign bonds are *imperfect* substitutes; under perfect substitutability, changing bond supplies has zero portfolio effect.",
      },
      {
        id: "t213-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "When a central bank defends its currency against depreciation via **unsterilised** sales of foreign exchange reserves, what is the immediate macroeconomic effect?",
        options: [
          "$NFA$ rises, $H$ increases, and the LM curve shifts rightward",
          "$NFA$ falls, $H$ contracts, the LM curve shifts leftward, and domestic interest rates rise",
          "$NDA$ automatically rises to hold $H$ constant",
          "The money multiplier increases proportionally to offset the reserve loss",
        ],
        correctIndex: 1,
        explanation:
          "Selling foreign currency removes domestic high-powered money from circulation ($\\Delta NFA < 0 \\implies \\Delta H < 0$). Without an offsetting rise in $NDA$, $M$ shrinks, shifting LM leftward and pushing domestic interest rates upward.",
      },
    ],
  },
  {
    id: "economic-growth-harrod-domar-solow",
    unitId: "macroeconomics",
    order: 14,
    syllabusCode: "2.14",
    syllabusOrigin: "official",
    expectedMarks: 5.7,
    pyqCount: 10,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 3,
      "2023-s2": 2,
      "2024": 1,
      "2025": 2,
      "2026-s1": 1,
      "2026-s2": 0,
    },
    title: "Economic Growth: Harrod-Domar & Solow Models",
    subtitle:
      "Harrod-Domar actual, warranted & natural growth rates and Knife-Edge instability; Solow-Swan Neoclassical steady state, Golden Rule of capital accumulation, Convergence, Solow Residual & Endogenous Growth (AK/Romer).",
    estimatedMinutes: 24,
    tags: [
      "Harrod-Domar",
      "Knife-Edge",
      "Solow-Swan",
      "Steady State",
      "Golden Rule",
      "Solow Residual",
      "Convergence",
      "Endogenous Growth",
    ],
    sections: [],
    quiz: [
      {
        id: "t214-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "In the Harrod-Domar model, if the saving rate is $s = 20\\%$ and the desired capital-output ratio is $C_r = 4$, what is the Warranted Growth Rate $G_w$, and what happens if actual growth $G_a$ reaches $6\\%$?",
        options: [
          "$G_w = 5\\%$; excess capacity develops and $G_a$ spirals downward",
          "$G_w = 5\\%$; capital shortage ($C < C_r$) induces higher investment, pushing $G_a$ further above $G_w$",
          "$G_w = 8\\%$; the economy returns smoothly to $G_w$",
          "$G_w = 4\\%$; saving rate automatically rises to $24\\%$",
        ],
        correctIndex: 1,
        explanation:
          "The warranted rate is $G_w = s / C_r = 0.20 / 4 = 0.05 = 5\\%$. Since $G_a = 6\\% > G_w$, actual incremental capital $C = s/G_a = 3.33 < C_r = 4$, creating capital shortages that induce firms to invest more and trigger upward knife-edge instability.",
      },
      {
        id: "t214-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Consider a Solow economy with Cobb-Douglas production $y = k^{0.5}$, population growth $n = 0.02$, depreciation $\\delta = 0.05$, and labor-augmenting technology growth $g = 0.03$. At the **Golden Rule** steady state, what are $k^*_{\\text{gold}}$, $c^*_{\\text{gold}}$, and $s_{\\text{gold}}$?",
        options: [
          "$k^*_{\\text{gold}} = 16$, $c^*_{\\text{gold}} = 2.4$, $s_{\\text{gold}} = 0.40$",
          "$k^*_{\\text{gold}} = 25$, $c^*_{\\text{gold}} = 5.0$, $s_{\\text{gold}} = 0.50$",
          "$k^*_{\\text{gold}} = 25$, $c^*_{\\text{gold}} = 2.5$, $s_{\\text{gold}} = 0.50$",
          "$k^*_{\\text{gold}} = 100$, $c^*_{\\text{gold}} = 5.0$, $s_{\\text{gold}} = 0.25$",
        ],
        correctIndex: 2,
        explanation:
          "The Golden Rule requires $f'(k) = n + \\delta + g = 0.02 + 0.05 + 0.03 = 0.10$. Setting $0.5 k^{-0.5} = 0.10$ gives $k^{0.5} = 5 \\implies k^*_{\\text{gold}} = 25$ and $y^*_{\\text{gold}} = 5$. Consumption is $c^*_{\\text{gold}} = y^* - (n + \\delta + g)k^* = 5 - 0.10(25) = 2.5$, and $s_{\\text{gold}} = \\alpha = 0.50$.",
      },
      {
        id: "t214-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Using Solow Growth Accounting, if aggregate GDP grows at $7\\%$, capital stock grows at $6\\%$, labor grows at $2\\%$, and capital's share in national income is $\\alpha = 0.4$, what is the Solow Residual (TFP growth rate)?",
        options: ["$3.4\\%$", "$3.6\\%$", "$4.2\\%$", "$2.8\\%$"],
        correctIndex: 0,
        explanation:
          "From $\\frac{\\dot{Y}}{Y} = \\frac{\\dot{A}}{A} + \\alpha \\frac{\\dot{K}}{K} + (1 - \\alpha)\\frac{\\dot{L}}{L}$, we get $\\frac{\\dot{A}}{A} = 7\\% - 0.4(6\\%) - 0.6(2\\%) = 7\\% - 2.4\\% - 1.2\\% = 3.4\\%$.",
      },
      {
        id: "t214-q4",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2023",
        prompt: "Examine steady-state growth in the Solow-Swan model:",
        assertion:
          "In the Solow-Swan model with exogenous labor-augmenting technical progress $g$, a permanent rise in the saving rate leaves the long-run steady-state growth rate of output per worker unchanged.",
        reason:
          "Because capital experiences diminishing marginal returns, higher saving increases steady-state capital intensity $k^*$ until break-even investment $(n + \\delta + g)k^*$ matches $s f(k^*)$, returning per-worker growth to $g$.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Raising $s$ produces a **level effect** (higher $k^*$ and $y^*$) and temporary transitional growth, but diminishing returns prevent permanent growth acceleration—unlike the $AK$ endogenous growth model.",
      },
      {
        id: "t214-q5",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the validity of these two growth-theory statements:",
        statement1:
          "If a Solow economy with Cobb-Douglas production $y = k^\\alpha$ maintains a saving rate $s > \\alpha$, it is dynamically inefficient ($k^* > k^*_{\\text{gold}}$) and can permanently raise consumption by saving less.",
        statement2:
          "In the $AK$ endogenous growth model ($Y = AK$), a higher saving rate permanently increases the long-run growth rate $g = sA - \\delta$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are correct: in Cobb-Douglas Solow, $s > \\alpha = s_{\\text{gold}}$ implies over-saving ($MP_K - \\delta < n + g$), which is dynamically inefficient; and in the $AK$ model, constant marginal product of broad capital $A$ makes long-run growth $sA - \\delta$ directly responsive to $s$.",
      },
    ],
  },
  {
    id: "economic-development-inequality-sdgs",
    unitId: "macroeconomics",
    order: 15,
    syllabusCode: "2.15",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 2,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Economic Development, Inequality & SDGs",
    subtitle:
      "Theories of development (Lewis Dual Sector, Rostow Stages, Big Push, Balanced vs Unbalanced Growth, Nurkse Vicious Circle, Myrdal, Sen Capabilities), Lorenz Curve, Gini Coefficient, Kuznets Curve & 17 SDGs.",
    estimatedMinutes: 20,
    tags: [
      "Lewis Model",
      "Rostow",
      "Big Push",
      "Balanced vs Unbalanced",
      "Sen Capabilities",
      "HDI",
      "Lorenz Curve",
      "Gini Coefficient",
      "SDGs",
    ],
    sections: [],
    quiz: [
      {
        id: "t215-q1",
        questionType: "match-following",
        yearTag: "PYQ Concept 2022",
        prompt: "Match List-I (Development Theory / Concept) with List-II (Primary Economist):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Big Push & Indivisibilities" },
            { key: "B", text: "Unbalanced Growth & Forward/Backward Linkages" },
            { key: "C", text: "Circular Cumulative Causation (Backwash & Spread)" },
            { key: "D", text: "Expected Urban Wage Migration Equilibrium" },
          ],
          rightItems: [
            { key: "I", text: "Gunnar Myrdal" },
            { key: "II", text: "Paul Rosenstein-Rodan" },
            { key: "III", text: "John R. Harris & Michael P. Todaro" },
            { key: "IV", text: "Albert O. Hirschman" },
          ],
        },
        options: [
          "A-II, B-I, C-IV, D-III",
          "A-II, B-IV, C-I, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-III, B-IV, C-I, D-II",
        ],
        correctIndex: 1,
        explanation:
          "Rosenstein-Rodan (1943) authored Big Push (A-II); Hirschman (1958) formulated Unbalanced Growth via linkages (B-IV); Myrdal (1957) analyzed Backwash/Spread effects (C-I); and Harris-Todaro (1970) modeled expected-wage migration (D-III).",
      },
      {
        id: "t215-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Arrange W.W. Rostow's five stages of economic growth in the **correct chronological order** from earliest to latest:\n(I) Drive to Maturity, (II) Take-Off, (III) Traditional Society, (IV) Age of High Mass Consumption, (V) Preconditions for Take-Off",
        options: [
          "(III) $\\to$ (II) $\\to$ (V) $\\to$ (I) $\\to$ (IV)",
          "(V) $\\to$ (III) $\\to$ (II) $\\to$ (I) $\\to$ (IV)",
          "(III) $\\to$ (V) $\\to$ (II) $\\to$ (I) $\\to$ (IV)",
          "(III) $\\to$ (V) $\\to$ (I) $\\to$ (II) $\\to$ (IV)",
        ],
        correctIndex: 2,
        explanation:
          "Rostow's (1960) exact sequence is: (III) Traditional Society $\\to$ (V) Preconditions for Take-Off $\\to$ (II) Take-Off $\\to$ (I) Drive to Maturity $\\to$ (IV) Age of High Mass Consumption.",
      },
      {
        id: "t215-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "If the area bounded between the $45^\\circ$ line of perfect equality and an economy's Lorenz curve is $0.18$, what is the Gini Coefficient of income inequality?",
        options: ["$0.18$", "$0.36$", "$0.64$", "$0.72$"],
        correctIndex: 1,
        explanation:
          "The total area beneath the $45^\\circ$ line in the unit square is $A + B = 0.5$. Thus $G = \\frac{A}{A + B} = \\frac{0.18}{0.50} = 2 \\times 0.18 = 0.36$.",
      },
      {
        id: "t215-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2024",
        prompt: "Read the following two statements on development and inequality measurement:",
        statement1:
          "Since 2010, the UNDP computes the Human Development Index (HDI) as the geometric mean of Health, Education, and Income indices rather than an arithmetic mean so that strength in one dimension cannot fully mask severe deprivation in another.",
        statement2:
          "The Headcount Ratio ($H$) satisfies the Pigou-Dalton Transfer Principle because transferring income from a slightly poorer person to a slightly richer poor person always increases $H$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct (post-2010 geometric mean eliminates perfect substitutability across HDI dimensions). Statement II is incorrect: as Amartya Sen (1976) proved, the Headcount Ratio **violates** the Transfer Principle—a regressive transfer from an ultra-poor person to someone just below the poverty line can push the recipient above the threshold and *lower* $H$!",
      },
      {
        id: "t215-q5",
        questionType: "match-following",
        yearTag: "PYQ Concept 2024",
        prompt: "Match List-I (UN Agenda 2030 SDG Number) with List-II (Official Goal Title):",
        matchList: {
          leftTitle: "List-I (Goal Number)",
          rightTitle: "List-II (SDG Focus)",
          leftItems: [
            { key: "A", text: "SDG 1" },
            { key: "B", text: "SDG 5" },
            { key: "C", text: "SDG 8" },
            { key: "D", text: "SDG 10" },
          ],
          rightItems: [
            { key: "I", text: "Gender Equality" },
            { key: "II", text: "Reduced Inequalities" },
            { key: "III", text: "No Poverty" },
            { key: "IV", text: "Decent Work and Economic Growth" },
          ],
        },
        options: [
          "A-III, B-I, C-II, D-IV",
          "A-III, B-II, C-IV, D-I",
          "A-I, B-III, C-IV, D-II",
          "A-III, B-I, C-IV, D-II",
        ],
        correctIndex: 3,
        explanation:
          "SDG 1 is No Poverty (A-III), SDG 5 is Gender Equality (B-I), SDG 8 is Decent Work and Economic Growth (C-IV), and SDG 10 is Reduced Inequalities (D-II).",
      },
    ],
  },
  {
    id: "history-of-economic-thought",
    unitId: "macroeconomics",
    order: 16,
    syllabusCode: "2.16",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 1,
      "2024": 0,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "History of Economic Thought: Classic Books & Thinkers",
    subtitle:
      "Chronological mastery of Mercantilism, Physiocracy (Quesnay Tableau), Classical Political Economy, Marxian Economics, Marginal Revolution, Keynesianism, New Classical & Nobel Milestones.",
    estimatedMinutes: 22,
    tags: [
      "History of Economic Thought",
      "Classic Books",
      "Physiocracy",
      "Classical Economists",
      "Marginal Revolution",
      "Nobel Laureates",
      "Indian Economic Thought",
    ],
    sections: [],
    quiz: [
      {
        id: "t216-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "Arrange the following landmark books in economics in **correct chronological order** from earliest to latest publication:\n(I) *The General Theory of Employment, Interest and Money* — J.M. Keynes\n(II) *Das Kapital* (Vol. I) — Karl Marx\n(III) *On the Principles of Political Economy and Taxation* — David Ricardo\n(IV) *Foundations of Economic Analysis* — Paul A. Samuelson\n(V) *Principles of Economics* — Alfred Marshall",
        options: [
          "(III) $\\to$ (V) $\\to$ (II) $\\to$ (I) $\\to$ (IV)",
          "(III) $\\to$ (II) $\\to$ (V) $\\to$ (I) $\\to$ (IV)",
          "(II) $\\to$ (III) $\\to$ (V) $\\to$ (I) $\\to$ (IV)",
          "(III) $\\to$ (II) $\\to$ (I) $\\to$ (V) $\\to$ (IV)",
        ],
        correctIndex: 1,
        explanation:
          "The exact publication years are: Ricardo *Principles* (**1817**, III) $\\to$ Marx *Das Kapital* (**1867**, II) $\\to$ Marshall *Principles* (**1890**, V) $\\to$ Keynes *General Theory* (**1936**, I) $\\to$ Samuelson *Foundations* (**1947**, IV).",
      },
      {
        id: "t216-q2",
        questionType: "match-following",
        yearTag: "PYQ Concept 2024",
        prompt: "Match List-I (Classic Book) with List-II (Author):",
        matchList: {
          leftTitle: "List-I (Classic Work)",
          rightTitle: "List-II (Author)",
          leftItems: [
            { key: "A", text: "*The Economics of Welfare* (1920)" },
            { key: "B", text: "*Risk, Uncertainty, and Profit* (1921)" },
            { key: "C", text: "*Production of Commodities by Means of Commodities* (1960)" },
            { key: "D", text: "*The Theory of the Leisure Class* (1899)" },
          ],
          rightItems: [
            { key: "I", text: "Piero Sraffa" },
            { key: "II", text: "A.C. Pigou" },
            { key: "III", text: "Thorstein Veblen" },
            { key: "IV", text: "Frank H. Knight" },
          ],
        },
        options: [
          "A-II, B-IV, C-I, D-III",
          "A-II, B-I, C-IV, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-II, B-IV, C-III, D-I",
        ],
        correctIndex: 0,
        explanation:
          "A.C. Pigou authored *The Economics of Welfare* (A-II); Frank Knight authored *Risk, Uncertainty, and Profit* (B-IV); Piero Sraffa wrote *Production of Commodities by Means of Commodities* (C-I); and Thorstein Veblen wrote *The Theory of the Leisure Class* (D-III).",
      },
      {
        id: "t216-q3",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023",
        prompt: "Match List-I (Indian Economic Thinker) with List-II (Major Contribution / Work):",
        matchList: {
          leftTitle: "List-I (Thinker)",
          rightTitle: "List-II (Contribution)",
          leftItems: [
            { key: "A", text: "Dadabhai Naoroji" },
            { key: "B", text: "C.N. Vakil & P.R. Brahmananda" },
            { key: "C", text: "V.K.R.V. Rao" },
            { key: "D", text: "D.R. Gadgil" },
          ],
          rightItems: [
            { key: "I", text: "Critique showing Keynesian multiplier raises prices rather than output in supply-constrained LDCs" },
            { key: "II", text: "*Poverty and Un-British Rule in India* and the Drain of Wealth Theory" },
            { key: "III", text: "Formula for allocating Central Plan Assistance across Indian States" },
            { key: "IV", text: "Wage Goods Model of planning (*Planning for an Expanding Economy*)" },
          ],
        },
        options: [
          "A-II, B-I, C-IV, D-III",
          "A-I, B-IV, C-II, D-III",
          "A-II, B-IV, C-I, D-III",
          "A-II, B-IV, C-III, D-I",
        ],
        correctIndex: 2,
        explanation:
          "Naoroji pioneered the Drain Theory (A-II); Vakil & Brahmananda proposed the Wage Goods alternative to Mahalanobis (B-IV); V.K.R.V. Rao analyzed why the Keynesian multiplier falters in underdeveloped economies (C-I); and D.R. Gadgil designed the Central Plan Assistance formula (D-III).",
      },
      {
        id: "t216-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2025",
        prompt: "Evaluate the following two statements on the history of economic thought:",
        statement1:
          "The Marginal Revolution of 1871—independently pioneered by William Stanley Jevons, Carl Menger, and Léon Walras—resolved Adam Smith's Diamond-Water Paradox by grounding value in marginal utility rather than total utility.",
        statement2:
          "In François Quesnay's *Tableau Économique* (1758), manufacturing and commerce rather than agriculture were identified as the sole productive sectors generating a net surplus (*produit net*).",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct: the 1871–74 marginalist revolution explained that market value depends on marginal utility at existing scarcity rather than total usefulness. Statement II is incorrect: Quesnay and the French Physiocrats argued that **agriculture alone** creates a *produit net*, calling artisans and merchants 'sterile' classes.",
      },
      {
        id: "t216-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "The inaugural Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel (awarded in **1969**) honored which pair of economists for developing and applying dynamic models to the analysis of economic processes?",
        options: [
          "Paul A. Samuelson and Simon Kuznets",
          "John R. Hicks and Kenneth J. Arrow",
          "Milton Friedman and Wassily Leontief",
          "Ragnar Frisch and Jan Tinbergen",
        ],
        correctIndex: 3,
        explanation:
          "The very first Economics Nobel Memorial Prize in 1969 was awarded jointly to **Ragnar Frisch** (who coined the terms *microeconomics* and *macroeconomics*) and **Jan Tinbergen** for pioneering dynamic econometric modeling.",
      },
    ],
  },
];
