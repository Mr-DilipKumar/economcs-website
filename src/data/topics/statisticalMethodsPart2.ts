import type { Topic } from "@/types/syllabus";

export const STATISTICAL_METHODS_PART2: Topic[] = [
  {
    id: "probability-distributions",
    unitId: "statistics-econometrics",
    order: 8,
    syllabusCode: "3.8",
    syllabusOrigin: "official",
    expectedMarks: 10.3,
    pyqCount: 18,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 2,
      "2023-s1": 3,
      "2023-s2": 1,
      "2024": 9,
      "2025": 2,
      "2026-s1": 1,
      "2026-s2": 0,
    },
    title: "Probability Distributions (Discrete, Continuous & Exact Sampling)",
    subtitle:
      "PMF/PDF/CDF, Moment Generating Functions, Bernoulli/Binomial/Poisson/Geometric, Uniform/Normal/Exponential/Log-normal, and Exact $\\chi^2$, Student-$t$ & $F$ distributions.",
    estimatedMinutes: 28,
    isDeepChapter: true,
    tags: [
      "PMF & PDF",
      "Moment Generating Function",
      "Binomial & Poisson",
      "Normal & Log-Normal",
      "Chi-Square, t & F",
      "Bivariate Normal",
    ],
    sections: [],
    quiz: [
      {
        id: "t38-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "A discrete random variable $X$ follows a Poisson distribution such that $P(X = 2) = 2 \\cdot P(X = 1)$. What is the **standard deviation** of $X$?",
        options: ["$4$", "$2$", "$16$", "$1$"],
        correctIndex: 1,
        explanation:
          "Using $P(X = x) = \\frac{e^{-\\lambda} \\lambda^x}{x!}$, the condition $\\frac{e^{-\\lambda} \\lambda^2}{2!} = 2 \\cdot \\frac{e^{-\\lambda} \\lambda^1}{1!}$ gives $\\frac{\\lambda}{2} = 2 \\implies \\lambda = 4$. In a Poisson distribution, Mean $= \\text{Variance} = \\lambda = 4$, so the **standard deviation** is $\\sqrt{4} = 2$.",
      },
      {
        id: "t38-q2",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding probability distributions:",
        statement1:
          "For a continuous random variable $X$, the probability density function $f(x)$ is obtained by differentiating the cumulative distribution function $F(x)$ with respect to $x$.",
        statement2:
          "For a Log-Normal random variable $Y = e^X$ where $X \\sim N(\\mu, \\sigma^2)$, the distribution is perfectly symmetric around $e^{\\mu}$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**: for a continuous RV, $f(x) = \\frac{dF(x)}{dx}$. Statement II is **incorrect**: $e^{\\mu}$ is the **median** of a Log-Normal distribution, which is **positively skewed** with $\\text{Mode } (e^{\\mu - \\sigma^2}) < \\text{Median } (e^{\\mu}) < \\text{Mean } (e^{\\mu + \\sigma^2/2})$.",
      },
      {
        id: "t38-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Probability Distribution) with List-II (Moments & Key Property):",
        matchList: {
          leftTitle: "List-I (Distribution)",
          rightTitle: "List-II (Moments / Property)",
          leftItems: [
            { key: "A", text: "Binomial $B(n, p)$" },
            { key: "B", text: "Continuous Uniform $U(a, b)$" },
            { key: "C", text: "Chi-Square $\\chi^2_k$" },
            { key: "D", text: "Exponential $Exp(\\lambda)$" },
          ],
          rightItems: [
            { key: "I", text: "Mean $= k$, Variance $= 2k$" },
            { key: "II", text: "Mean $= \\frac{a+b}{2}$, Variance $= \\frac{(b-a)^2}{12}$" },
            { key: "III", text: "Mean $= \\frac{1}{\\lambda}$, Variance $= \\frac{1}{\\lambda^2}$ (memoryless)" },
            { key: "IV", text: "Mean $= np >$ Variance $= np(1-p)$" },
          ],
        },
        options: [
          "A-IV, B-II, C-I, D-III",
          "A-IV, B-I, C-II, D-III",
          "A-II, B-IV, C-I, D-III",
          "A-I, B-II, C-IV, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Binomial has Mean $np >$ Variance $np(1-p)$ (IV); Uniform $U(a,b)$ has variance $(b-a)^2/12$ (II); $\\chi^2_k$ has Mean $k$ and Variance $2k$ (I); Exponential $Exp(\\lambda)$ has Mean $1/\\lambda$ and Variance $1/\\lambda^2$ (III).",
      },
      {
        id: "t38-q4",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "If $Z \\sim N(0, 1)$ and $V \\sim \\chi^2_{12}$ are independent random variables, what exact distribution does $W = \\frac{Z^2}{V / 12}$ follow?",
        options: [
          "$t$-distribution with $12$ degrees of freedom",
          "$\\chi^2$-distribution with $13$ degrees of freedom",
          "$F$-distribution with $(1, 12)$ degrees of freedom",
          "$F$-distribution with $(12, 1)$ degrees of freedom",
        ],
        correctIndex: 2,
        explanation:
          "Since $Z \\sim N(0,1)$, we have $Z^2 \\sim \\chi^2_1$. Dividing two independent chi-square variables by their respective degrees of freedom gives $W = \\frac{Z^2 / 1}{V / 12} \\sim F_{1, 12}$ (which also equals $t_{12}^2$).",
      },
      {
        id: "t38-q5",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the relationship between zero covariance and independence:",
        assertion:
          "If $X$ and $Y$ follow a **Bivariate Normal** distribution and $Cov(X, Y) = 0$, then $X$ and $Y$ are statistically independent.",
        reason:
          "For any pair of random variables regardless of their joint distribution, zero covariance is both necessary and sufficient for statistical independence.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 2,
        explanation:
          "In a **Bivariate Normal** distribution, setting $\\rho = 0$ causes the joint density to factor exactly into $f_X(x) f_Y(y)$, so (A) is **true**. However, (R) is **false** in general: zero covariance only implies no *linear* association, not independence (e.g., $X \\sim N(0,1)$ and $Y = X^2$ have $Cov = 0$ yet are dependent).",
      },
    ],
  },
  {
    id: "sampling-methods-theory",
    unitId: "statistics-econometrics",
    order: 9,
    syllabusCode: "3.9",
    syllabusOrigin: "official",
    expectedMarks: 0.6,
    pyqCount: 1,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Sampling Methods & Survey Theory",
    subtitle:
      "Census vs Sample, Probability Sampling (SRSWR, SRSWOR, Stratified Proportional vs Neyman Optimal Allocation, Systematic, Cluster, Multi-stage), Non-Probability Sampling & Nonsampling Errors.",
    estimatedMinutes: 18,
    tags: [
      "SRSWR & SRSWOR",
      "Stratified Sampling",
      "Neyman Allocation",
      "Cluster Sampling",
      "Non-Sampling Error",
      "Non-Probability Sampling",
    ],
    sections: [],
    quiz: [
      {
        id: "t39-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "A researcher studying rural household credit selects 12 districts randomly from a state and surveys **every** household inside those 12 selected districts. Which sampling design is being used, and how is it classified?",
        options: [
          "Cluster Sampling; a non-probability sampling method",
          "Cluster Sampling; a probability (random) sampling method",
          "Stratified Random Sampling; a probability sampling method",
          "Quota Sampling; a non-probability sampling method",
        ],
        correctIndex: 1,
        explanation:
          "Dividing the population into natural geographic clusters (districts), randomly drawing some clusters, and surveying all units within those selected clusters is **Cluster Sampling**, which is a **probability (random)** sampling method (unlike convenience, quota, and snowball sampling).",
      },
      {
        id: "t39-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "A finite population of size $N = 101$ has variance $\\sigma^2 = 105$. A random sample of size $n = 21$ is drawn using **Simple Random Sampling Without Replacement (SRSWOR)**. Using the finite population correction factor $\\frac{N - n}{N - 1}$, what is $Var(\\bar{x})$?",
        options: ["$5.0$", "$4.0$", "$0.8$", "$3.96$"],
        correctIndex: 1,
        explanation:
          "Under SRSWR, $Var(\\bar{x}) = \\frac{\\sigma^2}{n} = \\frac{105}{21} = 5.0$. Under SRSWOR, multiply by the FPC factor $\\frac{N - n}{N - 1} = \\frac{101 - 21}{101 - 1} = \\frac{80}{100} = 0.8$. Hence $Var(\\bar{x})_{WOR} = 5.0 \\times 0.8 = 4.0$.",
      },
      {
        id: "t39-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Sampling Method) with List-II (Defining Structural Property):",
        matchList: {
          leftTitle: "List-I (Sampling Method)",
          rightTitle: "List-II (Structural Property)",
          leftItems: [
            { key: "A", text: "Stratified Random Sampling" },
            { key: "B", text: "Cluster Sampling" },
            { key: "C", text: "Systematic Sampling" },
            { key: "D", text: "Snowball Sampling" },
          ],
          rightItems: [
            { key: "I", text: "Every $k$-th unit selected after one random start" },
            { key: "II", text: "Homogeneous within groups, heterogeneous between groups" },
            { key: "III", text: "Non-probability chain-referral for hidden populations" },
            { key: "IV", text: "Heterogeneous within groups, homogeneous between groups" },
          ],
        },
        options: [
          "A-II, B-I, C-IV, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-II, B-IV, C-I, D-III",
          "A-III, B-IV, C-I, D-II",
        ],
        correctIndex: 2,
        explanation:
          "Stratified sampling requires homogeneous strata that differ from each other (II); Cluster sampling works best when each cluster mirrors the diverse population (IV); Systematic sampling takes every $k$-th item after a random start (I); Snowball sampling relies on participant referrals (III).",
      },
      {
        id: "t39-q4",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Under **Neyman Optimal Allocation** in Stratified Random Sampling (assuming equal per-unit survey costs across strata), the sample size $n_h$ allocated to stratum $h$ is proportional to:",
        options: [
          "$N_h$ only",
          "$N_h S_h$ (stratum size times stratum standard deviation)",
          "$N_h S_h^2$ (stratum size times stratum variance)",
          "$S_h / N_h$ (ratio of stratum standard deviation to size)",
        ],
        correctIndex: 1,
        explanation:
          "Neyman allocation minimizes the variance of $\\bar{y}_{st}$ for fixed total $n$ by setting $n_h = n \\frac{N_h S_h}{\\sum_j N_j S_j}$, giving larger samples to strata that are both larger ($N_h$) and more internally dispersed ($S_h$).",
      },
      {
        id: "t39-q5",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Assess the behavior of sampling and non-sampling errors in large-scale surveys:",
        assertion:
          "Increasing the sample size $n$ indefinitely drives sampling error toward zero, yet total survey error can still rise if non-sampling errors expand.",
        reason:
          "Non-sampling errors such as interviewer bias, questionnaire ambiguity, and non-response bias stem from operational and measurement flaws rather than random selection, and are harder to police in massive surveys.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Sampling error shrinks at rate $1/\\sqrt{n}$, whereas non-sampling errors persist even in a complete census and can grow with administrative complexity in very large surveys. Thus both (A) and (R) are true and (R) explains (A).",
      },
    ],
  },
  {
    id: "sampling-hypothesis-testing",
    unitId: "statistics-econometrics",
    order: 10,
    syllabusCode: "3.10",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 2.3,
    pyqCount: 4,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 1,
      "2024": 0,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Sampling Distributions, Standard Error & Point Estimation",
    subtitle:
      "Central Limit Theorem, Standard Error of Mean & Proportion ($\\propto 1/\\sqrt{n}$), Student's $t$-Distribution, BLUE/Unbiasedness/Efficiency (Cramér-Rao)/Consistency/Sufficiency & MLE.",
    estimatedMinutes: 20,
    tags: [
      "Central Limit Theorem",
      "Standard Error",
      "Unbiasedness & BLUE",
      "Cramér-Rao Bound",
      "Consistency & Sufficiency",
      "Maximum Likelihood",
    ],
    sections: [],
    quiz: [
      {
        id: "t310-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "A researcher draws a random sample of size $n = 100$ from a population with standard deviation $\\sigma = 500$ to estimate the population mean. If she wants to **halve** the Standard Error of the sample mean, what new sample size $n$ is required?",
        options: ["$200$", "$400$", "$50$", "$1000$"],
        correctIndex: 1,
        explanation:
          "Initially $SE(\\bar{X}) = \\frac{500}{\\sqrt{100}} = 50$. Since $SE(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}} \\propto \\frac{1}{\\sqrt{n}}$, halving the Standard Error (to $25$) requires doubling $\\sqrt{n}$ from $10$ to $20$, which means **quadrupling** $n$ to $20^2 = 400$.",
      },
      {
        id: "t310-q2",
        questionType: "statement",
        yearTag: "PYQ Concept 2022 & 2026",
        prompt: "Evaluate the following two statements on sampling distributions and estimator properties:",
        statement1:
          "The Standard Error of a sample statistic equals the square root of the standard deviation of its sampling distribution.",
        statement2:
          "A point estimator can be biased in every finite sample of size $n$ and still be a consistent estimator as $n \\to \\infty$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 3,
        explanation:
          "Statement I is **incorrect**: Standard Error IS the **standard deviation** of the sampling distribution (i.e., the square root of its *variance*, not the square root of its SD). Statement II is **correct**: for example, $\\hat{\\sigma}_{MLE}^2 = \\frac{1}{n}\\sum (X_i - \\bar{X})^2$ has finite-sample bias $-\\sigma^2/n$, yet both its bias and variance converge to $0$ as $n \\to \\infty$, making it consistent.",
      },
      {
        id: "t310-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "For a random sample from $N(\\mu, \\sigma^2)$, compare $\\hat{\\sigma}_{MLE}^2 = \\frac{1}{n}\\sum (X_i - \\bar{X})^2$ and $s^2 = \\frac{1}{n-1}\\sum (X_i - \\bar{X})^2$. Which statement is **TRUE**?",
        options: [
          "Both $\\hat{\\sigma}_{MLE}^2$ and $s^2$ are unbiased estimators of $\\sigma^2$",
          "$s^2$ is unbiased for $\\sigma^2$, whereas $s = \\sqrt{s^2}$ is slightly biased downward for $\\sigma$ due to Jensen's inequality",
          "$\\hat{\\sigma}_{MLE}^2$ always has strictly larger variance than $s^2$",
          "Dividing by $n - 1$ makes $s^2$ inconsistent as $n \\to \\infty$",
        ],
        correctIndex: 1,
        explanation:
          "Bessel's correction ($n - 1$) makes $s^2$ unbiased for $\\sigma^2$ ($E[s^2] = \\sigma^2$), whereas because $\\sqrt{\\cdot}$ is strictly concave, Jensen's inequality yields $E[s] = E[\\sqrt{s^2}] < \\sqrt{E[s^2]} = \\sigma$. Note also that $Var(\\hat{\\sigma}_{MLE}^2) = \\left(\\frac{n-1}{n}\\right)^2 Var(s^2) < Var(s^2)$.",
      },
      {
        id: "t310-q4",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Estimator Criterion / Theorem) with List-II (Mathematical Condition):",
        matchList: {
          leftTitle: "List-I (Criterion / Theorem)",
          rightTitle: "List-II (Mathematical Condition)",
          leftItems: [
            { key: "A", text: "Unbiasedness" },
            { key: "B", text: "Cramér-Rao Lower Bound" },
            { key: "C", text: "Consistency via MSE" },
            { key: "D", text: "Fisher-Neyman Factorization" },
          ],
          rightItems: [
            { key: "I", text: "$Var(\\hat{\\theta}) \\ge \\frac{1}{n\\,I(\\theta)}$ for unbiased estimators" },
            { key: "II", text: "$L(\\theta; x) = g(T(x), \\theta)\\cdot h(x)$ characterizes sufficiency" },
            { key: "III", text: "$E[\\hat{\\theta}] = \\theta$" },
            { key: "IV", text: "$Var(\\hat{\\theta}_n) + [\\text{Bias}(\\hat{\\theta}_n)]^2 \\to 0$ as $n \\to \\infty$" },
          ],
        },
        options: [
          "A-I, B-III, C-IV, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-II, B-I, C-IV, D-III",
        ],
        correctIndex: 2,
        explanation:
          "Unbiasedness requires $E[\\hat{\\theta}] = \\theta$ (III); Cramér-Rao bounds variance by reciprocal Fisher information (I); MSE $\\to 0$ ensures consistency (IV); Fisher-Neyman Factorization characterizes sufficient statistics (II).",
      },
      {
        id: "t310-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "For a random sample from a Poisson distribution $P(\\lambda)$, the Maximum Likelihood Estimator of $\\lambda$ is $\\hat{\\lambda}_{MLE} = \\bar{X}$. Using the **Invariance Property of MLE**, what is the MLE of $\\theta = P(X = 0) = e^{-\\lambda}$?",
        options: [
          "$e^{-\\bar{X}}$",
          "$1 - \\bar{X}$",
          "$\\bar{X} e^{-\\bar{X}}$",
          "Cannot be found without Method of Moments",
        ],
        correctIndex: 0,
        explanation:
          "By the **Invariance Property of MLE**, if $\\hat{\\lambda}_{MLE}$ is the MLE of $\\lambda$, then for any function $g(\\lambda)$, the MLE of $g(\\lambda)$ is simply $g(\\hat{\\lambda}_{MLE}) = e^{-\\bar{X}}$.",
      },
    ],
  },
  {
    id: "statistical-inference-hypothesis-testing",
    unitId: "statistics-econometrics",
    order: 11,
    syllabusCode: "3.11",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.1,
    pyqCount: 2,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Statistical Inference & Hypothesis Testing",
    subtitle:
      "Null & Alternative Hypotheses, Type I ($\\alpha$) vs Type II ($\\beta$) Errors, Power of a Test ($1-\\beta$), $p$-values, Confidence Intervals, Z/t/Chi-Square/F Tests & Neyman-Pearson Lemma.",
    estimatedMinutes: 19,
    tags: [
      "Hypothesis Testing",
      "Type I & II Errors",
      "Power of Test",
      "p-value & CI",
      "Chi-Square & F Tests",
      "Neyman-Pearson Lemma",
    ],
    sections: [],
    quiz: [
      {
        id: "t311-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "An economist tests $H_0$: a wage subsidy has zero employment effect against $H_1$: it alters employment. The sample gives a $p$-value of $0.032$ at significance level $\\alpha = 0.05$. Which conclusion is **correct**?",
        options: [
          "Fail to reject $H_0$; there is a $3.2\\%$ chance that $H_0$ is true",
          "Reject $H_0$; assuming $H_0$ is true, obtaining a test statistic at least as extreme as the observed one has probability $0.032$",
          "Reject $H_0$; the Type II error probability $\\beta$ equals $0.032$",
          "Accept $H_1$; the Power of the test equals $1 - 0.032 = 0.968$",
        ],
        correctIndex: 1,
        explanation:
          "Since $p = 0.032 \\le \\alpha = 0.05$, we **reject $H_0$**. By definition, the $p$-value is the probability of observing data at least as extreme as the sample *assuming $H_0$ is true*—it is neither $P(H_0 \\text{ true})$, nor $\\beta$, nor $1 - \\text{Power}$.",
      },
      {
        id: "t311-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "A survey cross-tabulates household income class ($3$ categories) against primary savings asset ($4$ categories) to run a $\\chi^2$ test of independence. What are the degrees of freedom of the test statistic?",
        options: ["$12$", "$11$", "$6$", "$5$"],
        correctIndex: 2,
        explanation:
          "For an $r \\times c$ contingency table test of independence, the degrees of freedom are $(r - 1)(c - 1) = (3 - 1)(4 - 1) = 2 \\times 3 = 6$.",
      },
      {
        id: "t311-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the error trade-off for a fixed sample size $n$:",
        assertion:
          "Holding sample size $n$ constant, lowering the significance level $\\alpha$ from $0.05$ to $0.01$ lowers the probability of a Type I error but increases the probability of a Type II error ($\\beta$), reducing the power of the test.",
        reason:
          "A smaller $\\alpha$ shrinks the critical rejection region, making it harder to reject $H_0$ even when $H_1$ is actually true.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Decreasing $\\alpha$ moves the critical boundary further into the tail, reducing Type I error ($\\alpha$) while increasing false-negative retention of a false $H_0$ ($\\beta$), which lowers Power ($1 - \\beta$). Both statements are true and (R) explains (A).",
      },
      {
        id: "t311-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements about Confidence Intervals and the Neyman-Pearson Lemma:",
        statement1:
          "If a two-sided $95\\%$ confidence interval for population mean $\\mu$ is $(42.4, 51.6)$, then a two-tailed test of $H_0: \\mu = 40$ at $\\alpha = 0.05$ will reject $H_0$.",
        statement2:
          "The Neyman-Pearson Lemma constructs a test that maximizes the Type I error probability $\\alpha$ for a fixed Type II error probability $\\beta$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct** by CI–Hypothesis Test duality: $40 \\notin (42.4, 51.6)$, so $H_0: \\mu = 40$ is rejected at $\\alpha = 0.05$. Statement II is **incorrect**: Neyman-Pearson **maximizes Power ($1 - \\beta$)**—equivalently *minimizing* Type II error $\\beta$—for a fixed Type I error size $\\alpha$.",
      },
      {
        id: "t311-q5",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Hypothesis Testing Scenario) with List-II (Appropriate Test & Degrees of Freedom):",
        matchList: {
          leftTitle: "List-I (Scenario)",
          rightTitle: "List-II (Test & df)",
          leftItems: [
            { key: "A", text: "Testing equality of two variances ($\\sigma_1^2 = \\sigma_2^2$)" },
            { key: "B", text: "Before–after comparison on the same $n$ subjects" },
            { key: "C", text: "Goodness-of-fit across $k$ bins ($m$ estimated parameters)" },
            { key: "D", text: "Comparing means across $k \\ge 3$ independent groups" },
          ],
          rightItems: [
            { key: "I", text: "Paired $t$-test with $(n - 1)$ df" },
            { key: "II", text: "One-way ANOVA $F$-test ($MS_B / MS_W$)" },
            { key: "III", text: "$\\chi^2$-test with $(k - 1 - m)$ df" },
            { key: "IV", text: "$F$-test with $(n_1 - 1,\\, n_2 - 1)$ df" },
          ],
        },
        options: [
          "A-IV, B-I, C-II, D-III",
          "A-I, B-IV, C-III, D-II",
          "A-IV, B-I, C-III, D-II",
          "A-III, B-I, C-IV, D-II",
        ],
        correctIndex: 2,
        explanation:
          "Variance ratio follows $F_{n_1-1, n_2-1}$ (IV); before-after matched data use a paired $t_{n-1}$ test (I); goodness-of-fit loses 1 df for $\\sum O_i = N$ plus $m$ estimated parameters (III); 3+ group means use One-way ANOVA $F$-test (II).",
      },
    ],
  },
  {
    id: "data-types-cross-section-time-panel",
    unitId: "statistics-econometrics",
    order: 12,
    syllabusCode: "3.12",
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
    title: "Economic Data Types: Cross-Sectional, Time Series & Panel Data",
    subtitle:
      "Distinguishing Cross-Sectional, Time Series, Pooled Cross-Sectional & Longitudinal Panel Data; Unobserved Heterogeneity, Fixed Effects (Within/LSDV) vs Random Effects & Hausman Test.",
    estimatedMinutes: 18,
    tags: [
      "Cross-Sectional Data",
      "Time Series Data",
      "Panel Data",
      "Fixed Effects",
      "Random Effects",
      "Hausman Test",
    ],
    sections: [],
    quiz: [
      {
        id: "t312-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "The Reserve Bank of India compiles annual fiscal deficit, state GDP, and inflation for the **exact same** 28 Indian states each year from 2010 to 2025. What kind of dataset is this?",
        options: [
          "Pure Cross-Sectional Data",
          "Time Series Data",
          "Pooled Cross-Sectional Data",
          "Longitudinal (Panel) Data",
        ],
        correctIndex: 3,
        explanation:
          "Tracking the **same** $N = 28$ cross-sectional entities (states) across $T = 16$ consecutive time periods creates a two-dimensional **Longitudinal (Panel) Dataset** $(Y_{it}, X_{it})$.",
      },
      {
        id: "t312-q2",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "In the panel model $Y_{it} = \\beta_0 + \\beta_1 X_{it} + \\beta_2 Z_i + a_i + u_{it}$, where $Z_i$ is an observed **time-invariant** state attribute (such as coastline length), what happens under the **Fixed Effects (Within)** estimator?",
        options: [
          "Both $\\beta_1$ and $\\beta_2$ are estimated with smaller standard errors than Random Effects",
          "$Z_i$ and $a_i$ are both eliminated by within-entity demeaning, so $\\beta_2$ cannot be identified",
          "Random Effects also sweeps out $Z_i$ completely",
          "Fixed Effects becomes biased whenever $Cov(a_i, X_{it}) \\ne 0$",
        ],
        correctIndex: 1,
        explanation:
          "Because $Z_i$ is constant over time for entity $i$, its within-entity mean equals itself ($\\bar{Z}_i = Z_i$), so $Z_i - \\bar{Z}_i = 0$. Within-demeaning wipes out both unobserved $a_i$ and observed time-invariant $Z_i$, preventing estimation of $\\beta_2$.",
      },
      {
        id: "t312-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the specification choice in panel data econometrics:",
        assertion:
          "If a Durbin-Wu-Hausman test produces a $p$-value of $0.002$ (rejecting $H_0$ at the $5\\%$ level), the researcher should choose the **Fixed Effects** estimator over the Random Effects estimator.",
        reason:
          "Rejection of $H_0$ implies that unobserved entity heterogeneity $a_i$ is correlated with the explanatory variables $X_{it}$, making Random Effects inconsistent while Fixed Effects remains consistent.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Under $H_0: Cov(a_i, X_{it}) = 0$, RE is consistent and efficient. When $p = 0.002 < 0.05$, we reject $H_0$, concluding $a_i$ correlates with $X_{it}$—making RE biased/inconsistent and requiring FE.",
      },
      {
        id: "t312-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements comparing economic data structures:",
        statement1:
          "A pooled cross-sectional dataset combining two separate years of household surveys typically interviews **different** households in each round, whereas panel data tracks the **same** households repeatedly.",
        statement2:
          "In a standard cross-sectional dataset drawn by random sampling, the row ordering of observations carries structural dynamic information identical to time series ordering.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct**—that is the defining contrast between pooled cross-sections and panel data. Statement II is **incorrect**—row order in a random cross-section is arbitrary and carries no chronological lag dynamics.",
      },
      {
        id: "t312-q5",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Econometric Concept / Estimator) with List-II (Key Feature):",
        matchList: {
          leftTitle: "List-I (Concept)",
          rightTitle: "List-II (Feature)",
          leftItems: [
            { key: "A", text: "Fixed Effects (Within / LSDV)" },
            { key: "B", text: "Random Effects (GLS)" },
            { key: "C", text: "Heteroscedasticity" },
            { key: "D", text: "Serial Autocorrelation" },
          ],
          rightItems: [
            { key: "I", text: "Quasi-demeans data using $\\theta$, assuming $Cov(a_i, X_{it}) = 0$" },
            { key: "II", text: "Classic time-series error dependence $Cov(u_t, u_{t-1}) \\ne 0$" },
            { key: "III", text: "Sweeps out $a_i$ by subtracting entity means or adding entity dummies" },
            { key: "IV", text: "Classic cross-sectional non-constant variance $Var(u_i) = \\sigma_i^2$" },
          ],
        },
        options: [
          "A-III, B-I, C-II, D-IV",
          "A-III, B-I, C-IV, D-II",
          "A-I, B-III, C-IV, D-II",
          "A-IV, B-I, C-III, D-II",
        ],
        correctIndex: 1,
        explanation:
          "FE/LSDV eliminates $a_i$ via entity demeaning or dummies (III); RE uses GLS quasi-demeaning under $Cov(a_i, X_{it})=0$ (I); heteroscedasticity is common in cross-sections (IV); serial autocorrelation is classic in time series (II).",
      },
    ],
  },
  {
    id: "time-series-analysis-components",
    unitId: "statistics-econometrics",
    order: 13,
    syllabusCode: "3.13",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 0.6,
    pyqCount: 1,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Time Series Analysis: Components & Decomposition",
    subtitle:
      "Secular Trend ($T$), Seasonal ($S$), Cyclical ($C$) & Irregular ($I$) components; Additive vs Multiplicative models; Moving Averages, Exponential Smoothing, Stationarity, Unit Roots & Granger Causality.",
    estimatedMinutes: 19,
    tags: [
      "Time Series Components",
      "Additive vs Multiplicative",
      "Moving Averages",
      "Exponential Smoothing",
      "Stationarity & Unit Root",
      "Granger Causality",
    ],
    sections: [],
    quiz: [
      {
        id: "t313-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "A recurring surge in jewelry and electronics sales across India every October–November during Diwali, followed by a slowdown in January, represents which time series component?",
        options: [
          "Secular Trend ($T_t$)",
          "Seasonal Variation ($S_t$)",
          "Cyclical Variation ($C_t$)",
          "Irregular Component ($I_t$)",
        ],
        correctIndex: 1,
        explanation:
          "Predictable calendar fluctuations repeating every year within a fixed period $\\le 12$ months (such as festival seasons or monsoons) constitute **Seasonal Variation ($S_t$)**.",
      },
      {
        id: "t313-q2",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the following two statements on classical time series decomposition:",
        statement1:
          "In a **multiplicative** decomposition $Y_t = T_t \\cdot S_t \\cdot C_t \\cdot I_t$, seasonal swings expand proportionally in absolute amplitude as the trend level $T_t$ rises.",
        statement2:
          "In an **additive** decomposition $Y_t = T_t + S_t + C_t + I_t$, deseasonalized values are obtained by dividing $Y_t$ by $S_t$.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is **correct** (proportional seasonal scaling defines the multiplicative model). Statement II is **incorrect**: deseasonalizing an additive series subtracts $S_t$ ($Y_t - S_t$), whereas dividing $Y_t / S_t$ applies to the multiplicative model.",
      },
      {
        id: "t313-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Consider the pure **Random Walk** $Y_t = Y_{t-1} + \\varepsilon_t$ with $Y_0 = 0$ and $\\varepsilon_t \\sim WN(0, \\sigma^2)$. What is $Var(Y_t)$, and what is the integration order of $Y_t$?",
        options: [
          "$Var(Y_t) = \\sigma^2$ for all $t$; $I(0)$ stationary",
          "$Var(Y_t) = t\\sigma^2$ (grows linearly with $t$); $I(1)$ non-stationary",
          "$Var(Y_t) = \\sigma^2 / t$; $I(2)$ non-stationary",
          "$Var(Y_t) = t^2 \\sigma^2$; $I(0)$ stationary",
        ],
        correctIndex: 1,
        explanation:
          "By recursive substitution, $Y_t = \\sum_{s=1}^t \\varepsilon_s$, so $Var(Y_t) = t\\sigma^2$ grows with time $t$ (violating constant variance). Since $\\Delta Y_t = \\varepsilon_t$ is stationary $I(0)$, $Y_t$ is integrated of order $1$, denoted **$I(1)$**.",
      },
      {
        id: "t313-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Examine spurious regression and cointegration in time series econometrics:",
        assertion:
          "Regressing one independent $I(1)$ random walk variable on another independent $I(1)$ random walk frequently produces a high $R^2$ and misleadingly significant $t$-statistics even though no causal relationship exists.",
        reason:
          "Whenever two $I(1)$ series are **cointegrated**, their regression residuals are non-stationary $I(1)$ and $R^2$ always exceeds the Durbin-Watson statistic ($R^2 > DW$).",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 2,
        explanation:
          "Granger and Newbold showed unrelated $I(1)$ series generate spurious high $R^2$ with $R^2 > DW$, so (A) is **true**. However, (R) is **false**: when two $I(1)$ series ARE **cointegrated**, their equilibrium residual is **stationary $I(0)$** (not $I(1)$), making the long-run regression genuine rather than spurious.",
      },
      {
        id: "t313-q5",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Time Series Tool / Concept) with List-II (Primary Purpose / Property):",
        matchList: {
          leftTitle: "List-I (Tool / Concept)",
          rightTitle: "List-II (Purpose / Property)",
          leftItems: [
            { key: "A", text: "4-Quarter Centered Moving Average" },
            { key: "B", text: "Augmented Dickey-Fuller (ADF) Test" },
            { key: "C", text: "Single Exponential Smoothing" },
            { key: "D", text: "Granger Causality Test" },
          ],
          rightItems: [
            { key: "I", text: "Tests $H_0$: series possesses a unit root (non-stationary)" },
            { key: "II", text: "Tests if lagged $X$ improves prediction of $Y$ beyond lagged $Y$" },
            { key: "III", text: "Forecasts $\\hat{Y}_{t+1} = \\alpha Y_t + (1-\\alpha)\\hat{Y}_t$ with declining weights" },
            { key: "IV", text: "Removes quarterly seasonality while aligning dates cleanly" },
          ],
        },
        options: [
          "A-IV, B-I, C-II, D-III",
          "A-I, B-IV, C-III, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-IV, B-I, C-III, D-II",
        ],
        correctIndex: 3,
        explanation:
          "A 4-quarter centered moving average smooths quarterly seasonality and aligns dates (IV); ADF tests the unit root null hypothesis (I); exponential smoothing updates forecasts with geometric weights (III); Granger causality tests predictive precedence (II).",
      },
    ],
  },
];
