import type { Topic } from "@/types/syllabus";

export const MATHEMATICAL_METHODS_PART2: Topic[] = [
  {
    id: "difference-equations",
    unitId: "mathematical-methods",
    order: 9,
    syllabusCode: "4.9",
    syllabusOrigin: "official",
    expectedMarks: 0.6,
    pyqCount: 1,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Difference Equations & Discrete Economic Dynamics",
    subtitle:
      "First-order & second-order linear difference equations, complementary vs particular solutions, stability conditions ($|b| < 1$), Cobweb model & Samuelson Multiplier-Accelerator cycles.",
    estimatedMinutes: 18,
    tags: [
      "Difference Equations",
      "Cobweb Model",
      "Samuelson Cycle",
      "Stability",
      "Discrete Dynamics",
    ],
    sections: [],
    quiz: [
      {
        id: "t49-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Consider the first-order difference equation $y_t = -0.6\\,y_{t-1} + 32$ with initial condition $y_0 = 50$. What is the intertemporal equilibrium $y^*$ and the nature of its time path?",
        options: [
          "$y^* = 80$, monotonic convergence",
          "$y^* = 20$, explosive oscillations",
          "$y^* = 20$, damped oscillations converging to $20$",
          "$y^* = 53.33$, damped monotonic convergence",
        ],
        correctIndex: 2,
        explanation:
          "The stationary equilibrium is $y^* = \\frac{32}{1 - (-0.6)} = \\frac{32}{1.6} = 20$. Thus $y_t = (50 - 20)(-0.6)^t + 20 = 30(-0.6)^t + 20$. Since $-1 < -0.6 < 0$, the path exhibits damped oscillations converging to $20$.",
      },
      {
        id: "t49-q2",
        questionType: "mcq",
        prompt:
          "In a Cobweb market model where $Q_{dt} = 100 - 4P_t$ and $Q_{st} = -20 + 2P_{t-1}$, what is the equilibrium price $P^*$ and dynamic stability behavior?",
        options: [
          "$P^* = 20$; prices converge via damped oscillations because $d = 2 < b = 4$",
          "$P^* = 20$; prices diverge via explosive oscillations because $b > d$",
          "$P^* = 30$; prices oscillate with constant amplitude",
          "$P^* = 15$; prices converge monotonically without oscillating",
        ],
        correctIndex: 0,
        explanation:
          "Equating $Q_{dt} = Q_{st}$ gives $100 - 4P_t = -20 + 2P_{t-1} \\implies P_t = -0.5 P_{t-1} + 30$. Equilibrium is $P^* = \\frac{120}{6} = 20$. Because the root is $-0.5 \\in (-1, 0)$ (since $d = 2 < b = 4$), prices converge to $20$ through damped oscillations.",
      },
      {
        id: "t49-q3",
        questionType: "statement",
        prompt:
          "Consider the following statements regarding the first-order linear difference equation $y_t = b y_{t-1} + a$:",
        statement1:
          "When $b = 1$ and $a \\ne 0$, the particular equilibrium solution is given by $y^* = \\frac{a}{1 - b}$.",
        statement2:
          "When $b < -1$ and $y_0 \\ne y^*$, the complementary function $A b^t$ generates explosive (divergent) oscillations.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 3,
        explanation:
          "When $b = 1$, $1 - b = 0$ so $a/(1-b)$ is undefined; instead $y_p = at$ and the system drifts linearly without a stationary equilibrium (Statement I is false). For $b < -1$, $b^t$ alternates in sign while $|b|^t \\to \\infty$, yielding explosive oscillations (Statement II is true).",
      },
      {
        id: "t49-q4",
        questionType: "assertion-reason",
        prompt:
          "Evaluate the stability of business cycles in Samuelson's Multiplier-Accelerator model:",
        assertion:
          "In Samuelson's Multiplier-Accelerator model with MPC $\\beta \\in (0, 1)$ and accelerator $\\alpha > 0$, oscillatory cycles converge to equilibrium if and only if $\\alpha\\beta < 1$.",
        reason:
          "When the characteristic roots of $r^2 - \\beta(1+\\alpha)r + \\alpha\\beta = 0$ are complex conjugates, their common modulus is $|r| = \\sqrt{\\alpha\\beta}$, which satisfies $|r| < 1$ precisely when $\\alpha\\beta < 1$.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "For $r^2 + a_1 r + a_2 = 0$, the product of complex conjugate roots equals $a_2 = |r|^2$. Here $a_2 = \\alpha\\beta$, so $|r| = \\sqrt{\\alpha\\beta} < 1 \\iff \\alpha\\beta < 1$, which is also the third Schur stability condition.",
      },
      {
        id: "t49-q5",
        questionType: "match-following",
        prompt:
          "Match the parameter value $b$ in $y_t = b y_{t-1} + a$ ($y_0 \\ne y^*$) in List-I with its dynamic trajectory in List-II:",
        matchList: {
          leftTitle: "List-I (Root $b$)",
          rightTitle: "List-II (Dynamic Trajectory)",
          leftItems: [
            { key: "A", text: "$b = 1.5$" },
            { key: "B", text: "$b = 0.7$" },
            { key: "C", text: "$b = -0.4$" },
            { key: "D", text: "$b = -1.2$" },
          ],
          rightItems: [
            { key: "I", text: "Damped monotonic convergence" },
            { key: "II", text: "Explosive oscillatory divergence" },
            { key: "III", text: "Explosive monotonic divergence" },
            { key: "IV", text: "Damped oscillatory convergence" },
          ],
        },
        options: [
          "A-I, B-III, C-IV, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-III, B-I, C-II, D-IV",
          "A-II, B-IV, C-I, D-III",
        ],
        correctIndex: 1,
        explanation:
          "$b = 1.5 > 1$ diverges monotonically (III); $0 < 0.7 < 1$ converges monotonically (I); $-1 < -0.4 < 0$ oscillates with damping (IV); $b = -1.2 < -1$ oscillates explosively (II).",
      },
    ],
  },
  {
    id: "matrix-algebra-linear-programming",
    unitId: "mathematical-methods",
    order: 10,
    syllabusCode: "4.10",
    syllabusOrigin: "official",
    expectedMarks: 5.7,
    pyqCount: 10,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 2,
      "2023-s1": 1,
      "2023-s2": 3,
      "2024": 0,
      "2025": 2,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Matrices, Determinants & Eigenvalues",
    subtitle:
      "Special matrices (Symmetric, Skew-symmetric, Idempotent, Orthogonal, Singular), Determinant properties, Rank, Adjoint & Inverse, Trace, Eigenvalues/Cayley-Hamilton & Quadratic Forms.",
    estimatedMinutes: 25,
    tags: [
      "Matrices",
      "Determinants",
      "Idempotent",
      "Eigenvalues",
      "Cayley-Hamilton",
      "Quadratic Forms",
    ],
    sections: [],
    quiz: [
      {
        id: "t410-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "If $A$ is a $3 \\times 3$ non-singular matrix such that $\\det(A) = 4$, what is the value of $\\det(2 A^{-1})$?",
        options: ["$1/2$", "$8$", "$2$", "$32$"],
        correctIndex: 2,
        explanation:
          "Using $\\det(kB) = k^n \\det(B)$ for $n = 3$ and $\\det(A^{-1}) = 1/\\det(A)$: $\\det(2 A^{-1}) = 2^3 \\cdot \\frac{1}{\\det(A)} = 8 \\cdot \\frac{1}{4} = 2$.",
      },
      {
        id: "t410-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "In Ordinary Least Squares (OLS) with an $n \\times k$ full-rank regressor matrix $X$, the residual-maker matrix $M = I_n - X(X^T X)^{-1} X^T$ is symmetric and idempotent ($M^2 = M$). What are its eigenvalues and rank?",
        options: [
          "All eigenvalues equal $1$; $\\text{rank}(M) = n$",
          "Eigenvalues are $0$ (multiplicity $k$) and $1$ (multiplicity $n - k$); $\\text{rank}(M) = n - k$",
          "Eigenvalues are $-1$ and $+1$; $\\text{rank}(M) = k$",
          "All eigenvalues equal $0$; $\\text{rank}(M) = 0$",
        ],
        correctIndex: 1,
        explanation:
          "Any idempotent matrix has eigenvalues strictly in $\\{0, 1\\}$, and $\\text{rank}(M) = \\text{tr}(M) = \\text{tr}(I_n) - \\text{tr}(X(X^TX)^{-1}X^T) = n - \\text{tr}(I_k) = n - k$. Hence $n - k$ eigenvalues equal $1$ and $k$ equal $0$.",
      },
      {
        id: "t410-q3",
        questionType: "statement",
        prompt: "Consider the following statements on matrix algebra:",
        statement1:
          "The determinant of every skew-symmetric matrix of odd order is strictly zero.",
        statement2:
          "For any two conformable square matrices $A$ and $B$, $\\text{rank}(AB) = \\min(\\text{rank}(A), \\text{rank}(B))$ always holds with equality.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "If $A^T = -A$ and $n$ is odd, $\\det(A) = \\det(A^T) = \\det(-A) = (-1)^n \\det(A) = -\\det(A) \\implies \\det(A) = 0$ (Statement I true). However, $\\text{rank}(AB) \\le \\min(\\text{rank}(A), \\text{rank}(B))$ can be a strict inequality—for instance, two non-zero matrices can multiply to the zero matrix (Statement II false).",
      },
      {
        id: "t410-q4",
        questionType: "mcq",
        prompt:
          "Classify the definiteness of the quadratic form $Q(x_1, x_2) = -2x_1^2 + 4x_1 x_2 - 5x_2^2$.",
        options: [
          "Negative definite",
          "Positive definite",
          "Indefinite (saddle point)",
          "Positive semidefinite",
        ],
        correctIndex: 0,
        explanation:
          "Write $Q(x) = x^T A x$ with symmetric matrix $A = \\begin{pmatrix} -2 & 2 \\\\ 2 & -5 \\end{pmatrix}$. Leading principal minors: $D_1 = -2 < 0$ and $D_2 = (-2)(-5) - (2)^2 = 10 - 4 = 6 > 0$. Alternating signs ($D_1 < 0, D_2 > 0$) imply $Q$ is negative definite.",
      },
      {
        id: "t410-q5",
        questionType: "match-following",
        prompt:
          "Match each special matrix in List-I with its defining algebraic property in List-II:",
        matchList: {
          leftTitle: "List-I (Matrix Class)",
          rightTitle: "List-II (Algebraic Property)",
          leftItems: [
            { key: "A", text: "Idempotent ($A^2 = A$)" },
            { key: "B", text: "Orthogonal ($A^T A = I$)" },
            { key: "C", text: "Skew-Symmetric ($A^T = -A$)" },
            { key: "D", text: "Nilpotent ($A^k = 0$)" },
          ],
          rightItems: [
            { key: "I", text: "All main diagonal elements equal zero" },
            { key: "II", text: "Eigenvalues $\\in \\{0, 1\\}$ and $\\text{rank}(A) = \\text{tr}(A)$" },
            { key: "III", text: "All eigenvalues equal zero and $\\text{tr}(A) = 0$" },
            { key: "IV", text: "$A^{-1} = A^T$ and $\\det(A) = \\pm 1$" },
          ],
        },
        options: [
          "A-II, B-I, C-IV, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-III, B-IV, C-I, D-II",
          "A-II, B-IV, C-I, D-III",
        ],
        correctIndex: 3,
        explanation:
          "Idempotent matrices have eigenvalues in $\\{0, 1\\}$ with $\\text{rank} = \\text{tr}$ (II); orthogonal matrices satisfy $A^{-1} = A^T$ and $|A| = \\pm 1$ (IV); skew-symmetric matrices have $a_{ii} = -a_{ii} \\implies a_{ii} = 0$ (I); nilpotent matrices have all eigenvalues equal to $0$ (III).",
      },
    ],
  },
  {
    id: "system-of-linear-equations",
    unitId: "mathematical-methods",
    order: 11,
    syllabusCode: "4.11",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 1,
      "2024": 0,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Systems of Linear Equations & Leontief Input-Output",
    subtitle:
      "Rouché-Capelli Rank Theorem, Homogeneous vs Non-Homogeneous systems, Cramer's Rule, Matrix Inversion method, and Open/Closed Leontief Input-Output with Hawkins-Simon viability conditions.",
    estimatedMinutes: 22,
    tags: [
      "Rouche-Capelli",
      "Cramer's Rule",
      "Leontief",
      "Hawkins-Simon",
      "Linear Systems",
    ],
    sections: [],
    quiz: [
      {
        id: "t411-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "For a two-sector open Leontief economy with input coefficient matrix $A = \\begin{pmatrix} 0.2 & 0.4 \\\\ 0.3 & 0.5 \\end{pmatrix}$, are the **Hawkins-Simon conditions** satisfied?",
        options: [
          "No, because $\\det(I - A) < 0$",
          "Yes, because $(1 - a_{11}) = 0.8 > 0$, $(1 - a_{22}) = 0.5 > 0$, and $\\det(I - A) = 0.28 > 0$",
          "No, because column sums exceed $1$",
          "Yes, because $\\det(A) = 0$",
        ],
        correctIndex: 1,
        explanation:
          "$I - A = \\begin{pmatrix} 0.8 & -0.4 \\\\ -0.3 & 0.5 \\end{pmatrix}$. Both diagonal elements are positive ($0.8 > 0, 0.5 > 0$) and $\\det(I - A) = (0.8)(0.5) - (-0.4)(-0.3) = 0.40 - 0.12 = 0.28 > 0$. Both Hawkins-Simon viability conditions hold.",
      },
      {
        id: "t411-q2",
        questionType: "mcq",
        prompt:
          "For a square $n \\times n$ matrix $A$, the homogeneous system $Ax = 0$ has a **non-trivial solution** ($x \\ne 0$) if and only if:",
        options: [
          "$\\det(A) \\ne 0$",
          "$A$ is symmetric",
          "$\\det(A) = 0$ (equivalently, $\\text{rank}(A) < n$)",
          "$\\text{trace}(A) = 0$",
        ],
        correctIndex: 2,
        explanation:
          "If $\\det(A) \\ne 0$, $A^{-1}$ exists so $x = A^{-1}0 = 0$ uniquely. A non-zero solution exists if and only if $A$ is singular ($\\det(A) = 0$, i.e., $\\text{rank}(A) < n$).",
      },
      {
        id: "t411-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "By the Rouché-Capelli Theorem, if a non-homogeneous system $Ax = b$ of $3$ equations in $3$ unknowns has $\\text{rank}(A) = 2$ and $\\text{rank}([A \\mid b]) = 2$, the system possesses:",
        options: [
          "No solution (inconsistent)",
          "Infinitely many solutions with $1$ free parameter",
          "A unique solution",
          "Only the trivial solution $x = 0$",
        ],
        correctIndex: 1,
        explanation:
          "Since $\\text{rank}(A) = \\text{rank}([A \\mid b]) = 2$, the system is consistent. Because $r = 2 < n = 3$, there are infinitely many solutions with $n - r = 3 - 2 = 1$ free parameter.",
      },
      {
        id: "t411-q4",
        questionType: "statement",
        prompt:
          "Consider the following statements regarding Leontief Input-Output models ($A \\ge 0$):",
        statement1:
          "In an open Leontief system $X = AX + D$, if every column sum $\\sum_i a_{ij}$ is strictly less than $1$, the Hawkins-Simon viability conditions are guaranteed to hold.",
        statement2:
          "In a closed Leontief system $AX = X$, a non-trivial positive output vector $X > 0$ exists only when $\\det(I - A) \\ne 0$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is the Brauer-Solow sufficiency condition (each column sum $< 1$ implies positive value added in every sector and guarantees viability). Statement II is false: $AX = X \\iff (I - A)X = 0$ is homogeneous, so a non-trivial solution requires $\\det(I - A) = 0$ (i.e., $1$ is an eigenvalue of $A$).",
      },
      {
        id: "t411-q5",
        questionType: "mcq",
        prompt:
          "Using Cramer's Rule on the linear system $2x_1 + 3x_2 = 12$ and $x_1 - x_2 = 1$, what is the value of $x_1$?",
        options: ["$3$", "$2$", "$-3$", "$5$"],
        correctIndex: 0,
        explanation:
          "$\\det(A) = \\begin{vmatrix} 2 & 3 \\\\ 1 & -1 \\end{vmatrix} = -2 - 3 = -5$. Replacing column 1 with $b$: $\\det(A_1) = \\begin{vmatrix} 12 & 3 \\\\ 1 & -1 \\end{vmatrix} = -12 - 3 = -15$. Hence $x_1 = \\frac{-15}{-5} = 3$ (and $x_2 = 2$).",
      },
    ],
  },
  {
    id: "linear-programming",
    unitId: "mathematical-methods",
    order: 12,
    syllabusCode: "4.12",
    syllabusOrigin: "official",
    expectedMarks: 2.3,
    pyqCount: 4,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 1,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Linear Programming, Simplex & Duality",
    subtitle:
      "Standard LP formulation, Convex Feasible Region & Fundamental Theorem of LP, Graphical & Simplex basics (slack/surplus/artificial variables, degeneracy, unboundedness), Primal-Dual Symmetry, Strong Duality & Complementary Slackness.",
    estimatedMinutes: 22,
    tags: [
      "Linear Programming",
      "Simplex",
      "Duality",
      "Shadow Price",
      "Complementary Slackness",
    ],
    sections: [],
    quiz: [
      {
        id: "t412-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "If a Primal Linear Programming problem has $4$ decision variables and $6$ structural inequality constraints (excluding non-negativity), how many decision variables and structural constraints will its **Dual** have?",
        options: [
          "$4$ dual variables and $6$ dual constraints",
          "$6$ dual variables and $4$ dual constraints",
          "$10$ dual variables and $4$ dual constraints",
          "$6$ dual variables and $6$ dual constraints",
        ],
        correctIndex: 1,
        explanation:
          "Each primal structural constraint generates one dual variable ($6$ variables), and each primal decision variable generates one dual structural constraint ($4$ constraints).",
      },
      {
        id: "t412-q2",
        questionType: "mcq",
        prompt:
          "In a Linear Programming problem, if the $i$-th resource constraint is **non-binding** (has strictly positive slack $s_i^* > 0$) at optimality, what must be the value of its corresponding dual shadow price $y_i^*$?",
        options: [
          "Strictly positive",
          "Equal to $1$",
          "Zero ($y_i^* = 0$)",
          "Negative",
        ],
        correctIndex: 2,
        explanation:
          "By the Complementary Slackness Theorem ($s_i^* y_i^* = 0$), any resource that is not fully exhausted ($s_i^* > 0$) has zero marginal value at the optimum, so $y_i^* = 0$.",
      },
      {
        id: "t412-q3",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2026",
        prompt: "Evaluate the geometric basis of the Simplex algorithm:",
        assertion:
          "If a Linear Programming problem has a non-empty bounded feasible region and an optimal solution exists, at least one extreme (corner) point of the feasible set must be optimal.",
        reason:
          "The feasible set of an LP is the intersection of closed half-spaces (a convex polyhedron), and a linear objective attains its extrema at boundary vertices.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "This is the Fundamental Theorem of Linear Programming: convexity of the feasible polytope plus linearity of the objective guarantees an optimum is attained at a basic feasible (corner) point.",
      },
      {
        id: "t412-q4",
        questionType: "mcq",
        prompt:
          "In a Simplex maximization tableau, how is an **unbounded solution** detected before reaching optimality?",
        options: [
          "All coefficients in the objective row indicate optimality, yet an artificial variable remains positive in the basis",
          "Two rows tie in the minimum ratio test",
          "A basic variable takes the value zero",
          "An entering non-basic variable can improve $Z$, while all coefficients $a_{ik}$ in its pivot column are $\\le 0$",
        ],
        correctIndex: 3,
        explanation:
          "If an entering column has an improving marginal profit but every entry $a_{ik} \\le 0$, no positive ratio $b_i / a_{ik}$ exists to bound its increase; the entering variable can grow to $+\\infty$ without driving any current basic variable negative.",
      },
      {
        id: "t412-q5",
        questionType: "statement",
        prompt: "Consider the following statements on LP Duality:",
        statement1:
          "By the Weak Duality Theorem, for any feasible solution $x$ of a maximization primal and any feasible solution $y$ of its minimization dual, $c^T x \\le b^T y$.",
        statement2:
          "If the primal maximization LP has an unbounded optimal objective ($Z \\to +\\infty$), its dual LP also has an unbounded objective.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Weak Duality guarantees $c^T x \\le b^T y$ whenever both problems are feasible (Statement I true). Therefore, if the primal is unbounded above, no dual feasible $y$ can exist — the dual MUST be infeasible, not unbounded (Statement II false).",
      },
    ],
  },
  {
    id: "permutations-and-combinations",
    unitId: "mathematical-methods",
    order: 13,
    syllabusCode: "4.13",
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
    title: "Permutations, Combinations & Combinatorics",
    subtitle:
      "Fundamental Principle of Counting (Addition & Multiplication rules), $^n P_r$ vs $^n C_r$, permutations with repetition, circular permutations $(n-1)!$, committee/subset selection & Pascal identities.",
    estimatedMinutes: 17,
    tags: [
      "Permutations",
      "Combinations",
      "Counting",
      "Pascal Identity",
      "Circular Permutation",
    ],
    sections: [],
    quiz: [
      {
        id: "t413-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "In how many distinct ways can all the letters of the word `ECONOMICS` be arranged?",
        options: [
          "$9! = 362,880$",
          "$\\frac{9!}{4!} = 15,120$",
          "$\\frac{9!}{2!\\,2!} = 90,720$",
          "$\\frac{9!}{2!} = 181,440$",
        ],
        correctIndex: 2,
        explanation:
          "The word `ECONOMICS` has $9$ letters in total, in which `C` appears $2$ times and `O` appears $2$ times (all other letters `E, N, M, I, S` appear once). Hence distinct arrangements $= \\frac{9!}{2!\\,2!} = \\frac{362,880}{4} = 90,720$.",
      },
      {
        id: "t413-q2",
        questionType: "mcq",
        prompt:
          "A research panel of $4$ members is to be formed from $5$ macroeconomists and $4$ econometricians such that **at least $2$ econometricians** are included. In how many ways can this panel be formed?",
        options: ["$60$", "$81$", "$126$", "$45$"],
        correctIndex: 1,
        explanation:
          "Valid compositions (Econometricians, Macroeconomists): $(2, 2) \\to \\binom{4}{2}\\binom{5}{2} = 6 \\times 10 = 60$; $(3, 1) \\to \\binom{4}{3}\\binom{5}{1} = 4 \\times 5 = 20$; $(4, 0) \\to \\binom{4}{4}\\binom{5}{0} = 1$. Total $= 60 + 20 + 1 = 81$ (equivalently $\\binom{9}{4} - \\binom{5}{4} - \\binom{4}{1}\\binom{5}{3} = 126 - 5 - 40 = 81$).",
      },
      {
        id: "t413-q3",
        questionType: "mcq",
        prompt:
          "How many non-negative integer solutions $(x_1, x_2, x_3 \\ge 0)$ exist to the equation $x_1 + x_2 + x_3 = 10$?",
        options: ["$66$", "$36$", "$120$", "$220$"],
        correctIndex: 0,
        explanation:
          "Using Stars-and-Bars for $n = 10$ identical units and $r = 3$ variables ($x_i \\ge 0$): $\\binom{n + r - 1}{r - 1} = \\binom{10 + 3 - 1}{3 - 1} = \\binom{12}{2} = \\frac{12 \\times 11}{2} = 66$.",
      },
      {
        id: "t413-q4",
        questionType: "statement",
        prompt: "Evaluate the following two combinatorial statements:",
        statement1:
          "The number of circular arrangements of $n$ distinct people around a round table (distinguishing clockwise and counter-clockwise orders) is $(n - 1)!$.",
        statement2:
          "For all integers $1 \\le r \\le n$, Pascal's identity states that $^nC_r + {^nC_{r-1}} = {^{n+1}C_{r+1}}$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Circular arrangements around a distinct-handedness table equal $(n - 1)!$ (Statement I true). Pascal's identity states $^nC_r + {^nC_{r-1}} = {^{n+1}C_r}$, NOT ${^{n+1}C_{r+1}}$ (Statement II false).",
      },
      {
        id: "t413-q5",
        questionType: "mcq",
        prompt:
          "How many **non-empty subsets** can be formed from a set containing $6$ distinct policy instruments?",
        options: ["$64$", "$31$", "$36$", "$63$"],
        correctIndex: 3,
        explanation:
          "Each of the $6$ instruments can either be included or excluded ($2^6 = 64$ subsets total). Subtracting the single empty set $\\emptyset$ gives $2^6 - 1 = 63$ non-empty subsets.",
      },
    ],
  },
  {
    id: "mathematical-probability",
    unitId: "mathematical-methods",
    order: 14,
    syllabusCode: "4.14",
    syllabusOrigin: "official",
    expectedMarks: 2.3,
    pyqCount: 4,
    highWeightage: true,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 1,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Probability Theory, Conditional Events & Bayes' Theorem",
    subtitle:
      "Kolmogorov axioms, Addition & Multiplication laws, Conditional Probability, Independence vs Mutual Exclusivity trap, Law of Total Probability & Bayes' Posterior Updating.",
    estimatedMinutes: 23,
    tags: [
      "Probability",
      "Conditional Probability",
      "Independence",
      "Total Probability",
      "Bayes Theorem",
    ],
    sections: [],
    quiz: [
      {
        id: "t414-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Let $A$ and $B$ be two **statistically independent** events with $P(A) = 0.4$ and $P(B) = 0.5$. What is $P(A \\cup B)$?",
        options: ["$0.90$", "$0.70$", "$0.20$", "$0.60$"],
        correctIndex: 1,
        explanation:
          "By independence, $P(A \\cap B) = P(A)P(B) = 0.4 \\times 0.5 = 0.20$. Then $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.4 + 0.5 - 0.20 = 0.70$.",
      },
      {
        id: "t414-q2",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Examine the relationship between mutual exclusivity and statistical independence:",
        assertion:
          "Two events $A$ and $B$ with strictly positive probabilities $P(A) > 0$ and $P(B) > 0$ cannot be both mutually exclusive and statistically independent.",
        reason:
          "Mutual exclusivity forces $P(A \\cap B) = 0$, whereas independence requires $P(A \\cap B) = P(A)\\,P(B) > 0$, producing a direct contradiction.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "If $P(A) > 0$ and $P(B) > 0$, $P(A)P(B) > 0 \\ne 0$. Hence disjoint (mutually exclusive) positive-probability events can never satisfy $P(A \\cap B) = P(A)P(B)$.",
      },
      {
        id: "t414-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Factory I produces $60\\%$ of total output with a $2\\%$ defect rate, while Factory II produces $40\\%$ of output with a $5\\%$ defect rate. An item selected at random is found to be **defective**. What is the probability it was produced by **Factory II**?",
        options: ["$0.375$", "$0.500$", "$0.625$", "$0.400$"],
        correctIndex: 2,
        explanation:
          "By Bayes' Theorem: $P(F_1 \\cap D) = 0.60(0.02) = 0.012$ and $P(F_2 \\cap D) = 0.40(0.05) = 0.020$. Total defect rate $P(D) = 0.012 + 0.020 = 0.032$. Posterior $P(F_2 \\mid D) = \\frac{0.020}{0.032} = \\frac{5}{8} = 0.625$.",
      },
      {
        id: "t414-q4",
        questionType: "mcq",
        prompt:
          "Given $P(A) = 0.5$, $P(B) = 0.6$, and $P(A \\cup B) = 0.8$, what are the values of $P(A \\mid B)$ and $P(A^c \\cap B^c)$ respectively?",
        options: [
          "$0.3$ and $0.2$",
          "$0.6$ and $0.3$",
          "$0.5$ and $0.8$",
          "$0.5$ and $0.2$",
        ],
        correctIndex: 3,
        explanation:
          "First, $P(A \\cap B) = 0.5 + 0.6 - 0.8 = 0.3$. Thus $P(A \\mid B) = \\frac{0.3}{0.6} = 0.5$. By De Morgan's Law, $P(A^c \\cap B^c) = 1 - P(A \\cup B) = 1 - 0.8 = 0.2$.",
      },
      {
        id: "t414-q5",
        questionType: "statement",
        prompt: "Evaluate the following statements about probability laws:",
        statement1:
          "If events $A$ and $B$ are independent, then their complements $A^c$ and $B^c$ are also independent.",
        statement2:
          "For any two events $A$ and $B$ with $P(B) > 0$, $P(A \\mid B) + P(A^c \\mid B) = 1$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Both are true: $P(A^c \\cap B^c) = 1 - P(A \\cup B) = 1 - P(A) - P(B) + P(A)P(B) = (1 - P(A))(1 - P(B)) = P(A^c)P(B^c)$, and $P(\\cdot \\mid B)$ is a valid probability measure on $B$ so complementary conditional probabilities sum to $1$.",
      },
    ],
  },
  {
    id: "differential-equations",
    unitId: "mathematical-methods",
    order: 15,
    syllabusCode: "4.15",
    syllabusOrigin: "official",
    expectedMarks: 0.6,
    pyqCount: 1,
    isDeepChapter: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 1,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Differential Equations in Dynamic Economics",
    subtitle:
      "Order vs Degree of ODEs, Exact & Variable-Separable equations, First-order Linear ODE via Integrating Factor $e^{\\int P\\,dt}$, Bernoulli equations, Second-order constant-coefficient ODEs, Walrasian stability & Domar growth.",
    estimatedMinutes: 23,
    tags: [
      "Differential Equations",
      "Integrating Factor",
      "Domar Growth",
      "Solow Stability",
      "Walrasian Stability",
    ],
    sections: [],
    quiz: [
      {
        id: "t415-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "What are the **order** and **degree** respectively of the differential equation $\\left(\\frac{d^2 y}{dt^2}\\right)^3 + 5\\left(\\frac{dy}{dt}\right)^4 + y = \\sin t$?",
        options: [
          "Order $3$, Degree $2$",
          "Order $2$, Degree $3$",
          "Order $2$, Degree $4$",
          "Order $4$, Degree $3$",
        ],
        correctIndex: 1,
        explanation:
          "The highest derivative present is $\\frac{d^2 y}{dt^2}$ (order $= 2$), and its exponent (degree) is $3$. The power $4$ on the lower-order derivative $\\frac{dy}{dt}$ does not determine the degree.",
      },
      {
        id: "t415-q2",
        questionType: "mcq",
        prompt:
          "Find the definite solution $y(t)$ to the first-order linear ODE $\\frac{dy}{dt} + 3y = 12$ given the initial condition $y(0) = 10$.",
        options: [
          "$y(t) = 10 e^{-3t} + 4$",
          "$y(t) = 6 e^{3t} + 4$",
          "$y(t) = 6 e^{-3t} + 4$",
          "$y(t) = 4 e^{-3t} + 6$",
        ],
        correctIndex: 2,
        explanation:
          "The stationary equilibrium is $y^* = 12/3 = 4$. With integrating factor $e^{3t}$, $y(t) = (y(0) - y^*)e^{-3t} + y^* = (10 - 4)e^{-3t} + 4 = 6e^{-3t} + 4$, which converges monotonically to $4$.",
      },
      {
        id: "t415-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "In the Domar continuous-time growth model $\\frac{\\dot{I}(t)}{I(t)} = \\sigma s$, if the saving propensity is $s = 0.20$ and capital productivity is $\\sigma = 0.25$ (capital-output ratio $v = 4$), what is the required growth rate of investment $\\frac{\\dot{I}}{I}$?",
        options: ["$5\\%$", "$1.25\\%$", "$20\\%$", "$80\\%$"],
        correctIndex: 0,
        explanation:
          "Domar's equilibrium growth condition yields $\\frac{\\dot{I}}{I} = \\sigma s = 0.25 \\times 0.20 = 0.05 = 5\\%$ (equivalently $s / v = 0.20 / 4 = 5\\%$).",
      },
      {
        id: "t415-q4",
        questionType: "statement",
        prompt:
          "Consider the following statements on differential equations in economics:",
        statement1:
          "Under Walrasian price adjustment $\\frac{dP}{dt} = k[D(P) - S(P)]$ ($k > 0$), a normal market with $D'(P) < 0$ and $S'(P) > 0$ is always dynamically stable.",
        statement2:
          "For the second-order linear ODE $y'' + a_1 y' + a_2 y = c$ with complex conjugate roots $\\alpha \\pm \\beta i$, oscillatory paths converge to equilibrium if and only if $\\alpha > 0$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "For $D'(P) < 0$ and $S'(P) > 0$, $D'(P^*) - S'(P^*) < 0$, guaranteeing Walrasian stability (Statement I true). However, damped oscillations in $e^{\\alpha t}(A_1 \\cos\\beta t + A_2 \\sin\\beta t)$ require the real part $\\alpha$ to be strictly **negative** ($\\alpha < 0$, i.e., $a_1 > 0$), not positive (Statement II false).",
      },
      {
        id: "t415-q5",
        questionType: "match-following",
        prompt:
          "Match the differential equation concept or economic model in List-I with its mathematical condition in List-II:",
        matchList: {
          leftTitle: "List-I (Model / Concept)",
          rightTitle: "List-II (Condition / Formula)",
          leftItems: [
            { key: "A", text: "Exact ODE $M\\,dt + N\\,dy = 0$" },
            { key: "B", text: "Integrating Factor for $y' + P(t)y = Q(t)$" },
            { key: "C", text: "Solow-Swan steady-state stability" },
            { key: "D", text: "Bernoulli ODE $y' + P(t)y = Q(t)y^n$" },
          ],
          rightItems: [
            { key: "I", text: "$\\mu(t) = e^{\\int P(t)\\,dt}$" },
            { key: "II", text: "Linearized via substitution $z = y^{1-n}$" },
            { key: "III", text: "$\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial t}$" },
            { key: "IV", text: "$s f'(k^*) < n + \\delta$" },
          ],
        },
        options: [
          "A-I, B-III, C-IV, D-II",
          "A-III, B-I, C-II, D-IV",
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
        ],
        correctIndex: 3,
        explanation:
          "Exactness requires $M_y = N_t$ (III); the linear integrating factor is $e^{\\int P\\,dt}$ (I); Solow-Swan stability requires $\\frac{d\\dot{k}}{dk}|_{k^*} = sf'(k^*) - (n+\\delta) < 0$ (IV); Bernoulli ODEs linearize under $z = y^{1-n}$ (II).",
      },
    ],
  },
];
