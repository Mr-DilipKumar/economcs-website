import type { TopicSection } from "@/types/syllabus";

export const MACROECONOMICS_NOTES: Record<string, TopicSection[]> = {
  "national-income-accounting": [
    { id: "output-and-income", title: "Measure production without double counting", blocks: [
      { type: "paragraph", content: "GDP is the market value of final goods and services produced within a country's borders during a period. Counting final output avoids adding the value of intermediate inputs twice. For example, count the finished loaf, not both the loaf and the flour used to make it." },
      { type: "formula", title: "Expenditure approach", latex: "GDP=C+I+G+(X-M)", explanation: "Consumption, investment, government purchases and net exports sum to domestic expenditure on final output. Transfers are excluded because they do not purchase current production." },
      { type: "definition", term: "Gross, net, domestic and national", content: "Gross includes depreciation; net subtracts consumption of fixed capital. Domestic refers to production within borders; national adds residents' net factor income from abroad. GDP is valued at market prices, while factor-cost measures adjust for net indirect taxes." },
    ]},
    { id: "price-levels-and-identities", title: "Nominal values, real values and saving", blocks: [
      { type: "paragraph", content: "Nominal GDP values current production at current prices. Real GDP values it at a chosen base-year price system, separating changes in quantities from price changes. The GDP deflator is nominal GDP divided by real GDP, multiplied by 100; it covers domestically produced final output." },
      { type: "formula", title: "Income identity in a closed economy", latex: "Y=C+I+G \\qquad S_{\\mathrm{national}}=Y-C-G=I", explanation: "With no foreign trade, output equals planned expenditure. National saving is income left after private consumption and government purchases; in the accounting identity it equals investment." },
      { type: "exam-trap", title: "GDP is not a direct welfare measure", content: "GDP omits unpaid household work, leisure, distribution and many environmental costs. It is a production measure; interpreting it as wellbeing requires additional information." },
    ]},
  ],
  "classical-keynesian-models": [
    { id: "classical-adjustment", title: "Classical view: prices coordinate markets", blocks: [
      { type: "paragraph", content: "In the classical model, flexible wages and prices clear labour and goods markets. Output is determined by technology, capital and labour at full employment; saving and investment are reconciled through the real interest rate. A change in aggregate demand mainly changes the price level in the long run." },
      { type: "intuition", title: "Why money is neutral in the classical long run", content: "If a larger money stock raises all nominal prices proportionally while real wages, relative prices and technology remain unchanged, real output is unchanged. This long-run result relies on flexible prices and does not describe every short-run adjustment." },
    ]},
    { id: "keynesian-cross-and-comparison", title: "Keynesian view: planned spending drives short-run output", blocks: [
      { type: "paragraph", content: "With sticky prices and unused capacity, firms respond to unexpected sales by changing production. In the simple Keynesian cross, equilibrium is where planned expenditure equals output: $Y=C(Y-T)+I+G$. If planned spending is below output, inventories rise unexpectedly and firms cut production." },
      { type: "formula", title: "Simple government-spending multiplier", latex: "\\Delta Y=\\frac{1}{1-c}\\Delta G", explanation: "If consumption rises by $c$ for each extra unit of income and taxes, prices and interest rates are fixed, an initial spending change creates repeated rounds of income and consumption. The multiplier is smaller when leakages such as saving or taxes are larger." },
      { type: "exam-trap", title: "The multiplier depends on the model", content: "The simple multiplier assumes fixed prices and interest rates. Crowding out, imports, proportional taxes and supply constraints reduce the output response in richer models." },
    ]},
  ],
  "is-lm-model-policy-effectiveness": [
    { id: "derive-is-lm", title: "Build the IS–LM equilibrium", blocks: [
      { type: "paragraph", content: "The IS curve collects interest-rate and income combinations where the goods market clears. A lower interest rate encourages investment and raises equilibrium income, so IS slopes down. The LM curve collects combinations where real money demand equals real money supply; with fixed prices and supply, higher income raises money demand and the interest rate, so LM slopes up." },
      { type: "formula", title: "Money-market equilibrium", latex: "M/P=L(Y,i)", explanation: "Real money supply equals real money demand. The intersection of IS and LM jointly determines short-run income and the interest rate." },
      { type: "simulator", simulatorId: "is-lm", title: "Interactive IS-LM Policy Equilibrium Simulator", caption: "Shift government spending (G), money supply (M/P), and money demand sensitivity (h) to explore Keynesian Liquidity Trap vs Classical Crowding Out." },
    ]},
    { id: "policy-shifts", title: "Trace policy through both markets", blocks: [
      { type: "paragraph", content: "Expansionary fiscal policy shifts IS right. Income and the interest rate usually rise; higher rates partially crowd out private investment. Expansionary monetary policy shifts LM right, lowering the interest rate and raising income. The size of each response depends on how sensitive investment and money demand are." },
      { type: "intuition", title: "Liquidity trap and investment sensitivity", content: "When interest rates are near a floor and people are willing to hold additional money, a monetary expansion may barely lower rates: LM is nearly horizontal and monetary policy is weak. When investment responds strongly to rates, a small rate change has a larger effect on output." },
      { type: "exam-trap", title: "State the assumptions behind policy claims", content: "IS–LM is a short-run fixed-price model. Exchange-rate regimes, capital mobility and price adjustment can change policy effects; those additions belong in open-economy or aggregate-supply analysis." },
    ]},
  ],
  "money-banking-inflation-unemployment": [
    { id: "money-and-banks", title: "Money, deposits and the banking system", blocks: [
      { type: "paragraph", content: "Money serves as a medium of exchange, unit of account and store of value. Commercial banks create deposit money when they make loans: a loan creates a bank asset and a matching deposit liability. This process is constrained by capital, liquidity, risk, regulation and borrower demand, not just a mechanical reserve ratio." },
      { type: "definition", term: "Quantity theory identity", content: "The equation $MV=PY$ is an identity: money times velocity equals nominal expenditure. It predicts proportional inflation from money growth only with additional assumptions, such as stable velocity and output near its capacity." },
    ]},
    { id: "inflation-and-phillips", title: "Inflation and unemployment", blocks: [
      { type: "paragraph", content: "Inflation is a sustained increase in the general price level. Demand-pull inflation occurs when aggregate demand grows faster than productive capacity; cost-push inflation follows higher input costs or supply disruption. A one-time price rise is not necessarily continuing inflation." },
      { type: "paragraph", content: "The short-run Phillips curve describes an observed inverse relation between inflation and unemployment under given expectations and shocks. In the expectations-augmented view, attempts to keep unemployment below its natural rate raise inflation over time; when expectations adjust, the long-run curve is vertical at the natural rate." },
      { type: "exam-trap", title: "Correlation is not a permanent policy menu", content: "The short-run inflation–unemployment trade-off can shift when expected inflation or supply conditions change. The natural rate is not zero unemployment; it includes frictional and structural unemployment." },
    ]},
  ],
  "theories-of-demand-for-money": [
    { id: "classical-and-keynes", title: "Why people hold money", blocks: [
      { type: "paragraph", content: "The classical quantity approach links money demand to nominal income: people need balances to make transactions. Keynes added three motives: transactions, precautionary balances for uncertain needs, and speculation about bond prices and interest rates." },
      { type: "formula", title: "Keynesian liquidity preference", latex: "M^d/P=L(Y,i), \\qquad L_Y>0,\\;L_i<0", explanation: "Real money demand rises with income and falls with the interest rate, the opportunity cost of holding non-interest-bearing money." },
      { type: "intuition", title: "Speculative money demand", content: "Bond prices move inversely to interest rates. If someone expects rates to rise, they expect bond prices to fall and may hold money instead. Near a perceived lower bound, many people may be willing to hold money rather than buy bonds, producing a liquidity trap." },
    ]},
    { id: "baumol-tobin-friedman", title: "Later theories and what they add", blocks: [
      { type: "paragraph", content: "Baumol–Tobin treats transactions balances as an inventory choice: frequent conversions from bonds to cash save interest but incur transaction costs. Optimal cash holdings rise with spending and transaction costs and fall as the interest rate rises. Friedman treats money as one asset in a broader portfolio, with demand depending on permanent income and returns on money and substitutes." },
      { type: "exam-trap", title: "Separate a motive from a functional relationship", content: "Keynes's three motives explain why money is held. The portfolio theories formalize how desired balances respond to income, interest rates, costs and alternative asset returns." },
    ]},
  ],
  "monetary-aggregates-money-supply": [
    { id: "aggregate-definitions", title: "Read monetary aggregates", blocks: [
      { type: "paragraph", content: "Monetary aggregates group financial assets by how readily they can be used for payment. A narrow measure emphasizes currency and demand deposits; broader measures add less liquid deposits and selected instruments. The exact components depend on the country's statistical definitions and can be revised." },
      { type: "definition", term: "Reserve money and broad money", content: "Reserve money (the monetary base) includes currency in circulation and banks' reserves with the central bank. Broad money includes public currency and deposits in the banking system. The money multiplier is a relationship between them, not a fixed mechanical constant in modern banking." },
    ]},
    { id: "money-creation", title: "How money supply changes", blocks: [
      { type: "paragraph", content: "Central-bank operations affect bank reserves and the terms at which banks obtain funds. Banks then choose lending based on capital, liquidity, expected risk and profitable demand. A loan creates a deposit, while repayment destroys deposit money. Cash withdrawals, reserve needs and public portfolio choices affect the process." },
      { type: "intuition", title: "Why the textbook multiplier is conditional", content: "The simple deposit multiplier assumes a stable reserve ratio, no excess reserves and no public cash leakage. Those assumptions make it a useful model exercise, not a guaranteed prediction of how much lending follows each unit of reserves." },
    ]},
  ],
  "monetary-policy-framework-india": [
    { id: "mandate-and-instruments", title: "How monetary policy works in India", blocks: [
      { type: "paragraph", content: "The Reserve Bank of India sets monetary policy to maintain price stability while keeping growth in mind. Under the flexible inflation-targeting framework, a Monetary Policy Committee sets the policy repo rate. Changes transmit through market rates, bank funding costs, credit, asset prices, expectations and the exchange rate." },
      { type: "list", title: "Main operating tools", items: ["The repo rate signals the price of short-term central-bank liquidity.", "Standing deposit and marginal lending facilities help form the interest-rate corridor.", "Open-market operations change durable liquidity through government-security purchases or sales.", "Cash reserve and statutory liquidity requirements affect banks' balance-sheet constraints."] },
    ]},
    { id: "transmission-and-limits", title: "Transmission takes time", blocks: [
      { type: "paragraph", content: "A rate change first affects financial-market rates; banks then reprice deposits and loans, households and firms revise spending, and aggregate demand changes. The full effect takes time and varies with balance sheets, competition, expectations and supply shocks." },
      { type: "exam-trap", title: "Policy rate is not the same as every lending rate", content: "The repo rate is an instrument. Transmission to a borrower's actual rate can be incomplete or delayed. Supply-driven inflation may also respond less directly to demand-management tools than excess demand does." },
    ]},
  ],
  "unemployment-natural-rate-nairu": [
    { id: "types-and-measurement", title: "Recognize types of unemployment", blocks: [
      { type: "paragraph", content: "Unemployment means being without work, available for work and actively seeking it, according to the survey definition used. Frictional unemployment comes from job search and transitions; structural unemployment reflects a mismatch of skills, location or institutions; cyclical unemployment rises when demand is weak." },
      { type: "definition", term: "Natural rate and NAIRU", content: "The natural rate is the unemployment rate consistent with labour-market structure and normal job turnover, rather than a rate that policy can permanently eliminate through demand stimulus. NAIRU is the rate at which inflation has no tendency to accelerate, within a specified model and period." },
    ]},
    { id: "output-and-policy", title: "Link unemployment, output and inflation", blocks: [
      { type: "formula", title: "Okun's relationship (approximate)", latex: "\\text{Output gap} \\approx -\\beta (u-u^*)", explanation: "When actual unemployment $u$ exceeds its normal rate $u^*$, output is usually below potential. The coefficient varies across economies and time; this is an empirical rule, not an accounting identity." },
      { type: "paragraph", content: "Demand support can lower cyclical unemployment when capacity is underused. Training, mobility, matching services and reforms that improve job creation address structural frictions. A sound diagnosis matters because demand stimulus cannot by itself correct every mismatch." },
      { type: "exam-trap", title: "Natural does not mean desirable or immutable", content: "The natural rate can change as institutions, demographics, skills and matching efficiency change. It is not a claim that current unemployment is socially optimal." },
    ]},
  ],
  "price-indices-stagflation-okun-fisher": [
    { id: "indices-and-inflation", title: "Measure prices consistently", blocks: [
      { type: "paragraph", content: "A price index compares the cost of a defined basket across periods. A fixed-basket Laspeyres index uses base-period quantities; a Paasche index uses current quantities. The CPI tracks consumer purchases, while the GDP deflator covers domestically produced final output, including investment and government output." },
      { type: "formula", title: "Inflation from an index", latex: "\\pi_t=\\frac{P_t-P_{t-1}}{P_{t-1}}\\times100", explanation: "Use the same index in both periods. A change in the index is a rate of price-level change; the index level itself is not the inflation rate." },
    ]},
    { id: "macro-relations", title: "Stagflation, Fisher effect and Okun's law", blocks: [
      { type: "paragraph", content: "Stagflation combines weak output or high unemployment with high inflation, often after an adverse supply shock. The Fisher relation says the nominal interest rate is approximately the real interest rate plus expected inflation; it is expected, not past, inflation that matters for the ex-ante real rate." },
      { type: "formula", title: "Fisher equation", latex: "1+i=(1+r)(1+\\pi^e) \\quad \\Rightarrow \\quad i\\approx r+\\pi^e", explanation: "The approximation drops the small product term $r\\pi^e$. Okun's law is a separate empirical relationship between the output gap and unemployment gap." },
      { type: "exam-trap", title: "Do not merge three different ideas", content: "A price index measures prices, the Fisher relation connects nominal and real interest rates, and Okun's law links output to unemployment. None is the same as the Phillips curve." },
    ]},
  ],
  "consumption-investment-functions": [
    { id: "consumption-theories", title: "Consumption depends on more than current income", blocks: [
      { type: "paragraph", content: "The Keynesian consumption function relates consumption to disposable income: $C=a+cY_d$, where $c$ is the marginal propensity to consume. The life-cycle hypothesis emphasizes lifetime resources and planned consumption over a person's life; the permanent-income hypothesis separates normal expected income from temporary fluctuations." },
      { type: "intuition", title: "Temporary and lasting income changes", content: "A one-time bonus may be spread over many years, so consumption rises by less than the bonus. A lasting increase in expected income has a larger effect because it raises lifetime resources." },
    ]},
    { id: "investment-and-accelerator", title: "Investment responds to expected returns", blocks: [
      { type: "paragraph", content: "Firms invest when the expected return from installed capital justifies its purchase, financing and adjustment costs. In a simple model, desired investment falls as the real interest rate rises and increases when expected demand or profitability improves. The accelerator captures how investment may rise when output growth increases desired capacity." },
      { type: "formula", title: "Present-value decision", latex: "NPV=-I_0+\\sum_{t=1}^T\\frac{E(R_t)}{(1+r)^t}", explanation: "Invest when the present value of expected returns exceeds the initial cost, subject to uncertainty and adjustment costs. A lower discount rate raises the value of future returns." },
      { type: "exam-trap", title: "Distinguish average from marginal propensity", content: "Average propensity to consume is $C/Y_d$. Marginal propensity is $\\Delta C/\\Delta Y_d$. They are not interchangeable and may move differently as income changes." },
    ]},
  ],
  "user-cost-of-capital-tobins-q": [
    { id: "user-cost", title: "The cost of holding productive capital", blocks: [
      { type: "paragraph", content: "A firm compares the marginal product of capital with the annual cost of using a unit of capital. The user cost rises with the purchase price and financing cost, and falls with expected depreciation and capital-goods price appreciation. Invest until the expected marginal return matches user cost." },
      { type: "formula", title: "Approximate user cost", latex: "uc\\approx P_K(r+\\delta-\\pi_K^e)", explanation: "Here $P_K$ is the capital-goods price, $r$ the financing rate, $\\delta$ depreciation and $\\pi_K^e$ expected appreciation in that price. Tax provisions can alter the effective cost." },
    ]},
    { id: "tobins-q", title: "Tobin's q and investment", blocks: [
      { type: "paragraph", content: "Tobin's average q is the market value of installed capital divided by its replacement cost. If q exceeds one, the market values the firm more than the cost of building equivalent capital, encouraging investment. In theory, marginal q is the relevant measure; average q is used as a practical proxy under restrictive assumptions." },
      { type: "intuition", title: "Why investment may adjust gradually", content: "Installing capital takes time and changing capacity can be costly. Even with q above one, firms may spread investment over time to avoid adjustment costs or because future demand is uncertain." },
      { type: "exam-trap", title: "Average q is not always marginal q", content: "Treating market-value q as a direct investment rule requires assumptions that link the existing firm's average value to the value of one additional unit of capital." },
    ]},
  ],
  "open-economy-mundell-fleming": [
    { id: "bop-and-exchange-rates", title: "Track cross-border payments and the exchange rate", blocks: [
      { type: "paragraph", content: "The balance of payments records transactions between residents and the rest of the world. The current account includes trade in goods and services, primary income and transfers; the financial account records investment and financing flows. Accounting entries balance, although an individual account can be in deficit." },
      { type: "definition", term: "Appreciation and depreciation", content: "Under a floating rate, appreciation means a currency buys more foreign currency; depreciation means it buys less. Under a fixed-rate system, authorities change the official parity by revaluation or devaluation." },
    ]},
    { id: "mundell-fleming", title: "Policy under a floating or fixed rate", blocks: [
      { type: "paragraph", content: "The Mundell–Fleming model extends IS–LM to a small open economy with capital mobility. With a floating exchange rate, monetary expansion tends to depreciate the currency and raise net exports, making monetary policy powerful; fiscal expansion can appreciate the currency and crowd out net exports. Under a fixed rate, intervention to defend the peg constrains monetary policy, while fiscal policy can raise output." },
      { type: "exam-trap", title: "The regime changes the conclusion", content: "Always identify the exchange-rate regime and capital mobility before predicting policy effects. A result derived for floating rates does not automatically carry over to a peg." },
    ]},
  ],
  "sterilised-intervention-central-bank": [
    { id: "intervention-mechanics", title: "How a central bank intervenes in foreign exchange", blocks: [
      { type: "paragraph", content: "To resist currency depreciation, a central bank can sell foreign assets and buy its own currency; to resist appreciation, it can buy foreign assets and issue domestic currency. These trades change the central bank's assets and, unless offset, domestic liquidity." },
      { type: "formula", title: "Central-bank balance sheet", latex: "\\text{Assets}=\\text{domestic assets}+\\text{foreign assets};\\quad \\text{Liabilities}=\\text{currency}+\\text{reserves}", explanation: "A foreign-exchange purchase paid for by creating reserves expands the monetary base unless a domestic operation offsets the reserve injection." },
    ]},
    { id: "sterilisation", title: "Sterilised versus unsterilised operations", blocks: [
      { type: "paragraph", content: "Sterilisation pairs a foreign-exchange operation with a domestic open-market operation that offsets its effect on the monetary base. The exchange-market trade still occurs, but the central bank seeks to leave domestic liquidity unchanged." },
      { type: "intuition", title: "Why sterilisation may have limited force", content: "With highly mobile capital and assets that are close substitutes, an offsetting domestic operation may not sustain a different exchange rate for long. Intervention can still matter through signals, risk premia or imperfect asset substitution." },
      { type: "exam-trap", title: "Sterilisation does not mean no intervention", content: "It means the central bank offsets the intervention's domestic monetary effect. It does not reverse the foreign-asset transaction itself." },
    ]},
  ],
  "economic-growth-harrod-domar-solow": [
    { id: "harrod-domar", title: "Growth through saving and investment", blocks: [
      { type: "paragraph", content: "The Harrod–Domar model links growth to the saving rate and the capital–output ratio. More saving finances investment; a lower capital–output ratio means each unit of investment supports more output. The model highlights the investment required to sustain a target growth rate, but its knife-edge instability depends on fixed coefficients and weak substitution." },
      { type: "formula", title: "Harrod–Domar growth relation", latex: "g\\approx s/v", explanation: "$s$ is the saving rate and $v$ the incremental capital–output ratio. If population grows at $n$, the saving needed to sustain output per person growth $g$ is approximately $s=v(g+n)$, before depreciation adjustments." },
    ]},
    { id: "solow", title: "Solow growth and the steady state", blocks: [
      { type: "paragraph", content: "The Solow model assumes diminishing returns to capital per worker and exogenous technological progress. Investment deepens capital; depreciation and population growth dilute it. The economy converges toward a steady state where investment per worker just covers dilution. Higher saving raises steady-state output per worker, but sustained long-run growth in output per worker requires technological progress." },
      { type: "intuition", title: "Golden Rule capital", content: "The Golden Rule level maximizes steady-state consumption per worker. Saving more than this level raises capital but can reduce sustainable consumption because too much output is devoted to investment." },
      { type: "simulator", simulatorId: "solow-growth", title: "Solow-Swan Steady State & Golden Rule Simulator", caption: "Adjust saving rate s, depreciation delta, population growth n, and capital share alpha to test Golden Rule optimality (s = alpha) and dynamic inefficiency." },
      { type: "exam-trap", title: "A higher level is not a higher permanent growth rate", content: "In the basic Solow model, a higher saving rate creates a transition with faster growth and a higher income level. It does not permanently raise the long-run growth rate per worker without technical progress." },
    ]},
  ],
  "economic-development-inequality-sdgs": [
    { id: "development-beyond-income", title: "Development includes capabilities and structure", blocks: [
      { type: "paragraph", content: "Economic development is broader than growth in real GDP per person. It includes health, education, secure livelihoods, structural transformation and people's ability to make meaningful choices. The Human Development Index combines life expectancy, education and income, but no single index captures every dimension." },
      { type: "definition", term: "Inclusive and sustainable development", content: "Inclusive development broadens access to opportunities and the gains from growth. Sustainable development meets present needs while preserving the ability of future generations to meet theirs. The UN Sustainable Development Goals organize targets across social, economic and environmental dimensions." },
    ]},
    { id: "inequality-and-poverty", title: "Read inequality and poverty measures", blocks: [
      { type: "paragraph", content: "The Lorenz curve plots cumulative population against cumulative income. The Gini coefficient summarizes its distance from perfect equality: zero represents equality and one represents maximum concentration under the usual normalization. Poverty measures depend on a defined poverty line and can track incidence, depth and severity." },
      { type: "intuition", title: "Growth and inequality can move differently", content: "Average income can rise while some groups gain little, or inequality can fall while incomes stagnate. Evaluate growth, distribution and absolute living standards separately." },
      { type: "exam-trap", title: "A measure answers only its own question", content: "The headcount ratio counts people below a threshold but ignores how far below they are. The Gini summarizes relative distribution but does not identify absolute poverty or explain its cause." },
    ]},
  ],
  "history-of-economic-thought": [
    { id: "schools-and-questions", title: "Connect thinkers to the questions they addressed", blocks: [
      { type: "paragraph", content: "Economic thought develops through debates over value, distribution, growth, institutions and policy. Classical economists such as Smith, Ricardo and Malthus analyzed production, trade and distribution. Marx made class relations and accumulation central. Marginalists shifted attention toward choice at the margin and subjective valuation." },
      { type: "paragraph", content: "Keynes explained how deficient aggregate demand can sustain unemployment. Hayek emphasized dispersed knowledge and price coordination; Schumpeter analyzed innovation and creative destruction. Later schools extend these questions through monetary, institutional, development and behavioral approaches." },
    ]},
    { id: "study-by-contrast", title: "Study the argument, then the attribution", blocks: [
      { type: "list", title: "A useful comparison frame", items: ["What problem is the thinker explaining: value, unemployment, growth, distribution or institutions?", "What mechanism is proposed: prices, class relations, demand, money, innovation or incentives?", "What role is given to policy and the state?", "How does the argument differ from a nearby school?"] },
      { type: "exam-trap", title: "Avoid matching a name to only one keyword", content: "A thinker can contribute to several debates. Learn the central claim and the context of a work, then use dates and titles as supporting cues rather than substitutes for understanding." },
    ]},
  ],
};
