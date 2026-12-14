import type { Topic } from "@/types/syllabus";

export const STATISTICAL_METHODS_PART1: Topic[] = [
  {
    id: "central-tendency-dispersion-skewness",
    unitId: "statistics-econometrics",
    order: 1,
    syllabusCode: "3.1",
    syllabusOrigin: "official",
    expectedMarks: 3.4,
    pyqCount: 6,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 1,
      "2024": 0,
      "2025": 2,
      "2026-s1": 0,
      "2026-s2": 1,
    },
    title: "Central Tendency, Dispersion & Skewness",
    subtitle:
      "Mean, Median, Mode, Empirical relation, Scale & Origin shifts, Range, Quartile Deviation, Mean Deviation, Standard Deviation, Variance & Pearson/Bowley Skewness.",
    estimatedMinutes: 22,
    isDeepChapter: true,
    tags: [
      "Central Tendency",
      "Mean Median Mode",
      "Dispersion",
      "Standard Deviation",
      "Scale & Origin",
      "Skewness",
    ],
    sections: [],
    quiz: [
      {
        id: "t31-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "For a moderately skewed distribution, the Arithmetic Mean is $42$ and the Median is $40$. Using Karl Pearson's empirical relationship, what is the approximate Mode and direction of skewness?",
        options: [
          "Mode $= 36$, positively skewed",
          "Mode $= 36$, negatively skewed",
          "Mode $= 44$, positively skewed",
          "Mode $= 46$, negatively skewed",
        ],
        correctIndex: 0,
        explanation:
          "Using $\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean} = 3(40) - 2(42) = 120 - 84 = 36$. Since $\\text{Mean } (42) > \\text{Median } (40) > \\text{Mode } (36)$, the distribution is **positively (right) skewed**.",
      },
      {
        id: "t31-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Suppose a variable $X$ has mean $\\bar{X} = 15$ and standard deviation $\\sigma_X = 4$. If we define $Y = 25 - 3X$, what are the mean and variance of $Y$ respectively?",
        options: [
          "Mean $= -20$, Variance $= 144$",
          "Mean $= -20$, Variance $= 169$",
          "Mean $= -20$, Variance $= -12$",
          "Mean $= 20$, Variance $= 36$",
        ],
        correctIndex: 0,
        explanation:
          "Mean responds to both origin and scale: $\\bar{Y} = 25 - 3(15) = -20$. Variance is invariant to origin ($+25$) and scales with $b^2$: $Var(Y) = (-3)^2 \\sigma_X^2 = 9 \\times 4^2 = 9 \\times 16 = 144$.",
      },
      {
        id: "t31-q3",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the following two statements on Central Tendency and Dispersion:",
        statement1:
          "The sum of absolute deviations $\\sum |X_i - a|$ is minimized when $a$ equals the Arithmetic Mean.",
        statement2:
          "Mode is a positional average, whereas Arithmetic Mean is a mathematical average sensitive to extreme values.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 3,
        explanation:
          "Statement I is **incorrect**: $\\sum |X_i - a|$ (and hence Mean Deviation) is minimized at the **Median**, whereas $\\sum (X_i - a)^2$ is minimized at the Arithmetic Mean. Statement II is **correct** (tested in CUET PG 2026 Shift 2).",
      },
      {
        id: "t31-q4",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Statistical Measure) with List-II (Key Mathematical Property):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Bowley's Coefficient of Skewness ($Sk_B$)" },
            { key: "B", text: "Pearson's Moment Ratio ($\\beta_1$)" },
            { key: "C", text: "Shephard's Correction for $\\mu_2$" },
            { key: "D", text: "Pearson's Second Skewness ($Sk_P^{(2)}$)" },
          ],
          rightItems: [
            { key: "I", text: "Bounded in $[-3, +3]$ using Mean and Median" },
            { key: "II", text: "Bounded in $[-1, +1]$ using $Q_1, Q_2, Q_3$" },
            { key: "III", text: "Subtracts $h^2 / 12$ to correct grouping bias" },
            { key: "IV", text: "Equals $\\mu_3^2 / \\mu_2^3$ and is always $\\ge 0$" },
          ],
        },
        options: [
          "A-II, B-IV, C-III, D-I",
          "A-I, B-IV, C-III, D-II",
          "A-II, B-III, C-IV, D-I",
          "A-IV, B-II, C-III, D-I",
        ],
        correctIndex: 0,
        explanation:
          "Bowley's $Sk_B = \\frac{Q_3+Q_1-2Q_2}{Q_3-Q_1} \\in [-1, 1]$ ($\\to$ II); $\\beta_1 = \\mu_3^2/\\mu_2^3 \\ge 0$ ($\\to$ IV); Shephard's correction subtracts $h^2/12$ from $\\mu_2$ ($\\to$ III); Pearson's $3(\\bar{X}-Md)/s \\in [-3, 3]$ ($\\to$ I).",
      },
      {
        id: "t31-q5",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding quartiles and skewness:",
        assertion:
          "If $Q_1 = 20$, $Q_2 = 30$, and $Q_3 = 50$ for a wage distribution, the distribution is positively skewed with Bowley's coefficient $Sk_B = 1/3$.",
        reason:
          "When the upper quartile gap $(Q_3 - Q_2)$ exceeds the lower quartile gap $(Q_2 - Q_1)$, the distribution stretches longer to the right.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "$Sk_B = \\frac{(Q_3 - Q_2) - (Q_2 - Q_1)}{Q_3 - Q_1} = \\frac{(50 - 30) - (30 - 20)}{50 - 20} = \\frac{20 - 10}{30} = \\frac{10}{30} = \\frac{1}{3} > 0$. Because $Q_3 - Q_2 = 20 > Q_2 - Q_1 = 10$, the right tail is longer, confirming positive skewness.",
      },
    ],
  },
  {
    id: "coefficient-of-variation-iqr",
    unitId: "statistics-econometrics",
    order: 2,
    syllabusCode: "3.2",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 3.4,
    pyqCount: 6,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 3,
      "2026-s2": 2,
    },
    title: "Coefficient of Variation & Interquartile Range",
    subtitle:
      "Unit-free Relative Dispersion (CV), Coefficient of QD & MD, Interquartile Range (IQR), Percentiles/Deciles, Tukey Outlier fences & Chebyshev's Inequality.",
    estimatedMinutes: 20,
    isDeepChapter: true,
    tags: [
      "Coefficient of Variation",
      "IQR",
      "Quartile Deviation",
      "Percentiles",
      "Tukey Fences",
      "Chebyshev Inequality",
    ],
    sections: [],
    quiz: [
      {
        id: "t32-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2022",
        prompt:
          "Firm A has mean daily wage Rs. $500$ with standard deviation Rs. $25$, while Firm B has mean daily wage Rs. $800$ with standard deviation Rs. $32$. Which firm exhibits greater **consistency** in wage payments?",
        options: [
          "Firm B ($CV = 4\\%$ vs. $5\\%$)",
          "Firm A ($CV = 5\\%$ vs. $4\\%$)",
          "Firm A (lower standard deviation Rs. $25 <$ Rs. $32$)",
          "Both are equally consistent",
        ],
        correctIndex: 0,
        explanation:
          "$CV_A = \\frac{25}{500} \\times 100\\% = 5\\%$, whereas $CV_B = \\frac{32}{800} \\times 100\\% = 4\\%$. Lower $CV$ implies lower relative variability and **greater consistency**, so Firm B is more consistent despite a larger absolute SD.",
      },
      {
        id: "t32-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In a dataset, the first quartile is $Q_1 = 24$ and the third quartile is $Q_3 = 44$. According to **Tukey's rule**, any observation exceeding what **upper fence** is flagged as a mild outlier?",
        options: ["$74$", "$64$", "$54$", "$104$"],
        correctIndex: 0,
        explanation:
          "$IQR = Q_3 - Q_1 = 44 - 24 = 20$. Tukey's upper mild outlier fence is $Q_3 + 1.5 \\times IQR = 44 + 1.5(20) = 44 + 30 = 74$.",
      },
      {
        id: "t32-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "For a Normal distribution, if the **Mean Deviation (MD)** is $24$, what is the approximate **Quartile Deviation (QD)** using standard normal proportions?",
        options: ["$20$", "$30$", "$16$", "$28.8$"],
        correctIndex: 0,
        explanation:
          "In a Normal distribution, $6\\,QD = 5\\,MD = 4\\,\\sigma$. Thus $6\\,QD = 5(24) = 120 \\implies QD = 20$ (and $\\sigma = 120/4 = 30$).",
      },
      {
        id: "t32-q4",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Without assuming normality, a factory's daily output has mean $\\mu = 200$ units and standard deviation $\\sigma = 10$ units. By **Chebyshev's Inequality**, at least what percentage of days have output strictly between $170$ and $230$ units?",
        options: ["$88.89\\%$", "$75.00\\%$", "$99.73\\%$", "$95.45\\%$"],
        correctIndex: 0,
        explanation:
          "The interval $(170, 230)$ is $200 \\pm 30 = \\mu \\pm 3\\sigma$, so $k = 3$. By Chebyshev's inequality, $P(|X - \\mu| < 3\\sigma) \\ge 1 - \\frac{1}{3^2} = \\frac{8}{9} \\approx 88.89\\%$.",
      },
      {
        id: "t32-q5",
        questionType: "statement",
        yearTag: "PYQ Concept 2026",
        prompt: "Examine the following two statements on relative dispersion and quantiles:",
        statement1:
          "The Coefficient of Variation is completely invariant to adding a positive constant $+a$ to every observation in a series.",
        statement2:
          "The $50^{\\text{th}}$ percentile ($P_{50}$), $5^{\\text{th}}$ decile ($D_5$), and second quartile ($Q_2$) are all equal to the Median.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 3,
        explanation:
          "Statement I is **incorrect**: adding a constant $+a$ leaves $\\sigma$ unchanged while increasing $\\bar{X}$ to $\\bar{X} + a$, reducing $CV = \\frac{\\sigma}{\\bar{X}+a}\\times 100$. (CV is scale-invariant for $b>0$, NOT origin-invariant!) Statement II is **correct**.",
      },
    ],
  },
  {
    id: "geometric-harmonic-weighted-means",
    unitId: "statistics-econometrics",
    order: 3,
    syllabusCode: "3.3",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    highWeightage: false,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 2,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Geometric, Harmonic & Weighted Means",
    subtitle:
      "AM-GM-HM Inequality ($AM \\ge GM \\ge HM$, $GM^2 = AM \\cdot HM$ for 2 items), CAGR/Index Numbers via GM, Speed/Rates via HM, Combined (Grand) Mean & Pooled Variance.",
    estimatedMinutes: 20,
    isDeepChapter: true,
    tags: [
      "Geometric Mean",
      "Harmonic Mean",
      "Weighted Mean",
      "AM-GM-HM",
      "Combined Mean",
      "Pooled Variance",
    ],
    sections: [],
    quiz: [
      {
        id: "t33-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "If the Arithmetic Mean of two positive numbers is $25$ and their Geometric Mean is $20$, what is their **Harmonic Mean**?",
        options: ["$16$", "$15$", "$22.5$", "$18$"],
        correctIndex: 0,
        explanation:
          "For $n = 2$ positive numbers, $GM^2 = AM \\times HM \\implies 20^2 = 25 \\times HM \\implies 400 = 25 \\times HM \\implies HM = 16$. (Notice $AM=25 > GM=20 > HM=16$; the numbers are $10$ and $40$.)",
      },
      {
        id: "t33-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "A trader spends Rs. $1,200$ buying wheat at Rs. $20/\\text{kg}$ in Month 1 and another Rs. $1,200$ buying wheat at Rs. $30/\\text{kg}$ in Month 2. What is the **average price paid per kg** across both months?",
        options: ["Rs. $24/\\text{kg}$", "Rs. $25/\\text{kg}$", "Rs. $24.5/\\text{kg}$", "Rs. $26/\\text{kg}$"],
        correctIndex: 0,
        explanation:
          "Because **rupee expenditure** (numerator) is fixed at Rs. $1,200$ each month, the appropriate average is the **Harmonic Mean**: $HM = \\frac{2(20)(30)}{20 + 30} = \\frac{1200}{50} = 24\\text{ Rs./kg}$. Check directly: total spent $=$ Rs. $2,400$ for $60 + 40 = 100\\text{ kg} \\implies 2400/100 = 24$.",
      },
      {
        id: "t33-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Class A has $30$ students with mean score $60$ and variance $16$. Class B has $20$ students with mean score $70$ and variance $25$. What is the **combined variance** of all $50$ students?",
        options: ["$43.6$", "$19.6$", "$20.5$", "$64.0$"],
        correctIndex: 0,
        explanation:
          "First find the combined mean: $\\bar{X}_{12} = \\frac{30(60) + 20(70)}{50} = \\frac{1800 + 1400}{50} = 64$. Then $d_1 = 60 - 64 = -4$ and $d_2 = 70 - 64 = +6$. Combined variance $\\sigma_{12}^2 = \\frac{30(16 + 16) + 20(25 + 36)}{50} = \\frac{960 + 1220}{50} = \\frac{2180}{50} = 43.6$.",
      },
      {
        id: "t33-q4",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "An asset increases in value by $20\\%$ in Year 1 and $80\\%$ in Year 2. What is the **compound annual growth rate (CAGR)** over the two-year period?",
        options: ["$46.97\\%$", "$50.00\\%$", "$44.00\\%$", "$48.00\\%$"],
        correctIndex: 0,
        explanation:
          "Convert percentage changes into gross growth factors: $1.20$ and $1.80$. Their Geometric Mean is $\\sqrt{1.20 \\times 1.80} = \\sqrt{2.16} \\approx 1.4697$, giving a CAGR of $46.97\\%$ (strictly lower than the $50\\%$ arithmetic average!).",
      },
      {
        id: "t33-q5",
        questionType: "match-following",
        yearTag: "PYQ Concept 2025",
        prompt: "Match List-I (Statistical Mean) with List-II (Formula / Best Economic Application):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Geometric Mean" },
            { key: "B", text: "Harmonic Mean" },
            { key: "C", text: "Weighted Mean" },
            { key: "D", text: "Combined Mean" },
          ],
          rightItems: [
            { key: "I", text: "$\\frac{n_1\\bar{X}_1 + n_2\\bar{X}_2}{n_1 + n_2}$" },
            { key: "II", text: "Fisher's Ideal Index & compounding growth rates" },
            { key: "III", text: "$\\frac{\\sum w_i X_i}{\\sum w_i}$" },
            { key: "IV", text: "Average speed over equal distances" },
          ],
        },
        options: [
          "A-II, B-IV, C-III, D-I",
          "A-IV, B-II, C-III, D-I",
          "A-II, B-IV, C-I, D-III",
          "A-III, B-I, C-II, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "Geometric Mean ($\\to$ II, Fisher's index & CAGR), Harmonic Mean ($\\to$ IV, equal-distance speeds), Weighted Mean ($\\to$ III, $\\sum w_i X_i / \\sum w_i$), and Combined Mean ($\\to$ I, pooled group means).",
      },
    ],
  },
  {
    id: "kurtosis-and-moments",
    unitId: "statistics-econometrics",
    order: 4,
    syllabusCode: "3.4",
    syllabusOrigin: "official",
    expectedMarks: 0.6,
    pyqCount: 1,
    highWeightage: false,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Kurtosis & Moments of Distribution",
    subtitle:
      "Raw vs central moments, converting $\\mu'_r$ to $\\mu_r$, Pearson's $\\beta_2$ and Fisher's excess kurtosis $\\gamma_2$, Leptokurtic vs Mesokurtic vs Platykurtic tails & fat-tail finance risk.",
    estimatedMinutes: 18,
    isDeepChapter: true,
    tags: [
      "Moments",
      "Kurtosis",
      "Beta2",
      "Excess Kurtosis",
      "Leptokurtic",
      "Mesokurtic",
      "Platykurtic",
    ],
    sections: [],
    quiz: [
      {
        id: "t34-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "For a random variable $X$, the fourth central moment is $\\mu_4 = 162$ and the standard deviation is $\\sigma = 3$. What are Pearson's kurtosis ($\\beta_2$) and Fisher's excess kurtosis ($\\gamma_2$)?",
        options: [
          "$\\beta_2 = 2,\\; \\gamma_2 = -1$ (Platykurtic)",
          "$\\beta_2 = 18,\\; \\gamma_2 = 15$ (Leptokurtic)",
          "$\\beta_2 = 6,\\; \\gamma_2 = 3$ (Leptokurtic)",
          "$\\beta_2 = 3,\\; \\gamma_2 = 0$ (Mesokurtic)",
        ],
        correctIndex: 0,
        explanation:
          "Since $\\sigma = 3$, the second central moment (variance) is $\\mu_2 = \\sigma^2 = 9$. Thus $\\beta_2 = \\frac{\\mu_4}{\\mu_2^2} = \\frac{162}{9^2} = \\frac{162}{81} = 2$, and $\\gamma_2 = \\beta_2 - 3 = 2 - 3 = -1 < 0$ (platykurtic).",
      },
      {
        id: "t34-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Suppose the first three raw moments of a distribution about the origin are $\\mu'_1 = 2$, $\\mu'_2 = 10$, and $\\mu'_3 = 46$. What is the third central moment $\\mu_3$?",
        options: ["$2$", "$-2$", "$6$", "$10$"],
        correctIndex: 0,
        explanation:
          "Using $\\mu_3 = \\mu'_3 - 3\\mu'_2\\mu'_1 + 2(\\mu'_1)^3 = 46 - 3(10)(2) + 2(2)^3 = 46 - 60 + 16 = 2$.",
      },
      {
        id: "t34-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Distribution) with List-II (Kurtosis Characterization):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Normal Distribution $N(\\mu, \\sigma^2)$" },
            { key: "B", text: "Continuous Uniform Distribution $U(a, b)$" },
            { key: "C", text: "Student's $t$-Distribution ($\\nu > 4$)" },
            { key: "D", text: "Symmetric Bernoulli ($p = 0.5$)" },
          ],
          rightItems: [
            { key: "I", text: "Platykurtic with $\\beta_2 = 1.8$" },
            { key: "II", text: "Leptokurtic with $\\beta_2 > 3$" },
            { key: "III", text: "Minimum theoretical kurtosis $\\beta_2 = 1$" },
            { key: "IV", text: "Mesokurtic with $\\beta_2 = 3$ and $\\gamma_2 = 0$" },
          ],
        },
        options: [
          "A-IV, B-I, C-II, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-I, B-IV, C-II, D-III",
          "A-IV, B-I, C-III, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Normal is mesokurtic ($\\beta_2=3 \\to$ IV); Continuous Uniform has $\\beta_2 = 1.8$ ($\\to$ I); Student-$t$ has fat tails $\\beta_2 = 3 + 6/(\\nu-4) > 3$ ($\\to$ II); Symmetric Bernoulli hits the floor $\\beta_2 = 1$ ($\\to$ III).",
      },
      {
        id: "t34-q4",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "For **any** probability distribution with finite fourth moment, which fundamental inequality linking skewness $\\beta_1$ and kurtosis $\\beta_2$ must always hold?",
        options: [
          "$\\beta_2 \\ge \\beta_1 + 1$",
          "$\\beta_1 \\ge \\beta_2 + 1$",
          "$\\beta_2 \\le \\beta_1 + 3$",
          "$\\beta_1 + \\beta_2 = 3$",
        ],
        correctIndex: 0,
        explanation:
          "Pearson's fundamental moment inequality guarantees $\\beta_2 - \\beta_1 - 1 \\ge 0 \\iff \\beta_2 \\ge \\beta_1 + 1 \\ge 1$ for every distribution with finite fourth moment.",
      },
      {
        id: "t34-q5",
        questionType: "statement",
        yearTag: "PYQ Concept 2023",
        prompt: "Consider the following two statements regarding moments and kurtosis:",
        statement1:
          "The kurtosis coefficient $\\beta_2$ remains completely unchanged when every observation $X_i$ is transformed to $Y_i = 10 + 5X_i$.",
        statement2:
          "A leptokurtic distribution has thinner tails than a Normal distribution and therefore underestimates extreme financial crash risk.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: $\\beta_2 = E[Z^4]$ is dimensionless and invariant to affine transformations ($Y = a + bX, b \\ne 0$). Statement II is **incorrect**: a **leptokurtic** distribution ($\\beta_2 > 3$) has **fatter/heavier** tails than Normal, so assuming Normal (mesokurtic) is what underestimates crash risk!",
      },
    ],
  },
  {
    id: "correlation-analysis",
    unitId: "statistics-econometrics",
    order: 5,
    syllabusCode: "3.5",
    syllabusOrigin: "official",
    expectedMarks: 4,
    pyqCount: 7,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 2,
      "2023-s2": 2,
      "2024": 0,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 2,
    },
    title: "Correlation Analysis",
    subtitle:
      "Karl Pearson's $r$, bounds $[-1, 1]$, Origin & Scale Invariance, Spearman's Rank Correlation (with tie correction), Probable Error & Zero Covariance vs Independence.",
    estimatedMinutes: 24,
    isDeepChapter: true,
    tags: [
      "Correlation",
      "Karl Pearson",
      "Spearman Rank",
      "Origin and Scale Invariance",
      "Probable Error",
      "Coefficient of Determination",
    ],
    sections: [],
    quiz: [
      {
        id: "t35-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "For a sample of observations, $Cov(X, Y) = -60$, $Var(X) = 25$, and $Var(Y) = 225$. What is Karl Pearson's correlation coefficient $r$?",
        options: ["$-0.80$", "$-0.40$", "$+0.80$", "$-0.01$"],
        correctIndex: 0,
        explanation:
          "$\\sigma_X = \\sqrt{25} = 5$ and $\\sigma_Y = \\sqrt{225} = 15$. Thus $r = \\frac{Cov(X,Y)}{\\sigma_X \\sigma_Y} = \\frac{-60}{5 \\times 15} = \\frac{-60}{75} = -0.80$.",
      },
      {
        id: "t35-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "The correlation coefficient between $X$ and $Y$ is $r_{XY} = +0.72$. If $U = 100 - 5X$ and $V = 20 + 4Y$, what is the correlation coefficient $r_{UV}$?",
        options: ["$-0.72$", "$+0.72$", "$-0.90$", "$+0.576$"],
        correctIndex: 0,
        explanation:
          "Origin shifts ($100, 20$) and scale magnitudes ($5, 4$) cancel out, leaving only the sign product $\\operatorname{sgn}(b \\cdot d) = \\operatorname{sgn}((-5)(+4)) = -1$. Hence $r_{UV} = -0.72$.",
      },
      {
        id: "t35-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "For $n = 6$ observations with no tied ranks, the sum of squared rank differences is $\\sum d_i^2 = 14$. What is **Spearman's Rank Correlation Coefficient** $\\rho$?",
        options: ["$+0.60$", "$+0.40$", "$+0.80$", "$+0.20$"],
        correctIndex: 0,
        explanation:
          "$\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)} = 1 - \\frac{6(14)}{6(36 - 1)} = 1 - \\frac{14}{35} = 1 - 0.40 = +0.60$.",
      },
      {
        id: "t35-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2026",
        prompt: "Evaluate the following two statements on correlation analysis:",
        statement1:
          "If two random variables $X$ and $Y$ have Karl Pearson correlation $r = 0$, they can still exhibit an exact non-linear functional relationship such as $Y = X^2$ around $E[X] = 0$.",
        statement2:
          "Unlike regression coefficients, Karl Pearson's correlation coefficient treats $X$ and $Y$ asymmetrically and depends on which variable is the dependent variable.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: $r$ detects only **linear** association; symmetric $Y = X^2$ produces $r = 0$ despite exact dependence. Statement II is **incorrect**: correlation treats $X$ and $Y$ **symmetrically** ($r_{XY} = r_{YX}$, tested in CUET PG 2025!).",
      },
      {
        id: "t35-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Given sample size $n = 25$ and correlation coefficient $r = 0.80$, what is the **Probable Error ($PE$)** of $r$?",
        options: ["$0.04856$", "$0.07200$", "$0.10792$", "$0.02698$"],
        correctIndex: 0,
        explanation:
          "$PE(r) = 0.6745 \\times \\frac{1 - r^2}{\\sqrt{n}} = 0.6745 \\times \\frac{1 - 0.64}{\\sqrt{25}} = 0.6745 \\times \\frac{0.36}{5} = 0.6745 \\times 0.072 = 0.048564$. Note $|r| = 0.80 > 6\\,PE \\approx 0.291$, confirming strong significance.",
      },
    ],
  },
  {
    id: "simple-regression-model",
    unitId: "statistics-econometrics",
    order: 6,
    syllabusCode: "3.6",
    syllabusOrigin: "official",
    expectedMarks: 8.6,
    pyqCount: 15,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 3,
      "2023-s1": 2,
      "2023-s2": 5,
      "2024": 0,
      "2025": 2,
      "2026-s1": 2,
      "2026-s2": 1,
    },
    title: "Simple Linear Regression Model (OLS)",
    subtitle:
      "SRF vs PRF, Normal Equations & OLS derivations, algebraic properties of residuals, Two Regression Lines ($Y$ on $X$ vs $X$ on $Y$), $r^2 = b_{yx}b_{xy}$, ANOVA TSS=ESS+RSS & F-stat.",
    estimatedMinutes: 28,
    isDeepChapter: true,
    tags: [
      "OLS",
      "PRF vs SRF",
      "Normal Equations",
      "Two Regression Lines",
      "ANOVA",
      "TSS ESS RSS",
      "R-squared",
    ],
    sections: [],
    quiz: [
      {
        id: "t36-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Two sample regression equations are given as $4X - 5Y + 33 = 0$ and $20X - 9Y - 107 = 0$. Identify the sample means $(\\bar{X}, \\bar{Y})$ and the correlation coefficient $r$:",
        options: [
          "$(\\bar{X}, \\bar{Y}) = (13, 17)$ and $r = +0.60$",
          "$(\\bar{X}, \\bar{Y}) = (13, 17)$ and $r = -0.60$",
          "$(\\bar{X}, \\bar{Y}) = (17, 13)$ and $r = +0.60$",
          "$(\\bar{X}, \\bar{Y}) = (13, 17)$ and $r = +1.67$",
        ],
        correctIndex: 0,
        explanation:
          "Both lines intersect at $(\\bar{X}, \\bar{Y})$: solving $4X - 5Y = -33$ and $20X - 9Y = 107$ gives $16Y = 272 \\implies \\bar{Y} = 17$ and $\\bar{X} = 13$. Next, test which line is $Y$ on $X$: treating the first as $Y = 0.8X + 6.6$ gives $b_{yx} = 0.8$, and the second as $X = 0.45Y + 5.35$ gives $b_{xy} = 0.45$. Since $b_{yx} \\cdot b_{xy} = 0.8 \\times 0.45 = 0.36 \\le 1$ (reversing would give $\\frac{20}{9} \\times \\frac{5}{4} > 1$!), this assignment is valid and $r = +\\sqrt{0.36} = +0.60$.",
      },
      {
        id: "t36-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "In a simple linear regression $Y_i = \\beta_0 + \\beta_1 X_i + u_i$ estimated on $n = 27$ observations, Total Sum of Squares is $TSS = 200$ and Residual Sum of Squares is $RSS = 50$. What are $R^2$ and the overall $F$-statistic?",
        options: [
          "$R^2 = 0.75$ and $F = 75$",
          "$R^2 = 0.25$ and $F = 75$",
          "$R^2 = 0.75$ and $F = 25$",
          "$R^2 = 0.75$ and $F = 81$",
        ],
        correctIndex: 0,
        explanation:
          "$ESS = TSS - RSS = 200 - 50 = 150$, so $R^2 = \\frac{ESS}{TSS} = \\frac{150}{200} = 0.75$. With $k = 2$ parameters, $df_1 = k - 1 = 1$ and $df_2 = n - k = 27 - 2 = 25$. Thus $F = \\frac{150 / 1}{50 / 25} = \\frac{150}{2} = 75$.",
      },
      {
        id: "t36-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "In an OLS regression of $Y$ on $X$, the estimated equation is $\\hat{Y} = 8 + 12X$. If we regress $Y^* = Y + 25$ on $X^* = 2X - 6$, what will be the new estimated slope coefficient $\\hat{\\beta}_1^*$?",
        options: ["$6$", "$12$", "$24$", "$37$"],
        correctIndex: 0,
        explanation:
          "Origin shifts ($+25$ on $Y$, $-6$ on $X$) have zero impact on the slope. Scaling $Y$ by $c_1 = 1$ and $X$ by $c_2 = 2$ transforms the slope to $\\hat{\\beta}_1^* = \\frac{c_1}{c_2}\\hat{\\beta}_1 = \\frac{1}{2}(12) = 6$.",
      },
      {
        id: "t36-q4",
        questionType: "statement",
        yearTag: "PYQ Concept 2023",
        prompt: "Consider the following two statements about simple linear regression:",
        statement1:
          "In a linear regression model, the equation must be linear in the parameters ($\\beta_0, \\beta_1$), even if the explanatory variable appears as $X^2$ or $\\ln X$.",
        statement2:
          "Like the Pearson correlation coefficient $r$, a regression slope $b_{yx}$ can never be less than $-1$ or greater than $+1$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: linearity in regression refers strictly to the **parameters**. Statement II is **incorrect**: while $-1 \\le r \\le 1$, regression slopes $b_{yx}$ depend on variable units and are completely unbounded in $(-\\infty, +\\infty)$.",
      },
      {
        id: "t36-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Which of the following algebraic identities is **FALSE** for a simple OLS regression estimated **with** an intercept term?",
        options: [
          "$\\sum_{i=1}^n X_i Y_i = 0$",
          "$\\sum_{i=1}^n \\hat{u}_i = 0$",
          "$\\sum_{i=1}^n X_i \\hat{u}_i = 0$",
          "$\\sum_{i=1}^n \\hat{Y}_i \\hat{u}_i = 0$",
        ],
        correctIndex: 0,
        explanation:
          "From the Normal Equations, $\\sum \\hat{u}_i = 0$, $\\sum X_i \\hat{u}_i = 0$, and $\\sum \\hat{Y}_i \\hat{u}_i = 0$ always hold identically. By contrast, $\\sum X_i Y_i$ is in general non-zero whenever $X$ and $Y$ vary together.",
      },
    ],
  },
  {
    id: "clrm-gauss-markov",
    unitId: "statistics-econometrics",
    order: 7,
    syllabusCode: "3.7",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 2.3,
    pyqCount: 4,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 2,
      "2023-s2": 0,
      "2024": 2,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "CLRM, Gauss-Markov Theorem & Econometric Violations",
    subtitle:
      "CLRM assumptions, Gauss-Markov BLUE proof intuition, Multicollinearity (VIF/Tolerance), Heteroscedasticity (Goldfeld-Quandt, Breusch-Pagan, White, WLS) & Autocorrelation (Durbin-Watson, Breusch-Godfrey, Cochrane-Orcutt).",
    estimatedMinutes: 28,
    isDeepChapter: true,
    tags: [
      "CLRM",
      "Gauss-Markov",
      "BLUE",
      "Multicollinearity",
      "Heteroscedasticity",
      "Autocorrelation",
      "Durbin-Watson",
      "VIF",
    ],
    sections: [],
    quiz: [
      {
        id: "t37-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Which assumption is **NOT** required for OLS estimators to be **BLUE** under the Gauss-Markov Theorem?",
        options: [
          "The error term $u_i$ follows a Normal distribution",
          "Zero conditional mean $E(u_i \\mid X) = 0$",
          "Homoscedasticity: $Var(u_i \\mid X) = \\sigma^2$",
          "No serial correlation: $Cov(u_i, u_j \\mid X) = 0$ for $i \\ne j$",
        ],
        correctIndex: 0,
        explanation:
          "Gauss-Markov requires linearity in parameters, zero conditional mean/exogeneity, no perfect multicollinearity, $Var(X)>0$, homoscedasticity, and no autocorrelation. Normality ($u_i \\sim N(0,\\sigma^2)$) is only needed for exact finite-sample $t$ and $F$ hypothesis tests.",
      },
      {
        id: "t37-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In a time-series regression model, if the estimated first-order autocorrelation coefficient is $\\hat{\\rho} = +0.75$, the approximate **Durbin-Watson $d$ statistic** is:",
        options: ["$0.50$", "$1.50$", "$3.50$", "$2.00$"],
        correctIndex: 0,
        explanation:
          "Using $d \\approx 2(1 - \\hat{\\rho}) = 2(1 - 0.75) = 0.50$ (close to $0$, indicating strong positive autocorrelation).",
      },
      {
        id: "t37-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Econometric Issue) with List-II (Diagnostic Test / Indicator):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Heteroscedasticity" },
            { key: "B", text: "Multicollinearity" },
            { key: "C", text: "Autocorrelation with lagged dependent variable" },
            { key: "D", text: "Omitted variable / functional form misspecification" },
          ],
          rightItems: [
            { key: "I", text: "Variance Inflation Factor (VIF)" },
            { key: "II", text: "Ramsey RESET Test" },
            { key: "III", text: "Goldfeld-Quandt & White Test" },
            { key: "IV", text: "Durbin's $h$ / Breusch-Godfrey LM Test" },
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
          "Heteroscedasticity $\\to$ Goldfeld-Quandt / Breusch-Pagan / White ($\\to$ III); Multicollinearity $\\to$ VIF $= 1/(1 - R_j^2)$ ($\\to$ I); Autocorrelation with $Y_{t-1}$ $\\to$ Durbin's $h$ / Breusch-Godfrey LM ($\\to$ IV); Functional form misspecification $\\to$ Ramsey RESET ($\\to$ II).",
      },
      {
        id: "t37-q4",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "If the Variance Inflation Factor (VIF) for an explanatory variable $X_j$ is $10$, what are its **Tolerance ($TOL_j$)** and auxiliary **$R_j^2$** from regressing $X_j$ on all other regressors?",
        options: [
          "$TOL_j = 0.10,\\; R_j^2 = 0.90$",
          "$TOL_j = 0.90,\\; R_j^2 = 0.10$",
          "$TOL_j = 0.01,\\; R_j^2 = 0.99$",
          "$TOL_j = 0.20,\\; R_j^2 = 0.80$",
        ],
        correctIndex: 0,
        explanation:
          "$VIF_j = \\frac{1}{1 - R_j^2} = \\frac{1}{TOL_j} = 10 \\implies TOL_j = 1 - R_j^2 = 0.10 \\implies R_j^2 = 0.90$.",
      },
      {
        id: "t37-q5",
        questionType: "statement",
        yearTag: "PYQ Concept 2024",
        prompt: "Evaluate the two statements regarding regression fit and CLRM violations:",
        statement1:
          "Adding any new explanatory variable to an OLS regression never decreases $R^2$, whereas Adjusted $\\bar{R}^2$ increases only if the added variable has $|t| > 1$.",
        statement2:
          "In the presence of pure heteroscedasticity, OLS estimators become both biased and inconsistent.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct** ($R^2$ is non-decreasing in $k$; $\\bar{R}^2$ rises iff $|t| > 1$). Statement II is **incorrect**: pure heteroscedasticity leaves OLS **unbiased and consistent**, though no longer minimum-variance (inefficient), requiring WLS/GLS or White robust standard errors.",
      },
    ],
  },
];
