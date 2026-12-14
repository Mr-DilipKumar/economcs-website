import type { VaultItem } from "@/types/syllabus";

export const VAULT_ITEMS: VaultItem[] = [
  // MICROECONOMICS (Unit I)
  {
    id: "vault-slutsky-equation",
    unitId: "microeconomics",
    category: "formula",
    title: "Slutsky Equation (Derivative & Elasticity Form)",
    latex:
      "\\frac{\\partial X}{\\partial P_x} = \\frac{\\partial X^s}{\\partial P_x} - X \\frac{\\partial X}{\\partial M} \\quad \\Longleftrightarrow \\quad \\varepsilon_{xx} = \\varepsilon_{xx}^c - s_x \\eta_x",
    summary:
      "Decomposes the Marshallian price effect into the pure Substitution Effect (always $\\le 0$) and the Income Effect ($-s_x \\eta_x$).",
    variables: [
      { symbol: "\\varepsilon_{xx}^c", meaning: "Hicksian compensated own-price elasticity ($\\le 0$)" },
      { symbol: "s_x", meaning: "Budget share $P_x X / M$" },
      { symbol: "\\eta_x", meaning: "Income elasticity of demand" },
    ],
    examTip: "Giffen good requires $\\eta_x < 0$ AND $s_x |\\eta_x| > |\\varepsilon_{xx}^c|$.",
    topicId: "consumer-theory-slutsky-decomposition",
    tags: ["Slutsky", "Elasticity", "Consumer Theory"],
  },
  {
    id: "vault-engel-cournot-agg",
    unitId: "microeconomics",
    category: "formula",
    title: "Engel & Cournot Aggregation Identities",
    latex:
      "\\sum_{i=1}^n s_i \\eta_i = 1 \\qquad \\text{and} \\qquad \\sum_{i=1}^n s_i \\varepsilon_{ij} + s_j = 0",
    summary:
      "Budget-share-weighted income elasticities always sum to $1$ (Engel Aggregation). Across price elasticities w.r.t. $P_j$, share-weighted elasticities plus $s_j$ sum to zero (Cournot Aggregation).",
    topicId: "consumer-theory-slutsky-decomposition",
    tags: ["Engel Curve", "Aggregation", "Consumer Theory"],
  },
  {
    id: "vault-arrow-pratt-uncertainty",
    unitId: "microeconomics",
    category: "formula",
    title: "Arrow-Pratt Risk Aversion & Risk Premium",
    latex:
      "A(W) = -\\frac{u''(W)}{u'(W)}, \\qquad R(W) = -\\frac{W u''(W)}{u'(W)}, \\qquad \\pi = E[W] - CE",
    summary:
      "Under Expected Utility Theory, risk aversion ($u'' < 0$, concave utility) gives positive Absolute ($A(W)$) and Relative ($R(W)$) risk aversion, and positive risk premium $\\pi > 0$ (Jensen's Inequality: $u(E[W]) > E[u(W)]$).",
    topicId: "choice-under-uncertainty",
    tags: ["Uncertainty", "Risk Aversion", "Arrow-Pratt"],
  },
  {
    id: "vault-roys-shephards",
    unitId: "microeconomics",
    category: "formula",
    title: "Roy's Identity, Shephard's Lemma & CV vs EV",
    latex:
      "x_i(P, M) = -\\frac{\\partial V(P, M) / \\partial P_i}{\\partial V(P, M) / \\partial M} \\qquad \\text{and} \\qquad h_i(P, \\bar{U}) = \\frac{\\partial e(P, \\bar{U})}{\\partial P_i}",
    summary:
      "Roy's Identity recovers Marshallian demand from Indirect Utility $V(P,M)$; Shephard's Lemma recovers Hicksian demand from the Expenditure Function $e(P,\\bar{U})$. For a price drop in a normal good: $CV < CS < EV$.",
    examTip: "Expenditure function $e(P, \\bar{U})$ is non-decreasing, concave, and homogeneous of degree $1$ in prices $P$.",
    topicId: "expenditure-function-duality",
    tags: ["Duality", "Roy's Identity", "Shephard's Lemma", "CV", "EV"],
  },
  {
    id: "vault-ces-sigma",
    unitId: "microeconomics",
    category: "formula",
    title: "CES Production Function & Elasticity of Substitution",
    latex:
      "Q = A\\left[\\alpha K^{-\\rho} + (1-\\alpha) L^{-\\rho}\\right]^{-\\nu / \\rho}, \\qquad \\sigma = \\frac{1}{1 + \\rho}",
    summary:
      "Special cases: $\\rho \\to 0 \\implies \\sigma = 1$ (Cobb-Douglas); $\\rho \\to \\infty \\implies \\sigma = 0$ (Leontief); $\\rho = -1 \\implies \\sigma = \\infty$ (Linear).",
    topicId: "production-costs-returns",
    tags: ["CES", "Production", "Elasticity of Substitution"],
  },
  {
    id: "vault-lerner-index",
    unitId: "microeconomics",
    category: "formula",
    title: "Amoroso-Robinson Formula, Lerner Index & Oligopoly Output",
    latex:
      "MR = P\\left(1 - \\frac{1}{|\\varepsilon_d|}\\right), \\qquad L = \\frac{P - MC}{P} = \\frac{1}{|\\varepsilon_d|}",
    summary:
      "Measures monopoly market power ($0 \\le L < 1$). A monopolist always produces where $|\\varepsilon_d| > 1$. For linear demand $P = a - Q$ and cost $c$, total industry output ranks: Bertrand $(a-c)$ $>$ Stackelberg $\\frac{3}{4}(a-c)$ $>$ Cournot $\\frac{2}{3}(a-c)$ $>$ Monopoly $\\frac{1}{2}(a-c)$.",
    examTip: "Under symmetric $N$-firm Cournot competition, total output is $\\frac{N}{N+1}(a-c)/b$.",
    topicId: "market-structures-monopoly-dwl",
    tags: ["Monopoly", "Lerner Index", "Cournot", "Oligopoly"],
  },
  {
    id: "vault-arrow-impossibility",
    unitId: "microeconomics",
    category: "theorem",
    title: "Arrow's Impossibility Theorem & Fundamental Welfare Theorems",
    summary:
      "With $\\ge 3$ alternatives and ordinal preferences, no social welfare function satisfies Unrestricted Domain (U), Weak Pareto (P), Independence of Irrelevant Alternatives (IIA), and Non-Dictatorship (D) simultaneously. First Welfare Theorem needs local non-satiation; Second Theorem additionally requires convexity.",
    examTip: "Amartya Sen proved the Liberal Paradox (Minimal Liberty clashes with Weak Pareto).",
    topicId: "general-equilibrium-welfare",
    tags: ["Welfare Economics", "Social Choice", "Arrow", "Pareto"],
  },
  {
    id: "vault-asymmetric-info",
    unitId: "microeconomics",
    category: "theorem",
    title: "Adverse Selection, Moral Hazard & Market Signaling",
    summary:
      "Hidden information prior to contracting produces **Adverse Selection** (Akerlof 1970 Market for Lemons), mitigated by **Signaling** (Spence education model) and **Screening** (Rothschild-Stiglitz deductibles). Hidden action post-contracting creates **Moral Hazard** (Principal-Agent incentive contracts).",
    topicId: "market-failure-asymmetric-information",
    tags: ["Asymmetric Information", "Akerlof", "Moral Hazard", "Signaling"],
  },

  // MACROECONOMICS (Unit II)
  {
    id: "vault-islm-multipliers",
    unitId: "macroeconomics",
    category: "formula",
    title: "IS-LM Fiscal & Monetary Policy Multipliers",
    latex:
      "\\gamma_{\\text{fiscal}} = \\frac{h \\alpha_G}{h + k b \\alpha_G}, \\qquad \\beta_{\\text{monetary}} = \\frac{b \\alpha_G}{h + k b \\alpha_G}, \\qquad \\alpha_G = \\frac{1}{1 - c(1-t)}",
    summary:
      "Fiscal multiplier increases with $h$ and decreases with $b, k$. In the Liquidity Trap ($h \\to \\infty$), $\\gamma = \\alpha_G$ and $\\beta = 0$. In the Classical Range ($h = 0$), $\\gamma = 0$ and $\\beta = 1/k$.",
    topicId: "is-lm-model-policy-effectiveness",
    tags: ["IS-LM", "Multipliers", "Liquidity Trap", "Crowding Out"],
  },
  {
    id: "vault-money-multiplier",
    unitId: "macroeconomics",
    category: "formula",
    title: "High-Powered Money & Money Multiplier",
    latex: "M = m \\cdot H = \\left(\\frac{1 + c}{c + r}\\right)(C + R)",
    summary:
      "Relates broad money supply $M$ to monetary base $H$, currency-deposit ratio $c = C/D$, and reserve-deposit ratio $r = R/D$.",
    examTip: "Higher CRR ($r$) or higher cash hoarding ($c$) reduces the money multiplier $m$.",
    topicId: "money-banking-inflation-unemployment",
    tags: ["Money Multiplier", "RBI", "Monetary Base"],
  },
  {
    id: "vault-baumol-tobin",
    unitId: "macroeconomics",
    category: "formula",
    title: "Baumol-Tobin Square-Root Money Demand",
    latex: "M^d = \\sqrt{\\frac{b Y}{2 i}}",
    summary:
      "Optimal average transactions cash holding gives income elasticity $= +0.5$ (economies of scale) and interest elasticity $= -0.5$.",
    topicId: "theories-of-demand-for-money",
    tags: ["Baumol-Tobin", "Money Demand", "Keynesian"],
  },
  {
    id: "vault-monetary-aggregates",
    unitId: "macroeconomics",
    category: "indian-economy-fact",
    title: "RBI Monetary Aggregates ($M_1\\text{–}M_4$ & $NM_1\\text{–}NM_3$)",
    summary:
      "$M_1 = C + DD + OD$; $M_2 = M_1 + \\text{PO Savings}$; $M_3 = M_1 + \\text{Bank Time Deposits}$; $M_4 = M_3 + \\text{Total PO Deposits}$. Y.V. Reddy Group (1998) introduced $NM_1, NM_2, NM_3$ (excluding foreign repatriable FCNR(B) deposits).",
    examTip: "Liquidity strictly decreases from $M_1 > M_2 > M_3 > M_4$.",
    topicId: "monetary-aggregates-money-supply",
    tags: ["Money Supply", "M3", "NM3", "Y.V. Reddy"],
  },
  {
    id: "vault-rbi-fit-mpc",
    unitId: "macroeconomics",
    category: "indian-economy-fact",
    title: "Flexible Inflation Targeting (FIT) & LAF Corridor",
    summary:
      "Urjit Patel Committee (2014) $\\to$ Adopted 2016: CPI-Combined target $4\\% \\pm 2\\%$ ($2\\%\\text{–}6\\%$). 6-member MPC (3 RBI + 3 Govt, Governor has casting vote). Failure = outside band for 3 consecutive quarters. LAF Corridor: SDF (floor, Repo $-25$ bps) $\\le$ Repo $\\le$ MSF (ceiling, Repo $+25$ bps).",
    topicId: "monetary-policy-framework-india",
    tags: ["RBI", "MPC", "Inflation Targeting", "Repo", "SDF"],
  },
  {
    id: "vault-phillips-okun",
    unitId: "macroeconomics",
    category: "formula",
    title: "Expectations-Augmented Phillips Curve, Okun's Law & Fisher Effect",
    latex:
      "\\pi_t = \\pi_t^e - \\alpha(u_t - u_n) + \\nu_t, \\qquad \\frac{Y - \\bar{Y}}{\\bar{Y}} = -\\beta(u - u_n), \\qquad i = r + \\pi^e",
    summary:
      "In the long run $\\pi_t = \\pi_t^e$, anchoring unemployment at NAIRU ($u_n$) on a vertical LRPC. Okun's Law quantifies GDP gap vs excess unemployment. Fisher Effect states nominal rates adjust 1-for-1 with expected inflation in the long run.",
    topicId: "price-indices-stagflation-okun-fisher",
    tags: ["Phillips Curve", "Okun's Law", "Fisher Effect", "NAIRU"],
  },
  {
    id: "vault-user-cost-tobins-q",
    unitId: "macroeconomics",
    category: "formula",
    title: "Jorgenson User Cost of Capital & Tobin's $q$",
    latex:
      "u_K = P_K(r + \\delta), \\qquad q = \\frac{\\text{Market Value of Installed Capital}}{\\text{Replacement Cost of Capital}}",
    summary:
      "Firms expand capital stock until $MP_K = u_K/P$. In Tobin's $q$-theory, net investment is positive whenever $q > 1$.",
    topicId: "user-cost-of-capital-tobins-q",
    tags: ["Investment", "User Cost", "Tobin q", "Jorgenson"],
  },
  {
    id: "vault-harrod-domar-solow",
    unitId: "macroeconomics",
    category: "formula",
    title: "Harrod-Domar & Solow Golden Rule Conditions",
    latex:
      "G_w = \\frac{s}{v}, \\qquad s f(k^*) = (n + \\delta + g) k^*, \\qquad f'(k_{\\text{gold}}) = n + \\delta + g",
    summary:
      "Harrod-Domar's knife-edge occurs when $G_a \\ne G_w$. Solow shows higher savings raises steady-state income *level*, not long-run growth rate; Golden Rule sets $MP_K = n + \\delta + g$ (saving rate $s_{\\text{gold}} = \\alpha$ in Cobb-Douglas).",
    topicId: "economic-growth-harrod-domar-solow",
    tags: ["Solow", "Harrod-Domar", "Golden Rule", "Economic Growth"],
  },
  {
    id: "vault-books-economists",
    unitId: "macroeconomics",
    category: "economist-book",
    title: "Classic Economists & Books (CUET PG Favorites)",
    summary:
      "Adam Smith: *Wealth of Nations* (1776) • Ricardo: *Principles of Political Economy* (1817) • Marx: *Das Kapital* (1867) • Marshall: *Principles of Economics* (1890) • Knight: *Risk, Uncertainty and Profit* (1921) • Robinson (1933) / Chamberlin (1933) • Keynes: *General Theory* (1936) • Hicks: *Value and Capital* (1939) • Myrdal: *Asian Drama* (1968) • Sen: *Poverty and Famines* (1981) • Piketty: *Capital in the 21st Century* (2013).",
    topicId: "history-of-economic-thought",
    tags: ["Books", "Authors", "History of Economic Thought"],
  },

  // STATISTICAL METHODS (Unit III)
  {
    id: "vault-dispersion-skewness-kurtosis",
    unitId: "statistics-econometrics",
    category: "formula",
    title: "CV, Mean Inequality & Pearson Kurtosis",
    latex:
      "CV = \\frac{\\sigma}{\\bar{X}} \\times 100, \\qquad AM \\ge GM \\ge HM, \\qquad \\beta_2 = \\frac{\\mu_4}{\\mu_2^2}",
    summary:
      "Normal distribution is symmetric ($Sk = 0$) and mesokurtic ($\\beta_2 = 3$, excess kurtosis $\\gamma_2 = 0$). Adding a constant shifts Mean/Median/Mode but leaves SD/QD unchanged; scaling by $c$ multiplies SD by $|c|$ and Variance by $c^2$.",
    topicId: "kurtosis-and-moments",
    tags: ["Dispersion", "CV", "Kurtosis", "AM-GM-HM"],
  },
  {
    id: "vault-ols-estimators",
    unitId: "statistics-econometrics",
    category: "formula",
    title: "OLS Slope, Two Regression Lines & Adjusted $\\bar{R}^2$",
    latex:
      "\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2}, \\qquad r^2 = b_{yx} b_{xy}, \\qquad \\bar{R}^2 = 1 - (1 - R^2)\\frac{n - 1}{n - k}",
    summary:
      "Regression lines intersect at $(\\bar{X}, \\bar{Y})$. Both $b_{yx}$ and $b_{xy}$ share the exact same sign as $r$, and $r = \\pm \\sqrt{b_{yx} b_{xy}}$. Adjusted $\\bar{R}^2$ increases iff the added regressor has $|t| > 1$.",
    topicId: "simple-regression-model",
    tags: ["OLS", "Regression", "Correlation", "R-squared"],
  },
  {
    id: "vault-gauss-markov",
    unitId: "statistics-econometrics",
    category: "theorem",
    title: "Gauss-Markov Theorem (BLUE)",
    summary:
      "Under CLRM assumptions (linearity in parameters, $E[u|X]=0$, homoscedasticity, no autocorrelation, no perfect multicollinearity), OLS estimators are Best (minimum variance) Linear Unbiased Estimators. Normality of errors is NOT required for BLUE.",
    topicId: "clrm-gauss-markov",
    tags: ["Gauss-Markov", "BLUE", "OLS"],
  },
  {
    id: "vault-durbin-watson",
    unitId: "statistics-econometrics",
    category: "formula",
    title: "Durbin-Watson & VIF Formulas",
    latex:
      "d \\approx 2(1 - \\hat{\\rho}) \\in [0, 4], \\qquad VIF_j = \\frac{1}{1 - R_j^2}",
    summary:
      "DW $d \\approx 2$ means no AR(1) autocorrelation; $d \\to 0$ positive autocorrelation; $d \\to 4$ negative autocorrelation. DW is invalid with lagged $Y_{t-1}$ (use Breusch-Godfrey). $VIF > 10$ ($R_j^2 > 0.9$) signals severe multicollinearity.",
    topicId: "clrm-gauss-markov",
    tags: ["Durbin-Watson", "VIF", "Diagnostics"],
  },
  {
    id: "vault-distributions-summary",
    unitId: "statistics-econometrics",
    category: "formula",
    title: "Sampling Distribution Identities ($Z, \\chi^2, t, F$)",
    latex:
      "t_k = \\frac{Z}{\\sqrt{\\chi^2_k / k}}, \\qquad t_k^2 = F_{1, k}, \\qquad F_{k_1, k_2} = \\frac{\\chi^2_{k_1} / k_1}{\\chi^2_{k_2} / k_2}",
    summary:
      "Key properties: Binomial ($Mean > Var$); Poisson ($Mean = Var = \\lambda$); Chi-square ($Mean = k, Var = 2k$); Uniform $U(a,b)$ ($Var = (b-a)^2/12$).",
    topicId: "probability-distributions",
    tags: ["Distributions", "t-test", "F-test", "Chi-Square"],
  },

  // MATHEMATICAL METHODS (Unit IV)
  {
    id: "vault-euler-theorem",
    unitId: "mathematical-methods",
    category: "formula",
    title: "Euler's Theorem for Homogeneous Functions",
    latex:
      "\\sum_{i=1}^n x_i \\frac{\\partial f}{\\partial x_i} = k \\cdot f(x_1, \\dots, x_n)",
    summary:
      "For degree $k=1$ (CRS), marginal product payments completely exhaust total product. Also, partial derivatives of a degree-$k$ function are homogeneous of degree $k-1$.",
    topicId: "multivariable-calculus",
    tags: ["Euler Theorem", "Homogeneity", "CRS"],
  },
  {
    id: "vault-bordered-hessian",
    unitId: "mathematical-methods",
    category: "theorem",
    title: "Bordered Hessian Constrained Optimization Rule ($n=2, m=1$)",
    summary:
      "For $\\max/\\min f(x,y)$ s.t. $g(x,y)=c$, form $3\\times 3$ Bordered Hessian $\\bar{H}$. Local **maximum** requires $|\\bar{H}| > 0$; local **minimum** requires $|\\bar{H}| < 0$ (opposite of $2\\times 2$ unconstrained $|H| > 0$ with $H_{11} < 0$).",
    topicId: "constrained-optimization-lagrange",
    tags: ["Lagrange", "Bordered Hessian", "Optimization"],
  },
  {
    id: "vault-hawkins-simon",
    unitId: "mathematical-methods",
    category: "formula",
    title: "Leontief System & Hawkins-Simon Conditions",
    latex:
      "X = (I - A)^{-1} D \\quad \\text{viable iff } (1 - a_{ii}) > 0 \\text{ and } \\det(I - A)_{\\text{minors}} > 0",
    summary:
      "Ensures strictly non-negative output vector $X$ can satisfy any non-negative final demand $D$ in an open Input-Output system.",
    topicId: "system-of-linear-equations",
    tags: ["Leontief", "Hawkins-Simon", "Matrices"],
  },
  {
    id: "vault-lp-duality",
    unitId: "mathematical-methods",
    category: "theorem",
    title: "Linear Programming Fundamental Theorem & Complementary Slackness",
    summary:
      "If an LP has an optimal solution, at least one extreme/corner point of the convex feasible region is optimal. By Complementary Slackness ($s_i^* y_i^* = 0$), any constraint with strictly positive slack has zero shadow price ($y_i^* = 0$).",
    topicId: "linear-programming",
    tags: ["Linear Programming", "Duality", "Shadow Price"],
  },
  {
    id: "vault-difference-cobweb",
    unitId: "mathematical-methods",
    category: "formula",
    title: "First-Order Difference Equation & Cobweb Stability",
    latex:
      "y_t = b y_{t-1} + a \\implies y_t = (y_0 - y^*)b^t + y^*, \\quad y^* = \\frac{a}{1-b} \\quad (b \\ne 1)",
    summary:
      "Path converges monotonically if $0 < b < 1$, converges with damped oscillations if $-1 < b < 0$ (Cobweb stability requires supply slope in $P$ to be smaller than demand slope in $P$, i.e. $d < b$), and explodes if $|b| > 1$.",
    topicId: "difference-equations",
    tags: ["Difference Equations", "Cobweb Model", "Stability"],
  },

  // INDIAN ECONOMY (Unit V)
  {
    id: "vault-colonial-drain-railways",
    unitId: "indian-economy",
    category: "indian-economy-fact",
    title: "Colonial Economy Landmarks & Land Revenue Systems",
    summary:
      "Permanent Settlement / Zamindari (Cornwallis, 1793, Bengal/Bihar ~19%) • Ryotwari (Munro/Read, Madras/Bombay ~51%) • Mahalwari (Holt Mackenzie, UP/Punjab ~30%). Naoroji (1867–68: ₹20/capita) & V.K.R.V. Rao (1931–32: first scientific estimate ₹62). Daniel Thorner called Railways 'private investment at public risk'.",
    topicId: "imperial-context-drain-fiscal-policy",
    tags: ["Colonial Economy", "Zamindari", "Drain Theory", "Naoroji"],
  },
  {
    id: "vault-poverty-committees",
    unitId: "indian-economy",
    category: "indian-economy-fact",
    title: "Indian Poverty Estimation Committees Chronology",
    summary:
      "Dadabhai Naoroji (Jail Cost) $\\to$ Dandekar-Rath (1971) $\\to$ Y.K. Alagh (1979: 2400/2100 kcal) $\\to$ D.T. Lakdawala (1993: State-specific CPI-AL/IW) $\\to$ Suresh Tendulkar (2009: MRP, abandoned calorie norm, 21.9% in 2011–12) $\\to$ C. Rangarajan (2014: MMRP, 29.5% in 2011–12).",
    topicId: "poverty-rural-development-mgnrega",
    tags: ["Poverty", "Committees", "Indian Economy"],
  },
  {
    id: "vault-key-committees-india",
    unitId: "indian-economy",
    category: "indian-economy-fact",
    title: "Landmark Indian Economic Committees & DFIs Chronology",
    summary:
      "Narasimham I & II (Banking, 1991/1998) • Raja Chelliah (Tax Reforms, 1991) • Tarapore (Capital Account Convertibility, 1997/2006) • Raghavan (Competition Act, 1999) • Chakravarty (Monetary System, 1985) • B. Sivaraman (NABARD 1982) • Kelkar (FRBM/GST). DFIs: IFCI (1948) $\\to$ ICICI (1955) $\\to$ IDBI (1964) $\\to$ EXIM/NABARD (1982) $\\to$ SEBI (1988/1992) $\\to$ SIDBI (1990).",
    topicId: "financial-regulatory-institutions-committees",
    tags: ["Committees", "NABARD", "SEBI", "Narasimham"],
  },

  // PUBLIC ECONOMICS (Unit VI)
  {
    id: "vault-samuelson-public-goods",
    unitId: "public-economics",
    category: "formula",
    title: "Samuelson Condition & Domar Debt Sustainability",
    latex:
      "\\sum_{i=1}^n MRS_{G, X}^i = MRT_{G, X}, \\qquad \\Delta b = (r - g)b - pb",
    summary:
      "Optimal pure public good provision vertically sums individuals' $MRS$. Under Domar debt dynamics, when real interest rate $r >$ GDP growth rate $g$, debt-to-GDP explodes unless the government runs a sufficient primary surplus ($pb > 0$).",
    topicId: "public-goods-taxation",
    tags: ["Public Goods", "Samuelson", "Public Debt", "Domar"],
  },
  {
    id: "vault-tax-incidence-ramsey",
    unitId: "public-economics",
    category: "formula",
    title: "Tax Incidence, Deadweight Loss & Ramsey Optimal Tax Rule",
    latex:
      "\\text{Buyer Share} = \\frac{E_s}{E_s + |E_d|}, \\qquad DWL \\propto t^2, \\qquad \\frac{t_i / P_i}{t_j / P_j} = \\frac{|\\varepsilon_j|}{|\\varepsilon_i|}",
    summary:
      "Tax burden falls more heavily on the more inelastic side of the market. Harberger DWL scales with the *square* of the tax rate $t^2$. Ramsey taxation minimizes excess burden by imposing higher ad-valorem rates on inelastic goods.",
    topicId: "taxation-incidence-dwl-optimal-tax",
    tags: ["Tax Incidence", "Ramsey", "Deadweight Loss", "Public Finance"],
  },
  {
    id: "vault-15-16-fc",
    unitId: "public-economics",
    category: "indian-economy-fact",
    title: "15th & 16th Finance Commissions & FRBM Targets",
    summary:
      "15th FC (N.K. Singh, 2021–26): Vertical devolution $41\\%$; Horizontal weights: Income Distance $45\\%$, Area $15\\%$, Population (2011) $15\\%$, Demographic Perf. $12.5\\%$, Forest $10\\%$, Tax Effort $2.5\\%$. 16th FC (2026–31): Dr. Arvind Panagariya. FRBM Review (N.K. Singh): $60\\%$ Combined Debt-to-GDP ($40\\%$ Centre + $20\\%$ States).",
    topicId: "finance-commissions-tax-devolution",
    tags: ["Finance Commission", "FRBM", "Fiscal Federalism", "Article 280"],
  },

  // INTERNATIONAL ECONOMICS (Unit VII)
  {
    id: "vault-trade-theorems-hos",
    unitId: "international-economics",
    category: "theorem",
    title: "Four Theorems of Heckscher-Ohlin-Samuelson & Leontief Paradox",
    summary:
      "**H-O:** Export abundant-factor-intensive good. **FPE:** Trade equalizes factor prices $w, r$. **Stolper-Samuelson:** Rising price raises real return of intensive factor (tariffs help scarce factor). **Rybczynski:** Endowment growth shrinks the other sector's output at constant prices. **Leontief Paradox (1953):** US exported labor-intensive goods despite capital abundance.",
    topicId: "trade-theories-ricardo-ho",
    tags: ["Heckscher-Ohlin", "Stolper-Samuelson", "Rybczynski", "Leontief"],
  },
  {
    id: "vault-grubel-optimum-tariff",
    unitId: "international-economics",
    category: "formula",
    title: "Grubel-Lloyd IIT Index, Effective Protection & Optimum Tariff",
    latex:
      "GL_i = 1 - \\frac{|X_i - M_i|}{X_i + M_i}, \\qquad ERP = \\frac{t_f - a_i t_i}{1 - a_i}, \\qquad t^* = \\frac{1}{E_f - 1}",
    summary:
      "$GL_i = 1$ means pure intra-industry trade ($X_i = M_i$), $0$ means pure one-way inter-industry trade. Effective Rate of Protection accounts for tariffs on imported inputs ($a_i$). Large-country Optimum Tariff depends inversely on foreign export supply elasticity $E_f$.",
    topicId: "bop-exchange-rates-wto-imf",
    tags: ["Grubel-Lloyd", "Optimum Tariff", "ERP", "WTO"],
  },
  {
    id: "vault-marshall-lerner",
    unitId: "international-economics",
    category: "formula",
    title: "Marshall-Lerner Condition, CIP & Dornbusch Overshooting",
    latex:
      "|\\varepsilon_X| + |\\varepsilon_M| > 1, \\qquad \\frac{F - S}{S} \\approx i_d - i_f",
    summary:
      "Marshall-Lerner ensures devaluation improves $NX$ once short-run J-curve contracts adjust. Covered Interest Parity links forward premium to nominal interest differentials. Dornbusch (1976) proves sticky goods prices cause flexible exchange rates to overshoot their long-run PPP level after a monetary shock.",
    topicId: "exchange-rate-dynamics-marshall-lerner-dornbusch",
    tags: ["Marshall-Lerner", "Dornbusch Overshooting", "CIP", "J-Curve"],
  },
  {
    id: "vault-wto-boxes",
    unitId: "international-economics",
    category: "theorem",
    title: "WTO Agriculture Subsidy Boxes & IMF SDR Basket",
    summary:
      "**Amber Box:** Trade-distorting support (MSP, input subsidies — capped by *de minimis*). **Blue Box:** Amber subsidies tied to production-limiting rules. **Green Box:** Non/minimally distorting (R&D, disaster relief — unlimited). **IMF SDR Basket (5):** USD, EUR, Chinese RMB, JPY, GBP.",
    topicId: "international-monetary-system-crises",
    tags: ["WTO", "IMF", "SDR", "Subsidies"],
  },

  // EXPANDED HIGH-YIELD VAULT ADDITIONS
  {
    id: "vault-warp-sarp",
    unitId: "microeconomics",
    category: "theorem",
    title: "Revealed Preference: WARP vs. SARP (Samuelson & Houthakker)",
    summary:
      "**WARP (Weak Axiom):** If bundle $A$ is directly revealed preferred to $B$ ($P^A \\cdot A \\ge P^A \\cdot B$), then $B$ can never be directly revealed preferred to $A$ ($P^B \\cdot A > P^B \\cdot B$). With $2$ goods, WARP guarantees transitivity; with $\\ge 3$ goods, **SARP (Strong Axiom)** is required to rule out intransitive cycles.",
    topicId: "consumer-theory-behaviour",
    tags: ["WARP", "SARP", "Revealed Preference"],
  },
  {
    id: "vault-stackelberg-cournot",
    unitId: "microeconomics",
    category: "formula",
    title: "Duopoly Equilibria: Cournot, Stackelberg & Bertrand ($P = a - bQ, MC = c$)",
    latex:
      "Q_{\\text{Cournot}} = \\frac{2(a-c)}{3b}, \\qquad Q_{\\text{Stackelberg}} = \\frac{3(a-c)}{4b}, \\qquad Q_{\\text{Bertrand}} = \\frac{a-c}{b}",
    summary:
      "In Stackelberg leadership, Leader produces $q_L = \\frac{a-c}{2b}$ (monopoly output!) and Follower produces $q_F = \\frac{a-c}{4b}$, yielding $\\Pi_L = 2\\Pi_F$. In homogeneous-good Bertrand, $P = c$ and profits equal zero (**Bertrand Paradox**).",
    topicId: "market-structures-monopoly-dwl",
    tags: ["Cournot", "Stackelberg", "Bertrand", "Oligopoly"],
  },
  {
    id: "vault-game-theory-nash",
    unitId: "microeconomics",
    category: "theorem",
    title: "Dominant Strategy, Nash Equilibrium & Subgame Perfection",
    summary:
      "Every finite game has at least one Nash Equilibrium in **mixed strategies** (Nash, 1950). A **Dominant Strategy Equilibrium** is always a Nash Equilibrium, though the converse is false. In dynamic/sequential games, **Subgame Perfect Nash Equilibrium (SPNE)** eliminates non-credible threats via **backward induction**.",
    topicId: "game-theory-nash-equilibrium",
    tags: ["Game Theory", "Nash Equilibrium", "SPNE", "Prisoner's Dilemma"],
  },
  {
    id: "vault-chamberlin-excess",
    unitId: "microeconomics",
    category: "theorem",
    title: "Chamberlin Long-Run Equilibrium & Excess Capacity",
    summary:
      "Under monopolistic competition, free entry enforces tangency $P = LAC$ on the downward-sloping perceived demand curve $dd$, giving $Q^* < Q_{\\min LAC}$ (**Excess Capacity**) and $P > LMC$ despite **zero economic profit**.",
    topicId: "market-structures-monopoly-dwl",
    tags: ["Monopolistic Competition", "Chamberlin", "Excess Capacity"],
  },
  {
    id: "vault-consumption-hypotheses",
    unitId: "macroeconomics",
    category: "theorem",
    title: "Four Consumption Theories & The Kuznets Consumption Puzzle",
    summary:
      "**Absolute Income (Keynes):** $C = a + bY \\implies APC > MPC$ and falls with $Y$. **Relative Income (Duesenberry):** Demonstration & Ratchet effects. **Permanent Income (Friedman, 1957):** $C_P = k Y_P$ explains $APC = MPC$ in long-run time series vs. $APC > MPC$ in cross-sections. **Life Cycle (Modigliani-Ando):** Smooth lifetime consumption; wealth matters.",
    topicId: "consumption-investment-functions",
    tags: ["PIH", "Life Cycle", "Kuznets Puzzle", "Consumption"],
  },
  {
    id: "vault-mundell-fleming-trinity",
    unitId: "macroeconomics",
    category: "theorem",
    title: "Mundell-Fleming Model & The Impossible Trinity (Trilemma)",
    summary:
      "A country cannot simultaneously have **(1) Fixed Exchange Rate**, **(2) Free Capital Mobility**, and **(3) Independent Monetary Policy**. Under perfect capital mobility ($BP$ horizontal at $r = r^*$): **Fixed rate** makes Fiscal Policy powerful and Monetary Policy zero; **Floating rate** makes Monetary Policy powerful and Fiscal Policy zero.",
    topicId: "open-economy-mundell-fleming",
    tags: ["Mundell-Fleming", "Impossible Trinity", "Exchange Rates"],
  },
  {
    id: "vault-balanced-budget-mult",
    unitId: "macroeconomics",
    category: "formula",
    title: "Haavelmo's Balanced Budget Multiplier Theorem",
    latex:
      "\\Delta G = \\Delta T \\;\\;(\\text{lump-sum}) \\implies \\frac{\\Delta Y}{\\Delta G} + \\frac{\\Delta Y}{\\Delta T} = \\frac{1}{1 - c} - \\frac{c}{1 - c} = 1",
    summary:
      "An equal rise in government spending and lump-sum taxes raises equilibrium GDP by exactly $1 \\times \\Delta G$. (With proportional income taxes $t$, the balanced budget multiplier falls below $1$.)",
    topicId: "classical-keynesian-models",
    tags: ["Multiplier", "Haavelmo", "Keynesian"],
  },
  {
    id: "vault-bayes-chebyshev",
    unitId: "statistics-econometrics",
    category: "formula",
    title: "Bayes' Theorem & Chebyshev's Inequality",
    latex:
      "P(A_i | B) = \\frac{P(B | A_i) P(A_i)}{\\sum_j P(B | A_j) P(A_j)}, \\qquad P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}",
    summary:
      "Bayes updates prior probability $P(A_i)$ into posterior $P(A_i|B)$. Chebyshev's inequality holds for **any distribution** with finite variance: at least $(1 - 1/k^2)$ of probability lies within $\\pm k\\sigma$ of the mean.",
    topicId: "mathematical-probability",
    tags: ["Bayes", "Chebyshev", "Probability"],
  },
  {
    id: "vault-sampling-se-clt",
    unitId: "statistics-econometrics",
    category: "formula",
    title: "Standard Error, Finite Population Correction & Error Types",
    latex:
      "SE(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}} \\sqrt{\\frac{N - n}{N - 1}}, \\qquad \\text{Power} = 1 - \\beta",
    summary:
      "Standard Error measures the standard deviation of a sample statistic's sampling distribution (halving SE requires quadrupling sample size $n$). **Type I Error ($\\alpha$):** rejecting a true $H_0$. **Type II Error ($\\beta$):** failing to reject a false $H_0$.",
    topicId: "sampling-hypothesis-testing",
    tags: ["Standard Error", "Type I Error", "Hypothesis Testing"],
  },
  {
    id: "vault-cs-ps-integrals",
    unitId: "mathematical-methods",
    category: "formula",
    title: "Consumer & Producer Surplus via Definite Integration",
    latex:
      "CS = \\int_0^{Q^*} P_D(Q)\\,dQ - P^* Q^*, \\qquad PS = P^* Q^* - \\int_0^{Q^*} P_S(Q)\\,dQ",
    summary:
      "Also remember Total Cost from Marginal Cost: $TC(Q) = \\int MC(Q)\\,dQ + TFC$, where the constant of integration equals Fixed Cost $TC(0)$.",
    topicId: "integration-economics",
    tags: ["Integration", "Consumer Surplus", "Producer Surplus"],
  },
  {
    id: "vault-eigen-quadratic",
    unitId: "mathematical-methods",
    category: "formula",
    title: "Eigenvalues: Trace, Determinant & Definiteness Rules",
    latex:
      "\\sum_{i=1}^n \\lambda_i = \\text{tr}(A), \\qquad \\prod_{i=1}^n \\lambda_i = \\det(A)",
    summary:
      "A symmetric matrix is **Positive Definite** ($f$ strictly convex) iff all eigenvalues $\\lambda_i > 0$ (all leading principal minors $|H_k| > 0$). It is **Negative Definite** ($f$ strictly concave) iff all $\\lambda_i < 0$ (leading principal minors alternate: $|H_1| < 0, |H_2| > 0, |H_3| < 0$).",
    topicId: "matrix-algebra-linear-programming",
    tags: ["Eigenvalues", "Hessian", "Matrices", "Definiteness"],
  },
  {
    id: "vault-ode-stability",
    unitId: "mathematical-methods",
    category: "formula",
    title: "First-Order Linear ODE & Integrating Factor",
    latex:
      "\\frac{dy}{dt} + P(t)y = Q(t) \\implies y(t) = e^{-\\int P\\,dt}\\left[\\int Q(t) e^{\\int P\\,dt}\\,dt + C\\right]",
    summary:
      "For constant coefficients $\\dot{y} + ay = b$, equilibrium $y^* = b/a$ is **monotonically stable iff $a > 0$** (solution $y(t) = (y_0 - y^*)e^{-at} + y^*$). A 1st-order ODE cannot oscillate.",
    topicId: "differential-equations",
    tags: ["ODE", "Integrating Factor", "Dynamics"],
  },
  {
    id: "vault-indian-agri-reforms",
    unitId: "indian-economy",
    category: "indian-economy-fact",
    title: "Post-1947 Indian Agriculture, Credit & Rural Programs",
    summary:
      "Green Revolution (1966–67, M.S. Swaminathan, HYV wheat/rice) • CACP recommends MSP (22 mandated crops + FRP for sugarcane) • Operation Flood (1970, Verghese Kurien) • NREP (1980) • RLEGP (1983) • NABARD (1982) • Kisan Credit Card (1998–99) • MGNREGA (Act 2005, launched Feb 2006).",
    topicId: "agriculture-since-independence-green-revolution-msp",
    tags: ["Green Revolution", "MSP", "KCC", "MGNREGA"],
  },
  {
    id: "vault-1991-lpg-acts",
    unitId: "indian-economy",
    category: "indian-economy-fact",
    title: "1991 LPG Reforms, Competition Act & IBC Timeline",
    summary:
      "MRTP Act (1969) $\\to$ **New Economic Policy (July 1991)**: industrial delicensing (except strategic list), Rupee devaluation, partial convertibility (LERMS 1992; current account full convertibility 1994) $\\to$ FEMA (1999, replaced FERA 1973) $\\to$ **Competition Act (2002, Raghavan Committee)** $\\to$ **IBC (2016)** $\\to$ **GST (101st Amendment, July 2017)**.",
    topicId: "reforms-1991-agriculture-industry",
    tags: ["1991 Reforms", "Competition Act", "IBC", "FEMA", "GST"],
  },
  {
    id: "vault-goods-matrix-4",
    unitId: "public-economics",
    category: "theorem",
    title: "Four-Way Classification of Goods (Rivalry × Excludability)",
    summary:
      "**Private Goods:** Rival + Excludable (food, clothes). **Club Goods (Toll):** Non-rival + Excludable (cable TV, toll highways). **Common-Pool Resources (CPR):** Rival + Non-excludable (open-sea fisheries, groundwater — *Tragedy of the Commons*, Hardin 1968). **Pure Public Goods:** Non-rival + Non-excludable (national defense, lighthouse — *Free-Rider Problem*, Samuelson vertical summation).",
    topicId: "club-goods-common-pool-resources",
    tags: ["Public Goods", "Club Goods", "Common Pool", "Ostrom"],
  },
  {
    id: "vault-fiscal-deficits-india",
    unitId: "public-economics",
    category: "formula",
    title: "Indian Union Budget Deficit Identities",
    latex:
      "\\text{FD} = \\text{Total Exp} - (\\text{Rev Receipts} + \\text{Non-Debt Cap Receipts}), \\qquad \\text{PD} = \\text{FD} - \\text{Interest Payments}",
    summary:
      "**Revenue Deficit (RD)** $= \\text{Rev Exp} - \\text{Rev Receipts}$ (dissaving on current account). **Effective Revenue Deficit (ERD)** $= \\text{RD} - \\text{Grants for Creation of Capital Assets}$. **Primary Deficit (PD)** excludes past debt-service interest payments.",
    topicId: "public-goods-taxation",
    tags: ["Fiscal Deficit", "Primary Deficit", "Revenue Deficit", "Budget"],
  },
  {
    id: "vault-suits-musgrave-coase",
    unitId: "public-economics",
    category: "theorem",
    title: "Coase Theorem, Pigouvian Tax & Suits-Musgrave Tax Theorem",
    summary:
      "**Coase (1960):** Zero transaction costs + well-defined property rights yield Pareto efficiency independent of initial rights assignment. **Pigou:** Unit corrective tax $t^* = MEC(Q^*)$ internalizes negative externalities. **Suits-Musgrave (1953):** Under monopoly, an ad-valorem tax yields **higher output and lower price** than an equal-yield specific tax.",
    topicId: "coase-theorem-pigouvian-taxes",
    tags: ["Coase Theorem", "Pigouvian Tax", "Suits-Musgrave"],
  },
  {
    id: "vault-economic-integration-stages",
    unitId: "international-economics",
    category: "theorem",
    title: "Balassa's 5 Stages of Regional Economic Integration (PTA → EMU)",
    summary:
      "Ordered from shallowest to deepest: **1) Preferential Trade Area (PTA)** $\\to$ **2) Free Trade Area (FTA)** (internal tariffs zero; independent external tariffs) $\\to$ **3) Customs Union** (+ Common External Tariff; Viner 1950 Trade Creation vs. Diversion) $\\to$ **4) Common Market** (+ free labor & capital mobility) $\\to$ **5) Economic & Monetary Union** (+ harmonized fiscal/monetary policy & single currency).",
    topicId: "bop-exchange-rates-wto-imf",
    tags: ["Customs Union", "FTA", "Viner", "Economic Integration"],
  },
];
