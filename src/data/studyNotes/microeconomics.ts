import type { TopicSection } from "@/types/syllabus";

export const MICROECONOMICS_NOTES: Record<string, TopicSection[]> = {
  "consumer-theory-behaviour": [
    {
      id: "preferences-and-choice",
      title: "Preferences, utility and the budget",
      blocks: [
        { type: "paragraph", content: "Consumer theory asks which affordable bundle a person chooses. Preferences rank bundles; a utility function is a convenient way to represent that ranking. With prices $p_x,p_y$ and income $m$, the budget line is $p_xx+p_yy=m$. If preferences are locally nonsatiated, the consumer uses the full budget, so the best bundle lies on the budget line." },
        { type: "definition", term: "Marginal rate of substitution (MRS)", content: "$MRS_{xy}=MU_x/MU_y$ is the amount of $Y$ the consumer is just willing to give up for one more unit of $X$. At a smooth interior optimum, $MRS_{xy}=p_x/p_y$: the consumer's willingness to trade equals the market's trade-off." },
        { type: "intuition", title: "Why indifference curves are usually bowed", content: "When a consumer has little $X$ and plenty of $Y$, one more $X$ is valuable and they will surrender more $Y$ for it. As $X$ becomes abundant, its marginal value falls. This diminishing MRS makes preferences convex and encourages balanced bundles." },
      ],
    },
    {
      id: "demand-and-elasticity",
      title: "Demand, elasticities and revealed choice",
      blocks: [
        { type: "paragraph", content: "A price change moves the consumer along a demand curve; a change in income, tastes, expectations or another good's price shifts the curve. Own-price elasticity measures percentage responsiveness, $\\varepsilon_p=(dQ/dP)(P/Q)$. Its sign is usually negative, so elasticity classifications use its absolute value. For a linear demand curve, slope is constant but elasticity varies along the curve." },
        { type: "list", title: "How to interpret the main elasticities", items: ["$|\\varepsilon_p|>1$: quantity responds proportionally more than price; a price cut raises total revenue.", "$|\\varepsilon_p|<1$: quantity responds less; a price cut lowers total revenue.", "Income elasticity is positive for normal goods and negative for inferior goods. Cross-price elasticity is positive for substitutes and negative for complements."] },
        { type: "exam-trap", title: "Revealed preference is a test of consistency", content: "If bundle A was chosen while bundle B was affordable, A is directly revealed preferred to B. WARP rules out a later choice of B when A is still affordable. SARP rules out longer cycles. These tests use observed choices and budgets; they do not require measuring utility." },
      ],
    },
  ],
  "consumer-theory-slutsky-decomposition": [
    {
      id: "separating-price-effects",
      title: "Separate substitution from income effects",
      blocks: [
        { type: "paragraph", content: "When the price of $X$ falls, two things happen. Relative to $Y$, $X$ becomes cheaper, encouraging substitution toward $X$. At the same time, the consumer can afford more than before, creating an income effect. The total change in demand is the sum of these two effects." },
        { type: "formula", title: "Slutsky equation", latex: "\u2202x/\u2202p_x = \u2202h/\u2202p_x - x(\u2202x/\u2202m)", explanation: "The compensated response $\\partial h/\\partial p_x$ is the substitution effect; the final term is the income effect. A compensated consumer is given enough income to afford the original bundle at the new prices." },
        { type: "definition", term: "Hicks versus Slutsky compensation", content: "Hicks compensation holds utility fixed, moving along the same indifference curve. Slutsky compensation holds purchasing power fixed by keeping the original bundle affordable. Both isolate the substitution effect; they differ in the compensated budget and are close for small price changes." },
        { type: "simulator", simulatorId: "slutsky", title: "Slutsky Income vs Substitution Decomposition Lab", caption: "Adjust price changes and income sensitivity to decompose total demand into Substitution (A -> B) and Income (B -> C) effects across Normal, Inferior, and Giffen regimes." },
      ],
    },
    {
      id: "normal-inferior-giffen",
      title: "Use the signs to classify the good",
      blocks: [
        { type: "paragraph", content: "For an ordinary good, the substitution effect of a price fall raises its demand. For a normal good, the gain in real purchasing power also raises demand, reinforcing substitution. For an inferior good, the income effect works in the opposite direction, but substitution usually dominates." },
        { type: "intuition", title: "How a Giffen good can slope upward", content: "A good is Giffen only when it is strongly inferior and absorbs a large share of the budget. Its price rise makes the consumer much poorer; the resulting income effect reduces demand by more than the substitution effect increases it. Giffen behavior is therefore possible, but unusual." },
        { type: "exam-trap", title: "Do not confuse inferior and Giffen", content: "Every Giffen good is inferior over the relevant range, but most inferior goods are not Giffen. A positive own-price response requires the income effect to outweigh the negative substitution effect." },
      ],
    },
  ],
  "choice-under-uncertainty": [
    {
      id: "lotteries-and-expected-utility",
      title: "Represent uncertain outcomes as lotteries",
      blocks: [
        { type: "paragraph", content: "A lottery lists possible outcomes and their probabilities. Expected value averages the outcomes, while expected utility averages their utilities: $EU=\\sum_i p_i u(w_i)$. These are different calculations. Expected-utility theory says a decision-maker ranks lotteries by expected utility, under assumptions including completeness, transitivity and independence." },
        { type: "formula", title: "Expected utility and certainty equivalent", latex: "EU=\\sum_i p_i u(w_i), \\qquad u(CE)=EU", explanation: "The certainty equivalent $CE$ is the sure wealth that gives the same utility as the lottery. Comparing it with expected wealth identifies the attitude toward risk." },
        { type: "definition", term: "Risk attitudes", content: "Concave utility means diminishing marginal utility of wealth and risk aversion: $u(EW)\\ge E[u(W)]$. Linear utility is risk neutrality; convex utility is risk loving. The Arrow–Pratt measure of local absolute risk aversion is $-u''(w)/u'(w)$." },
      ],
    },
    {
      id: "insurance-and-diversification",
      title: "Insurance, diversification and risk",
      blocks: [
        { type: "paragraph", content: "A risk-averse person may buy actuarially fair insurance because the certain outcome can be preferred to a risky outcome with the same expected wealth. Under fair pricing and standard conditions, full insurance equalizes wealth across states. With a loading above expected claims, optimal coverage is generally partial." },
        { type: "intuition", title: "Why pooling can reduce risk", content: "Independent risks partly cancel when pooled: one person's loss need not coincide with another's. Diversification reduces idiosyncratic risk, but it cannot remove a shock that affects everyone together." },
        { type: "exam-trap", title: "Expected value is not expected utility", content: "A lottery with a higher expected payoff need not be preferred by a risk-averse person. Calculate probability-weighted utility first, then compare it with the utility of the alternative." },
      ],
    },
  ],
  "expenditure-function-duality": [
    {
      id: "expenditure-minimization",
      title: "The cost of reaching a target utility",
      blocks: [
        { type: "paragraph", content: "The expenditure function asks for the least money needed to reach utility $u$ at prices $p$. This is the consumer's dual problem to maximizing utility with a fixed budget. Its solution is Hicksian (compensated) demand: choose the cheapest bundle on the target indifference curve." },
        { type: "formula", title: "Expenditure function", latex: "e(p,u)=\\min_x\\{p\\cdot x: U(x)\\ge u\\}", explanation: "For a fixed utility target, higher prices cannot reduce minimum expenditure. The function is homogeneous of degree one in prices and concave in prices." },
        { type: "definition", term: "Shephard's lemma", content: "When the expenditure function is differentiable, $\\partial e(p,u)/\\partial p_i=h_i(p,u)$. The change in minimum cost from a small increase in a price equals the compensated quantity of that good." },
      ],
    },
    {
      id: "duality-identities",
      title: "Connect utility and expenditure choices",
      blocks: [
        { type: "paragraph", content: "Indirect utility $v(p,m)$ is the highest utility achievable with income $m$. The expenditure function reverses this question: how much income is needed for a chosen utility? Under regular preferences, these functions invert one another in income and utility." },
        { type: "formula", title: "Duality identities", latex: "v(p,e(p,u))=u, \\qquad e(p,v(p,m))=m", explanation: "These identities provide a way to move between the utility-maximization and expenditure-minimization problems. Roy's identity recovers Marshallian demand from indirect utility: $x_i=-v_{p_i}/v_m$." },
        { type: "exam-trap", title: "Marshallian and Hicksian demand answer different questions", content: "Marshallian demand holds money income fixed and includes substitution and income effects. Hicksian demand holds utility fixed and isolates the substitution response." },
      ],
    },
  ],
  "production-costs-returns": [
    {
      id: "production-and-returns",
      title: "Technology and returns to scale",
      blocks: [
        { type: "paragraph", content: "A production function describes the maximum output obtainable from inputs: $q=f(L,K)$. Marginal product is the extra output from a small increase in one input, holding others fixed. Average product is output per unit of an input. A diminishing marginal product can occur even when output still rises." },
        { type: "definition", term: "Returns to scale", content: "Scale every input by $t$. If $f(tL,tK)=t f(L,K)$, returns are constant. Output rising by more than $t$ gives increasing returns; rising by less gives decreasing returns. Returns to scale change all inputs, unlike diminishing marginal product, which changes one input." },
        { type: "intuition", title: "Short run and long run", content: "In the short run at least one input is fixed, so the firm adjusts variable inputs around capacity. In the long run all inputs can change. This difference explains why short-run marginal cost can rise even when long-run scale economies remain." },
      ],
    },
    {
      id: "cost-curves-and-choice",
      title: "Costs and the firm's output rule",
      blocks: [
        { type: "paragraph", content: "Total cost is the least cost of producing output at given input prices. Fixed cost does not change with current output; variable cost does. Average cost is total cost per unit, and marginal cost is the extra cost of one more unit. When MC is below AC, AC falls; when MC is above AC, AC rises." },
        { type: "formula", title: "Competitive firm condition", latex: "P=MC \\quad \\text{(at an interior profit maximum)}", explanation: "A price-taking firm expands output while price exceeds marginal cost and cuts output when marginal cost exceeds price. It produces only if price covers avoidable cost in the short run; long-run exit compares price with minimum average cost." },
        { type: "exam-trap", title: "Sunk cost does not determine current output", content: "A cost already incurred and unrecoverable is sunk. It should not change the marginal output decision, which compares the additional revenue with the additional avoidable cost." },
      ],
    },
  ],
  "isoquants-mrts-producer-equilibrium": [
    {
      id: "isoquants-and-technical-substitution",
      title: "Read the firm's input trade-offs",
      blocks: [
        { type: "paragraph", content: "An isoquant contains input combinations that produce the same output. Its slope reflects the amount of capital the firm can replace with labour without changing output. With a smooth technology, $MRTS_{LK}=MP_L/MP_K$. Convex isoquants represent a diminishing willingness to substitute one input for another." },
        { type: "definition", term: "Returns to scale are not the same as MRTS", content: "MRTS compares input mixes while output is held fixed. Returns to scale ask what happens when every input is multiplied by the same factor. A technology can have diminishing MRTS and constant returns to scale at the same time." },
      ],
    },
    {
      id: "cost-minimization",
      title: "Choose the least-cost input mix",
      blocks: [
        { type: "paragraph", content: "For target output $q$, the firm chooses inputs to minimize $wL+rK$. At an interior solution, the isoquant is tangent to the isocost line: $MRTS_{LK}=w/r$. Equivalently, marginal product per rupee is equal across inputs: $MP_L/w=MP_K/r$." },
        { type: "intuition", title: "Adjust inputs when the tangency fails", content: "If labour delivers more extra output per rupee than capital, the firm can lower cost by using more labour and less capital. It continues until the per-rupee marginal products are equal, subject to the output target." },
        { type: "exam-trap", title: "Tangency is not always the answer", content: "Fixed-proportion or perfect-substitute technologies can have a corner optimum or a kink. Use the production technology and feasibility conditions before imposing a smooth tangency condition." },
      ],
    },
  ],
  "market-structures-monopoly-dwl": [
    {
      id: "competition-and-monopoly",
      title: "Output and price under different market structures",
      blocks: [
        { type: "paragraph", content: "A competitive firm takes price as given, so its marginal revenue equals price. A monopolist faces the market demand curve: selling an extra unit usually requires lowering the price, so marginal revenue lies below price. The monopolist chooses output where $MR=MC$, then reads the price from demand." },
        { type: "formula", title: "Linear-demand monopoly", latex: "P=a-bQ \\Rightarrow MR=a-2bQ", explanation: "For inverse demand $P=a-bQ$, total revenue is $aQ-bQ^2$ and its derivative is $a-2bQ$. This makes marginal revenue steeper than demand." },
        { type: "intuition", title: "Why monopoly creates deadweight loss", content: "The monopolist restricts output below the efficient level. Some buyers value extra units more than their production cost, but less than the monopoly price, so those mutually beneficial trades do not occur." },
        { type: "simulator", simulatorId: "monopoly-dwl", title: "Monopoly Pricing, Lerner Markup & DWL Simulator", caption: "Vary inverse demand (a, b) and constant marginal cost to see Monopoly profit, Consumer Surplus, Lerner markup, and Deadweight Loss." },
      ],
    },
    {
      id: "pricing-and-welfare",
      title: "Markup, discrimination and welfare",
      blocks: [
        { type: "paragraph", content: "For a single-price monopolist with downward-sloping demand, the Lerner index links markup to elasticity: $(P-MC)/P=1/|\\varepsilon|$. The less elastic demand is, the larger the profit-maximizing markup, assuming an interior solution." },
        { type: "list", title: "Price discrimination requires", items: ["Some market power, so the seller can choose price.", "A way to sort buyers by willingness to pay or quantity.", "Limited resale between customer groups."] },
        { type: "exam-trap", title: "Compare the right quantities", content: "A competitive benchmark satisfies $P=MC$. Monopoly satisfies $MR=MC$ and charges the demand price at that quantity. Do not set monopoly price equal to marginal cost unless a policy or special case implies it." },
        { type: "simulator", simulatorId: "oligopoly", title: "Oligopoly Best-Response Lab (Cournot, Stackelberg, Cartel & Bertrand)", caption: "Compare equilibrium firm outputs, market price, profits, and DWL rankings across Cournot, Stackelberg leader-follower, Cartel collusion, and Bertrand competition." },
      ],
    },
  ],
  "game-theory-nash-equilibrium": [
    {
      id: "strategies-and-best-responses",
      title: "Find incentives before predicting outcomes",
      blocks: [
        { type: "paragraph", content: "A game specifies players, available strategies and payoffs for each strategy profile. A best response is a player's highest-payoff strategy given what others do. A Nash equilibrium is a profile in which every player's strategy is a best response to the others." },
        { type: "intuition", title: "A Nash equilibrium is stable to a one-player deviation", content: "At equilibrium, no player can improve their payoff by changing strategy alone while everyone else holds still. The outcome need not be socially efficient, fair, unique or best for each player among all possible profiles." },
        { type: "definition", term: "Dominant strategy", content: "A strategy is dominant if it gives a player at least as high a payoff as every alternative for every action the other players might take. A dominant-strategy equilibrium is also Nash, but many Nash equilibria have no dominant strategies." },
      ],
    },
    {
      id: "sequential-and-mixed-games",
      title: "Sequential games and mixed strategies",
      blocks: [
        { type: "paragraph", content: "In a sequential game, later players observe earlier moves. Solve by backward induction: find the best action at each final decision point, then work backward to earlier choices. A subgame-perfect equilibrium is Nash in every subgame and rules out noncredible threats." },
        { type: "paragraph", content: "A mixed strategy assigns probabilities to pure strategies. Players randomize only when the relevant pure strategies give the same expected payoff. To find a mixing probability, make the opponent indifferent between the actions they are randomizing over." },
        { type: "exam-trap", title: "Do not mix up strategies and outcomes", content: "A strategy is a complete plan of action; a realized outcome is what happens after strategies are played. In sequential games a strategy specifies what the player would do at every decision point, even off the observed path." },
      ],
    },
  ],
  "general-equilibrium-welfare": [
    {
      id: "exchange-and-competitive-equilibrium",
      title: "Trade, prices and market clearing",
      blocks: [
        { type: "paragraph", content: "General equilibrium studies all markets together. In a pure-exchange economy, each consumer starts with an endowment and chooses a preferred affordable bundle at common prices. A competitive equilibrium is a price vector and allocation where consumers optimize and every market clears." },
        { type: "formula", title: "Walras' law", latex: "\\sum_i p_i z_i(p)=0", explanation: "The value of aggregate excess demand is zero because each consumer's spending equals the value of their endowment. If all but one market clear and prices are positive, the last market clears too." },
        { type: "definition", term: "Edgeworth box", content: "The box contains all allocations of two goods between two consumers. Contract curves mark Pareto-efficient allocations. Competitive equilibrium is where a common price line supports both consumers' choices and passes through the initial endowment." },
      ],
    },
    {
      id: "efficiency-and-welfare-theorems",
      title: "Efficiency and the welfare theorems",
      blocks: [
        { type: "paragraph", content: "An allocation is Pareto efficient if no feasible change can make someone better off without making someone else worse off. Under standard assumptions, a competitive equilibrium is Pareto efficient (first theorem). With convex preferences and technologies, an efficient allocation can be decentralized after an appropriate redistribution of endowments (second theorem)." },
        { type: "intuition", title: "Efficiency does not mean fairness", content: "Many very unequal allocations can be Pareto efficient. The welfare theorems separate two questions: whether resources are used efficiently and how the gains are distributed." },
        { type: "exam-trap", title: "Check the assumptions", content: "Externalities, public goods, market power, missing markets or asymmetric information can break the link between competitive equilibrium and efficiency. The theorem is conditional, not a claim that every real market outcome is efficient." },
      ],
    },
  ],
  "market-failure-asymmetric-information": [
    {
      id: "sources-of-market-failure",
      title: "Why private choices can miss the social optimum",
      blocks: [
        { type: "paragraph", content: "A market failure occurs when private decisions do not account for all social costs and benefits, or when competition and information are inadequate. With a negative externality, private marginal cost is below social marginal cost, so the market produces too much. A corrective tax can align the private incentive with the social cost." },
        { type: "list", title: "Common sources", items: ["External costs or benefits affecting people outside the transaction.", "Public goods that are nonrival and nonexcludable, creating free-riding.", "Market power that restricts mutually beneficial output.", "Private information that changes behavior or market participation."] },
      ],
    },
    {
      id: "adverse-selection-and-moral-hazard",
      title: "Adverse selection and moral hazard",
      blocks: [
        { type: "paragraph", content: "Adverse selection arises before a contract: one side knows more about its type or quality, so the terms attract a disproportionately risky or low-quality group. Akerlof's used-car example shows how buyers who cannot distinguish quality offer an average price, pushing good cars out." },
        { type: "paragraph", content: "Moral hazard arises after a contract: protection changes behavior that the other side cannot fully observe. Insurance can reduce care because the insured bears less of a loss. Deductibles, monitoring and incentives can limit the problem, though they may reduce valuable risk sharing." },
        { type: "exam-trap", title: "Timing distinguishes the two", content: "Hidden type or quality before agreement points to adverse selection. Hidden action after agreement points to moral hazard." },
      ],
    },
  ],
};
