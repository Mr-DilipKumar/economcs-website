import type { Topic } from "@/types/syllabus";

export const MICROECONOMICS_PART1: Topic[] = [
  {
    id: "consumer-theory-behaviour",
    unitId: "microeconomics",
    order: 1,
    syllabusCode: "1.1",
    syllabusOrigin: "official",
    expectedMarks: 17.1,
    pyqCount: 30,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 3,
      "2023-s1": 5,
      "2023-s2": 3,
      "2024": 6,
      "2025": 2,
      "2026-s1": 5,
      "2026-s2": 6,
    },
    title: "Consumer Theory & Behaviour",
    subtitle:
      "Demand & elasticities, cardinal & ordinal utility, indifference curves, MRS, WARP/SARP Revealed Preference Theory, and Consumer Surplus.",
    estimatedMinutes: 35,
    isDeepChapter: true,
    tags: [
      "Demand & Elasticity",
      "Cardinal vs Ordinal Utility",
      "Indifference Curves",
      "MRS",
      "WARP & SARP",
      "Consumer Surplus",
    ],
    sections: [],
    quiz: [
      {
        id: "t11-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "A linear inverse demand curve is given by $P = 60 - 2Q$. At what price $P$ is Total Revenue ($TR$) maximized, and what is the absolute price elasticity of demand $|\\varepsilon_p|$ at $P = 40$?",
        options: [
          "$TR$ is maximized at $P = 30$, and $|\\varepsilon_p| = 2$ at $P = 40$",
          "$TR$ is maximized at $P = 40$, and $|\\varepsilon_p| = 1.5$ at $P = 40$",
          "$TR$ is maximized at $P = 30$, and $|\\varepsilon_p| = 0.5$ at $P = 40$",
          "$TR$ is maximized at $P = 15$, and $|\\varepsilon_p| = 2$ at $P = 40$",
        ],
        correctIndex: 0,
        explanation:
          "Since $TR = PQ = 60Q - 2Q^2$, setting $MR = 60 - 4Q = 0$ yields $Q = 15$ and $P = 60 - 2(15) = 30$ (the midpoint where $|\\varepsilon_p| = 1$). Rewriting demand as $Q = 30 - 0.5P$, at $P = 40$ we have $Q = 10$, so $|\\varepsilon_p| = |\\frac{dQ}{dP}| \\cdot \\frac{P}{Q} = 0.5 \\times \\frac{40}{10} = 2$.",
      },
      {
        id: "t11-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Examine the following statements regarding Preference Axioms and Utility Representation:",
        assertion:
          "Lexicographic preferences satisfy Completeness, Transitivity, and Strong Monotonicity, yet they cannot be represented by any real-valued utility function.",
        reason:
          "Lexicographic preferences violate the Continuity axiom, causing upper and lower contour sets to fail the closedness requirement of Debreu's theorem.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Under lexicographic ordering, bundle $(x_1, y_1) \\succ (x_2, y_2)$ whenever $x_1 > x_2$ regardless of how large $y_2$ is. Because small changes in $x$ cause discontinuous jumps in preference, the **Continuity** axiom is violated, making any continuous or real-valued utility representation impossible.",
      },
      {
        id: "t11-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Utility Function) with List-II (Defining Demand / Preference Property):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Cobb-Douglas: $U = X^{0.3}Y^{0.7}$" },
            { key: "B", text: "Leontief: $U = \\min\\{2X, 5Y\\}$" },
            { key: "C", text: "Quasilinear: $U = \\sqrt{X} + Y$" },
            { key: "D", text: "Stone-Geary: $U = (X - 2)^{0.5}(Y - 3)^{0.5}$" },
          ],
          rightItems: [
            { key: "I", text: "Zero elasticity of substitution ($\\sigma = 0$)" },
            { key: "II", text: "Non-homothetic linear Engel curve with subsistence intercept" },
            { key: "III", text: "Constant budget shares and cross-price elasticity $\\varepsilon_{xy} = 0$" },
            { key: "IV", text: "Zero income effect for Good $X$ at interior optimum" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-I, B-III, C-IV, D-II",
          "A-II, B-I, C-IV, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Cobb-Douglas spends constant shares $0.3$ and $0.7$ with zero cross-price elasticity (A-III); Leontief has L-shaped ICs with $\\sigma = 0$ (B-I); Quasilinear utility has parallel vertical ICs giving zero income effect for $X$ (C-IV); Stone-Geary introduces subsistence minima $\\gamma_x=2, \\gamma_y=3$, shifting Engel curves away from the origin (D-II).",
      },
      {
        id: "t11-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2026",
        prompt: "Consider the following two statements on Consumer Surplus and Hicksian Welfare Measures:",
        statement1:
          "When the price of a normal good falls (holding money income constant), the welfare gain satisfies $CV < \\Delta CS < EV$.",
        statement2:
          "If consumer preferences are quasilinear in the numeraire good $Y$ ($U = v(X) + Y$) at an interior optimum, then $CV = \\Delta CS = EV$ exactly.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "For a normal good whose price falls, $U^1 > U^0$ implies $h(p, U^0) < x(p, M) < h(p, U^1)$ across intermediate prices, making $CV < \\Delta CS < EV$ (Statement I correct). With quasilinear utility, the income effect on $X$ is zero, so Hicksian and Marshallian demand curves for $X$ coincide and $CV = \\Delta CS = EV$ (Statement II correct).",
      },
      {
        id: "t11-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "A consumer buys bundle $Q^0 = (4, 5)$ at prices $P^0 = (5, 2)$, and buys bundle $Q^1 = (2, 9)$ at prices $P^1 = (1, 4)$. Which statement is strictly true under Samuelson's Weak Axiom of Revealed Preference (WARP)?",
        options: [
          "WARP is violated because $Q^0$ is revealed preferred to $Q^1$ and $Q^1$ is revealed preferred to $Q^0$",
          "WARP is satisfied because $Q^0$ was unaffordable at prices $P^1$",
          "WARP is satisfied because $Q^1$ was unaffordable at prices $P^0$",
          "WARP is inconclusive without knowing the consumer's utility function",
        ],
        correctIndex: 0,
        explanation:
          "Compute expenditures: at $P^0 = (5, 2)$, $P^0 \\cdot Q^0 = 5(4)+2(5) = 30$ while $P^0 \\cdot Q^1 = 5(2)+2(9) = 28 \\le 30$, so $Q^0 \\succ^D Q^1$. At $P^1 = (1, 4)$, $P^1 \\cdot Q^1 = 1(2)+4(9) = 38$ while $P^1 \\cdot Q^0 = 1(4)+4(5) = 24 \\le 38$, so $Q^1 \\succ^D Q^0$. Having both $Q^0 \\succ^D Q^1$ and $Q^1 \\succ^D Q^0$ directly violates WARP.",
      },
    ],
  },
  {
    id: "consumer-theory-slutsky-decomposition",
    unitId: "microeconomics",
    order: 2,
    syllabusCode: "1.2",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 2.9,
    pyqCount: 5,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 1,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Income & Substitution Effects: Slutsky & Hicks",
    subtitle:
      "Slutsky and Hicks price decompositions, Normal/Inferior/Giffen goods, Price & Income Consumption Curves (PCC/ICC), and Engel Curves.",
    estimatedMinutes: 26,
    isDeepChapter: true,
    tags: [
      "Slutsky Equation",
      "Hicks",
      "Giffen Good",
      "Engel Curve",
      "PCC & ICC",
      "Engel Aggregation",
    ],
    sections: [],
    quiz: [
      {
        id: "t12-q1",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements on consumer demand theory:",
        assertion:
          "A Giffen good must necessarily be an inferior good, and its Hicksian compensated demand curve slopes upward.",
        reason:
          "For a Giffen good, the negative income effect from a price fall outweighs the positive substitution effect.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 3,
        explanation:
          "Read (A) carefully: while every Giffen good IS inferior, its **Hicksian (compensated) demand curve ALWAYS slopes downward** ($\\partial h_x / \\partial P_x \\le 0$) because it isolates only the substitution effect! Thus (A) is **false**, while (R) is **true**.",
      },
      {
        id: "t12-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "A consumer spends $25\\%$ of her income on Good $X$ ($s_x = 0.25$). The income elasticity of demand for Good $X$ is $\\eta_x = 1.6$, and the uncompensated (Marshallian) own-price elasticity is $\\varepsilon_{xx} = -1.0$. Using the Slutsky equation in elasticity form, what is the compensated (Hicksian) own-price elasticity $\\varepsilon_{xx}^c$?",
        options: ["$-0.6$", "$-1.4$", "$-0.4$", "$-0.8$"],
        correctIndex: 0,
        explanation:
          "By the Slutsky elasticity identity: $\\varepsilon_{xx} = \\varepsilon_{xx}^c - s_x \\eta_x \\implies \\varepsilon_{xx}^c = \\varepsilon_{xx} + s_x \\eta_x = -1.0 + (0.25 \\times 1.6) = -1.0 + 0.4 = -0.6$.",
      },
      {
        id: "t12-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "A consumer spends $40\\%$ of her income on Good $X$ and $60\\%$ on Good $Y$. If the income elasticity of demand for Good $X$ is $\\eta_X = 1.6$, what must the income elasticity of demand for Good $Y$ ($\\eta_Y$) be?",
        options: ["$0.6$", "$0.4$", "$1.2$", "$-0.6$"],
        correctIndex: 0,
        explanation:
          "By the **Engel Aggregation** identity $s_X \\eta_X + s_Y \\eta_Y = 1$: $0.4(1.6) + 0.6 \\eta_Y = 1 \\implies 0.64 + 0.6 \\eta_Y = 1 \\implies 0.6 \\eta_Y = 0.36 \\implies \\eta_Y = 0.6$ (a normal necessity).",
      },
      {
        id: "t12-q4",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Utility / Good Case) with List-II (Decomposition or Engel Property):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Leontief utility $U = \\min\\{2X, 3Y\\}$" },
            { key: "B", text: "Quasilinear utility $U = \\ln X + Y$" },
            { key: "C", text: "Cobb-Douglas $U = X^{0.4}Y^{0.6}$" },
            { key: "D", text: "Giffen Good" },
          ],
          rightItems: [
            { key: "I", text: "Horizontal PCC and unit price elasticity ($|\\varepsilon_{xx}| = 1$)" },
            { key: "II", text: "Zero substitution effect ($SE = 0$) at the optimal kink" },
            { key: "III", text: "Negative income effect outweighs substitution effect ($|IE| > |SE|$)" },
            { key: "IV", text: "Zero income effect ($IE = 0$) for Good $X$ at interior optimum" },
          ],
        },
        options: [
          "A-II, B-IV, C-I, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-II, B-I, C-IV, D-III",
          "A-I, B-IV, C-II, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Leontief kinks prevent substitution ($SE = 0$, A-II); Quasilinear utility implies all income changes go to $Y$ ($IE_X = 0$, B-IV); Cobb-Douglas keeps $Y^*$ fixed as $P_x$ changes, making PCC horizontal with $|\\varepsilon_{xx}| = 1$ (C-I); Giffen goods require $|IE| > |SE|$ (D-III).",
      },
      {
        id: "t12-q5",
        questionType: "statement",
        yearTag: "PYQ Concept 2023",
        prompt: "Examine the following two statements on Compensation & Price Consumption Curves:",
        statement1:
          "Following a price drop in a normal good, Slutsky compensated income leaves the consumer on a strictly higher indifference curve than Hicks compensated income for discrete price changes.",
        statement2:
          "If the Price Consumption Curve (PCC) for Good $X$ slopes downward as $P_x$ falls, then demand for Good $X$ is price elastic ($|\\varepsilon_x| > 1$).",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Statement I is **correct**: holding purchasing power constant at the old bundle $A$ lets the consumer substitute along the new price line through $A$ to reach a higher indifference curve than $IC_1$. Statement II is **correct**: a downward-sloping PCC means consumption of $Y$ falls as $P_x$ drops, so expenditure on $X$ ($P_x X = M - P_y Y$) increases—the hallmark of elastic demand ($|\\varepsilon_x| > 1$).",
      },
    ],
  },
  {
    id: "choice-under-uncertainty",
    unitId: "microeconomics",
    order: 3,
    syllabusCode: "1.3",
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
    title: "Choice Under Uncertainty & Risk",
    subtitle:
      "Von Neumann-Morgenstern Expected Utility Theory, risk aversion/neutrality/loving, Jensen's inequality, certainty equivalent, risk premium & insurance.",
    estimatedMinutes: 18,
    tags: [
      "Expected Utility",
      "VNM Axioms",
      "Risk Aversion",
      "Arrow-Pratt",
      "Certainty Equivalent",
      "Insurance",
    ],
    sections: [],
    quiz: [
      {
        id: "t13-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "A consumer has Bernoulli utility $u(W) = \\sqrt{W}$ and faces a $50$-$50$ lottery that pays either INR $100$ or INR $400$. What are the Certainty Equivalent ($CE$) and Risk Premium ($\\pi$) of this lottery?",
        options: [
          "$CE = 225$ and $\\pi = 25$",
          "$CE = 250$ and $\\pi = 0$",
          "$CE = 200$ and $\\pi = 50$",
          "$CE = 15$ and $\\pi = 235$",
        ],
        correctIndex: 0,
        explanation:
          "Expected wealth is $E[W] = 0.5(100) + 0.5(400) = 250$. Expected utility is $E[u(W)] = 0.5\\sqrt{100} + 0.5\\sqrt{400} = 0.5(10) + 0.5(20) = 15$. Solving $u(CE) = \\sqrt{CE} = 15$ gives $CE = 225$, so the Risk Premium is $\\pi = E[W] - CE = 250 - 225 = 25$.",
      },
      {
        id: "t13-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "For the logarithmic Bernoulli utility function $u(W) = \\ln W$ ($W > 0$), what are the Arrow-Pratt measures of Absolute Risk Aversion $A(W)$ and Relative Risk Aversion $R(W)$?",
        options: [
          "$A(W) = 1/W$ (DARA) and $R(W) = 1$ (CRRA)",
          "$A(W) = 1$ (CARA) and $R(W) = W$",
          "$A(W) = -1/W$ and $R(W) = -1$",
          "$A(W) = 1/W^2$ and $R(W) = 1/W$",
        ],
        correctIndex: 0,
        explanation:
          "Here $u'(W) = 1/W$ and $u''(W) = -1/W^2$. Therefore $A(W) = -\\frac{u''(W)}{u'(W)} = \\frac{1/W^2}{1/W} = \\frac{1}{W}$ (Decreasing Absolute Risk Aversion, DARA) and $R(W) = W \\cdot A(W) = 1$ (Constant Relative Risk Aversion, CRRA).",
      },
      {
        id: "t13-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the following statements regarding optimal insurance choice:",
        assertion:
          "When insurance is offered at an actuarially fair premium ($\\gamma = p$), a strictly risk-averse individual always purchases full insurance coverage ($q^* = D$).",
        reason:
          "At an actuarially fair premium, the first-order condition sets marginal utility of wealth equal across loss and no-loss states ($u'(W_L) = u'(W_{NL})$), which holds for strictly concave $u(W)$ only when $W_L = W_{NL}$.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "By Mossin's Theorem, $\\frac{p u'(W_L)}{(1-p) u'(W_{NL})} = \\frac{\\gamma}{1-\\gamma}$. When $\\gamma = p$, the ratio simplifies to $u'(W_L) = u'(W_{NL})$. Strict concavity ($u'' < 0$) implies $u'$ is strictly decreasing, forcing $W_L = W_{NL} \\implies q^* = D$.",
      },
      {
        id: "t13-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Examine the following two statements on VNM Expected Utility Theory:",
        statement1:
          "Von Neumann-Morgenstern Bernoulli utility functions remain valid under any strictly increasing monotonic transformation, just like ordinal utility under certainty.",
        statement2:
          "By Jensen's inequality, a strictly risk-averse consumer has a strictly concave Bernoulli utility function satisfying $E[u(W)] < u(E[W])$ for any non-degenerate lottery.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 3,
        explanation:
          "Statement I is **incorrect**: VNM utility functions are cardinal up to **positive affine** transformations $a u(W) + b$ ($a > 0$), NOT arbitrary monotonic transformations. Statement II is **correct**: strict concavity implies $E[u(W)] < u(E[W])$ via Jensen's inequality.",
      },
      {
        id: "t13-q5",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Uncertainty Concept) with List-II (Theoretical Feature):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "St. Petersburg Paradox" },
            { key: "B", text: "VNM Independence Axiom" },
            { key: "C", text: "Risk Neutrality" },
            { key: "D", text: "Actuarially Unfair Insurance ($\\gamma > p$)" },
          ],
          rightItems: [
            { key: "I", text: "Linear utility $u''(W) = 0$ and zero risk premium ($\\pi = 0$)" },
            { key: "II", text: "Strict risk-averter optimally buys partial insurance ($q^* < D$)" },
            { key: "III", text: "Infinite expected payoff resolved by concave $\\ln W$ utility" },
            { key: "IV", text: "Makes expected utility linear in probabilities; challenged by Allais" },
          ],
        },
        options: [
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-II, B-IV, C-I, D-III",
        ],
        correctIndex: 0,
        explanation:
          "St. Petersburg Paradox was resolved by Bernoulli using $\\ln W$ (A-III); Independence Axiom implies linearity in probabilities and is violated in the Allais Paradox (B-IV); Risk neutrality means $u''=0, \\pi=0$ (C-I); Positive loading ($\\gamma > p$) leads to partial coverage $q^* < D$ (D-II).",
      },
    ],
  },
  {
    id: "expenditure-function-duality",
    unitId: "microeconomics",
    order: 4,
    syllabusCode: "1.4",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.1,
    pyqCount: 2,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 1,
      "2026-s1": 1,
      "2026-s2": 0,
    },
    title: "Expenditure Function & Consumer Duality",
    subtitle:
      "Primal vs dual optimization, Indirect Utility, Expenditure Function properties, Hicksian vs Marshallian demand, Roy's Identity, Shephard's Lemma & CV/EV.",
    estimatedMinutes: 22,
    tags: [
      "Duality",
      "Indirect Utility",
      "Expenditure Function",
      "Roy's Identity",
      "Shephard's Lemma",
      "Hicksian Demand",
    ],
    sections: [],
    quiz: [
      {
        id: "t14-q1",
        questionType: "statement",
        yearTag: "PYQ Concept 2025",
        prompt: "Examine the following two statements regarding the Expenditure Function $e(P, U)$:",
        statement1:
          "The expenditure function $e(P, U)$ is homogeneous of degree one (HD1) in prices, non-decreasing in prices, and concave in prices.",
        statement2:
          "Differentiating the expenditure function $e(P, U)$ with respect to price $P_i$ directly yields the Marshallian demand function $x_i(P, M)$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: $e(P, U)$ represents minimum expenditure, which is HD1, non-decreasing, and concave in $P$. Statement II is **incorrect**: by Shephard's Lemma, $\\partial e(P, U)/\\partial P_i$ yields the **Hicksian (compensated) demand** $h_i(P, U)$, whereas Marshallian demand is obtained from $V(P, M)$ via Roy's Identity.",
      },
      {
        id: "t14-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "A consumer's indirect utility function is $V(P_x, P_y, M) = \\frac{M}{2 \\sqrt{P_x P_y}}$. Using **Roy's Identity**, what is the Marshallian demand function $X^*(P_x, P_y, M)$?",
        options: [
          "$\\frac{M}{2 P_x}$",
          "$\\frac{M}{P_x}$",
          "$\\frac{M}{2 \\sqrt{P_x}}$",
          "$\\frac{M}{4 P_x}$",
        ],
        correctIndex: 0,
        explanation:
          "Write $V = \\frac{1}{2} M P_x^{-1/2} P_y^{-1/2}$. Then $\\frac{\\partial V}{\\partial P_x} = -\\frac{1}{4} M P_x^{-3/2} P_y^{-1/2}$ and $\\frac{\\partial V}{\\partial M} = \\frac{1}{2} P_x^{-1/2} P_y^{-1/2}$. By Roy's Identity, $X^* = -\\frac{\\partial V / \\partial P_x}{\\partial V / \\partial M} = \\frac{1/4}{1/2} M P_x^{-1} = \\frac{M}{2 P_x}$.",
      },
      {
        id: "t14-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "If a consumer's expenditure function is $e(P_x, P_y, U) = 2 U P_x^{0.4} P_y^{0.6}$, what is the Hicksian (compensated) demand function $h_x(P_x, P_y, U)$?",
        options: [
          "$0.8 U \\left(\\frac{P_y}{P_x}\\right)^{0.6}$",
          "$1.2 U \\left(\\frac{P_x}{P_y}\\right)^{0.4}$",
          "$0.4 U \\left(\\frac{P_y}{P_x}\\right)^{0.6}$",
          "$2 U P_x^{-0.6} P_y^{0.6}$",
        ],
        correctIndex: 0,
        explanation:
          "By **Shephard's Lemma**, $h_x(P_x, P_y, U) = \\frac{\\partial e}{\\partial P_x} = 2 U (0.4) P_x^{-0.6} P_y^{0.6} = 0.8 U \\left(\\frac{P_y}{P_x}\\right)^{0.6}$.",
      },
      {
        id: "t14-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements comparing Hicksian welfare measures and Consumer Surplus:",
        assertion:
          "For a fall in the price of a normal good, the welfare gain ordering is $CV < \\Delta CS < EV$.",
        reason:
          "Because the good is normal and the price drop raises utility ($U^1 > U^0$), the Hicksian demand at the new utility lies above the Marshallian demand, which lies above the Hicksian demand at the old utility across intermediate prices.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "For a normal good, higher utility shifts Hicksian demand rightward. Hence over $p \\in (P^1, P^0)$, $h(p, U^0) < x(p, M) < h(p, U^1)$. Integrating from $P^1$ to $P^0$ immediately yields $CV < \\Delta CS < EV$.",
      },
      {
        id: "t14-q5",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Duality Equation / Property) with List-II (Economic Interpretation):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "$e(P, V(P, M)) = M$" },
            { key: "B", text: "$V(tP, tM) = V(P, M)$" },
            { key: "C", text: "$\\frac{\\partial^2 e}{\\partial P_i \\partial P_j} = \\frac{\\partial^2 e}{\\partial P_j \\partial P_i}$" },
            { key: "D", text: "$h_i(P, U) = x_i(P, e(P, U))$" },
          ],
          rightItems: [
            { key: "I", text: "Absence of money illusion in Indirect Utility (HD0)" },
            { key: "II", text: "Symmetry of the Slutsky substitution matrix ($S_{ij} = S_{ji}$)" },
            { key: "III", text: "Exact inversion between Expenditure and Indirect Utility" },
            { key: "IV", text: "Recovering Hicksian demand from Marshallian demand" },
          ],
        },
        options: [
          "A-III, B-I, C-II, D-IV",
          "A-I, B-III, C-II, D-IV",
          "A-III, B-I, C-IV, D-II",
          "A-II, B-IV, C-III, D-I",
        ],
        correctIndex: 0,
        explanation:
          "$e(P, V(P, M)) = M$ expresses value inversion between primal and dual (A-III); $V(tP, tM) = V(P, M)$ is HD0 / absence of money illusion (B-I); equality of mixed second partials of $e$ proves Slutsky symmetry (C-II); $h_i(P, U) = x_i(P, e(P, U))$ bridges Hicksian and Marshallian demands (D-IV).",
      },
    ],
  },
  {
    id: "production-costs-returns",
    unitId: "microeconomics",
    order: 5,
    syllabusCode: "1.5",
    syllabusOrigin: "official",
    expectedMarks: 9.1,
    pyqCount: 16,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 3,
      "2024": 3,
      "2025": 3,
      "2026-s1": 3,
      "2026-s2": 2,
    },
    title: "Production Theory & Cost Concepts",
    subtitle:
      "Short-run stages of production & Law of Variable Proportions, Returns to Scale, Cost functions (TC/AC/MC/Sunk/Opportunity), SAC-LAC Envelope & Cobb-Douglas/CES.",
    estimatedMinutes: 30,
    isDeepChapter: true,
    tags: [
      "Production Function",
      "Variable Proportions",
      "Returns to Scale",
      "CES & Euler",
      "Cost Curves",
      "SAC-LAC Envelope",
    ],
    sections: [],
    quiz: [
      {
        id: "t15-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "For the CES production function $Q = [0.5 K^{-0.5} + 0.5 L^{-0.5}]^{-2}$, what is the elasticity of substitution $\\sigma$?",
        options: ["$2/3$", "$2$", "$0.5$", "$1.5$"],
        correctIndex: 0,
        explanation:
          "Matching $Q = [\\alpha K^{-\\rho} + (1-\\alpha) L^{-\\rho}]^{-1/\\rho}$, we have $\\rho = 0.5$ (since $-1/\\rho = -2$). Therefore $\\sigma = \\frac{1}{1+\\rho} = \\frac{1}{1+0.5} = \\frac{2}{3}$.",
      },
      {
        id: "t15-q2",
        questionType: "statement",
        yearTag: "PYQ Concept 2025",
        prompt: "Examine the following two statements on Short-Run Production and Cost Duality:",
        statement1:
          "In the short run, Stage II (the economic region of production) begins where $AP_L$ reaches its maximum ($MP_L = AP_L$, $\\varepsilon_{Q,L} = 1$) and ends where $MP_L = 0$.",
        statement2:
          "For a firm with $TFC > 0$ and standard U-shaped cost curves, minimum $AVC$ occurs at the same output level where $AP_L$ is maximized, and minimum $ATC$ occurs at a strictly larger output than minimum $AVC$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are exact! Stage II spans from max $AP_L$ ($MP_L = AP_L, \\varepsilon_{Q,L}=1$) to max $TP_L$ ($MP_L = 0, \\varepsilon_{Q,L}=0$). Since $AVC = w/AP_L$, minimizing $AVC$ coincides with maximizing $AP_L$; and because $ATC = AVC + AFC$ with $AFC$ strictly falling, $\\min ATC$ lies to the right of $\\min AVC$.",
      },
      {
        id: "t15-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "The Long-Run Average Cost ($LAC$) curve is the lower envelope of Short-Run Average Cost ($SAC$) curves. At the minimum point of a U-shaped $LAC$, it is tangent to:",
        options: [
          "The minimum point of the corresponding $SAC$ curve (where $LMC = LAC = SMC = SAC$)",
          "The falling portion of the corresponding $SAC$ curve",
          "The rising portion of the corresponding $SAC$ curve",
          "The Short-Run Marginal Cost curve only, not $SAC$",
        ],
        correctIndex: 0,
        explanation:
          "To the left of minimum $LAC$, tangency occurs on the falling part of $SAC$; to the right, on the rising part; and **at the minimum of $LAC$**, tangency coincides with the minimum of $SAC$ where $LMC = LAC = SMC = SAC$.",
      },
      {
        id: "t15-q4",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2024",
        prompt: "Evaluate the following statements about Cobb-Douglas technology:",
        assertion:
          "For $Q = A K^{0.6} L^{0.6}$, paying every factor its marginal product would more than exhaust total output, even though the technology exhibits diminishing marginal product of labor.",
        reason:
          "By Euler's Theorem, $K \\cdot MP_K + L \\cdot MP_L = (\\alpha + \\beta) Q = 1.2 Q > Q$ (IRS), while $\\beta = 0.6 < 1$ implies $\\partial^2 Q / \\partial L^2 < 0$.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "With Increasing Returns to Scale ($n = 0.6 + 0.6 = 1.2 > 1$), Euler's Theorem states marginal-product factor payments total $1.2 Q > Q$. Simultaneously, holding $K$ fixed gives $\\partial^2 Q / \\partial L^2 = 0.6(-0.4) A K^{0.6} L^{-1.4} < 0$ (diminishing marginal returns to labor).",
      },
      {
        id: "t15-q5",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Production / Cost Concept) with List-II (Mathematical / Economic Property):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Shephard's Lemma on $C(w, r, Q)$" },
            { key: "B", text: "AC–MC Calculus Identity" },
            { key: "C", text: "Leontief Technology $\\min\\{3K, 4L\\}$" },
            { key: "D", text: "Economies of Scope" },
          ],
          rightItems: [
            { key: "I", text: "$\\frac{d(AC)}{dQ} = \\frac{MC - AC}{Q}$" },
            { key: "II", text: "$C(Q_1, Q_2) < C(Q_1, 0) + C(Q_2, 0)$" },
            { key: "III", text: "$L^c(w, r, Q) = \\frac{\\partial C}{\\partial w}$ (with $C$ concave and HD1 in $w, r$)" },
            { key: "IV", text: "Zero elasticity of substitution ($\\sigma = 0$)" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-I, B-III, C-IV, D-II",
          "A-II, B-I, C-IV, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Shephard's Lemma differentiates the HD1, price-concave cost function $C(w, r, Q)$ to recover conditional factor demand $L^c$ (A-III); differentiating $AC = TC/Q$ gives $(MC-AC)/Q$ (B-I); Leontief fixed-proportions technology has $\\sigma = 0$ (C-IV); Economies of Scope means subadditive joint production cost (D-II).",
      },
    ],
  },
];
