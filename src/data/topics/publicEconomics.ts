import type { Topic } from "@/types/syllabus";

export const PUBLIC_ECONOMICS_TOPICS: Topic[] = [
  {
    id: "public-goods-taxation",
    unitId: "public-economics",
    order: 1,
    syllabusCode: "6.1",
    syllabusOrigin: "official",
    expectedMarks: 6.9,
    pyqCount: 12,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 2,
      "2025": 1,
      "2026-s1": 2,
      "2026-s2": 5,
    },
    title: "Public & Private Goods, Externalities, Deficits & Fiscal Federalism",
    subtitle:
      "Samuelson Condition ($\\sum MRS = MRT$), Lindahl Pricing, Tiebout 'voting with feet', Musgrave's 3 Functions, Wagner & Peacock-Wiseman Hypotheses, Budget Deficits, Ricardian Equivalence, Domar Public Debt ($r$ vs $g$) & Indian Fiscal Federalism.",
    estimatedMinutes: 28,
    isDeepChapter: true,
    tags: [
      "Public Goods",
      "Samuelson Condition",
      "Lindahl Pricing",
      "Tiebout Model",
      "Musgrave",
      "Wagner Law",
      "Peacock-Wiseman",
      "Budget Deficits",
      "Ricardian Equivalence",
      "Domar Debt",
      "Fiscal Federalism",
      "GST Council",
    ],
    sections: [],
    quiz: [
      {
        id: "t61-q1",
        questionType: "match-following",
        yearTag: "PYQ Pattern",
        prompt: "Match List-I (Public Finance Concept / Hypothesis) with List-II (Economist / Core Proposition):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Samuelson Condition" },
            { key: "B", text: "Tiebout Hypothesis" },
            { key: "C", text: "Peacock-Wiseman Hypothesis" },
            { key: "D", text: "Barro-Ricardo Equivalence" },
          ],
          rightItems: [
            { key: "I", text: "Citizens reveal local public good preferences by 'voting with their feet'" },
            { key: "II", text: "Bond financing merely defers taxation, leaving national saving invariant" },
            { key: "III", text: "$\\sum_{i=1}^n MRS_i = MRT$ via vertical demand summation" },
            { key: "IV", text: "Displacement, Inspection & Concentration effects after major crises" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-I, B-III, C-IV, D-II",
          "A-III, B-I, C-II, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "Samuelson proved $\\sum MRS_i = MRT$ (A-III); Tiebout (1956) modeled local preference revelation via mobility (B-I); Peacock-Wiseman (1961) explained step-wise jumps via Displacement/Inspection/Concentration (C-IV); Barro-Ricardo Equivalence treats public debt as deferred taxes (D-II).",
      },
      {
        id: "t61-q2",
        questionType: "mcq",
        yearTag: "PYQ 2026-s1",
        prompt: "According to Evsey Domar's public debt dynamics equation $\\Delta b = (r - g)\\,b - pb$, a country's debt-to-GDP ratio ($b$) explodes toward unsustainability whenever:",
        options: [
          "The real interest rate exceeds the real GDP growth rate ($r > g$) without sufficient primary surpluses",
          "The real GDP growth rate exceeds the real interest rate ($g > r$) with a zero primary balance",
          "The primary deficit equals zero and $r = g$",
          "Revenue deficit is zero while capital expenditure rises",
        ],
        correctIndex: 0,
        explanation:
          "When $r > g$, existing debt grows faster than GDP, so $(r - g)\\,b > 0$ drives $\\Delta b > 0$ unless offset by a primary surplus $pb \\ge (r - g)\\,b$.",
      },
      {
        id: "t61-q3",
        questionType: "statement",
        prompt: "Evaluate the following two statements regarding government deficits in India:",
        statement1:
          "If a government's Primary Deficit is zero, its Fiscal Deficit equals its interest payments on past accumulated debt.",
        statement2:
          "Effective Revenue Deficit equals Revenue Deficit minus grants given to States for creation of capital assets.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct but Statement II is incorrect",
          "Statement I is incorrect but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "By definition, $PD = FD - \\text{Interest Payments}$, so $PD = 0 \\implies FD = \\text{Interest Payments}$. Likewise, $ERD = RD - \\text{Grants for creation of capital assets}$. Both statements are correct.",
      },
      {
        id: "t61-q4",
        questionType: "assertion-reason",
        prompt: "Consider the following Assertion (A) and Reason (R) on Indian Fiscal Federalism:",
        assertion:
          "In the GST Council established under Article 279A, neither the Union Government nor the State Governments can pass a resolution solely on their own strength.",
        reason:
          "The Union Government holds a $1/3$ voting weight and States collectively hold a $2/3$ voting weight, while every decision requires a $3/4$ ($75\\%$) majority of weighted votes cast.",
        options: [
          "Both (A) and (R) are true and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true but (R) is NOT the correct explanation of (A)",
          "(A) is true but (R) is false",
          "(A) is false but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Because Centre ($33.3\\%$) and States ($66.7\\%$) both fall short of the mandatory $75\\%$ ($3/4$) threshold individually, cooperative agreement is mathematically required.",
      },
      {
        id: "t61-q5",
        questionType: "mcq",
        prompt: "Which of the following best describes **Zero-Based Budgeting (ZBB)**, pioneered by Peter Pyhrr?",
        options: [
          "Every budget proposal must justify all expenditures from scratch ('zero base') each fiscal cycle rather than taking last year's baseline as given",
          "The government commits to running a zero fiscal deficit and zero revenue deficit every year",
          "Tax rates are reset to zero at the start of every five-year plan",
          "Only capital expenditure is budgeted while revenue spending is frozen",
        ],
        correctIndex: 0,
        explanation:
          "Unlike incremental budgeting, ZBB forces every department to re-evaluate and rank all programs from a zero base in every budget cycle.",
      },
    ],
  },
  {
    id: "coase-theorem-pigouvian-taxes",
    unitId: "public-economics",
    order: 2,
    syllabusCode: "6.2",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 4.6,
    pyqCount: 8,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 1,
      "2024": 2,
      "2025": 1,
      "2026-s1": 2,
      "2026-s2": 1,
    },
    title: "Coase Theorem & Pigouvian Corrective Taxes",
    subtitle:
      "Negative & Positive Externalities ($MSC = MPC + MEC$, $MSB = MPB + MEB$), Pigouvian Tax ($t^* = MEC(Q^*)$) & Subsidies, Cap-and-Trade Permits vs Taxes (Weitzman), and Coase Theorem (Property Rights & Zero Transaction Costs).",
    estimatedMinutes: 18,
    tags: [
      "Externalities",
      "Pigouvian Tax",
      "Coase Theorem",
      "Property Rights",
      "Cap-and-Trade",
      "Weitzman",
      "Double Dividend",
    ],
    sections: [],
    quiz: [
      {
        id: "t62-q1",
        questionType: "match-following",
        yearTag: "PYQ 2024",
        prompt: "Match List-I (Real-World Scenario) with List-II (Type of Externality):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Apple orchard located beside a commercial beekeeper" },
            { key: "B", text: "Unvaccinated household next door to vaccinated neighbors" },
            { key: "C", text: "Chemical plant discharging toxic effluent harming downstream rice farms" },
            { key: "D", text: "Motorist driving onto an already congested urban expressway" },
          ],
          rightItems: [
            { key: "I", text: "Positive Consumption Externality" },
            { key: "II", text: "Negative Consumption Externality" },
            { key: "III", text: "Positive Production Externality" },
            { key: "IV", text: "Negative Production Externality" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-I, B-III, C-IV, D-II",
          "A-IV, B-I, C-III, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Orchard & beekeeper (Meade's classic example) = Positive Production (A-III); Vaccination herd spillover = Positive Consumption (B-I); Chemical effluent = Negative Production (C-IV); Traffic congestion from commuting = Negative Consumption (D-II).",
      },
      {
        id: "t62-q2",
        questionType: "mcq",
        yearTag: "PYQ 2026-s1",
        prompt: "For a competitive industry generating a negative production externality with rising Marginal External Cost $MEC(Q)$, the optimal per-unit Pigouvian tax $t^*$ must equal:",
        options: [
          "Marginal External Cost evaluated at the socially optimal output $Q^*$, i.e., $t^* = MEC(Q^*)$",
          "Marginal External Cost evaluated at the unregulated market output $Q_m$, i.e., $t^* = MEC(Q_m)$",
          "Average External Cost at $Q_m$",
          "Total External Cost divided by total revenue",
        ],
        correctIndex: 0,
        explanation:
          "Because $MEC(Q)$ rises with output, taxing at $MEC(Q_m) > MEC(Q^*)$ would over-correct and reduce output below $Q^*$. Optimal Pigouvian correction sets $t^* = MEC(Q^*)$ where $MPC(Q^*) + t^* = MSC(Q^*) = MSB(Q^*)$.",
      },
      {
        id: "t62-q3",
        questionType: "assertion-reason",
        yearTag: "PYQ 2023-s1",
        prompt: "Evaluate the following Assertion (A) and Reason (R) regarding the Coase Theorem:",
        assertion:
          "According to the Coase Theorem, clearly defined and enforceable property rights allow private bargaining to internalize externalities efficiently without government taxes or subsidies.",
        reason:
          "Private bargaining achieves an efficient Coasian solution effortlessly even when transaction costs are high and the number of affected parties is very large.",
        options: [
          "(A) is true, but (R) is false",
          "Both (A) and (R) are true and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true but (R) is NOT the correct explanation of (A)",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "The Coase Theorem holds ONLY when transaction costs are zero (or negligible), which typically breaks down when the number of affected parties is large due to coordination and holdout costs. Thus (A) is true and (R) is false.",
      },
      {
        id: "t62-q4",
        questionType: "statement",
        prompt: "Evaluate the two statements below based on Weitzman's (1974) Prices vs. Quantities framework:",
        statement1:
          "Under complete certainty regarding abatement costs and damage functions, an optimal Pigouvian tax and an optimal cap-and-trade permit quota achieve identical abatement at minimum cost.",
        statement2:
          "When firm abatement costs are uncertain and the Marginal Damage ($MD$) curve is significantly steeper than the Marginal Abatement Cost ($MAC$) curve, a quantity cap-and-trade instrument outperforms a fixed tax.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct but Statement II is incorrect",
          "Statement I is incorrect but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "With certainty, price and quantity instruments are dual equivalents. Under abatement cost uncertainty, Weitzman (1974) showed that quantity permits dominate when $|MD'| > |MAC'|$ (steep ecological thresholds), while price taxes dominate when $|MAC'| > |MD'|$.",
      },
      {
        id: "t62-q5",
        questionType: "mcq",
        prompt: "Why might levying a full Pigouvian tax $t = MEC(Q^*)$ on an unregulated **monopolist** fail to maximize social welfare?",
        options: [
          "Because the monopolist already restricts output below the competitive level ($MR < P$), so adding full $MEC$ can over-contract output below $Q^*$",
          "Because monopolists face zero marginal private cost",
          "Because Pigouvian taxes are always shifted $0\\%$ onto consumers under monopoly",
          "Because monopoly profits are exempt from deadweight loss",
        ],
        correctIndex: 0,
        explanation:
          "A polluting monopolist faces two opposing distortions: market power (too little output) and negative externality (too much pollution). As Buchanan (1969) showed, the second-best optimal tax on a monopolist is strictly less than $MEC(Q^*)$.",
      },
    ],
  },
  {
    id: "club-goods-common-pool-resources",
    unitId: "public-economics",
    order: 3,
    syllabusCode: "6.3",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 3.4,
    pyqCount: 6,
    yearWiseCounts: {
      "2022": 2,
      "2023-s1": 1,
      "2023-s2": 1,
      "2024": 1,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 0,
    },
    title: "Club Goods & Common Pool Resources",
    subtitle:
      "2x2 Rivalry-Excludability Matrix, James Buchanan's Economic Theory of Clubs (optimal club membership $N^*$ & facility size $S^*$), Garrett Hardin's Tragedy of the Commons, and Elinor Ostrom's Polycentric Governance (8 Design Principles).",
    estimatedMinutes: 16,
    tags: [
      "Club Goods",
      "Buchanan",
      "Common Pool Resources",
      "Tragedy of the Commons",
      "Hardin",
      "Ostrom",
      "Congestion",
      "Polycentric Governance",
    ],
    sections: [],
    quiz: [
      {
        id: "t63-q1",
        questionType: "match-following",
        yearTag: "PYQ 2023-s2 & 2026-s1",
        prompt: "Match List-I (Economic Good Category) with List-II (Consumption & Exclusion Characteristics):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Pure Public Good" },
            { key: "B", text: "Club Good" },
            { key: "C", text: "Common Pool Resource" },
            { key: "D", text: "Pure Private Good" },
          ],
          rightItems: [
            { key: "I", text: "Rival, Non-excludable" },
            { key: "II", text: "Non-rival, Non-excludable" },
            { key: "III", text: "Rival, Excludable" },
            { key: "IV", text: "Non-rival (up to congestion), Excludable" },
          ],
        },
        options: [
          "A-II, B-IV, C-I, D-III",
          "A-IV, B-III, C-II, D-I",
          "A-II, B-I, C-IV, D-III",
          "A-III, B-IV, C-I, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Pure Public = Non-rival & Non-excludable (II); Club = Non-rival & Excludable (IV); Common Pool Resource = Rival & Non-excludable (I); Pure Private = Rival & Excludable (III).",
      },
      {
        id: "t63-q2",
        questionType: "mcq",
        prompt: "In **James Buchanan's Economic Theory of Clubs (1965)**, optimal club membership size $N^*$ for a fixed facility capacity $S$ is reached when:",
        options: [
          "The marginal cost-sharing benefit from adding an extra member equals the marginal congestion cost imposed on existing members",
          "Membership expands to infinity ($N \\to \\infty$) as in a pure public good",
          "Marginal cost of facility expansion $S$ equals zero",
          "Total revenue from membership fees is maximized regardless of crowding",
        ],
        correctIndex: 0,
        explanation:
          "Buchanan showed that for excludable, congestible goods, optimal membership $N^*$ equates the marginal reduction in each member's fixed-cost share ($C(S)/N^2$) to the marginal disutility of crowding ($-MRS_{N,Y}$).",
      },
      {
        id: "t63-q3",
        questionType: "statement",
        prompt: "Evaluate the two statements below concerning **Common Pool Resources (CPRs)** and the **Tragedy of the Commons**:",
        statement1:
          "In an unregulated open-access fishery, vessels enter until Average Revenue of fishing effort equals Marginal Cost ($AR = MC$), dissipating economic resource rent to zero.",
        statement2:
          "Social efficiency in a CPR requires restricting extraction effort to the point where Marginal Revenue equals Marginal Cost ($MR = MC$).",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct but Statement II is incorrect",
          "Statement I is incorrect but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Under open access (Gordon, 1954), entrants compare private average yield $AR$ with cost $MC$, overshooting the social optimum where $MR = MC$ and eliminating resource rent.",
      },
      {
        id: "t63-q4",
        questionType: "assertion-reason",
        prompt: "Examine the following Assertion (A) and Reason (R) on governing Common Pool Resources:",
        assertion:
          "Elinor Ostrom demonstrated that local user communities can sustainably manage Common Pool Resources without either central state nationalization or complete privatization.",
        reason:
          "Self-governing polycentric institutions utilizing clear boundaries, local monitoring, collective rule-making, and graduated sanctions overcome the open-access Prisoner's Dilemma.",
        options: [
          "Both (A) and (R) are true and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true but (R) is NOT the correct explanation of (A)",
          "(A) is true but (R) is false",
          "(A) is false but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "In *Governing the Commons* (1990), Ostrom identified 8 empirical design principles—including boundaries, local monitoring, collective-choice rules, and graduated sanctions—enabling sustainable community CPR management.",
      },
      {
        id: "t63-q5",
        questionType: "mcq",
        prompt: "An **uncongested toll highway** is classified as a __________, whereas a **congested toll-free city road** behaves as a __________:",
        options: [
          "Club good; Common pool resource",
          "Pure public good; Pure private good",
          "Common pool resource; Club good",
          "Pure private good; Pure public good",
        ],
        correctIndex: 0,
        explanation:
          "An uncongested toll road is non-rival (extra cars do not slow others) and excludable (toll booths), making it a Club Good. A congested free road is rival (slowing other drivers) and non-excludable, making it a Common Pool Resource.",
      },
    ],
  },
  {
    id: "taxation-incidence-dwl-optimal-tax",
    unitId: "public-economics",
    order: 4,
    syllabusCode: "6.4",
    syllabusOrigin: "official",
    expectedMarks: 2.9,
    pyqCount: 5,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 2,
      "2023-s2": 0,
      "2024": 1,
      "2025": 0,
      "2026-s1": 2,
      "2026-s2": 0,
    },
    title: "Taxation: Economic Effects, Incidence, DWL & Optimal Taxation",
    subtitle:
      "Specific vs Ad-Valorem taxes, Statutory vs Economic Incidence, Elasticity Rule ($E_s/(E_s+|E_d|)$), Harberger Triangle DWL ($\\propto t^2$), Tax Buoyancy vs Elasticity, Ability-to-Pay vs Benefit Principle, Laffer Curve & Ramsey/Corlett-Hague Optimal Tax Rules.",
    estimatedMinutes: 24,
    tags: [
      "Tax Incidence",
      "Deadweight Loss",
      "Harberger Triangle",
      "Tax Buoyancy",
      "Ability to Pay",
      "Laffer Curve",
      "Ramsey Rule",
      "Corlett-Hague",
      "Mirrlees",
    ],
    sections: [],
    quiz: [
      {
        id: "t64-q1",
        questionType: "mcq",
        yearTag: "PYQ 2023-s1 Concept",
        prompt: "If the absolute price elasticity of demand for a good is $|E_d| = 0.4$ and the price elasticity of supply is $E_s = 1.6$ in a competitive market, a per-unit excise tax of ₹20 levied statutorily on **sellers** will raise the buyer's price by:",
        options: ["₹16", "₹4", "₹10", "₹20"],
        correctIndex: 0,
        explanation:
          "Regardless of statutory liability, the buyers' share of the tax burden is $\\frac{E_s}{E_s + |E_d|} = \\frac{1.6}{1.6 + 0.4} = \\frac{1.6}{2.0} = 80\\%$. Thus buyers pay $0.80 \\times 20 = ₹16$ more, and sellers absorb $₹4$.",
      },
      {
        id: "t64-q2",
        questionType: "mcq",
        prompt: "Holding market elasticities constant, if the government **triples** a specific commodity tax rate from $t$ to $3t$, the Harberger Deadweight Loss ($DWL$) increases by a factor of:",
        options: ["$9$ times", "$3$ times", "$6$ times", "$27$ times"],
        correctIndex: 0,
        explanation:
          "Since $DWL \\approx \\frac{1}{2} \\left(\\frac{|E_d| E_s}{|E_d| + E_s}\\right) \\frac{t^2 Q_0}{P_0}$ scales with the **square** of the tax rate ($t^2$), tripling $t$ multiplies Deadweight Loss by $3^2 = 9$.",
      },
      {
        id: "t64-q3",
        questionType: "statement",
        prompt: "Evaluate the two statements regarding **Tax Buoyancy**, **Tax Elasticity**, and **Tax Progressivity**:",
        statement1:
          "Tax Buoyancy measures the percentage change in actual total tax revenue relative to a $1\\%$ change in GDP, inclusive of discretionary tax rate and base modifications.",
        statement2:
          "A personal income tax schedule is strictly progressive if and only if the Average Tax Rate ($ATR$) exceeds the Marginal Tax Rate ($MTR$) across all income brackets.",
        options: [
          "Statement I is correct but Statement II is incorrect",
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is incorrect but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Statement I is true (Tax Elasticity strips out discretionary changes, whereas Tax Buoyancy captures total actual collections). Statement II is false: progressivity requires Average Tax Rate to rise with income, which happens iff **$MTR > ATR$** (not $ATR > MTR$).",
      },
      {
        id: "t64-q4",
        questionType: "match-following",
        prompt: "Match List-I (Optimal Taxation Theorem) with List-II (Core Prescription):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Ramsey Rule (1927)" },
            { key: "B", text: "Corlett-Hague Rule (1953)" },
            { key: "C", text: "Diamond-Mirrlees Theorem (1971)" },
            { key: "D", text: "Atkinson-Stiglitz Theorem (1976)" },
          ],
          rightItems: [
            { key: "I", text: "Intermediate inputs should remain untaxed to preserve aggregate production efficiency" },
            { key: "II", text: "Under separable utility & optimal non-linear income tax, differential commodity taxes are redundant" },
            { key: "III", text: "Impose higher tax rates on commodities complementary to untaxed leisure" },
            { key: "IV", text: "For independent goods, tax rates are inversely proportional to compensated demand elasticity" },
          ],
        },
        options: [
          "A-IV, B-III, C-I, D-II",
          "A-IV, B-I, C-III, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-IV, B-III, C-II, D-I",
        ],
        correctIndex: 0,
        explanation:
          "Ramsey = Inverse Elasticity Rule (A-IV); Corlett-Hague = tax leisure complements (B-III); Diamond-Mirrlees = Production Efficiency / zero intermediate input taxes (C-I); Atkinson-Stiglitz = uniform commodity taxes under weak separability (D-II).",
      },
      {
        id: "t64-q5",
        questionType: "assertion-reason",
        prompt: "Consider the following Assertion (A) and Reason (R) on monopoly taxation:",
        assertion:
          "According to the Suits-Musgrave Theorem, an equal-revenue ad-valorem tax yields higher output and higher social welfare than a specific (per-unit) tax under a profit-maximizing monopoly.",
        reason:
          "With a linear demand curve and constant marginal cost, a monopolist passes $100\\%$ of any specific excise tax onto consumers.",
        options: [
          "(A) is true, but (R) is false",
          "Both (A) and (R) are true and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true but (R) is NOT the correct explanation of (A)",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Suits & Musgrave (1953) proved ad-valorem taxation dominates specific taxation under monopoly ((A) is true). However, with linear demand and constant $MC$, a monopolist shifts exactly **$50\\%$** ($\\Delta P / t = 1/2$), NOT $100\\%$, making (R) false.",
      },
    ],
  },
  {
    id: "frbm-act-fiscal-deficit-targets",
    unitId: "public-economics",
    order: 5,
    syllabusCode: "6.5",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 2.3,
    pyqCount: 4,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "FRBM Act & Fiscal Deficit Targets in India",
    subtitle:
      "FRBM Act (2003) & Rules (2004), Revenue Deficit elimination & 3% Fiscal Deficit targets, prohibition of primary RBI deficit monetization, Golden Rule of Public Finance & N.K. Singh FRBM Review Committee (2017: 60% Debt-to-GDP anchor & 0.5% Escape Clause).",
    estimatedMinutes: 14,
    tags: [
      "FRBM Act",
      "Fiscal Deficit",
      "Revenue Deficit",
      "N.K. Singh Committee",
      "Escape Clause",
      "Golden Rule",
      "Vijay Kelkar",
      "RBI Monetization",
    ],
    sections: [],
    quiz: [
      {
        id: "t65-q1",
        questionType: "mcq",
        yearTag: "PYQ 2022",
        prompt: "Under the original **Fiscal Responsibility and Budget Management (FRBM) Act, 2003** and FRBM Rules (2004), the medium-term target ceiling for India's Central Fiscal Deficit and Revenue Deficit as a percentage of GDP were set at:",
        options: [
          "Fiscal Deficit $= 3\\%$ of GDP and Revenue Deficit $= 0\\%$ of GDP",
          "Fiscal Deficit $= 4.5\\%$ of GDP and Revenue Deficit $= 2\\%$ of GDP",
          "Fiscal Deficit $= 2\\%$ of GDP and Primary Deficit $= 3\\%$ of GDP",
          "Fiscal Deficit $= 5\\%$ of GDP and Effective Revenue Deficit $= 1\\%$ of GDP",
        ],
        correctIndex: 0,
        explanation:
          "The FRBM Act, 2003 / Rules, 2004 targeted reducing Fiscal Deficit to **$3\\%$ of GDP** (by at least $0.3\\%$ per year) and completely eliminating Revenue Deficit to **$0\\%$** (by at least $0.5\\%$ per year).",
      },
      {
        id: "t65-q2",
        questionType: "statement",
        prompt: "Consider the following two statements on the **N.K. Singh FRBM Review Committee (2017)** recommendations:",
        statement1:
          "The committee recommended adopting General Government Debt-to-GDP of $60\\%$ as the medium-term fiscal anchor, split into $40\\%$ for the Centre and $20\\%$ for the States.",
        statement2:
          "The Escape Clause permits a deviation of up to $0.5\\%$ of GDP from the annual fiscal deficit target during war, farm collapse, structural reforms, or a real output growth slowdown of at least $3$ percentage points.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct but Statement II is incorrect",
          "Statement I is incorrect but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Both statements reflect the exact recommendations of the N.K. Singh Committee (2017): the $60\\%$ ($40\\%$ Centre + $20\\%$ States) debt anchor and the $0.5\\%$ Escape Clause with a $3$-percentage-point growth-dip trigger.",
      },
      {
        id: "t65-q3",
        questionType: "assertion-reason",
        prompt: "Evaluate the Assertion (A) and Reason (R) concerning RBI participation in government securities under the FRBM Act:",
        assertion:
          "Since April 1, 2006, Section 5 of the FRBM Act prohibits the Reserve Bank of India from participating in government bond markets altogether.",
        reason:
          "The FRBM Act banned the RBI from subscribing to primary issues of Central Government securities to curb automatic deficit monetization, while still allowing secondary-market Open Market Operations (OMOs).",
        options: [
          "(A) is false, but (R) is true",
          "Both (A) and (R) are true and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
        ],
        correctIndex: 0,
        explanation:
          "Section 5 prohibits RBI subscription to **primary** G-Sec issues (direct monetization), NOT all participation in bond markets. The RBI actively conducts **secondary-market OMOs** for liquidity management, making (A) false and (R) true.",
      },
      {
        id: "t65-q4",
        questionType: "mcq",
        prompt: "Which of the following is **NOT** one of the mandatory fiscal transparency documents required to be laid before Parliament under the FRBM framework?",
        options: [
          "Annual Monetary Policy Inflation Target Report",
          "Medium-Term Fiscal Policy Statement (MTFP)",
          "Fiscal Policy Strategy Statement",
          "Macro-Economic Framework Statement",
        ],
        correctIndex: 0,
        explanation:
          "Section 3 of the FRBM Act mandates the Macro-Economic Framework Statement, MTFP Statement, and Fiscal Policy Strategy Statement (plus MTEF added in 2012). The Inflation Target / Monetary Policy Report is governed by the RBI Act.",
      },
      {
        id: "t65-q5",
        questionType: "mcq",
        prompt: "The **Golden Rule of Public Finance**, which underpins the FRBM Act's original objective of eliminating Revenue Deficit ($RD = 0$), implies that:",
        options: [
          "Government borrowing over the cycle should finance only productive capital expenditure and never routine revenue consumption",
          "All government expenditure must be backed by gold reserves held by the central bank",
          "Capital expenditure must equal zero whenever inflation exceeds $4\\%$",
          "The primary deficit must equal the growth rate of GDP",
        ],
        correctIndex: 0,
        explanation:
          "Under the Golden Rule, borrowing is economically justified only when it builds capital assets ($RD = 0$), not to fund current consumption outlays.",
      },
    ],
  },
  {
    id: "finance-commissions-tax-devolution",
    unitId: "public-economics",
    order: 6,
    syllabusCode: "6.6",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 1,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Finance Commissions & Centre-State Tax Devolution",
    subtitle:
      "Constitutional Articles 280 & 281, Advisory nature, Divisible Pool (80th Amendment), Vertical Devolution evolution (32% -> 42% -> 41%), Horizontal Weights (14th vs 15th FC: Income Distance 45%, Demographic Performance 12.5%) & Complete Chronology of 1st–16th FC Chairmen.",
    estimatedMinutes: 20,
    tags: [
      "Finance Commission",
      "Article 280",
      "Tax Devolution",
      "15th Finance Commission",
      "16th Finance Commission",
      "N.K. Singh",
      "Arvind Panagariya",
      "Horizontal Devolution",
      "Divisible Pool",
    ],
    sections: [],
    quiz: [
      {
        id: "t66-q1",
        questionType: "statement",
        yearTag: "PYQ 2023-s1 & 2024 Concept",
        prompt: "Evaluate the following two statements regarding the **Finance Commission of India**:",
        statement1:
          "Under Article 280 of the Constitution, the Finance Commission is a quasi-judicial body consisting of a Chairperson and four other members whose recommendations are legally binding on the Union Government.",
        statement2:
          "Under Articles 270 and 271, cesses and surcharges levied by the Union Government are excluded from the Divisible Pool shared with the States.",
        options: [
          "Statement I is incorrect but Statement II is correct",
          "Both Statement I and Statement II are correct",
          "Statement I is correct but Statement II is incorrect",
          "Both Statement I and Statement II are incorrect",
        ],
        correctIndex: 0,
        explanation:
          "Statement I is incorrect because Finance Commission recommendations are strictly **advisory**, NOT legally binding (though traditionally accepted). Statement II is correct: Union cesses and surcharges (Art. 271) bypass the Divisible Pool.",
      },
      {
        id: "t66-q2",
        questionType: "assertion-reason",
        prompt: "Consider the Assertion (A) and Reason (R) regarding **Vertical Tax Devolution** in India:",
        assertion:
          "The 15th Finance Commission reduced the States' vertical share in the divisible pool of central taxes from $42\\%$ (under the 14th FC) to $41\\%$.",
        reason:
          "The $1$ percentage-point adjustment was made to provide central funds exclusively for the newly created Union Territories of Jammu & Kashmir and Ladakh.",
        options: [
          "Both (A) and (R) are true and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true but (R) is NOT the correct explanation of (A)",
          "(A) is true but (R) is false",
          "(A) is false but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "After the Jammu and Kashmir Reorganisation Act (2019), the 15th FC carved out $1\\%$ from the 14th FC's $42\\%$ vertical share—fixing States' share at **$41\\%$**—to finance J&K and Ladakh UTs from Union resources.",
      },
      {
        id: "t66-q3",
        questionType: "match-following",
        prompt: "Match List-I (15th Finance Commission Horizontal Devolution Criterion) with List-II (Assigned Weight):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Income Distance" },
            { key: "B", text: "Population (2011 Census)" },
            { key: "C", text: "Demographic Performance" },
            { key: "D", text: "Tax & Fiscal Effort" },
          ],
          rightItems: [
            { key: "I", text: "$12.5\\%$" },
            { key: "II", text: "$2.5\\%$" },
            { key: "III", text: "$45.0\\%$" },
            { key: "IV", text: "$15.0\\%$" },
          ],
        },
        options: [
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-III, B-IV, C-II, D-I",
        ],
        correctIndex: 0,
        explanation:
          "15th FC horizontal weights: Income Distance = $45\\%$ (III), Population 2011 = $15\\%$ (IV), Area = $15\\%$, Demographic Performance = $12.5\\%$ (I), Forest & Ecology = $10\\%$, Tax & Fiscal Effort = $2.5\\%$ (II).",
      },
      {
        id: "t66-q4",
        questionType: "mcq",
        yearTag: "PYQ 2025",
        prompt: "Arrange the following Chairpersons of the Finance Commission of India in **chronological order** of their appointment from earliest to latest:\n(A) A.M. Khusro, (B) N.K. Singh, (C) Dr. Vijay Kelkar, (D) N.K.P. Salve",
        options: [
          "(D), (A), (C), (B)",
          "(A), (D), (C), (B)",
          "(D), (C), (A), (B)",
          "(C), (A), (D), (B)",
        ],
        correctIndex: 0,
        explanation:
          "N.K.P. Salve (9th FC, 1987, D) $\\to$ A.M. Khusro (11th FC, 1998, A) $\\to$ Dr. Vijay Kelkar (13th FC, 2007, C) $\\to$ N.K. Singh (15th FC, 2017, B).",
      },
      {
        id: "t66-q5",
        questionType: "mcq",
        yearTag: "PYQ 2026-s1",
        prompt: "Who was appointed Chairperson of the **16th Finance Commission of India** (constituted in December 2023 for the 2026–2031 award period), and which Constitutional Amendment unified all central taxes into the Divisible Pool?",
        options: [
          "Dr. Arvind Panagariya; 80th Constitutional Amendment Act, 2000",
          "N.K. Singh; 101st Constitutional Amendment Act, 2016",
          "Dr. Y.V. Reddy; 73rd Constitutional Amendment Act, 1992",
          "Bibek Debroy; 86th Constitutional Amendment Act, 2002",
        ],
        correctIndex: 0,
        explanation:
          "Dr. Arvind Panagariya chairs the 16th Finance Commission (2026–31), while the **80th Amendment (2000)**—following the 10th FC's recommendation—pooled all central taxes under Article 270 into a unified Divisible Pool.",
      },
    ],
  },
];
