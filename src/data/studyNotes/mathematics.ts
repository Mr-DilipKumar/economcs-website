import type { TopicSection } from "@/types/syllabus";

export const MATHEMATICS_NOTES: Record<string, TopicSection[]> = {
  "sets-relations-functions": [
    { id: "sets-and-relations", title: "Sets, relations and mappings", blocks: [
      { type: "paragraph", content: "A set is a collection of distinct elements. Union collects elements in either set; intersection collects elements in both; a complement contains elements outside a set relative to a stated universal set. A relation pairs elements from two sets. A function is a relation that assigns each input in its domain exactly one output." },
      { type: "definition", term: "One-to-one and onto", content: "A function is injective if distinct inputs have distinct outputs. It is surjective onto a codomain if every codomain element is reached. A function has an inverse function on its range when it is one-to-one." },
    ]},
    { id: "economic-functions", title: "Read a function as an economic relationship", blocks: [
      { type: "paragraph", content: "A demand function maps prices, income and other determinants into quantity demanded. A production function maps inputs into maximum output. Domain restrictions matter: quantities may be nonnegative and some formulas are undefined at particular values." },
      { type: "intuition", title: "A graph is not the function itself", content: "The formula gives the rule; the domain specifies allowed inputs; the range specifies possible outputs. Two formulas that agree on one interval may differ outside it." },
      { type: "exam-trap", title: "Specify the codomain", content: "A function can be one-to-one but not onto its stated codomain. Onto depends on which codomain is chosen, not only on the formula." },
    ]},
  ],
  "sequences-series-convergence": [
    { id: "sequences", title: "A sequence is a list with a limiting pattern", blocks: [
      { type: "paragraph", content: "A sequence $a_n$ converges to $L$ if its terms get arbitrarily close to $L$ as $n$ grows. A sequence can be bounded and still fail to converge, as with $(-1)^n$. A monotone bounded sequence does converge." },
      { type: "formula", title: "Geometric sequence", latex: "a_n=ar^{n-1};\\qquad \\sum_{n=0}^{\\infty}ar^n=\\frac{a}{1-r}\\;\\text{if }|r|<1", explanation: "The sequence terms tend to zero when $|r|<1$. The infinite geometric series converges under the same condition; otherwise its partial sums do not settle at a finite value." },
    ]},
    { id: "series-tests", title: "Test an infinite sum before using it", blocks: [
      { type: "paragraph", content: "A series converges when its partial sums approach a finite limit. If its terms do not tend to zero, the series must diverge, but terms tending to zero alone do not guarantee convergence. Use comparison, ratio, root or integral tests when their conditions apply." },
      { type: "definition", term: "Economic use", content: "An infinite present-value stream $\\sum_{t=0}^\\infty R_t/(1+r)^t$ converges when discounted returns shrink sufficiently fast. Growth of returns relative to the discount factor determines whether value is finite." },
      { type: "exam-trap", title: "Check the test's condition", content: "The ratio test is inconclusive when its limiting ratio is one. An inconclusive test gives no conclusion; it does not establish divergence." },
    ]},
  ],
  "single-variable-calculus": [
    { id: "derivatives-and-elasticity", title: "Derivatives measure local change", blocks: [
      { type: "paragraph", content: "The derivative $f'(x)$ is the limiting rate at which $f$ changes as $x$ changes. It is the slope of the tangent line and supports marginal analysis: marginal cost is the derivative of total cost, and marginal product is the derivative of output with respect to an input." },
      { type: "formula", title: "Elasticity of a function", latex: "\\varepsilon_{y,x}=\\frac{dy}{dx}\\frac{x}{y}=\\frac{d\\ln y}{d\\ln x}", explanation: "Elasticity is a percentage response rather than a response in units. It is dimensionless and is often easier to interpret across different scales." },
    ]},
    { id: "optimization-and-curvature", title: "Use slope and curvature to optimize", blocks: [
      { type: "paragraph", content: "For a differentiable interior maximum or minimum, the first-order condition is $f'(x)=0$. A negative second derivative indicates local concavity and supports a maximum; a positive second derivative indicates local convexity and supports a minimum. Endpoints and nondifferentiable points must also be checked." },
      { type: "intuition", title: "Marginal benefit equals marginal cost", content: "For a choice that raises both benefit and cost, an interior optimum occurs where the extra benefit from one more unit just equals its extra cost. If marginal benefit remains greater, increase the choice; if smaller, reduce it." },
      { type: "exam-trap", title: "A stationary point is not automatically an optimum", content: "A zero derivative can be a maximum, minimum or neither. Check curvature, boundaries and feasibility." },
    ]},
  ],
  "multivariable-calculus": [
    { id: "partial-derivatives", title: "Change one variable while holding others fixed", blocks: [
      { type: "paragraph", content: "For $f(x,y)$, the partial derivative $f_x$ measures the change in $f$ from changing $x$ while keeping $y$ fixed. The total differential combines the effects of small changes in all inputs: $df=f_xdx+f_ydy$. In economics, this describes how output or utility responds to simultaneous input changes." },
      { type: "definition", term: "Total derivative", content: "If $y$ depends on $x$, then $df/dx=f_x+f_y(dy/dx)$. This includes both the direct effect of $x$ and the indirect effect through $y$." },
    ]},
    { id: "gradient-and-hessian", title: "Use the gradient and Hessian", blocks: [
      { type: "paragraph", content: "The gradient collects first partial derivatives and points toward the steepest local increase. At an unconstrained interior optimum, every component of the gradient is zero. The Hessian collects second partial derivatives and describes local curvature." },
      { type: "formula", title: "Two-variable second-order test", latex: "D=f_{xx}f_{yy}-f_{xy}^2", explanation: "At a stationary point, $D>0$ with $f_{xx}<0$ indicates a local maximum; $D>0$ with $f_{xx}>0$ indicates a local minimum. If $D<0$, the point is a saddle. If $D=0$, the test is inconclusive." },
      { type: "exam-trap", title: "Partial and total derivatives answer different questions", content: "A partial derivative holds other arguments fixed. A total derivative follows how all dependent variables change along a specified path." },
    ]},
  ],
  "integration-economics": [
    { id: "integrals-and-areas", title: "Integration accumulates marginal changes", blocks: [
      { type: "paragraph", content: "A definite integral adds up a function over an interval and can represent area when the function is nonnegative. The fundamental theorem of calculus connects accumulation and marginal change: if $F'=f$, then $\\int_a^b f(x)dx=F(b)-F(a)$." },
      { type: "formula", title: "Recover a total from a marginal", latex: "TC(q)=FC+\\int_0^q MC(x)\\,dx", explanation: "Integrating marginal cost over output recovers variable cost; add fixed cost to obtain total cost. Similarly, integrating marginal utility traces changes in total utility, given a reference level." },
    ]},
    { id: "economic-applications", title: "Use integrals to measure surplus", blocks: [
      { type: "paragraph", content: "Consumer surplus is the area between willingness-to-pay demand and the market price up to quantity purchased. Producer surplus is the area between price and marginal cost or supply. With a downward-sloping demand curve, integrate the difference between inverse demand and price." },
      { type: "intuition", title: "An area represents accumulated gains", content: "At each unit, the vertical gap between willingness to pay and price measures a buyer's gain. Summing those gaps across units gives total consumer surplus." },
      { type: "exam-trap", title: "Use the right variable and bounds", content: "When quantity runs from zero to $Q$, integrate with respect to quantity. Check whether the curve is written as price as a function of quantity or quantity as a function of price." },
    ]},
  ],
  "unconstrained-optimization": [
    { id: "first-and-second-order", title: "Find and classify stationary points", blocks: [
      { type: "paragraph", content: "For a differentiable function, set the first derivative equal to zero to find interior candidates. A local maximum requires the function to bend downward nearby; a local minimum bends upward. For a global optimum on a closed interval, compare all stationary candidates with the endpoints." },
      { type: "definition", term: "Concavity", content: "A concave function lies above its chords. If it is strictly concave, any stationary point is the unique global maximum. Convexity gives the corresponding result for a minimum." },
    ]},
    { id: "economic-optima", title: "Translate the optimum back to economics", blocks: [
      { type: "paragraph", content: "A firm maximizing profit chooses output to maximize $\\pi(q)=R(q)-C(q)$. At an interior solution, $MR=MC$. This equality is necessary; the second-order condition requires marginal revenue to cross marginal cost in the direction that makes profit fall after the optimum." },
      { type: "exam-trap", title: "Include constraints and boundaries", content: "If output cannot be negative or a capacity limit binds, the optimum can occur at a boundary with a nonzero derivative. Compare feasible endpoints instead of forcing an interior first-order condition." },
    ]},
  ],
  "constrained-optimization-lagrange": [
    { id: "lagrange-method", title: "Trade off an objective against a constraint", blocks: [
      { type: "paragraph", content: "To maximize $f(x,y)$ subject to $g(x,y)=c$, form the Lagrangian $\\mathcal L=f+\\lambda(c-g)$. The first-order conditions set the marginal benefit of each choice equal to its price in constraint terms. The multiplier $\\lambda$ measures the local change in the optimized objective when the constraint is relaxed by one unit." },
      { type: "formula", title: "Consumer optimum", latex: "\\mathcal L=U(x,y)+\\lambda(m-p_xx-p_yy)", explanation: "At an interior optimum, $MU_x=\\lambda p_x$ and $MU_y=\\lambda p_y$, so $MRS_{xy}=p_x/p_y$. The multiplier is the marginal utility of income." },
    ]},
    { id: "kkt-and-checks", title: "Handle inequalities and check the solution", blocks: [
      { type: "paragraph", content: "Kuhn–Tucker conditions extend Lagrange methods to inequality constraints. A constraint that does not bind has a zero multiplier; a binding constraint may have a positive multiplier when relaxing it improves the objective. Complementary slackness links the slack in a constraint to its multiplier." },
      { type: "list", title: "A practical solution check", items: ["Verify the candidate satisfies every constraint.", "Check second-order conditions or concavity for maximum/minimum.", "Compare boundary and corner solutions when variables have bounds.", "Interpret the multiplier with the units and direction of the constraint."] },
      { type: "exam-trap", title: "The multiplier's sign depends on convention", content: "Writing the constraint as $c-g=0$ or $g-c=0$ changes the sign attached to the multiplier. The economic shadow value is interpreted from the change in the optimized value, not from a memorized sign." },
    ]},
  ],
  "differential-equations-dynamics": [
    { id: "continuous-time-equations", title: "Describe change through time", blocks: [
      { type: "paragraph", content: "A differential equation relates a variable to its rate of change. In $\\dot x=f(x)$, a steady state $x^*$ satisfies $f(x^*)=0$. The sign of $f(x)$ on either side tells whether the variable moves toward or away from that steady state." },
      { type: "formula", title: "Linear first-order adjustment", latex: "\\dot x=a-bx \\quad \\Rightarrow \\quad x(t)=\\frac{a}{b}+\\left(x_0-\\frac{a}{b}\\right)e^{-bt}\\;(b>0)", explanation: "The steady state is $a/b$. When $b>0$, deviations shrink exponentially, so the steady state is locally stable." },
    ]},
    { id: "stability-and-applications", title: "Classify stability from local behavior", blocks: [
      { type: "paragraph", content: "For a one-dimensional autonomous equation, a steady state is locally stable if nearby paths move toward it. For $\\dot x=f(x)$, a negative derivative $f'(x^*)<0$ gives local stability; a positive derivative gives instability. In systems, the eigenvalues of the Jacobian determine local dynamics." },
      { type: "intuition", title: "Adjustment toward equilibrium", content: "A market price may rise when excess demand is positive and fall when excess supply is positive. A stable equilibrium is one where small deviations trigger forces that bring the system back." },
      { type: "exam-trap", title: "A steady state need not be stable", content: "Solving $\\dot x=0$ identifies a stationary point. Stability requires a separate check of the surrounding dynamics." },
    ]},
  ],
  "difference-equations": [
    { id: "discrete-time", title: "Model adjustment from one period to the next", blocks: [
      { type: "paragraph", content: "A difference equation describes discrete movement, for example $x_{t+1}=a+bx_t$. A steady state satisfies $x^*=a+bx^*$. The solution's behavior depends on how a deviation from the steady state changes each period." },
      { type: "formula", title: "Linear recurrence solution", latex: "x_t-x^*=b^t(x_0-x^*)", explanation: "The steady state is stable when $|b|<1$. If $0<b<1$, convergence is monotone; if $-1<b<0$, the path alternates while shrinking. If $|b|>1$, deviations grow." },
    ]},
    { id: "economic-applications", title: "Use roots to understand dynamic paths", blocks: [
      { type: "paragraph", content: "Higher-order recurrences can be solved from their characteristic roots. Roots inside the unit circle produce decaying components; roots outside it produce growing components. Negative or complex roots can create oscillations." },
      { type: "exam-trap", title: "Discrete and continuous stability conditions differ", content: "For a continuous-time linear system, stable eigenvalues have negative real parts. For a discrete-time system, stable roots have absolute value below one. Do not apply the same cutoff to both." },
    ]},
  ],
  "matrix-algebra-linear-programming": [
    { id: "matrix-operations", title: "Use matrices to organize linear relationships", blocks: [
      { type: "paragraph", content: "A matrix is a rectangular array of numbers. Addition requires equal dimensions; multiplication requires the inner dimensions to match. Matrix multiplication represents composition of linear transformations and is generally not commutative: $AB$ need not equal $BA$." },
      { type: "definition", term: "Determinant and inverse", content: "A square matrix has an inverse exactly when its determinant is nonzero. The determinant indicates whether a linear transformation preserves dimensionality; a zero determinant means rows or columns are linearly dependent." },
    ]},
    { id: "eigenvalues", title: "Interpret eigenvalues as directions of scaling", blocks: [
      { type: "formula", title: "Eigenvalue equation", latex: "Av=\\lambda v, \\qquad \\det(A-\\lambda I)=0", explanation: "An eigenvector keeps its direction when transformed by $A$; its eigenvalue gives the scale factor. Eigenvalues help classify the stability of linear dynamic systems." },
      { type: "paragraph", content: "For a two-dimensional discrete system, all eigenvalues inside the unit circle imply local convergence. In continuous time, eigenvalues with negative real parts imply local convergence. The transition matrix determines how current state becomes next period's state." },
      { type: "exam-trap", title: "Check dimensions before multiplying", content: "If $A$ is $m\\times n$ and $B$ is $n\\times k$, then $AB$ exists and is $m\\times k$. The reverse product may not exist or may have a different dimension." },
    ]},
  ],
  "system-of-linear-equations": [
    { id: "solve-linear-systems", title: "Read a system as simultaneous restrictions", blocks: [
      { type: "paragraph", content: "A linear system $Ax=b$ asks for a vector of unknowns satisfying all equations at once. Row operations preserve the solution set and lead to elimination methods. A square system has a unique solution when $A$ is nonsingular; dependent equations can create no solution or infinitely many." },
      { type: "formula", title: "Cramer's rule for a nonsingular square system", latex: "x_i=\\frac{\\det(A_i)}{\\det(A)}", explanation: "$A_i$ replaces column $i$ of $A$ with $b$. The formula requires $\\det(A)\\ne0$ and is mainly useful for small systems or theoretical derivations." },
    ]},
    { id: "leontief-input-output", title: "Leontief input–output model", blocks: [
      { type: "paragraph", content: "Let $A$ contain input requirements per unit of each sector's output. Gross output must serve both intermediate demand $Ax$ and final demand $d$, so $x=Ax+d$. If $I-A$ is invertible, $x=(I-A)^{-1}d$ gives the gross output required to meet final demand." },
      { type: "intuition", title: "Why gross output exceeds final demand", content: "Producing final goods requires intermediate inputs, which themselves require inputs. The Leontief inverse adds these direct and indirect production rounds." },
      { type: "exam-trap", title: "Check viability and units", content: "Each entry of $A$ is input from one sector required per unit of output in another. Make sure rows and columns follow the same sector ordering before calculating the inverse." },
    ]},
  ],
  "linear-programming": [
    { id: "feasible-region-and-optimum", title: "Optimize a linear objective over a feasible region", blocks: [
      { type: "paragraph", content: "A linear program maximizes or minimizes a linear objective subject to linear constraints. The feasible set is a convex polyhedron. If an optimum exists and the feasible set has a vertex, at least one optimum occurs at a vertex, which is why corner-point methods work." },
      { type: "definition", term: "Slack and binding constraints", content: "Slack is unused capacity in a constraint. A constraint is binding when it holds with equality at the solution. A binding resource's shadow price measures how much the optimized objective would improve if one extra unit were available, locally." },
    ]},
    { id: "duality-and-simplex", title: "Use duality to interpret scarce resources", blocks: [
      { type: "paragraph", content: "Every linear program has a dual that assigns values to the original constraints. Under standard feasibility and boundedness conditions, optimal primal and dual values coincide. Dual variables are shadow prices and identify which constraints limit the objective." },
      { type: "intuition", title: "Simplex moves between corners", content: "The simplex method starts at a feasible vertex and moves along edges to an adjacent vertex with a better objective, stopping when no improving move remains." },
      { type: "exam-trap", title: "An infeasible problem has no admissible solution", content: "An unbounded objective can improve indefinitely while remaining feasible. Infeasibility means the constraints cannot all be satisfied. These are distinct outcomes." },
    ]},
  ],
  "permutations-and-combinations": [
    { id: "counting-arrangements", title: "Count ordered arrangements", blocks: [
      { type: "paragraph", content: "A permutation counts arrangements where order matters. Arranging $r$ distinct objects selected from $n$ gives $n!/(n-r)!$. If objects repeat, divide by the factorials of the repeated counts to avoid counting identical arrangements multiple times." },
      { type: "formula", title: "Permutations and combinations", latex: "{}^nP_r=\\frac{n!}{(n-r)!}, \\qquad {n\\choose r}=\\frac{n!}{r!(n-r)!}", explanation: "A combination counts an unordered group. Each group of $r$ distinct objects appears in $r!$ orders, so combinations divide permutations by $r!$." },
    ]},
    { id: "counting-with-restrictions", title: "Translate the wording into a counting rule", blocks: [
      { type: "paragraph", content: "Use the multiplication rule for sequential choices and the addition rule for mutually exclusive cases. When choices are made without replacement, the number of options changes at each step. For arrangements with repetition allowed, each position may have the same set of choices." },
      { type: "exam-trap", title: "Ask whether order matters and whether repetition is allowed", content: "These two questions determine the counting formula. A committee is usually a combination; a ranked list is a permutation." },
    ]},
  ],
  "mathematical-probability": [
    { id: "events-and-rules", title: "Build probabilities from events", blocks: [
      { type: "paragraph", content: "A probability assigns a number from zero to one to each event. The complement rule is $P(A^c)=1-P(A)$. The addition rule is $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$, preventing the overlap from being counted twice." },
      { type: "formula", title: "Conditional probability and independence", latex: "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}, \\qquad P(A\\cap B)=P(A)P(B)\\;\\text{if independent}", explanation: "Conditioning restricts attention to cases where $B$ occurred. Independence means learning that $B$ occurred does not change the probability of $A$." },
    ]},
    { id: "bayes-and-total-probability", title: "Update probabilities with new evidence", blocks: [
      { type: "paragraph", content: "The law of total probability adds the probabilities of an event across a set of mutually exclusive, exhaustive cases. Bayes' theorem reverses a conditional probability: it updates the probability of a cause after observing evidence." },
      { type: "formula", title: "Bayes' theorem", latex: "P(A_i\\mid B)=\\frac{P(B\\mid A_i)P(A_i)}{\\sum_jP(B\\mid A_j)P(A_j)}", explanation: "The denominator is the total probability of observing $B$ across all possible causes. Start with prior probabilities, weight by how likely the evidence is under each cause, then normalize." },
      { type: "exam-trap", title: "A positive test is not the probability of disease", content: "The chance of a positive result given disease is not the chance of disease given a positive result. The latter also depends on disease prevalence and the false-positive rate." },
    ]},
  ],
  "differential-equations": [
    { id: "dynamic-systems", title: "Read the direction of motion", blocks: [
      { type: "paragraph", content: "In a dynamic economic model, a differential equation or recurrence describes how a state variable changes. Equilibrium is a state where the change is zero. Stability asks whether nearby paths return to it after a small disturbance." },
      { type: "formula", title: "Linear system", latex: "\\dot{x}=Ax", explanation: "The eigenvalues of $A$ determine local continuous-time dynamics. Negative real parts imply all small deviations decay; any positive real part implies at least one unstable direction." },
    ]},
    { id: "phase-diagrams", title: "Use nullclines and phase diagrams", blocks: [
      { type: "paragraph", content: "For a two-variable system, a nullcline is where one variable's rate of change is zero. Nullcline intersections are steady states. Arrows between them show how each state variable moves, helping reveal convergence, divergence or cyclical paths." },
      { type: "intuition", title: "Economic interpretation", content: "Capital may accumulate when investment exceeds depreciation, while employment adjusts according to labour demand and supply. A steady state requires every state variable to stop changing at once." },
      { type: "exam-trap", title: "A nullcline is not the path", content: "A nullcline shows where one derivative is zero. Actual trajectories generally cross a nullcline because the other state variable continues to move." },
    ]},
  ],
};
