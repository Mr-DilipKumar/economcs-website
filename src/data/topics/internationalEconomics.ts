import type { Topic } from "@/types/syllabus";

export const INTERNATIONAL_ECONOMICS_TOPICS: Topic[] = [
  {
    id: "trade-theories-ricardo-ho",
    unitId: "international-economics",
    order: 1,
    syllabusCode: "7.1",
    syllabusOrigin: "official",
    expectedMarks: 8,
    pyqCount: 14,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 4,
      "2023-s1": 1,
      "2023-s2": 2,
      "2024": 0,
      "2025": 4,
      "2026-s1": 2,
      "2026-s2": 1,
    },
    title: "International Trade Theories: Classical to New Trade",
    subtitle:
      "Mercantilism, Adam Smith Absolute Advantage (Vent for Surplus), Ricardo Comparative Advantage & Dornbusch-Fischer-Samuelson Continuum, Heckscher-Ohlin (H-O, FPE, Stolper-Samuelson, Rybczynski), Leontief Paradox & New Trade Theories (Krugman, Linder, Vernon).",
    estimatedMinutes: 28,
    tags: [
      "Mercantilism",
      "Absolute Advantage",
      "Comparative Advantage",
      "Dornbusch-Fischer-Samuelson",
      "Heckscher-Ohlin",
      "Stolper-Samuelson",
      "Rybczynski",
      "Leontief Paradox",
      "New Trade Theory",
      "Product Life Cycle",
    ],
    sections: [],
    quiz: [
      {
        id: "t71-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Country A requires $3$ labor hours per unit of Steel and $6$ for Textiles, whereas Country B requires $8$ labor hours per unit of Steel and $12$ for Textiles. According to **Ricardo's Comparative Advantage**, which trade pattern and Terms-of-Trade range ($P_{\\text{Steel}} / P_{\\text{Textiles}}$) is mutually beneficial?",
        options: [
          "Country A exports Steel, Country B exports Textiles, with $0.50 < P_S/P_T < 0.67$",
          "Country A exports Textiles, Country B exports Steel, with $0.50 < P_S/P_T < 0.67$",
          "Country A exports both goods because it has absolute advantage in both",
          "Country A exports Steel, Country B exports Textiles, with $1.50 < P_S/P_T < 2.00$",
        ],
        correctIndex: 0,
        explanation:
          "Opportunity cost of $1$ unit of Steel in A is $3/6 = 0.50$ Textiles; in B it is $8/12 = 2/3 \\approx 0.67$ Textiles. Since $0.50 < 0.67$, A has comparative advantage in Steel and B in Textiles, with mutually beneficial TOT strictly between $0.50$ and $0.67$.",
      },
      {
        id: "t71-q2",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the two statements on the Heckscher-Ohlin-Samuelson (HOS) model:",
        statement1:
          "Under the Stolper-Samuelson Theorem, when a capital-abundant country imposes a protective tariff on its labor-intensive importable good, the real wage ($w/P$) rises while the real return to capital ($r/P$) falls.",
        statement2:
          "Under the Rybczynski Theorem at constant commodity prices, an exogenous expansion in a country's labor force leads to a less-than-proportional expansion in both sectors.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct: the tariff raises the domestic relative price of the labor-intensive good, increasing the real return of the scarce factor (labor) via Stolper-Samuelson. Statement II is incorrect: Rybczynski predicts a **more-than-proportional** increase in the labor-intensive good and an **absolute contraction** in the capital-intensive good.",
      },
      {
        id: "t71-q3",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023-s2",
        prompt: "Match List-I (International Trade Theory) with List-II (Propounder):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Overlapping Demand Hypothesis" },
            { key: "B", text: "Product Life Cycle Theory (1966)" },
            { key: "C", text: "Technological Gap / Imitation Lag" },
            { key: "D", text: "Heterogeneous-Firms Trade Selection" },
          ],
          rightItems: [
            { key: "I", text: "Marc Melitz" },
            { key: "II", text: "Staffan Burenstam Linder" },
            { key: "III", text: "Michael Posner" },
            { key: "IV", text: "Raymond Vernon" },
          ],
        },
        options: [
          "A-II, B-IV, C-III, D-I",
          "A-IV, B-II, C-III, D-I",
          "A-II, B-III, C-IV, D-I",
          "A-I, B-IV, C-II, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Linder (1961) proposed Overlapping Demand; Raymond Vernon (1966) formulated the Product Life Cycle; Michael Posner (1961) introduced the Technological Gap; Marc Melitz (2003) modeled heterogeneous-firm selection into exporting.",
      },
      {
        id: "t71-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Examine the Assertion and Reason regarding the Leontief Paradox and Factor Price Equalization:",
        assertion:
          "Factor Intensity Reversal (FIR) invalidates both the Heckscher-Ohlin prediction and the Factor Price Equalization (FPE) theorem.",
        reason:
          "When Factor Intensity Reversal occurs, the same good is capital-intensive in the capital-abundant country and labor-intensive in the labor-abundant country, breaking the monotonic one-to-one mapping between commodity prices and factor prices.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Under FIR (e.g., differing elasticities of substitution across sectors), a commodity cannot be uniquely labeled 'capital-intensive' globally, so FPE fails (identical $P_X/P_Y$ supports different $w/r$ ratios) and H-O predictions become ambiguous.",
      },
      {
        id: "t71-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026-s1",
        prompt:
          "In the **Specific Factors (Ricardo-Viner) Model**, if the relative price of the manufacturing export ($X$, using specific capital $K_X$ and mobile labor $L$) rises relative to agriculture ($Y$, using specific land $T_Y$ and $L$), which factor experiences an **ambiguous** change in real income?",
        options: [
          "Specific capital ($K_X$)",
          "Specific land ($T_Y$)",
          "Mobile labor ($L$)",
          "Both $K_X$ and $T_Y$",
        ],
        correctIndex: 2,
        explanation:
          "The return to specific capital $K_X$ rises more than $P_X$ (unambiguous real gain), the return to specific land $T_Y$ falls (unambiguous real loss), while nominal wage $w$ rises by less than $P_X$ ($0 < \\hat{w} < \\hat{P}_X$), making mobile labor's real welfare dependent on consumption weights.",
      },
    ],
  },
  {
    id: "intra-industry-trade-grubel-lloyd",
    unitId: "international-economics",
    order: 2,
    syllabusCode: "7.2",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.1,
    pyqCount: 2,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 2,
    },
    title: "Intra-Industry Trade & the Grubel-Lloyd Index",
    subtitle:
      "Inter-industry vs Intra-industry two-way trade in similar differentiated goods, Horizontal vs Vertical product differentiation, Exact Grubel-Lloyd Index formula ($GL_i \\in [0, 1]$) & worked numerical examples.",
    estimatedMinutes: 14,
    tags: [
      "Intra-Industry Trade",
      "Grubel-Lloyd Index",
      "Horizontal IIT",
      "Vertical IIT",
      "Economies of Scale",
      "Product Differentiation",
    ],
    sections: [],
    quiz: [
      {
        id: "t72-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026-s2",
        prompt:
          "If Country A exports $\\$150\\text{ million}$ and imports $\\$90\\text{ million}$ worth of auto components (a single product category), what is the **Grubel-Lloyd (GL) Index** for this sector?",
        options: ["$0.75$", "$0.60$", "$0.25$", "$0.80$"],
        correctIndex: 0,
        explanation:
          "Using $GL_i = 1 - \\frac{|X_i - M_i|}{X_i + M_i} = 1 - \\frac{|150 - 90|}{150 + 90} = 1 - \\frac{60}{240} = 1 - 0.25 = 0.75$ (or $\\frac{2 \\min(150, 90)}{240} = \\frac{180}{240} = 0.75$).",
      },
      {
        id: "t72-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "When an industry engages in **strictly one-way (pure inter-industry)** trade—either $X_i > 0, M_i = 0$ or $X_i = 0, M_i > 0$—the Grubel-Lloyd Index equals:",
        options: ["$1$", "$0$", "$0.5$", "$-1$"],
        correctIndex: 1,
        explanation:
          "When either $X_i = 0$ or $M_i = 0$, $|X_i - M_i| = X_i + M_i$, so $GL_i = 1 - 1 = 0$ (zero intra-industry overlap). When $X_i = M_i > 0$, $GL_i = 1$.",
      },
      {
        id: "t72-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the Assertion and Reason regarding measurement of Intra-Industry Trade:",
        assertion:
          "Measuring the Grubel-Lloyd Index at a highly aggregated 2-digit HS classification yields a higher GL value than measuring it at a disaggregated 6-digit HS classification.",
        reason:
          "Broader industry categories group distinct commodities together, creating categorical aggregation bias that counts heterogeneous inter-industry trade as matched intra-industry trade.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Categorical aggregation bias inflates measured IIT when diverse products (having opposite net trade signs at fine disaggregation) are pooled into one broad category.",
      },
      {
        id: "t72-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Assess the following statements on Horizontal vs. Vertical Intra-Industry Trade:",
        statement1:
          "Horizontal Intra-Industry Trade involves two-way exchange of varieties of similar quality and price, driven primarily by economies of scale and consumer love of variety.",
        statement2:
          "Vertical Intra-Industry Trade involves exchange across distinct quality tiers or fragmented production stages and can arise from Heckscher-Ohlin factor-endowment differences.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are accurate: Horizontal IIT reflects brand/attribute variety at comparable unit values ($0.85 \\le UV_X/UV_M \\le 1.15$), while Vertical IIT reflects quality ladders and Global Value Chain fragmentation.",
      },
      {
        id: "t72-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "According to the **Smooth Adjustment Hypothesis**, why is trade expansion dominated by **intra-industry trade** less disruptive to domestic labor markets than inter-industry trade expansion?",
        options: [
          "Because workers reallocate across similar firms within the same industry rather than moving across unrelated sectors",
          "Because intra-industry trade requires zero capital inputs",
          "Because intra-industry trade eliminates all exchange-rate fluctuations",
          "Because the Grubel-Lloyd Index exceeds unity whenever wages are sticky",
        ],
        correctIndex: 0,
        explanation:
          "Under IIT expansion, both exporting and importing firms belong to the same sector requiring comparable skills, lowering factor-reallocation friction and structural unemployment.",
      },
    ],
  },
  {
    id: "haberler-opportunity-cost-offer-curves",
    unitId: "international-economics",
    order: 3,
    syllabusCode: "7.3",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 2,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Haberler's Opportunity Cost, Mill's Reciprocal Demand & Offer Curves",
    subtitle:
      "Haberler (1936) PPF reformulation (constant, increasing & decreasing opportunity cost), J.S. Mill's Reciprocal Demand determining exact Equilibrium Terms of Trade, Marshall-Edgeworth Offer Curves, Trade Elasticity & Bhagwati's Immiserizing Growth.",
    estimatedMinutes: 18,
    tags: [
      "Haberler",
      "Opportunity Cost",
      "Reciprocal Demand",
      "J.S. Mill",
      "Offer Curves",
      "Marshall-Edgeworth",
      "Prebisch-Singer",
      "Immiserizing Growth",
    ],
    sections: [],
    quiz: [
      {
        id: "t73-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "Who replaced Ricardo's restrictive Labor Theory of Value with the **Opportunity Cost** formulation using Production Possibility Frontiers (PPFs)?",
        options: [
          "Gottfried Haberler",
          "John Stuart Mill",
          "Wassily Leontief",
          "Bertil Ohlin",
        ],
        correctIndex: 0,
        explanation:
          "Gottfried Haberler (1936) reformulated comparative advantage in terms of opportunity costs (MRT along the PPF), allowing multi-factor production under constant, increasing, or decreasing costs.",
      },
      {
        id: "t73-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "According to **J.S. Mill's Theory of Reciprocal Demand**, when a **very small country** trades freely with a **very large country**, how are the gains from trade distributed?",
        options: [
          "The small country captures virtually all of the gains from trade because equilibrium TOT settles near the large country's autarky price ratio",
          "The large country captures virtually all of the gains from trade due to market power",
          "Gains are divided strictly 50-50 regardless of country size",
          "Neither country gains unless opportunity costs are decreasing",
        ],
        correctIndex: 0,
        explanation:
          "Because the small country's supply cannot materially alter prices inside the large country, world TOT settles close to the large country's autarky relative price—maximizing the TOT improvement and trade gains for the small country.",
      },
      {
        id: "t73-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the Assertion and Reason regarding Offer Curves:",
        assertion:
          "In the backward-bending segment of a country's Offer Curve, its price elasticity of import demand is strictly less than unity ($|\\varepsilon_M| < 1$).",
        reason:
          "When import demand is inelastic, an improvement in the Terms of Trade induces the country to supply a smaller quantity of exports in exchange for a larger quantity of imports.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "At the vertical tangent ($dX = 0$), $|\\varepsilon_M| = 1$. Beyond it ($dX < 0$ as imports $Y$ rise), the curve bends backward because $|\\varepsilon_M| < 1$ (negative export supply elasticity $\\varepsilon_{SX} < 0$).",
      },
      {
        id: "t73-q4",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "If a developing country's export price index falls from $100$ to $90$, import price index remains at $100$, and export volume index rises from $100$ to $125$, what happens to its **Income Terms of Trade**?",
        options: [
          "It rises from $100$ to $112.5$",
          "It falls from $100$ to $90$",
          "It rises from $100$ to $125$",
          "It remains unchanged at $100$",
        ],
        correctIndex: 0,
        explanation:
          "Net Barter TOT falls to $90/100 = 0.90$, but Income Terms of Trade (G.S. Dorrance) is $I = (P_X/P_M) \\cdot Q_X = (90/100) \\times 125 = 112.5$, meaning export-based import capacity actually increased.",
      },
      {
        id: "t73-q5",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements about **Bhagwati's Immiserizing Growth**:",
        statement1:
          "Immiserizing growth can occur even in a small price-taking country whose export expansion leaves world prices unchanged.",
        statement2:
          "Export-biased growth combined with highly price-inelastic foreign demand can deteriorate a large country's Terms of Trade enough to reduce its post-growth welfare.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 3,
        explanation:
          "Statement I is false: a small country faces constant world prices ($\\Delta TOT = 0$), so growth strictly raises its real income. Statement II accurately states Bhagwati's large-country Immiserizing Growth theorem.",
      },
    ],
  },
  {
    id: "bop-exchange-rates-wto-imf",
    unitId: "international-economics",
    order: 4,
    syllabusCode: "7.4",
    syllabusOrigin: "official",
    expectedMarks: 5.1,
    pyqCount: 9,
    yearWiseCounts: {
      "2022": 2,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 4,
      "2025": 1,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Trade Policy, Tariffs, Quotas, Economic Integration & WTO",
    subtitle:
      "Tariff Welfare Analysis (Small vs Large Country), Optimum Tariff ($1/(E_f-1)$), Effective Rate of Protection (Corden), Metzler & Lerner Paradoxes, Quotas vs Tariffs, Viner's Trade Creation vs Diversion (Customs Union), Balassa Stages & WTO Architecture.",
    estimatedMinutes: 24,
    tags: [
      "Tariffs",
      "Optimum Tariff",
      "Effective Rate of Protection",
      "Metzler Paradox",
      "Lerner Symmetry",
      "Quotas",
      "Customs Union",
      "Viner",
      "WTO",
      "Amber Box",
    ],
    sections: [],
    quiz: [
      {
        id: "t74-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "If the elasticity of the foreign offer curve (foreign demand elasticity for Home's exports) is $E_f = 3.5$ (equivalently foreign export supply elasticity $\\varepsilon_{SX}^* = 2.5$), what is the **Optimum Tariff** rate $t^*$ for this large importing country?",
        options: ["$40\\%$", "$28.6\\%$", "$50\\%$", "$33.3\\%$"],
        correctIndex: 0,
        explanation:
          "Using $t^* = \\frac{1}{E_f - 1} = \\frac{1}{3.5 - 1} = \\frac{1}{2.5} = 0.40 = 40\\%$ (which matches $\\frac{1}{\\varepsilon_{SX}^*} = \\frac{1}{2.5} = 40\\%$).",
      },
      {
        id: "t74-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "An imported cotton fabric accounts for $50\\%$ ($a_i = 0.5$) of a shirt's free-trade price. If the nominal tariff on shirts is $25\\%$ ($t_f = 0.25$) and the nominal tariff on imported cotton fabric is $10\\%$ ($t_i = 0.10$), what is the **Effective Rate of Protection (ERP)** for shirt tailoring?",
        options: ["$40\\%$", "$25\\%$", "$15\\%$", "$30\\%$"],
        correctIndex: 0,
        explanation:
          "By Corden's formula, $ERP = \\frac{t_f - a_i t_i}{1 - a_i} = \\frac{0.25 - 0.5(0.10)}{1 - 0.5} = \\frac{0.20}{0.5} = 0.40 = 40\\%$ (tariff escalation makes $ERP > t_f$).",
      },
      {
        id: "t74-q3",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the two statements regarding import tariffs and import quotas:",
        statement1:
          "Under the Metzler Paradox, a large country's import tariff can lower the domestic relative price of the importable good below its free-trade level if the foreign offer curve is sufficiently inelastic.",
        statement2:
          "According to Bhagwati (1965), when the domestic import-competing sector is a monopoly, an import quota and a tariff permitting the same import volume always produce identical domestic prices and welfare.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I correctly states the Metzler Paradox. Statement II is false: under domestic monopoly, a quota eliminates potential import competition above the quota cap, allowing the monopolist to charge a strictly higher price and cause higher deadweight loss than an equivalent tariff.",
      },
      {
        id: "t74-q4",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Arrange **Bela Balassa's** progressive stages of regional economic integration from shallowest to deepest:\n(1) Common Market\n(2) Customs Union\n(3) Free Trade Area\n(4) Economic Union",
        options: [
          "(3), (2), (1), (4)",
          "(2), (3), (1), (4)",
          "(3), (1), (2), (4)",
          "(1), (3), (2), (4)",
        ],
        correctIndex: 0,
        explanation:
          "Integration progresses from Free Trade Area (zero internal tariffs) $\\to$ Customs Union (adds Common External Tariff) $\\to$ Common Market (adds free labor & capital mobility) $\\to$ Economic Union (adds harmonized monetary/fiscal policies).",
      },
      {
        id: "t74-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026-s2",
        prompt:
          "Under the **WTO Agreement on Agriculture**, which subsidy category covers trade-distorting domestic support such as Minimum Support Prices (MSP) and input subsidies subject to reduction commitments?",
        options: ["Green Box", "Blue Box", "Amber Box", "Red Box"],
        correctIndex: 2,
        explanation:
          "Amber Box covers trade-distorting domestic support measured by Aggregate Measurement of Support (AMS). Blue Box covers production-limiting support; Green Box covers minimally/non-distorting support like R&D and disaster relief.",
      },
    ],
  },
  {
    id: "transfer-pricing-mncs",
    unitId: "international-economics",
    order: 5,
    syllabusCode: "7.5",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 0.6,
    pyqCount: 1,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Transfer Pricing & Intra-Firm Multinational Trade",
    subtitle:
      "Definition of Transfer Pricing in MNC vertical supply chains, Profit Shifting via corporate tax differentials, Tariffs vs Corporate Tax trade-off, OECD Arm's-Length Principle & BEPS counter-measures.",
    estimatedMinutes: 12,
    tags: [
      "Transfer Pricing",
      "MNCs",
      "Profit Shifting",
      "Arm's-Length Principle",
      "OECD BEPS",
      "Global Minimum Tax",
    ],
    sections: [],
    quiz: [
      {
        id: "t75-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "In international economics, **Transfer Pricing** specifically refers to:",
        options: [
          "The internal price charged between affiliated subsidiaries of the same Multinational Corporation (MNC) across borders",
          "Selling goods to unrelated foreign consumers below marginal cost to drive out local competitors",
          "The difference between spot and forward exchange rates in interbank trading",
          "A World Bank concessional lending rate applied to low-income developing countries",
        ],
        correctIndex: 0,
        explanation:
          "Transfer pricing is the accounting price set on cross-border intra-firm transactions between parent/subsidiary units of an MNC, often influenced by tax and tariff differentials.",
      },
      {
        id: "t75-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Suppose an MNC manufactures components in Country 1 ($t_1 = 10\\%$) and assembles/sells in Country 2 ($t_2 = 30\\%$) with **zero import tariffs** ($\\tau = 0$). To maximize global after-tax profit, the MNC has an incentive to:",
        options: [
          "Over-invoice (set $p_T$ artificially high) to shift taxable profit from Country 2 to Country 1",
          "Under-invoice (set $p_T$ artificially low) to shift taxable profit into Country 2",
          "Set $p_T = 0$ regardless of production costs",
          "Leave $p_T$ arbitrary because tax rates do not affect consolidated profit",
        ],
        correctIndex: 0,
        explanation:
          "Since $\\partial \\Pi_{\\text{net}}/\\partial p_T = (t_2 - t_1)Q = (0.30 - 0.10)Q > 0$, raising $p_T$ increases tax-deductible costs in high-tax Country 2 and books profits in low-tax Country 1.",
      },
      {
        id: "t75-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Using the same tax rates ($t_1 = 10\\%, t_2 = 30\\%$), suppose Country 2 imposes an ad-valorem import tariff $\\tau$. Above what approximate tariff rate $\\tau$ does **over-invoicing $p_T$ cease to be profitable**?",
        options: ["$\\tau > 28.6\\%$", "$\\tau > 20.0\\%$", "$\\tau > 10.0\\%$", "$\\tau > 14.3\\%$"],
        correctIndex: 0,
        explanation:
          "Over-invoicing is profitable iff $(t_2 - t_1) > \\tau(1 - t_2) \\implies \\tau < \\frac{0.30 - 0.10}{1 - 0.30} = \\frac{0.20}{0.70} \\approx 28.57\\%$. Above $28.6\\%$, the net tariff cost exceeds the corporate tax saving.",
      },
      {
        id: "t75-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the Assertion and Reason regarding transfer pricing regulation:",
        assertion:
          "Tax authorities enforce the Arm's-Length Principle using benchmarks like the Comparable Uncontrolled Price (CUP) method to audit cross-border intra-firm transactions.",
        reason:
          "The Arm's-Length Principle requires related MNC subsidiaries to price internal transfers as if they were independent firms transacting in competitive open markets.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "OECD Model Tax Convention Article 9 codifies the Arm's-Length Principle precisely to prevent artificial base erosion by benchmarking intra-firm prices against comparable independent transactions.",
      },
      {
        id: "t75-q5",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider two statements on global anti-profit-shifting policies:",
        statement1:
          "Advance Pricing Agreements (APAs) allow MNCs and tax authorities to agree beforehand on acceptable transfer-pricing methodologies to prevent prolonged double-taxation disputes.",
        statement2:
          "The OECD Pillar Two Global Minimum Corporate Tax ($15\\%$) widens corporate tax differentials across jurisdictions, encouraging greater transfer-price manipulation.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct. Statement II is incorrect: a $15\\%$ global minimum corporate tax compresses tax-rate differentials between tax havens and high-tax economies, *reducing* profit-shifting incentives.",
      },
    ],
  },
  {
    id: "foreign-exchange-markets-instruments",
    unitId: "international-economics",
    order: 6,
    syllabusCode: "7.6",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 1,
      "2024": 1,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Foreign Exchange Markets & Derivative Instruments",
    subtitle:
      "Spot vs Forward FX Markets, Direct vs Indirect Quotes, Forward Premium/Discount & Covered Interest Parity (CIP), Currency Forwards vs Futures vs Options vs Swaps, Hedging vs Speculation vs Arbitrage.",
    estimatedMinutes: 17,
    tags: [
      "Foreign Exchange",
      "Spot vs Forward",
      "Direct Quote",
      "Covered Interest Parity",
      "FX Futures",
      "Currency Options",
      "Swaps",
      "Arbitrage",
    ],
    sections: [],
    quiz: [
      {
        id: "t76-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023-s2",
        prompt:
          "Suppose the annual risk-free interest rate is $8\\%$ in India and $4\\%$ in the USA, and the spot exchange rate is $₹80/\\text{USD}$. Under **linearized Covered Interest Parity (CIP)**, the $1$-year forward rate should be approximately:",
        options: [
          "$₹83.20/\\text{USD}$ (USD at a $4\\%$ forward premium)",
          "$₹76.80/\\text{USD}$ (USD at a $4\\%$ forward discount)",
          "$₹89.60/\\text{USD}$ (USD at a $12\\%$ forward premium)",
          "$₹80.00/\\text{USD}$ (zero forward premium)",
        ],
        correctIndex: 0,
        explanation:
          "By CIP, $\\frac{F - S}{S} \\approx i_d - i_f = 8\\% - 4\\% = +4\\%$. Hence $F \\approx 80 \\times 1.04 = ₹83.20/\\text{USD}$ (higher-interest INR trades at a forward discount, USD at a forward premium).",
      },
      {
        id: "t76-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Which key feature distinguishes **Currency Futures** from **Currency Forwards**?",
        options: [
          "Futures are standardized exchange-traded contracts marked-to-market daily via a clearinghouse, whereas forwards are customized OTC contracts settled at maturity",
          "Futures give the buyer the right without an obligation, whereas forwards are binding",
          "Forwards eliminate counterparty default risk completely via daily margin calls",
          "Futures cannot be used for hedging commercial FX exposure",
        ],
        correctIndex: 0,
        explanation:
          "Both forwards and futures are binding obligations, but futures are standardized on organized exchanges with daily marking-to-market, minimizing counterparty credit risk.",
      },
      {
        id: "t76-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (FX Participant / Concept) with List-II (Description):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Hedger" },
            { key: "B", text: "Triangular Arbitrageur" },
            { key: "C", text: "Speculator" },
            { key: "D", text: "Currency Call Option Buyer" },
          ],
          rightItems: [
            { key: "I", text: "Takes unhedged open position hoping $S_{t+1} \\ne F_t$" },
            { key: "II", text: "Holds right, not obligation, to buy FX at strike rate" },
            { key: "III", text: "Offsets commercial FX exposure using forward contracts" },
            { key: "IV", text: "Locks riskless profit from misaligned cross-rates across 3 currencies" },
          ],
        },
        options: [
          "A-III, B-IV, C-I, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-II, B-IV, C-I, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Hedgers cover commercial FX exposure (III); triangular arbitrageurs exploit misaligned cross-rates risklessly (IV); speculators take open positions (I); call option buyers acquire a non-binding right to buy FX (II).",
      },
      {
        id: "t76-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the two statements on exchange-rate quotations:",
        statement1:
          "In a direct quote ($\\text{INR per USD}$), an increase from $₹82/\\text{USD}$ to $₹85/\\text{USD}$ represents an appreciation of the Indian Rupee.",
        statement2:
          "A currency dealer always quotes a lower Bid price (buying FX) than the Ask price (selling FX), earning the Bid-Ask spread.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 3,
        explanation:
          "Statement I is false: needing more INR ($85$ instead of $82$) to buy $1$ USD means the INR has **depreciated**. Statement II is true: dealers buy low (Bid) and sell high (Ask).",
      },
      {
        id: "t76-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "If Spot USD/INR is $₹80$, $3$-month Forward USD/INR is $₹81$, and spot EUR/USD is $\\$1.10/\\text{EUR}$, what is the no-arbitrage spot **cross-rate** for INR per Euro ($₹/\\text{EUR}$)?",
        options: ["$₹88.00/\\text{EUR}$", "$₹72.73/\\text{EUR}$", "$₹89.10/\\text{EUR}$", "$₹81.10/\\text{EUR}$"],
        correctIndex: 0,
        explanation:
          "By triangular no-arbitrage, $S_{\\text{INR/EUR}} = S_{\\text{INR/USD}} \\times S_{\\text{USD/EUR}} = 80 \\times 1.10 = ₹88.00/\\text{EUR}$.",
      },
    ],
  },
  {
    id: "exchange-rate-dynamics-marshall-lerner-dornbusch",
    unitId: "international-economics",
    order: 7,
    syllabusCode: "7.7",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 4,
    pyqCount: 7,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 2,
      "2024": 2,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 1,
    },
    title:
      "Exchange Rate Dynamics: Marshall-Lerner, J-Curve & Dornbusch Overshooting",
    subtitle:
      "Elasticity vs Alexander Absorption Approach ($Y-A=NX$), Bickerdike-Robinson-Metzler & Marshall-Lerner Condition ($|e_X|+|e_M|>1$), J-Curve Effect, Uncovered Interest Parity & Dornbusch (1976) Exchange-Rate Overshooting Model.",
    estimatedMinutes: 20,
    tags: [
      "Marshall-Lerner",
      "Bickerdike-Robinson-Metzler",
      "J-Curve",
      "Absorption Approach",
      "PPP",
      "UIP",
      "Dornbusch Overshooting",
      "BoP",
    ],
    sections: [],
    quiz: [
      {
        id: "t77-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023-s2",
        prompt:
          "Starting from balanced trade with infinite export and import supply elasticities, if a country's export demand elasticity is $|e_X| = 0.45$ and its import demand elasticity is $|e_M| = 0.40$, a $10\\%$ currency devaluation will:",
        options: [
          "Worsen the trade balance because $|e_X| + |e_M| = 0.85 < 1$",
          "Improve the trade balance because both elasticities are positive",
          "Leave the trade balance unchanged because supply elasticities are infinite",
          "Eliminate the trade deficit immediately via the J-Curve",
        ],
        correctIndex: 0,
        explanation:
          "The Marshall-Lerner condition requires $|e_X| + |e_M| > 1$. Here $0.45 + 0.40 = 0.85 < 1$, so the valuation price effect dominates volume expansion and devaluation worsens $NX$.",
      },
      {
        id: "t77-q2",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2023-s2",
        prompt: "Evaluate the Assertion and Reason regarding the **J-Curve Effect**:",
        assertion:
          "Immediately following a currency devaluation, a country's current account balance frequently deteriorates before improving several quarters later.",
        reason:
          "Pre-existing foreign-currency import contracts inflate domestic-currency import bills immediately, whereas export and import volumes adjust with a lag until $|e_X| + |e_M| > 1$.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Contractual pass-through and recognition lags keep short-run volume elasticities low ($< 1$), causing an initial worsening before long-run elastic adjustments trace the upward stroke of the J-Curve.",
      },
      {
        id: "t77-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "According to **Sidney Alexander's Absorption Approach** ($B = Y - A$), if an economy is already operating at **full employment** ($\\Delta Y = 0$), a currency devaluation alone will:",
        options: [
          "Fail to permanently improve the trade balance unless paired with contractionary policies that reduce domestic absorption ($\\Delta A < 0$)",
          "Automatically eliminate the trade deficit regardless of fiscal or monetary policy",
          "Double national output without generating inflation",
          "Always reduce domestic prices to restore Purchasing Power Parity",
        ],
        correctIndex: 0,
        explanation:
          "When $Y$ cannot expand further ($\\Delta Y = 0$), improving $B = Y - A$ strictly requires lowering absorption $A$ via expenditure-reducing fiscal/monetary restraint; otherwise devaluation only triggers domestic inflation.",
      },
      {
        id: "t77-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Examine the two statements on the **Dornbusch (1976) Exchange-Rate Overshooting Model** after an unexpected permanent monetary expansion ($\\uparrow M$):",
        statement1:
          "Because goods prices are sticky in the short run, real money supply rises and pushes the domestic nominal interest rate below the foreign interest rate.",
        statement2:
          "To satisfy Uncovered Interest Parity when domestic interest rates are lower, the domestic currency must appreciate immediately on impact and depreciate gradually afterward.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is true. Statement II is false: to generate an **expected future appreciation** after impact ($i_d < i_f$), the currency must **depreciate immediately beyond its long-run PPP level (overshoot)** and then **appreciate gradually** back to equilibrium.",
      },
      {
        id: "t77-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "If domestic annual inflation is $6\\%$ in India and $2\\%$ in the United States, what does **Relative Purchasing Power Parity (PPP)** predict for the INR/USD exchange rate?",
        options: [
          "INR depreciates by approximately $4\\%$ against the USD",
          "INR appreciates by approximately $4\\%$ against the USD",
          "INR depreciates by approximately $8\\%$ against the USD",
          "INR remains pegged unless interest rates change",
        ],
        correctIndex: 0,
        explanation:
          "Relative PPP states $\\%\\Delta E_{\\text{INR/USD}} \\approx \\pi_{\\text{India}} - \\pi_{\\text{US}} = 6\\% - 2\\% = +4\\%$ (more INR per USD means $4\\%$ INR depreciation).",
      },
    ],
  },
  {
    id: "international-monetary-system-crises",
    unitId: "international-economics",
    order: 8,
    syllabusCode: "7.8",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 1,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "International Monetary System & Global Economic Crises",
    subtitle:
      "Classical Gold Standard (1870–1914) & Hume's Price-Specie Flow Mechanism, Interwar Collapse & Great Depression (1929–33, Smoot-Hawley), Bretton Woods System (1944, IMF/IBRD/SDR), Triffin Dilemma & Nixon Shock (1971), and Major Crises (1997 Asian, 2008 GFC, Eurozone).",
    estimatedMinutes: 20,
    tags: [
      "Gold Standard",
      "Price-Specie Flow",
      "Great Depression",
      "Bretton Woods",
      "IMF",
      "SDR",
      "World Bank",
      "Triffin Dilemma",
      "Nixon Shock",
      "Asian Crisis",
      "2008 GFC",
    ],
    sections: [],
    quiz: [
      {
        id: "t78-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "Under the Classical Gold Standard, **David Hume's Price-Specie Flow Mechanism** predicts that a country running a persistent trade surplus will automatically adjust through:",
        options: [
          "Gold inflows expanding money supply, raising domestic prices, and eroding export competitiveness until trade rebalances",
          "Gold outflows contracting money supply and lowering domestic prices",
          "Immediate exchange-rate appreciation floating beyond gold points",
          "Permanent accumulation of bullion without any change in domestic prices",
        ],
        correctIndex: 0,
        explanation:
          "Trade surplus $\\to$ specie (gold) inflow $\\to$ money supply rises $\\to$ domestic price level rises ($P \\uparrow$) relative to trading partners $\\to$ exports shrink and imports rise until surplus disappears.",
      },
      {
        id: "t78-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "Which five currencies currently compose the IMF's **Special Drawing Rights (SDR)** valuation basket?",
        options: [
          "US Dollar, Euro, Chinese Renminbi, Japanese Yen, British Pound",
          "US Dollar, Euro, Indian Rupee, Japanese Yen, Swiss Franc",
          "US Dollar, Euro, Chinese Renminbi, Swiss Franc, Canadian Dollar",
          "US Dollar, Euro, British Pound, Australian Dollar, Japanese Yen",
        ],
        correctIndex: 0,
        explanation:
          "The Chinese Renminbi (RMB) joined USD, EUR, JPY, and GBP in the IMF SDR basket effective October 2016.",
      },
      {
        id: "t78-q3",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2023-s1",
        prompt: "Evaluate the Assertion and Reason regarding the **Triffin Dilemma**:",
        assertion:
          "The Bretton Woods Gold-Exchange Standard suffered from a built-in structural contradiction identified by Robert Triffin (1960).",
        reason:
          "Supplying adequate US Dollar reserves for expanding world trade required persistent US BoP deficits, which eventually exceeded US gold stocks and destroyed confidence in the \\$35/oz gold peg.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Triffin Dilemma highlights the unavoidable conflict between global liquidity provision (via US deficits) and reserve confidence (maintaining gold backing at \\$35/oz), culminating in the August 1971 Nixon Shock.",
      },
      {
        id: "t78-q4",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023-s2",
        prompt: "Match List-I (Global Institution / Event) with List-II (Key Attribute / Year):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "IDA (World Bank Group)" },
            { key: "B", text: "Nixon Shock (Suspension of Gold Convertibility)" },
            { key: "C", text: "Smoot-Hawley Tariff Act" },
            { key: "D", text: "East Asian 'Twin' Currency & Banking Crisis" },
          ],
          rightItems: [
            { key: "I", text: "1997–98" },
            { key: "II", text: "1930" },
            { key: "III", text: "'Soft Loan Window' for poorest nations" },
            { key: "IV", text: "August 1971" },
          ],
        },
        options: [
          "A-III, B-IV, C-II, D-I",
          "A-IV, B-III, C-II, D-I",
          "A-III, B-II, C-IV, D-I",
          "A-I, B-IV, C-II, D-III",
        ],
        correctIndex: 0,
        explanation:
          "IDA is the World Bank's 'Soft Loan Window' (III); Nixon closed the gold window in August 1971 (IV); Smoot-Hawley was enacted in 1930 (II); the East Asian crisis struck in 1997–98 (I).",
      },
      {
        id: "t78-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Arrange the following milestones of the international monetary system in **chronological order** (earliest to latest):\n(1) Jamaica Accords legalizing floating rates\n(2) Bretton Woods Conference establishing IMF & IBRD\n(3) Nixon Shock ending Dollar-gold convertibility\n(4) Global Financial Crisis triggered by Lehman Brothers collapse",
        options: [
          "(2), (3), (1), (4)",
          "(2), (1), (3), (4)",
          "(3), (2), (1), (4)",
          "(1), (2), (3), (4)",
        ],
        correctIndex: 0,
        explanation:
          "Chronology: Bretton Woods Conference (1944) $\\to$ Nixon Shock (Aug 1971) $\\to$ Jamaica Accords (1976) $\\to$ Global Financial Crisis (Sept 2008).",
      },
    ],
  },
];
