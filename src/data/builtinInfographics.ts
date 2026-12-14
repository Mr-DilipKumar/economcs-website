import type { InfographicItem } from "@/types/infographic";

export const BUILTIN_INFOGRAPHICS: InfographicItem[] = [
  {
    id: "builtin-islm-mundell",
    kind: "builtin",
    builtinArtId: "islm-mundell",
    title: "IS–LM & Mundell–Fleming Policy Effectiveness Matrix",
    unitId: "macroeconomics",
    examScope: "both",
    tags: ["IS-LM", "Mundell-Fleming", "Policy Multiplier", "High-Yield"],
    sourceLabel: "COQP10 Macroeconomics Core Blueprint",
    starred: false,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    notes: `**Core Exam Summary (IS–LM + Impossible Trinity):**
- **IS Slope:** Steep when investment is interest-insensitive ($b$ small) or multiplier is small $\\implies$ **Fiscal policy very effective**, zero crowding out in liquidity trap.
- **LM Slope:** Horizontal in **Liquidity Trap** (Monetary policy dead, Fiscal 100% effective); Vertical in **Classical Range** ($h = 0$, Fiscal 100% crowded out, Monetary 100% effective).

| Exchange Regime (Perfect Mobility) | Fiscal Expansion | Monetary Expansion |
| --- | --- | --- |
| **Fixed Peg ($BP$ horizontal)** | Very Effective ($Y\\uparrow$, reserves inflow expands $M$) | Ineffective (Capital outflow drains reserves, $M$ reverses) |
| **Floating Rate ($BP$ horizontal)** | Crowded Out (Currency appreciates, $NX\\downarrow$) | Very Effective (Currency depreciates, $NX\\uparrow, Y\\uparrow$) |

$$\\text{Fiscal Crowding-Out} \\iff \\text{Steep } LM \\text{ or Floating Rate + Perfect Capital Mobility}$$`,
  },
  {
    id: "builtin-market-structures",
    kind: "builtin",
    builtinArtId: "market-structures",
    title: "Market Structures Equilibrium & Oligopoly Comparison",
    unitId: "microeconomics",
    examScope: "both",
    tags: ["Monopoly", "Monopolistic", "Cournot", "Stackelberg", "Lerner Index"],
    sourceLabel: "COQP10 Microeconomics Core Blueprint",
    starred: false,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    notes: `**Long-Run Equilibrium & Welfare Benchmarks:**
- **Perfect Competition:** $P = MC = \\min LAC$; zero economic profit; zero DWL; $L = 0$.
- **Monopoly:** $MR = MC < P$; Lerner Index $L = \\frac{P - MC}{P} = \\frac{1}{|e_p|}$; always produces on elastic segment ($|e_p| > 1$).
- **Monopolistic Competition (Chamberlin):** Tangency $P = LAC > \\min LAC$ $\\implies$ **Excess Capacity** and zero economic profit.

| Market Form ($N=2$ Symmetric) | Output Share of Comp. $Q_c$ | Price Ranking | Key Model |
| --- | --- | --- | --- |
| **Monopoly / Cartel** | $\\frac{1}{2}Q_c$ | Highest | Joint $\\Pi$ max |
| **Cournot Duopoly** | $\\frac{2}{3}Q_c$ | Below Monopoly | Simultaneous $Q_i(Q_j)$ |
| **Stackelberg Leader** | $\\frac{3}{4}Q_c$ | Below Cournot | First-mover $Q_1 = \\frac{1}{2}Q_c$ |
| **Bertrand (Homogeneous)** | $Q_c$ | $P = MC$ | Price undercutting |`,
  },
  {
    id: "builtin-cost-curves",
    kind: "builtin",
    builtinArtId: "cost-curves",
    title: "Short-Run Cost Curves, Envelope LAC & Shutdown Rule",
    unitId: "microeconomics",
    examScope: "both",
    tags: ["Cost Curves", "Shutdown", "Break-Even", "MC", "LAC"],
    sourceLabel: "CUET PG Micro Numericals Cheat Sheet",
    starred: false,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    notes: `**Key Algebraic & Geometric Identities:**
- **$AFC = \\frac{TFC}{Q}$** falls monotonically like a rectangular hyperbola, so $ATC - AVC = AFC \\to 0$ as $Q \\to \\infty$.
- **$MC$ cuts both $AVC$ and $ATC$ at their minimum points from below:**
  - When $MC < AC \\implies AC$ falls ($\\frac{dAC}{dQ} < 0$).
  - When $MC > AC \\implies AC$ rises ($\\frac{dAC}{dQ} > 0$).
- **Short-Run Competitive Supply Curve:** The upward-sloping segment of $SMC$ **at and above** $\\min AVC$.
  - **Shutdown Threshold:** $P < \\min AVC \\implies Q = 0$ (loss $= TFC$).
  - **Produce at Loss:** $\\min AVC \\le P < \\min ATC$ (each unit covers variable cost and pays down fixed cost).
  - **Zero Economic Profit (Break-Even):** $P = \\min ATC$.`,
  },
  {
    id: "builtin-growth-solow",
    kind: "builtin",
    builtinArtId: "growth-solow",
    title: "Harrod–Domar vs Solow Growth & Golden Rule Steady State",
    unitId: "macroeconomics",
    examScope: "both",
    tags: ["Solow", "Harrod-Domar", "Golden Rule", "Steady State", "Growth Accounting"],
    sourceLabel: "Growth & Macro Synthesis Map",
    starred: false,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    notes: `**Key Growth Equations Tested Repeatedly in COQP10 & UGC NET:**
- **Harrod–Domar Knife-Edge:** $g_w = \\frac{s}{v}$ (constant capital-output ratio $v$, fixed-coefficient technology).
  - If $g_a > g_w \\implies$ chronic shortage/boom; if $g_a < g_w \\implies$ secular stagnation/unemployment.
- **Solow Fundamental Equation (with labour-augmenting tech $g$):**
  $$\\dot{k} = s f(k) - (n + g + \\delta) k$$
- **Steady State:** $s f(k^*) = (n + g + \\delta) k^*$. Higher $s$ raises the **level** of $y^*$ and $k^*$, NOT the long-run steady-state growth rate (which remains $g$ per worker and $n+g$ aggregate).
- **Golden Rule Capital ($k^*_{\\text{gold}}$):** Maximises steady-state consumption per effective worker $c^* = f(k^*) - (n+g+\\delta)k^*$:
  $$MPK = f'(k^*_{\\text{gold}}) = n + g + \\delta \\quad \\text{(and with Cobb–Douglas, } s_{\\text{gold}} = \\alpha\\text{)}$$`,
  },
  {
    id: "builtin-deficits-rbi",
    kind: "builtin",
    builtinArtId: "deficits-rbi",
    title: "Union Budget Deficits & RBI Monetary Policy Corridor",
    unitId: "public-economics",
    examScope: "both",
    tags: ["Fiscal Deficit", "Primary Deficit", "RBI LAF", "Money Multiplier", "FRBM"],
    sourceLabel: "Indian Public Finance & Monetary Policy Brief",
    starred: false,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    notes: `**Three Core Union Budget Deficit Formulas:**
- **Revenue Deficit:** $\\text{Revenue Expenditure} - \\text{Revenue Receipts}$
- **Fiscal Deficit:** $\\text{Total Expenditure} - (\\text{Revenue Receipts} + \\text{Non-Debt Capital Receipts}) = \\text{Total Borrowing Requirement}$
- **Primary Deficit:** $\\text{Fiscal Deficit} - \\text{Interest Payments}$ (shows current fiscal stance excluding inherited debt service)
- **Effective Revenue Deficit:** $\\text{Revenue Deficit} - \\text{Grants for Creation of Capital Assets}$

**RBI LAF Corridor & Money Multiplier:**
- **Ceiling:** Marginal Standing Facility (MSF) / Bank Rate ($\\text{Repo} + 25\\text{ bps}$).
- **Anchor:** Policy Repo Rate (set by 6-member MPC).
- **Floor:** Standing Deposit Facility (SDF) ($\\text{Repo} - 25\\text{ bps}$, collateral-free).
- **Money Multiplier:** $m = \\frac{1 + c}{r + c}$ where $c = \\frac{C}{D}$ and $r = \\frac{R}{D}$; higher cash holding $c$ or reserve ratio $r$ lowers $m$.`,
  },
  {
    id: "builtin-public-externalities",
    kind: "builtin",
    builtinArtId: "public-externalities",
    title: "Goods Classification, Externalities & Tax Incidence Matrix",
    unitId: "public-economics",
    examScope: "both",
    tags: ["Public Goods", "Pigouvian Tax", "Tax Incidence", "DWL", "Ramsey"],
    sourceLabel: "Public Economics Visual Reference",
    starred: false,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    notes: `**Samuelson Provision vs Private Markets:**
- **Private Goods:** Horizontal summation of demand ($Q = \\sum q_i$) at common $P = MC$.
- **Pure Public Goods (Non-rival & Non-excludable):** Vertical summation of marginal willingness to pay: $\\sum_{i=1}^n MRS_i = MRT = MC$ (Lindahl pricing / Free-rider problem).

| | Excludable | Non-Excludable |
| --- | --- | --- |
| **Rival** | **Private Goods** (Bread, shoes) | **Common-Pool Resources** (Fisheries, groundwater) |
| **Non-Rival** | **Club Goods** (Toll road, cable TV) | **Pure Public Goods** (National defence, clean air) |

**Externalities & Tax Incidence:**
- **Pigouvian Tax:** $t^* = MD(Q_{\\text{eff}})$ where $MSC = MPC + MD = SMB$.
- **Tax Burden Split:** $\\frac{\\Delta P_b}{|\\Delta P_s|} = \\frac{E_s}{|E_d|}$ — the **more inelastic** side bears the greater economic burden regardless of statutory incidence!`,
  },
];
