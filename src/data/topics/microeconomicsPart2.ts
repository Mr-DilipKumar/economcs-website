import type { Topic } from "@/types/syllabus";

export const MICROECONOMICS_PART2: Topic[] = [
  {
    id: "isoquants-mrts-producer-equilibrium",
    unitId: "microeconomics",
    order: 6,
    syllabusCode: "1.6",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Isoquants, MRTS & Producer Equilibrium",
    subtitle:
      "Isoquant properties & ridge lines, Marginal Rate of Technical Substitution, Isocost-Isoquant tangency, output-max vs cost-min duality & expansion path.",
    estimatedMinutes: 18,
    tags: [
      "Isoquants",
      "MRTS",
      "Ridge Lines",
      "Isocost",
      "Expansion Path",
      "Producer Equilibrium",
    ],
    sections: [],
    quiz: [
      {
        id: "t16-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "For the Cobb-Douglas production function $Q = 10 L^{0.4} K^{0.6}$, what is the Marginal Rate of Technical Substitution of labour for capital ($MRTS_{LK}$) at the input bundle $(L, K) = (4, 12)$?",
        options: ["$2$", "$0.5$", "$4.5$", "$2/9$"],
        correctIndex: 0,
        explanation:
          "Using $MRTS_{LK} = -\\frac{dK}{dL} = \\frac{MP_L}{MP_K} = \\frac{0.4 \\cdot 10 L^{-0.6} K^{0.6}}{0.6 \\cdot 10 L^{0.4} K^{-0.4}} = \\frac{0.4}{0.6} \\frac{K}{L} = \\frac{2}{3} \\times \\frac{12}{4} = 2$. That is, $2$ units of capital can be reduced when $1$ extra unit of labour is used while keeping $Q$ unchanged.",
      },
      {
        id: "t16-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding ridge lines and the economic region of production:",
        assertion:
          "A cost-minimizing firm facing strictly positive factor prices ($w > 0, r > 0$) will never operate outside the region bounded by the upper and lower ridge lines.",
        reason:
          "Outside the ridge lines, the marginal product of at least one input turns negative, causing isoquants to become positively sloped (backward-bending).",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Along the upper ridge line $MP_K = 0$ and along the lower ridge line $MP_L = 0$. Outside these boundaries one input has negative marginal productivity, so the same output could be produced with strictly lower inputs and lower cost when $w, r > 0$. Thus both (A) and (R) are true and (R) correctly explains (A).",
      },
      {
        id: "t16-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "A firm operates with production function $Q = L^{0.5} K^{0.5}$ and faces factor prices $w = 16$ and $r = 4$. What is the minimum cost of producing $Q = 20$ units of output?",
        options: ["₹320", "₹160", "₹400", "₹640"],
        correctIndex: 0,
        explanation:
          "Cost minimization requires $MRTS_{LK} = \\frac{K}{L} = \\frac{w}{r} = \\frac{16}{4} = 4 \\implies K = 4L$. Substituting into $Q = L^{0.5}(4L)^{0.5} = 2L = 20$ gives $L^* = 10$ and $K^* = 40$. Hence minimum cost is $C = 16(10) + 4(40) = 160 + 160 = ₹320$.",
      },
      {
        id: "t16-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2023",
        prompt: "Evaluate the following two statements on the expansion path and isoclines:",
        statement1:
          "For any homothetic production function, holding factor prices $(w, r)$ constant produces a linear expansion path passing through the origin.",
        statement2:
          "Every point along a given isocline shares the same $MRTS_{LK}$, and the expansion path is the particular isocline where $MRTS_{LK} = w/r$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Under homotheticity, $MRTS_{LK}$ is homogeneous of degree zero in $(L, K)$, depending only on the ratio $K/L$. Holding $w/r$ constant fixes $K/L$, making the expansion path a straight ray from the origin (Statement I correct). By definition, an isocline links constant-$MRTS$ points across isoquants, and the expansion path selects the one matching $w/r$ (Statement II correct).",
      },
      {
        id: "t16-q5",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Production Concept) with List-II (Geometric / Economic Property):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Upper ridge line ($MP_K = 0$)" },
            { key: "B", text: "Leontief function $Q = \\min\\{aL, bK\\}$" },
            { key: "C", text: "Linear isoquant $Q = aL + bK$" },
            { key: "D", text: "Conditional factor demand $L^c(w, r, Q)$" },
          ],
          rightItems: [
            { key: "I", text: "Obtained by differentiating $C(w, r, Q)$ w.r.t. $w$ (Shephard's Lemma)" },
            { key: "II", text: "Locus where isoquants turn vertical ($MRTS_{LK} \\to \\infty$)" },
            { key: "III", text: "Typically yields corner cost-minimization unless $a/b = w/r$" },
            { key: "IV", text: "Zero elasticity of substitution ($\\sigma = 0$); optimal bundle at $aL = bK$" },
          ],
        },
        options: [
          "A-II, B-IV, C-III, D-I",
          "A-IV, B-II, C-III, D-I",
          "A-II, B-III, C-IV, D-I",
          "A-I, B-IV, C-III, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Upper ridge line occurs where $MP_K = 0$ and isoquants are vertical (A-II); Leontief technology has $\\sigma = 0$ with vertices at $aL = bK$ (B-IV); linear isoquants have constant $MRTS = a/b$ leading to corner solutions (C-III); Shephard's Lemma recovers $L^c$ via $\\partial C / \\partial w$ (D-I).",
      },
    ],
  },
  {
    id: "market-structures-monopoly-dwl",
    unitId: "microeconomics",
    order: 7,
    syllabusCode: "1.7",
    syllabusOrigin: "official",
    expectedMarks: 18.3,
    pyqCount: 32,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 5,
      "2023-s1": 4,
      "2023-s2": 4,
      "2024": 5,
      "2025": 3,
      "2026-s1": 5,
      "2026-s2": 6,
    },
    title: "Price & Output Determination in Market Structures",
    subtitle:
      "Perfect competition (SR/LR shutdown & supply), Monopoly (Lerner index, DWL & simulator), 1st/2nd/3rd Degree Price Discrimination, Monopolistic Competition, and Cournot/Bertrand/Stackelberg/Sweezy Oligopoly.",
    estimatedMinutes: 35,
    tags: [
      "Perfect Competition",
      "Monopoly",
      "Deadweight Loss",
      "Lerner Index",
      "Price Discrimination",
      "Monopolistic Competition",
      "Cournot",
      "Bertrand",
      "Stackelberg",
      "Sweezy",
    ],
    sections: [],
    quiz: [
      {
        id: "t17-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Two identical firms compete simultaneously in quantities (Cournot duopoly) for a homogeneous product with market inverse demand $P = 100 - 2Q$ (where $Q = q_1 + q_2$) and constant marginal cost $MC_1 = MC_2 = 16$. What is the Cournot-Nash equilibrium industry output $Q^*$ and market price $P^*$?",
        options: [
          "$Q^* = 28, \\; P^* = 44$",
          "$Q^* = 21, \\; P^* = 58$",
          "$Q^* = 31.5, \\; P^* = 37$",
          "$Q^* = 56, \\; P^* = 44$",
        ],
        correctIndex: 0,
        explanation:
          "Here $a = 100$, $b = 2$, $c = 16$. Firm 1's reaction curve is $q_1 = \\frac{100 - 16}{2(2)} - \\frac{1}{2}q_2 = 21 - 0.5q_2$. By symmetry, $q_1^* = q_2^* = \\frac{a-c}{3b} = \\frac{84}{6} = 14$. Hence total output is $Q^* = 28$ and price is $P^* = 100 - 2(28) = 44$ (equivalently $\\frac{a + 2c}{3} = \\frac{132}{3} = 44$).",
      },
      {
        id: "t17-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "A third-degree price-discriminating monopolist faces constant marginal cost $MC = 20$ and sells in two separated markets with own-price elasticities $|\\varepsilon_1| = 2$ and $|\\varepsilon_2| = 5$. What profit-maximizing prices $(P_1, P_2)$ will it charge?",
        options: [
          "$P_1 = 40, \\; P_2 = 25$",
          "$P_1 = 25, \\; P_2 = 40$",
          "$P_1 = 40, \\; P_2 = 100$",
          "$P_1 = 30, \\; P_2 = 25$",
        ],
        correctIndex: 0,
        explanation:
          "Equating $MR_1 = MR_2 = MC$ via $P_i(1 - 1/|\\varepsilon_i|) = MC$: in Market 1, $P_1(1 - 1/2) = 20 \\implies P_1 = 40$; in Market 2, $P_2(1 - 1/5) = 20 \\implies 0.8 P_2 = 20 \\implies P_2 = 25$. As expected, the less elastic market ($|\\varepsilon_1| = 2$) is charged the higher price.",
      },
      {
        id: "t17-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Oligopoly / Imperfect Competition Theorist) with List-II (Core Equilibrium Feature):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Paul Sweezy (1939)" },
            { key: "B", text: "Edward Chamberlin (1933)" },
            { key: "C", text: "Joseph Bertrand (1883)" },
            { key: "D", text: "Heinrich von Stackelberg (1934)" },
          ],
          rightItems: [
            { key: "I", text: "Long-run tangency on falling $LAC$ produces excess capacity" },
            { key: "II", text: "Sequential quantity leadership gives first-mover advantage ($Q = \\frac{3(a-c)}{4b}$)" },
            { key: "III", text: "Simultaneous price rivalry yields $P = MC$ with zero profit" },
            { key: "IV", text: "Kinked demand curve creates vertical $MR$ gap and price rigidity" },
          ],
        },
        options: [
          "A-IV, B-I, C-III, D-II",
          "A-I, B-IV, C-III, D-II",
          "A-IV, B-I, C-II, D-III",
          "A-III, B-II, C-IV, D-I",
        ],
        correctIndex: 0,
        explanation:
          "Sweezy explained price rigidity via a kinked demand curve and MR discontinuity (A-IV); Chamberlin established excess capacity in long-run monopolistic competition (B-I); Bertrand's homogeneous price duopoly produces $P = MC$ (C-III); Stackelberg formalized sequential leader-follower quantity output (D-II).",
      },
      {
        id: "t17-q4",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2026",
        prompt: "Examine the following Assertion (A) and Reason (R) regarding monopoly pricing:",
        assertion:
          "A profit-maximizing monopolist facing positive marginal cost ($MC > 0$) has no unique supply curve and always operates on the elastic segment of its demand curve ($|\\varepsilon_d| > 1$).",
        reason:
          "By the Amoroso-Robinson formula $MR = P(1 - 1/|\\varepsilon_d|)$, equating $MR = MC > 0$ requires $|\\varepsilon_d| > 1$, and demand shifts with varying elasticity can pair the same $MC$ with multiple price-output outcomes.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Because $MR < 0$ whenever $|\\varepsilon_d| < 1$, a profit-maximizing monopolist with $MC > 0$ strictly selects an elastic operating point ($|\\varepsilon_d| > 1$). Moreover, since optimal output depends on demand elasticity via $MR$, no one-to-one supply curve exists between $P$ and $Q$. Both (A) and (R) are true and (R) explains (A).",
      },
      {
        id: "t17-q5",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the following two statements on market benchmarks and price discrimination:",
        statement1:
          "In the short run, a perfectly competitive firm shuts down only if market price falls below minimum Average Variable Cost ($P < AVC_{\\min}$).",
        statement2:
          "Under first-degree (perfect) price discrimination, output expands to the competitive level ($P = MC$) and deadweight loss falls to zero, even though consumer surplus is completely extracted.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "In the short run, fixed costs are sunk, so any price $P \\ge AVC_{\\min}$ covers variable costs and reduces losses relative to shutting down (Statement I correct). Under first-degree price discrimination, every unit up to $P = MC$ is sold at the buyer's exact reservation price, eliminating DWL while leaving $CS = 0$ (Statement II correct).",
      },
    ],
  },
  {
    id: "game-theory-nash-equilibrium",
    unitId: "microeconomics",
    order: 8,
    syllabusCode: "1.8",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 1,
      "2024": 1,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Game Theory & Strategic Equilibrium",
    subtitle:
      "Normal-form payoff matrices, Dominant & Iterated Dominance Strategies, Nash Equilibrium (Pure & Mixed), Prisoner's Dilemma, Coordination Games & Subgame Perfection.",
    estimatedMinutes: 18,
    tags: [
      "Game Theory",
      "Nash Equilibrium",
      "Dominant Strategy",
      "Prisoner's Dilemma",
      "Mixed Strategy",
      "SPNE",
    ],
    sections: [],
    quiz: [
      {
        id: "t18-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In a simultaneous $2 \\times 2$ game, Player 1 chooses $\{U, D\}$ and Player 2 chooses $\{L, R\}$ with payoffs $(u_1, u_2)$: $(U, L) = (3, 1)$, $(U, R) = (0, 2)$, $(D, L) = (1, 4)$, and $(D, R) = (2, 0)$. In the unique mixed-strategy Nash equilibrium, what probability $p$ does Player 1 assign to strategy $U$?",
        options: ["$p = 0.8$", "$p = 0.5$", "$p = 0.2$", "$p = 0.4$"],
        correctIndex: 0,
        explanation:
          "There is no pure-strategy NE. For Player 2 to mix, Player 1's probability $p$ on $U$ must make Player 2 indifferent between $L$ and $R$: $\\mathbb{E}[u_2(L)] = 1(p) + 4(1 - p) = 4 - 3p$, and $\\mathbb{E}[u_2(R)] = 2(p) + 0(1 - p) = 2p$. Equating $4 - 3p = 2p$ yields $5p = 4 \\implies p = 0.8$.",
      },
      {
        id: "t18-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Two competing firms simultaneously choose between 'Collude' and 'Cheat', with profit payoffs $(\\pi_1, \\pi_2)$ given by: $(\\text{Collude}, \\text{Collude}) = (10, 10)$, $(\\text{Collude}, \\text{Cheat}) = (2, 14)$, $(\\text{Cheat}, \\text{Collude}) = (14, 2)$, and $(\\text{Cheat}, \\text{Cheat}) = (5, 5)$. Which statement accurately describes the equilibrium?",
        options: [
          "(Cheat, Cheat) is the unique strictly dominant-strategy Nash equilibrium, even though it is Pareto-inefficient",
          "(Collude, Collude) is the unique Nash equilibrium because it maximizes joint industry profits",
          "The game has two pure-strategy Nash equilibria: (Collude, Collude) and (Cheat, Cheat)",
          "No pure-strategy Nash equilibrium exists in this payoff matrix",
        ],
        correctIndex: 0,
        explanation:
          "Regardless of the rival's move, each firm earns more by cheating ($14 > 10$ if rival colludes; $5 > 2$ if rival cheats). Thus 'Cheat' is strictly dominant for both firms, yielding unique Nash equilibrium (Cheat, Cheat) with payoffs $(5, 5)$, which is strictly Pareto-dominated by $(10, 10)$.",
      },
      {
        id: "t18-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Classic 2x2 Game) with List-II (Equilibrium Structure):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Prisoner's Dilemma" },
            { key: "B", text: "Matching Pennies" },
            { key: "C", text: "Battle of the Sexes" },
            { key: "D", text: "Stag Hunt" },
          ],
          rightItems: [
            { key: "I", text: "Two asymmetric coordination pure NE plus one mixed NE" },
            { key: "II", text: "Zero-sum pure conflict with zero pure-strategy NE" },
            { key: "III", text: "Unique dominant-strategy NE that is Pareto inferior" },
            { key: "IV", text: "Two pure NE: one payoff-dominant and one risk-dominant" },
          ],
        },
        options: [
          "A-III, B-II, C-I, D-IV",
          "A-II, B-III, C-I, D-IV",
          "A-III, B-II, C-IV, D-I",
          "A-IV, B-I, C-II, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Prisoner's Dilemma yields a Pareto-inefficient dominant-strategy NE (A-III); Matching Pennies has only a mixed-strategy NE (B-II); Battle of the Sexes has two coordinated pure NE with opposite preferences (C-I); Stag Hunt pits the payoff-dominant Stag outcome against the safer Hare equilibrium (D-IV).",
      },
      {
        id: "t18-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements about sequential extensive-form games:",
        assertion:
          "Every Subgame Perfect Nash Equilibrium (SPNE) is a Nash Equilibrium, but not every Nash Equilibrium is an SPNE.",
        reason:
          "Backward induction eliminates Nash equilibria sustained by non-credible threats off the equilibrium path—actions that would not be optimal to carry out if that subgame were actually reached.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Selten's Subgame Perfection refines the Nash equilibrium set by requiring sequential rationality in every subgame. Consequently, SPNE is a strict subset of NE whenever naive Nash equilibria rely on empty/non-credible off-path threats.",
      },
      {
        id: "t18-q5",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Examine the following two statements on game-theoretic solution concepts:",
        statement1:
          "Iterated Elimination of Strictly Dominated Strategies (IESDS) always yields the same surviving set of strategies regardless of the order in which strictly dominated strategies are deleted.",
        statement2:
          "Nash's Existence Theorem guarantees that every finite simultaneous game has at least one pure-strategy Nash equilibrium.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "IESDS is strictly order-independent (Statement I is correct). However, Nash's Existence Theorem guarantees at least one Nash equilibrium only once **mixed strategies** are allowed; games like Matching Pennies have no pure-strategy NE (Statement II is incorrect).",
      },
    ],
  },
  {
    id: "general-equilibrium-welfare",
    unitId: "microeconomics",
    order: 9,
    syllabusCode: "1.9",
    syllabusOrigin: "official",
    expectedMarks: 7.4,
    pyqCount: 13,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 3,
      "2024": 2,
      "2025": 2,
      "2026-s1": 2,
      "2026-s2": 2,
    },
    title: "General Equilibrium, Efficiency & Welfare Economics",
    subtitle:
      "Edgeworth Box, Contract Curve, Walras' Law, Three Marginal Conditions of Pareto Optimality, Fundamental Welfare Theorems, Kaldor-Hicks, Bergson-Samuelson, Arrow's Impossibility & Externalities.",
    estimatedMinutes: 30,
    tags: [
      "Edgeworth Box",
      "Walras Law",
      "Pareto Optimality",
      "Welfare Theorems",
      "Kaldor-Hicks",
      "Arrow Impossibility",
      "Externalities",
    ],
    sections: [],
    quiz: [
      {
        id: "t19-q1",
        questionType: "match-following",
        yearTag: "PYQ Concept 2026",
        prompt: "Match List-I (General Equilibrium / Efficiency Concept) with List-II (Mathematical Condition):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Efficiency in Exchange (Contract Curve)" },
            { key: "B", text: "Efficiency in Production (Input Allocation)" },
            { key: "C", text: "Product-Mix (Top-Level) Efficiency" },
            { key: "D", text: "Walras' Law Identity" },
          ],
          rightItems: [
            { key: "I", text: "$\\sum_{i=1}^n p_i z_i(p) \\equiv 0$ for all positive price vectors" },
            { key: "II", text: "$MRS_{XY}^A = MRS_{XY}^B$" },
            { key: "III", text: "$MRTS_{LK}^X = MRTS_{LK}^Y$" },
            { key: "IV", text: "$MRT_{XY} = MRS_{XY}^A = MRS_{XY}^B$" },
          ],
        },
        options: [
          "A-II, B-III, C-IV, D-I",
          "A-III, B-II, C-IV, D-I",
          "A-II, B-III, C-I, D-IV",
          "A-IV, B-I, C-III, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Exchange efficiency equates consumers' $MRS$ (A-II); input efficiency equates firms' $MRTS$ (B-III); product-mix efficiency aligns $MRT$ with $MRS$ (C-IV); Walras' Law states aggregate value of excess demand is identically zero (D-I).",
      },
      {
        id: "t19-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In a pure-exchange Edgeworth Box with total endowments $\\bar{X} = 10$ and $\\bar{Y} = 20$, Consumer A has utility $U_A = X_A Y_A$ and Consumer B has utility $U_B = X_B Y_B$. What is the equation of the Contract Curve?",
        options: ["$Y_A = 2X_A$", "$Y_A = 0.5 X_A$", "$Y_A = 20 - 2X_A$", "$X_A + Y_A = 30$"],
        correctIndex: 0,
        explanation:
          "Along the Contract Curve, $MRS_{XY}^A = MRS_{XY}^B$, which gives $\\frac{Y_A}{X_A} = \\frac{Y_B}{X_B} = \\frac{20 - Y_A}{10 - X_A}$. Cross-multiplying yields $Y_A(10 - X_A) = X_A(20 - Y_A) \\implies 10 Y_A = 20 X_A \\implies Y_A = 2X_A$.",
      },
      {
        id: "t19-q3",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2023",
        prompt: "Consider the following statements regarding the Fundamental Theorems of Welfare Economics:",
        assertion:
          "While the First Fundamental Theorem holds under local non-satiation without requiring convexity, the Second Fundamental Theorem critically requires convex preferences and production sets.",
        reason:
          "Supporting an arbitrary Pareto-efficient allocation as a competitive equilibrium relies on the Separating Hyperplane Theorem and non-distortionary lump-sum wealth transfers.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "The First Theorem proves every price-taking competitive equilibrium is Pareto efficient using only local non-satiation. Conversely, the Second Theorem uses the Separating Hyperplane Theorem to find supporting equilibrium prices for any Pareto optimum, which strictly requires convex upper contour and production sets plus lump-sum transfers.",
      },
      {
        id: "t19-q4",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Which statement accurately summarizes Kenneth Arrow's Impossibility Theorem (1951) for a society choosing among three or more alternatives?",
        options: [
          "No social welfare function over ordinal preferences can satisfy Unrestricted Domain, Weak Pareto, Independence of Irrelevant Alternatives, and Non-Dictatorship simultaneously",
          "Pairwise majority voting always satisfies transitivity provided voters hold unrestricted ordinal preferences",
          "Allowing cardinal interpersonal utility comparisons makes Arrow's impossibility result hold even more strictly",
          "Amartya Sen proved that Weak Pareto and Non-Dictatorship alone cannot coexist in any society",
        ],
        correctIndex: 0,
        explanation:
          "Arrow proved that with $\\ge 3$ social alternatives and ordinal non-comparable utilities, the four axioms—Unrestricted Domain (U), Weak Pareto (P), Independence of Irrelevant Alternatives (IIA), and Non-Dictatorship (D)—are mutually inconsistent. Single-peaked preferences (Black) or cardinal comparisons bypass the impossibility.",
      },
      {
        id: "t19-q5",
        questionType: "statement",
        yearTag: "PYQ Concept 2023",
        prompt: "Evaluate the following two statements on compensation criteria and externalities:",
        statement1:
          "The Scitovsky Reversal Paradox demonstrates that two states A and B can simultaneously pass the Kaldor-Hicks potential compensation test over each other because relative prices and income distributions change.",
        statement2:
          "According to the Coase Theorem, clearly defined property rights ensure private bargaining achieves Pareto efficiency in the presence of externalities even when transaction costs are high and the number of affected parties is very large.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct: Scitovsky showed Kaldor-Hicks can suffer reversal paradoxes, leading to his Double Criterion. Statement II is incorrect: the Coase Theorem strictly requires **negligible transaction costs** and breaks down when the number of affected parties is large.",
      },
    ],
  },
  {
    id: "market-failure-asymmetric-information",
    unitId: "microeconomics",
    order: 10,
    syllabusCode: "1.10",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 0.6,
    pyqCount: 1,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 1,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Market Failure & Asymmetric Information",
    subtitle:
      "Hidden characteristics vs hidden action, Akerlof's Market for Lemons (Adverse Selection), Spence Signaling, Rothschild-Stiglitz Screening, Moral Hazard & Principal-Agent incentives.",
    estimatedMinutes: 18,
    tags: [
      "Market Failure",
      "Asymmetric Information",
      "Adverse Selection",
      "Akerlof",
      "Spence Signaling",
      "Screening",
      "Moral Hazard",
      "Principal-Agent",
    ],
    sections: [],
    quiz: [
      {
        id: "t110-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In an Akerlof used-car market, $50\\%$ of cars are high-quality ('peaches') and $50\\%$ are low-quality ('lemons'). Buyers value a peach at ₹10 lakh and a lemon at ₹4 lakh, whereas sellers' minimum reservation prices are ₹8 lakh for a peach and ₹3 lakh for a lemon. If buyers observe only the $50:50$ market odds, what happens in equilibrium?",
        options: [
          "Only lemons are traded at a price between ₹3 lakh and ₹4 lakh, as peach owners exit the market",
          "Both peaches and lemons trade at the expected pooling price of ₹7 lakh",
          "The entire market collapses completely and zero cars are traded",
          "Peaches trade at ₹9 lakh and lemons trade at ₹3.5 lakh",
        ],
        correctIndex: 0,
        explanation:
          "Under $50:50$ pooling, buyers' maximum willingness to pay is $\\bar{V} = 0.5(10) + 0.5(4) = ₹7$ lakh. Because $₹7\\text{ lakh} < ₹8\\text{ lakh}$ (peach sellers' reservation price), peach owners refuse to sell. Recognizing only lemons remain, buyers drop their offer to $₹4$ lakh, so only lemons trade between $₹3$ lakh and $₹4$ lakh.",
      },
      {
        id: "t110-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the following Assertion (A) and Reason (R) on job-market signaling:",
        assertion:
          "In Michael Spence's signaling model, education can credibly separate high-ability workers from low-ability workers even when schooling adds zero direct productivity.",
        reason:
          "Separating equilibrium requires the single-crossing property, meaning the marginal cost of acquiring education is strictly lower for high-ability workers than for low-ability workers.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Because education is cheaper for high-ability individuals (single-crossing), there exists a threshold $e^*$ worth attaining for high types to earn $w_H$ yet too expensive for low types to mimic. Thus pure signaling separates types even without human-capital enhancement.",
      },
      {
        id: "t110-q3",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023",
        prompt: "Match List-I (Information Economist) with List-II (Landmark Contribution):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "George Akerlof (1970)" },
            { key: "B", text: "Michael Spence (1973)" },
            { key: "C", text: "Rothschild & Stiglitz (1976)" },
            { key: "D", text: "Shapiro & Stiglitz (1984)" },
          ],
          rightItems: [
            { key: "I", text: "Insurance screening: no pooling equilibrium; low-risk types get partial coverage" },
            { key: "II", text: "Adverse selection & quality unraveling in the Market for Lemons" },
            { key: "III", text: "Efficiency wages above market clearing deter worker shirking" },
            { key: "IV", text: "Informed workers use costly education signals satisfying single-crossing" },
          ],
        },
        options: [
          "A-II, B-IV, C-I, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-II, B-IV, C-III, D-I",
          "A-I, B-III, C-II, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "Akerlof analyzed adverse selection in used cars (A-II); Spence introduced job-market signaling (B-IV); Rothschild-Stiglitz formulated competitive insurance screening (C-I); Shapiro-Stiglitz linked efficiency wages and involuntary unemployment to moral hazard shirking (D-III).",
      },
      {
        id: "t110-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following two statements on asymmetric information:",
        statement1:
          "Adverse selection arises from hidden characteristics prior to contracting, whereas moral hazard arises from hidden actions taken after a contract is signed.",
        statement2:
          "In the competitive Rothschild-Stiglitz screening model, high-risk individuals are restricted to partial insurance (high deductibles) while low-risk individuals receive full insurance.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I accurately distinguishes ex-ante adverse selection from ex-post moral hazard. Statement II reverses the Rothschild-Stiglitz separating contract: **high-risk** buyers receive **full insurance** at the high-risk premium, while **low-risk** buyers accept **partial insurance (deductible)** so high-risk types do not mimic them.",
      },
      {
        id: "t110-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In a Principal-Agent model with unobservable effort $e$ and noisy output $y = e + \\varepsilon$ ($\\text{Var}(\\varepsilon) = \\sigma^2$), if the agent is strictly risk-averse ($r > 0$), what characterizes the optimal linear incentive contract $w(y) = \\alpha + \\beta y$?",
        options: [
          "$0 < \\beta < 1$, balancing effort incentives against costly risk-bearing, with $\\beta^*$ falling as $\\sigma^2$ or $r$ increases",
          "$\\beta = 1$ (full residual claimancy) is always optimal regardless of agent risk aversion",
          "$\\beta = 0$ (pure fixed wage) induces first-best effort when monitoring is impossible",
          "$\\beta^*$ increases whenever output noise $\\sigma^2$ increases",
        ],
        correctIndex: 0,
        explanation:
          "Optimal incentive intensity satisfies $\\beta^* = \\frac{1}{1 + r \\sigma^2 c''(e)} \\in (0, 1)$. Higher risk aversion ($r$) or greater output variance ($\\sigma^2$) raises the risk premium required by the agent, reducing the optimal incentive slope $\\beta^*$.",
      },
    ],
  },
];
