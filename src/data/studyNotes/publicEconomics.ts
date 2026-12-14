import type { TopicSection } from "@/types/syllabus";

export const PUBLIC_ECONOMICS_NOTES: Record<string, TopicSection[]> = {
  "public-goods-taxation": [
    { id: "goods-and-market-failure", title: "Classify goods by rivalry and exclusion", blocks: [
      { type: "paragraph", content: "A good is rival when one person's use reduces what is available to others; it is excludable when people can be prevented from using it. Private goods are rival and excludable. Pure public goods are nonrival and nonexcludable, which creates incentives to free-ride and leads private markets to provide too little." },
      { type: "formula", title: "Samuelson condition", latex: "\\sum_i MRS_i=MRT", explanation: "For an efficient public-good quantity, add individuals' marginal willingness to pay vertically and set it equal to the marginal cost of provision. For a private good, marginal willingness is compared horizontally across consumers." },
      { type: "definition", term: "Externality", content: "An externality occurs when an action affects a third party outside the price or contract. A negative externality makes social marginal cost exceed private marginal cost; a positive externality makes social marginal benefit exceed private marginal benefit." },
    ]},
    { id: "taxes-and-fiscal-federalism", title: "Fund public services and coordinate governments", blocks: [
      { type: "paragraph", content: "Taxes finance public services and can also redistribute income or change incentives. A deficit occurs when spending exceeds non-borrowed receipts over a period; public debt is the accumulated stock of borrowing. Federal finance allocates taxing powers, spending responsibilities and transfers across levels of government." },
      { type: "exam-trap", title: "Public good does not mean government-produced", content: "The economic definition concerns rivalry and exclusion. A government can provide a service privately produced, and a public agency can provide a service that is not a pure public good." },
    ]},
  ],
  "coase-theorem-pigouvian-taxes": [
    { id: "corrective-policy", title: "Correct an externality by aligning private and social incentives", blocks: [
      { type: "paragraph", content: "With a negative production externality, a firm compares price with private marginal cost but society bears a higher marginal cost. A Pigouvian tax equal to marginal external damage at the efficient output makes the firm face the social cost. A subsidy can encourage an activity with external benefits." },
      { type: "formula", title: "Efficient output condition", latex: "MB=MSC=MPC+MEC", explanation: "Marginal benefit equals marginal social cost at the efficient quantity. A corrective tax is set to marginal external cost evaluated at that quantity in the standard model." },
    ]},
    { id: "coase-and-implementation", title: "Property rights, bargaining and real-world limits", blocks: [
      { type: "paragraph", content: "The Coase theorem says that with clearly assigned property rights and costless bargaining, parties can negotiate to an efficient allocation regardless of the initial rights assignment; the initial assignment still affects who pays and who receives. Real bargaining costs, many affected parties, unequal information and enforcement problems can prevent this outcome." },
      { type: "intuition", title: "Efficiency and fairness can differ", content: "Two starting allocations may both lead to an efficient outcome through bargaining, yet distribute income differently because the initial rights determine each side's bargaining position." },
      { type: "exam-trap", title: "Coase does not say rights are irrelevant", content: "The theorem's efficiency result depends on strong assumptions. Rights still determine distribution and matter greatly when transaction costs are positive." },
    ]},
  ],
  "club-goods-common-pool-resources": [
    { id: "four-good-types", title: "Place goods on the rivalry–exclusion grid", blocks: [
      { type: "paragraph", content: "Club goods are excludable but largely nonrival until congestion begins; examples include a subscription service or an uncongested toll road. Common-pool resources are rival but difficult to exclude users from, such as an open fishery. The categories can change as capacity and technology change." },
      { type: "definition", term: "Congestion", content: "A good that is nonrival at low use can become rival when capacity is scarce. Additional users then impose a marginal cost on existing users, so access or pricing may be needed." },
    ]},
    { id: "management", title: "Manage access and avoid overuse", blocks: [
      { type: "paragraph", content: "Unregulated access to a common-pool resource can cause overuse because each user receives much of the private benefit while sharing the cost of depletion. Solutions include defining and enforcing rights, quotas, user fees, community rules or public regulation. The effective design depends on monitoring, local knowledge and enforcement." },
      { type: "intuition", title: "The resource is rival even if access is open", content: "A shared pasture is not a pure public good: each animal consumes grass that is no longer available for others. The difficulty is controlling who enters, not the absence of rivalry." },
      { type: "exam-trap", title: "Open access is not the same as common ownership", content: "A resource can be governed collectively under enforceable community rules. 'Common pool' describes its economic characteristics, not necessarily the absence of institutions." },
    ]},
  ],
  "taxation-incidence-dwl-optimal-tax": [
    { id: "tax-incidence", title: "The market determines who bears a tax", blocks: [
      { type: "paragraph", content: "Statutory incidence identifies who sends a tax payment to government; economic incidence identifies whose real income falls after prices and quantities adjust. The less elastic side of a market has fewer options to avoid the tax and generally bears more of its burden, regardless of which side is legally taxed." },
      { type: "formula", title: "Tax wedge", latex: "P_b-P_s=t", explanation: "Buyers pay $P_b$, sellers receive $P_s$, and the per-unit tax creates a wedge $t$. The final split depends on demand and supply elasticities." },
      { type: "simulator", simulatorId: "tax-incidence", title: "Tax Incidence & Harberger Deadweight Loss Simulator", caption: "Compare buyer vs seller tax burden as demand/supply elasticities change and verify how DWL scales quadratically with the tax wedge." },
    ]},
    { id: "efficiency-and-design", title: "Balance revenue, fairness and efficiency", blocks: [
      { type: "paragraph", content: "A tax reduces gains from trades that no longer occur, creating deadweight loss. With otherwise similar conditions, a larger tax rate or more elastic responses creates a larger efficiency cost. Optimal tax design balances revenue needs and redistribution against these behavioral responses." },
      { type: "definition", term: "Ramsey principle", content: "In a simplified setting with no distributional concerns and independent goods, Ramsey taxation raises revenue with lower proportional welfare losses by taxing less elastic demands more heavily. Equity goals, cross-price effects and administrative constraints change the result." },
      { type: "exam-trap", title: "Tax revenue is not deadweight loss", content: "Tax revenue is a transfer to government. Deadweight loss is the surplus from mutually beneficial trades that disappear, net of the transfer." },
    ]},
  ],
  "frbm-act-fiscal-deficit-targets": [
    { id: "fiscal-rules", title: "Why governments adopt fiscal rules", blocks: [
      { type: "paragraph", content: "Fiscal rules set constraints or targets for deficits, debt, spending or revenue to support sustainability and transparency. India's Fiscal Responsibility and Budget Management framework established reporting and medium-term fiscal planning requirements. Numerical targets and escape clauses can change through amendments, budgets and policy decisions." },
      { type: "definition", term: "Primary balance", content: "The primary balance excludes interest payments from the budget balance. It helps distinguish current fiscal choices from the cost of past borrowing, though debt sustainability also depends on growth, interest rates and exchange-rate exposure." },
    ]},
    { id: "credibility-and-flexibility", title: "Make rules credible without ignoring shocks", blocks: [
      { type: "paragraph", content: "A binding fiscal rule can improve discipline and make plans more predictable. A rigid target can also force procyclical cuts during recession or discourage productive investment. Escape clauses, transparent accounting and a clear correction path help preserve flexibility while maintaining credibility." },
      { type: "intuition", title: "A target is a commitment device", content: "Rules can address incentives to borrow heavily today while shifting costs to future taxpayers. Their effect depends on enforcement, independent measurement and whether off-budget liabilities are visible." },
      { type: "exam-trap", title: "Use the correct year's target", content: "Fiscal targets are policy values that may be revised. Distinguish the original statute, a committee recommendation and the target announced in a particular budget." },
    ]},
  ],
  "finance-commissions-tax-devolution": [
    { id: "commission-role", title: "How Finance Commissions support fiscal federalism", blocks: [
      { type: "paragraph", content: "The Constitution provides for a Finance Commission to recommend how specified central tax proceeds are shared with states and how grants-in-aid should be distributed. The Commission is appointed periodically; its recommendations inform the Union's fiscal relationship with states." },
      { type: "definition", term: "Vertical and horizontal devolution", content: "Vertical devolution divides the share of the divisible pool between the Union and all states. Horizontal devolution distributes the states' share among states using criteria recommended by the Commission." },
    ]},
    { id: "allocation-and-incentives", title: "Balance need, capacity and incentives", blocks: [
      { type: "paragraph", content: "Horizontal criteria can reflect population, area, income distance, forest cover, demographic performance and fiscal effort, with weights varying by Commission. The design weighs equity, service needs, revenue capacity and incentives for sound fiscal management." },
      { type: "intuition", title: "Equalisation does not require identical grants", content: "States differ in population, income and cost of delivering services. A transfer formula can direct more resources to states with greater need or weaker revenue capacity while preserving incentives to raise their own revenue." },
      { type: "exam-trap", title: "Recommendations and implementation are distinct", content: "A Finance Commission recommends; the Union government decides how to act on its recommendations. The divisible pool also has a defined scope, so not every central receipt is shared in the same way." },
    ]},
  ],
};
