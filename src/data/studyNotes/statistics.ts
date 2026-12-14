import type { TopicSection } from "@/types/syllabus";

export const STATISTICS_NOTES: Record<string, TopicSection[]> = {
  "central-tendency-dispersion-skewness": [
    { id: "location-and-spread", title: "Summarize the center and spread", blocks: [
      { type: "paragraph", content: "The mean uses every observation and is useful for arithmetic comparisons, but extreme values can pull it. The median is the middle ordered value and resists outliers. The mode is the most frequent value and works for categorical data as well as numerical data." },
      { type: "formula", title: "Variance and standard deviation", latex: "\\sigma^2=\\frac{1}{N}\\sum_{i=1}^N(x_i-\\mu)^2, \\qquad s^2=\\frac{1}{n-1}\\sum_{i=1}^n(x_i-\\bar{x})^2", explanation: "Population variance uses $N$ and the population mean. The sample variance uses $n-1$ to correct the downward bias from estimating the mean with the same sample. Standard deviation is the square root and returns to the data's units." },
      { type: "definition", term: "Coefficient of variation", content: "$CV=s/\\bar{x}$ compares relative dispersion across measures with different scales, provided the mean is meaningful and nonzero. It is often reported as a percentage." },
    ]},
    { id: "shape-and-choice", title: "Use shape to choose a summary", blocks: [
      { type: "paragraph", content: "A symmetric distribution has mean and median at the same central location. In a positively skewed distribution, a long right tail often pulls the mean above the median; in a negatively skewed distribution, the reverse often occurs. The ordering is a guide, not a universal identity." },
      { type: "intuition", title: "Why outliers matter", content: "Squaring deviations gives distant observations extra influence on variance. If the data are strongly skewed or contain outliers, report a robust center such as the median together with a robust spread such as the interquartile range." },
      { type: "exam-trap", title: "Match the statistic to the data", content: "For nominal categories, use the mode; for ordered categories, the median may be meaningful. A numerical mean of category labels has no interpretation unless the scale supports arithmetic operations." },
    ]},
  ],
  "coefficient-of-variation-iqr": [
    { id: "robust-spread", title: "Describe the middle half of the data", blocks: [
      { type: "paragraph", content: "The interquartile range is $IQR=Q_3-Q_1$, where the first and third quartiles mark the 25th and 75th percentiles. It measures the spread of the middle half of observations and is less affected by extreme values than the range or standard deviation." },
      { type: "definition", term: "Outlier fence", content: "A common flag marks observations below $Q_1-1.5(IQR)$ or above $Q_3+1.5(IQR)$. These are screening rules, not proof that a value is erroneous or should be removed." },
    ]},
    { id: "relative-variation", title: "Compare variation on different scales", blocks: [
      { type: "formula", title: "Coefficient of variation", latex: "CV=\\frac{s}{|\\bar{x}|}\\times100\\%", explanation: "CV scales the standard deviation by the magnitude of the mean. For positive ratio-scale data, a larger CV indicates more variation relative to the average." },
      { type: "paragraph", content: "Use IQR when robustness to skew and outliers matters. Use CV when relative variability across different units or means is the question. CV is not useful when the mean is near zero, negative, or measured on an arbitrary interval scale." },
      { type: "exam-trap", title: "IQR and CV are not interchangeable", content: "IQR is an absolute spread in the original units; CV is a relative spread. Choose based on the comparison being made." },
    ]},
  ],
  "geometric-harmonic-weighted-means": [
    { id: "which-average", title: "Choose an average that matches how values combine", blocks: [
      { type: "paragraph", content: "The arithmetic mean fits additive quantities such as total income divided across people. The geometric mean fits multiplicative growth: compound growth rates multiply over time, so average them by taking a root of the product. The harmonic mean fits rates when the same distance or quantity is traversed at different speeds." },
      { type: "formula", title: "Geometric and harmonic means", latex: "G=\\left(\\prod_{i=1}^n x_i\\right)^{1/n}, \\qquad H=\\frac{n}{\\sum_{i=1}^n 1/x_i}", explanation: "For positive observations, $H\\le G\\le A$. The harmonic mean gives more weight to small values and is appropriate for averaging rates over equal quantities." },
    ]},
    { id: "weighted-means", title: "Use weights to represent unequal importance", blocks: [
      { type: "paragraph", content: "A weighted arithmetic mean is $\\bar{x}_w=\\sum w_ix_i/\\sum w_i$. Weights may be frequencies, population shares or expenditure shares. For index numbers, be explicit about whether quantities or prices supply the weights." },
      { type: "intuition", title: "Example: equal distances at different speeds", content: "Average speed over equal distances is not the arithmetic average of the speeds. Slow travel consumes more time, so the harmonic mean gives the correct overall speed." },
      { type: "exam-trap", title: "Growth rates compound", content: "If a value grows by different percentages over multiple years, the compound average is a geometric mean of the growth factors, minus one—not the simple arithmetic mean of the rates." },
    ]},
  ],
  "kurtosis-and-moments": [
    { id: "moments", title: "Moments describe location, spread and shape", blocks: [
      { type: "paragraph", content: "A raw moment is an average power of the observations; a central moment averages powers of deviations from the mean. The first central moment is zero, the second is variance, the third relates to skewness, and the fourth to kurtosis." },
      { type: "formula", title: "Standardized skewness and kurtosis", latex: "\\gamma_1=\\frac{\\mu_3}{\\sigma^3}, \\qquad \\beta_2=\\frac{\\mu_4}{\\sigma^4}", explanation: "Standardization makes these shape measures independent of the measurement unit. Excess kurtosis is $\\beta_2-3$, so the normal distribution has excess kurtosis zero." },
    ]},
    { id: "interpret-shape", title: "Interpret skewness and kurtosis carefully", blocks: [
      { type: "paragraph", content: "Positive skewness signals a longer or heavier right tail; negative skewness signals a longer or heavier left tail. Kurtosis is especially sensitive to tail observations. The labels leptokurtic, mesokurtic and platykurtic compare kurtosis with the normal distribution under a stated convention." },
      { type: "exam-trap", title: "Kurtosis is not simply peakedness", content: "Modern interpretation focuses on tail weight and the likelihood of extreme observations. State whether a question uses raw kurtosis or excess kurtosis, since the normal benchmark is three or zero respectively." },
    ]},
  ],
  "correlation-analysis": [
    { id: "linear-association", title: "Measure direction and strength of linear association", blocks: [
      { type: "paragraph", content: "Pearson's correlation measures linear association between two quantitative variables. It is covariance divided by the product of their standard deviations, so its value lies between $-1$ and $1$. The sign gives direction; magnitude gives the strength of a linear pattern." },
      { type: "formula", title: "Pearson correlation", latex: "r_{xy}=\\frac{\\operatorname{Cov}(X,Y)}{s_Xs_Y}", explanation: "Correlation has no units and is unchanged by positive changes of scale. A value near zero means little linear association, not necessarily no relationship." },
    ]},
    { id: "interpretation-and-limits", title: "Separate association from cause", blocks: [
      { type: "paragraph", content: "Correlation can be driven by a third variable, reverse causality, selection or a common time trend. A scatterplot helps detect nonlinear patterns and outliers before a single coefficient is interpreted." },
      { type: "intuition", title: "A zero correlation can hide a pattern", content: "If $Y=X^2$ and $X$ is symmetrically distributed around zero, the linear correlation can be zero even though $Y$ is fully determined by $X$. Pearson correlation only summarizes linear association." },
      { type: "exam-trap", title: "Correlation is symmetric", content: "$r_{xy}=r_{yx}$; it does not designate an explanatory or outcome variable. Regression assigns those roles, but correlation alone does not." },
    ]},
  ],
  "simple-regression-model": [
    { id: "ols-line", title: "Fit a line to explain an outcome", blocks: [
      { type: "paragraph", content: "The simple linear regression model is $Y_i=\\beta_0+\\beta_1X_i+u_i$. The slope describes the expected change in $Y$ associated with a one-unit increase in $X$, under the model. The disturbance contains factors affecting $Y$ that are not represented by $X$." },
      { type: "formula", title: "Ordinary least squares", latex: "\\hat\\beta_1=\\frac{\\sum_i(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum_i(x_i-\\bar{x})^2}, \\qquad \\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x", explanation: "OLS chooses the line that minimizes the sum of squared residuals. With an intercept, residuals sum to zero and the fitted line passes through $(\\bar{x},\\bar{y})$." },
    ]},
    { id: "assumptions-and-meaning", title: "Interpret the estimate and its assumptions", blocks: [
      { type: "paragraph", content: "For causal interpretation, the key condition is that the explanatory variable is uncorrelated with the error, often written $E[u\\mid X]=0$. Linearity in parameters, adequate variation in $X$ and a correctly defined sample also matter. Normal errors are not needed for OLS unbiasedness, but support exact small-sample inference under the classical model." },
      { type: "exam-trap", title: "A precise estimate can still be biased", content: "A small standard error describes sampling uncertainty under the model. It does not fix omitted variables, reverse causality, measurement error or selection that violate the identifying assumptions." },
    ]},
  ],
  "clrm-gauss-markov": [
    { id: "classical-assumptions", title: "What the classical regression assumptions do", blocks: [
      { type: "paragraph", content: "The classical linear regression model assumes linearity in parameters, no perfect multicollinearity, zero conditional mean and—when using the usual variance formulas—homoskedastic, uncorrelated errors. These assumptions support unbiasedness, efficiency and valid inference in different ways; they should not be treated as one package with one consequence." },
      { type: "definition", term: "Gauss–Markov theorem", content: "Under the relevant linear-model assumptions, OLS is BLUE: the best (minimum-variance) linear unbiased estimator. Normality is not part of the Gauss–Markov result." },
    ]},
    { id: "diagnose-and-remedy", title: "Diagnose violations by their consequence", blocks: [
      { type: "list", title: "Common problems", items: ["Heteroskedasticity: OLS can remain unbiased under exogeneity, but usual standard errors are wrong; use robust standard errors or model the variance.", "Serial correlation: usual standard errors are often misleading; model the dependence or use appropriate robust methods.", "Multicollinearity: coefficients become imprecise, though perfect collinearity prevents separate estimation.", "Endogeneity: OLS is generally biased and inconsistent; robust standard errors alone do not repair it."] },
      { type: "exam-trap", title: "Robust standard errors address inference, not identification", content: "A variance correction can improve uncertainty estimates under heteroskedasticity or dependence. It cannot make a correlated regressor exogenous or recover a causal effect by itself." },
    ]},
  ],
  "probability-distributions": [
    { id: "random-variables", title: "Describe uncertainty with a distribution", blocks: [
      { type: "paragraph", content: "A random variable maps outcomes to numbers. A discrete variable has a probability mass function; a continuous variable has a density whose area over an interval gives probability. For a continuous variable, the probability at one exact point is zero even when the density there is positive." },
      { type: "formula", title: "Expected value and variance", latex: "E[X]=\\sum_x xp(x)\\;\\text{or}\\;\\int xf(x)dx, \\qquad \\operatorname{Var}(X)=E[(X-E[X])^2]", explanation: "Expectation is a probability-weighted average. Variance measures squared distance from that average." },
    ]},
    { id: "important-distributions", title: "Match a distribution to the experiment", blocks: [
      { type: "paragraph", content: "A Bernoulli variable models one success/failure trial; a binomial counts successes across a fixed number of independent trials with constant success probability. A Poisson distribution models counts over a fixed interval under a constant rate and independent increments. The normal distribution is a continuous symmetric model often justified approximately by aggregation." },
      { type: "definition", term: "Sampling distributions", content: "A sampling distribution describes how a statistic would vary across repeated samples. The central limit theorem explains why a standardized sample mean is often approximately normal for large samples under suitable conditions, even when individual observations are not normal." },
      { type: "exam-trap", title: "A distribution's support matters", content: "A binomial count cannot exceed its number of trials; a Poisson count is a nonnegative integer; a normal variable can take any real value. Check that the model can produce the outcomes in the problem." },
    ]},
  ],
  "sampling-methods-theory": [
    { id: "sampling-design", title: "How the sample is selected matters", blocks: [
      { type: "paragraph", content: "A probability sample gives each population unit a known, nonzero chance of selection. Simple random sampling selects units by chance; stratified sampling samples within meaningful groups; cluster sampling selects groups and may then sample units within them. A census attempts to measure every unit but can still suffer from nonresponse and measurement errors." },
      { type: "intuition", title: "Strata and clusters serve different purposes", content: "Stratification ensures representation and can improve precision when units within strata are similar. Cluster sampling can reduce field costs when units are geographically grouped, but similar units within a cluster often make the effective sample less informative than the same number selected independently." },
    ]},
    { id: "errors-and-weighting", title: "Control sampling error and survey error", blocks: [
      { type: "paragraph", content: "Sampling error is the random difference between a sample estimate and the population value. Nonsampling errors include coverage gaps, nonresponse, interviewer effects, recall errors and coding mistakes; a larger sample does not necessarily reduce them." },
      { type: "definition", term: "Sampling weights", content: "A design weight is often the inverse of a unit's selection probability. Weights let estimates represent the population when sampling probabilities differ, but require careful treatment of nonresponse, calibration and variance estimation." },
      { type: "exam-trap", title: "Random sampling is not random assignment", content: "Random sampling helps a sample represent a population. Random assignment helps make treatment groups comparable for causal inference. They answer different questions." },
    ]},
  ],
  "sampling-hypothesis-testing": [
    { id: "sampling-distribution", title: "Quantify how an estimate varies across samples", blocks: [
      { type: "paragraph", content: "A statistic has a sampling distribution across repeated samples. Its standard deviation is the standard error. For the sample mean from independent observations with finite variance, $SE(\\bar X)=\\sigma/\\sqrt n$; replacing unknown $\\sigma$ with sample $s$ gives an estimated standard error." },
      { type: "formula", title: "Standard error of a sample proportion", latex: "SE(\\hat p)\\approx\\sqrt{\\frac{p(1-p)}{n}}", explanation: "Use $\\hat p$ in place of unknown $p$ when estimating. The approximation is most reliable when the sample contains enough successes and failures." },
    ]},
    { id: "estimation", title: "Point estimates and confidence intervals", blocks: [
      { type: "paragraph", content: "A point estimate gives one sample-based value for a population parameter. An interval estimate adds uncertainty using an estimate plus or minus a critical value times its standard error. A 95% confidence procedure captures the true fixed parameter in 95% of repeated samples under the assumptions; it does not assign a 95% probability to the parameter after observing one interval." },
      { type: "exam-trap", title: "A larger sample usually narrows the interval", content: "For independent observations, standard errors often shrink at rate $1/\\sqrt n$. Dependence, clustering, unequal weights and measurement error can reduce the benefit of more observations." },
    ]},
  ],
  "statistical-inference-hypothesis-testing": [
    { id: "test-logic", title: "Set up a test before looking at the result", blocks: [
      { type: "paragraph", content: "A hypothesis test starts with a null hypothesis $H_0$ and an alternative $H_1$. The test statistic measures how far the sample result is from what the null predicts, in standard-error units. The p-value is the probability, assuming the null, of a result at least as extreme as the one observed." },
      { type: "definition", term: "Type I and Type II errors", content: "A Type I error rejects a true null; its maximum probability is controlled by the significance level $\\alpha$. A Type II error fails to reject a false null; power is $1-\\beta$, the probability of rejecting a specified false null." },
      { type: "simulator", simulatorId: "hypothesis-power", title: "Hypothesis Testing: Type I (alpha), Type II (beta) & Power Lab", caption: "Adjust alpha, 1-tail vs 2-tail mode, sample size n, and true effect delta to see how critical values shift alpha, beta, Standard Error, and Statistical Power." },
    ]},
    { id: "interpretation", title: "Interpret decisions without overclaiming", blocks: [
      { type: "paragraph", content: "If the p-value is below the chosen significance level, reject the null; otherwise fail to reject it. Failure to reject is not proof that the null is true. Statistical significance also does not measure economic importance, causal validity or the probability that a research claim is correct." },
      { type: "intuition", title: "A confidence interval gives a related view", content: "For a two-sided test, a confidence interval that excludes the null value corresponds to rejection at the matching significance level under the same model. The interval also shows the range of effect sizes compatible with the data." },
      { type: "exam-trap", title: "The p-value is conditional on the null", content: "A p-value is not $P(H_0\\mid\\text{data})$. It is calculated as $P(\\text{data this extreme or more}\\mid H_0)$." },
    ]},
  ],
  "data-types-cross-section-time-panel": [
    { id: "data-structures", title: "Identify how observations are organized", blocks: [
      { type: "paragraph", content: "Cross-sectional data observe many units at one time or over a short period. Time-series data follow one unit or aggregate over time. Repeated cross-sections sample different units at multiple dates. Panel data follow the same units over time, allowing analysis of changes within units as well as differences between them." },
      { type: "definition", term: "Balanced panel", content: "A balanced panel observes every sampled unit in every period. An unbalanced panel has missing periods for some units. Attrition can create selection bias if dropout relates to outcomes or explanatory variables." },
    ]},
    { id: "methods-and-cautions", title: "Why the data structure changes the analysis", blocks: [
      { type: "paragraph", content: "Time-series data can have trends, seasonality and serial correlation. Cross-sections can have heteroskedasticity and sampling-design effects. Panel methods can control for stable unobserved unit characteristics, but do not automatically solve time-varying confounding or reverse causality." },
      { type: "exam-trap", title: "Repeated cross-section is not a panel", content: "Observing the same region or survey population in several years does not make the data a panel unless the same observational units are linked across time." },
    ]},
  ],
  "time-series-analysis-components": [
    { id: "components-and-trends", title: "Separate long-run movement from recurring patterns", blocks: [
      { type: "paragraph", content: "A time series may contain trend, seasonal movements, business-cycle fluctuations and irregular shocks. An additive decomposition writes the series as the sum of components; a multiplicative decomposition treats components as proportional factors. Choose based on whether seasonal amplitude is roughly constant or grows with the series level." },
      { type: "definition", term: "Stationarity", content: "A weakly stationary series has a constant mean and variance over time and autocovariance that depends only on the lag. Trends and structural breaks violate these conditions and can make ordinary regression misleading." },
    ]},
    { id: "analysis-and-forecasting", title: "Model dependence before drawing conclusions", blocks: [
      { type: "paragraph", content: "Autocorrelation means a series is related to its own past values. Differencing can remove a stochastic trend, while deterministic trends may be modeled directly. Seasonal differencing or seasonal indicators can capture recurring patterns. Forecast errors should be checked for remaining structure." },
      { type: "intuition", title: "Why two trending variables can look related", content: "Independent trending series can have high correlation and a significant-looking regression simply because both move over time. Check the time-series properties before interpreting coefficients." },
      { type: "exam-trap", title: "Decomposition is not causal explanation", content: "Labeling a movement as trend, seasonal or cyclical describes a pattern. It does not identify the economic shock that caused it." },
    ]},
  ],
};
