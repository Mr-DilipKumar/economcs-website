import type { TopicSection } from "@/types/syllabus";

export const INDIAN_ECONOMY_NOTES: Record<string, TopicSection[]> = {
  "overview-colonial-economy": [
    { id: "colonial-structure", title: "How colonial rule reshaped production and trade", blocks: [
      { type: "paragraph", content: "Before colonial rule, India's economy included important textile, craft and agricultural production connected to regional and global trade. British rule changed incentives, institutions and trade patterns: India increasingly exported primary products and imported manufactured goods, while revenue and commercial policy served imperial priorities." },
      { type: "paragraph", content: "Deindustrialisation describes the decline of traditional manufacturing in some regions and periods. Its scale, timing and causes are debated. Competition from machine-made imports mattered, but so did changing demand, taxation, transport, institutions and the uneven growth of modern industry." },
      { type: "definition", term: "Drain of wealth", content: "Nationalist economists used 'drain' for resources transferred abroad without an equivalent return to India, including parts of public expenditure, pensions, profits and remittances. The idea concerns the net transfer and its opportunity cost, not every payment made in foreign trade." },
    ]},
    { id: "interpret-the-evidence", title: "Assess the evidence and the debates", blocks: [
      { type: "paragraph", content: "Economic historians compare output, wages, exports, prices, population and occupational data, but colonial records are incomplete and methods differ. A falling share of world output can reflect both domestic stagnation and rapid growth elsewhere; it is not by itself a measure of absolute decline." },
      { type: "intuition", title: "Infrastructure can raise output without broad development", content: "Railways and ports reduced transport costs and connected markets. Their effects depended on what they carried, who paid for them and whether linkages spread to local industry and productivity. Infrastructure investment alone does not establish that growth was inclusive." },
    ]},
  ],
  "colonial-macro-trends": [
    { id: "national-income-estimates", title: "What early national-income estimates tell us", blocks: [
      { type: "paragraph", content: "Estimating income in colonial India was difficult because production was dispersed, much output was nonmarket and systematic records were limited. Dadabhai Naoroji produced an early estimate; V. K. R. V. Rao later developed a more systematic estimate using multiple sectoral methods. Their numbers depend on prices, coverage and assumptions." },
      { type: "formula", title: "Per-capita income identity", latex: "\\text{Per-capita income}=\\frac{\\text{National income}}{\\text{Population}}", explanation: "National income can grow while income per person stagnates if population grows at a similar pace. Always distinguish total output from output per person." },
    ]},
    { id: "demography-and-occupation", title: "Population and occupational change", blocks: [
      { type: "paragraph", content: "High mortality and recurrent epidemics contributed to demographic stagnation before the 1921 census turning point. The later population increase reflected falling mortality more than an immediate rise in living standards. A large share of workers remained in agriculture, with limited movement into modern industry and services." },
      { type: "intuition", title: "Why sector shares matter", content: "A shift of workers into higher-productivity activities can raise average output. If labour remains concentrated in low-productivity agriculture while population rises, aggregate growth may translate weakly into income per person." },
      { type: "exam-trap", title: "A census turning point is not a prosperity turning point", content: "The 1921 demographic divide marks a change in population trend. It does not on its own establish that nutrition, employment or per-capita income improved." },
    ]},
  ],
  "colonial-agriculture-famines": [
    { id: "land-revenue-and-credit", title: "Land systems shaped incentives and risk", blocks: [
      { type: "paragraph", content: "The Permanent Settlement fixed the revenue demand on zamindars in Bengal; Ryotwari settlements assessed cultivators directly in much of southern and western India; Mahalwari arrangements assessed village estates in parts of northern India. In practice, local institutions varied, and all systems could expose cultivators to heavy or inflexible revenue demands." },
      { type: "paragraph", content: "Commercialisation expanded production for sale, but cash-crop opportunities also tied cultivators to prices, moneylenders and debt. Limited irrigation, low productivity and insecure access to credit made households vulnerable to harvest and price shocks." },
    ]},
    { id: "famines-and-entitlements", title: "Explain famine through both food and access", blocks: [
      { type: "paragraph", content: "A crop failure can reduce food availability, but famine also depends on who can command food. Amartya Sen's entitlement approach tracks the ways people obtain food: production, wages and trade, or transfers. Prices, employment, relief and distribution can cause hunger even when food exists somewhere in the economy." },
      { type: "intuition", title: "A wage shock can become a food crisis", content: "If food prices rise while a worker's wages or employment collapse, the worker's exchange entitlement falls. Aggregate grain supply may not reveal the loss of access experienced by that household." },
      { type: "exam-trap", title: "Famine is not explained by total food output alone", content: "Assess purchasing power, distribution, relief policy and access alongside food availability. This is the central distinction in entitlement analysis." },
    ]},
  ],
  "colonial-railways-industry-deindustrialisation": [
    { id: "industry-and-deindustrialisation", title: "Interpret the decline of traditional industry", blocks: [
      { type: "paragraph", content: "The deindustrialisation debate asks whether and when handicraft employment and output declined, and how colonial trade and policy contributed. Imported machine-made textiles competed with hand production, while some traditional crafts adapted and new industries later emerged. The pattern differed across regions and occupations." },
      { type: "paragraph", content: "Modern cotton, jute, coal, steel and other industries grew, particularly from the late nineteenth century, but remained limited relative to India's population and needs. Managing agencies organized finance, marketing and control in several sectors, reflecting the institutional setting of colonial business." },
    ]},
    { id: "railways-and-policy", title: "Evaluate infrastructure by its linkages and financing", blocks: [
      { type: "paragraph", content: "Railways reduced internal transport costs and connected producers with ports and markets. They could help integrate markets and support famine relief, while also facilitating extraction and export. The old guarantee system promised returns to private railway investors, placing substantial risk on public revenues." },
      { type: "intuition", title: "Infrastructure has both direct and indirect effects", content: "A railway creates value through transport itself and through changes it enables in farming, trade and industry. Whether those indirect effects are broad depends on connections to local production, access and complementary investment." },
      { type: "exam-trap", title: "Do not equate railway mileage with industrialisation", content: "More track measures physical expansion. It does not by itself show who benefited, what was transported, or whether domestic productive capacity grew." },
    ]},
  ],
  "imperial-context-drain-fiscal-policy": [
    { id: "external-transfers", title: "Trace the drain through payments", blocks: [
      { type: "paragraph", content: "The drain argument concerns the net transfer of resources from India that did not purchase an equivalent flow of goods, services or productive assets for India. Home charges included payments such as pensions, debt service and administrative costs. Council bills helped settle Britain's claims in India using sterling while Indian exporters received rupees." },
      { type: "intuition", title: "Follow the financing, not just the trade balance", content: "India could export more than it imported and still experience an external transfer if export proceeds were used to meet obligations abroad instead of financing Indian imports or investment. A trade surplus is therefore not proof that the transfer was beneficial to domestic development." },
    ]},
    { id: "money-and-fiscal-policy", title: "Exchange policy and the colonial state", blocks: [
      { type: "paragraph", content: "The rupee–sterling exchange rate affected export competitiveness, import prices and the rupee burden of external payments. Fiscal policy relied heavily on land revenue, customs and indirect taxes; the mix and burden mattered for households and industry. Central banking developed gradually, culminating in the Reserve Bank of India beginning operations in 1935." },
      { type: "exam-trap", title: "Separate fiscal revenue from the external drain", content: "A tax collected within India is not automatically an external transfer. Ask how the revenue was spent and whether it financed services or payments abroad." },
    ]},
  ],
  "reforms-1991-agriculture-industry": [
    { id: "crisis-and-adjustment", title: "Why reform followed the 1990–91 crisis", blocks: [
      { type: "paragraph", content: "By 1990–91, large fiscal and external imbalances, loss of confidence and reduced access to foreign finance put severe pressure on India's foreign-exchange reserves. Stabilisation aimed to restore macroeconomic balance; structural adjustment changed rules and institutions so production and trade could respond more flexibly." },
      { type: "list", title: "The three reform themes", items: ["Liberalisation reduced administrative controls and barriers in selected markets.", "Privatisation expanded the role of private firms, including through disinvestment in public enterprises.", "Globalisation increased integration through trade, investment and technology flows."] },
    ]},
    { id: "policy-changes-and-assessment", title: "Assess reforms by mechanism and outcome", blocks: [
      { type: "paragraph", content: "Industrial licensing was substantially reduced, trade protection was lowered over time, financial markets were reformed and the exchange-rate system became more flexible. Reform unfolded in stages; agriculture and labour markets followed distinct paths. Stabilisation measures can contract demand in the short run even when structural changes aim to improve efficiency over time." },
      { type: "definition", term: "Disinvestment versus privatisation", content: "Disinvestment is the sale of government equity in a public enterprise. It can be partial and does not necessarily transfer management control; privatisation usually implies a greater transfer of ownership or control to private parties." },
      { type: "exam-trap", title: "A reform is not an outcome", content: "Lower tariffs or new entry rules describe policy changes. To evaluate impact, examine productivity, jobs, investment, distribution and resilience—and distinguish effects from other changes happening at the same time." },
    ]},
  ],
  "indian-economy-planning-overview": [
    { id: "planning-rationale", title: "Why India used economic planning", blocks: [
      { type: "paragraph", content: "After independence, planning coordinated scarce resources toward growth, industrialisation, infrastructure and social objectives in a mixed economy. The Planning Commission, established in 1950, prepared plans; the National Development Council provided a forum for Centre–state discussion. Planning did not mean that every production decision was centrally assigned." },
      { type: "paragraph", content: "The First Five-Year Plan (1951–56) emphasized agriculture and rehabilitation; the Second (1956–61) gave greater weight to heavy industry and the Mahalanobis strategy. Later plans adapted to food shortages, wars, oil shocks, fiscal constraints and changing views on the state's role." },
    ]},
    { id: "institutions-and-evaluation", title: "From plan allocation to cooperative strategy", blocks: [
      { type: "paragraph", content: "Plan performance should be assessed against both targets and outcomes, while allowing for shocks and measurement differences. The Gadgil formula and its successors shaped how central assistance was distributed to states. A target missed does not by itself identify whether the cause was poor design, implementation or an external shock." },
      { type: "paragraph", content: "The Planning Commission was replaced by NITI Aayog in 2015. NITI Aayog is a policy think tank intended to promote cooperative federalism and strategy; it does not allocate plan grants in the same manner as the former Commission." },
      { type: "exam-trap", title: "Planning Commission and NITI Aayog have different roles", content: "The former prepared Five-Year Plans and influenced plan assistance. NITI Aayog supports policy coordination and long-term strategy; it is not a renamed Planning Commission." },
    ]},
  ],
  "industrial-policy-mrtp-competition-ibc": [
    { id: "industrial-policy", title: "How industrial policy changed", blocks: [
      { type: "paragraph", content: "Post-independence industrial policy reserved important activities for the public sector and used licensing to direct private investment. The 1991 reforms reduced licensing and opened many activities to entry. Public enterprises continued in sectors where government ownership was retained, while disinvestment changed the state's ownership stake." },
      { type: "definition", term: "MRTP and competition policy", content: "The Monopolies and Restrictive Trade Practices framework sought to address concentration and restrictive practices. The Competition Act, 2002 shifted toward preventing anti-competitive agreements, abuse of dominance and harmful mergers while preserving competition in markets." },
    ]},
    { id: "insolvency-and-market-rules", title: "Competition and insolvency support productive reallocation", blocks: [
      { type: "paragraph", content: "Competition policy protects the competitive process, not individual competitors from every loss. Insolvency law creates a time-bound framework for resolving financial distress, balancing creditor recovery with the possibility of reorganizing a viable business or liquidating an unviable one." },
      { type: "intuition", title: "Why predictable exit can support investment", content: "If contracts can be enforced and failed businesses resolved fairly, lenders can assess risk and productive assets can move to better uses. Delayed resolution can lock resources into distressed firms." },
      { type: "exam-trap", title: "Dominance is not itself illegal", content: "Competition concerns arise from abuse of a dominant position or other prohibited conduct, not merely from becoming large or successful." },
    ]},
  ],
  "agriculture-since-independence-green-revolution-msp": [
    { id: "green-revolution", title: "Understand the Green Revolution as a package", blocks: [
      { type: "paragraph", content: "The Green Revolution combined high-yielding seed varieties with irrigation, fertilizer, pesticides, credit, extension and procurement. It sharply raised cereal output in regions with the complementary infrastructure, especially wheat and rice. Benefits were uneven across crops, regions and farm sizes, and intensive input use created environmental costs." },
      { type: "paragraph", content: "The Food Corporation of India procures, stores and moves grain; the public distribution system supplies subsidized food to eligible households. Procurement and distribution support food security but also shape planting incentives and public costs." },
    ]},
    { id: "msp-and-incentives", title: "MSP is a support price, not a universal market price", blocks: [
      { type: "paragraph", content: "The government announces minimum support prices for specified crops, informed by agricultural cost and price recommendations. An announced MSP does not guarantee that every farmer can sell every unit at that price: effective protection depends on procurement access, crop, location, quality and market conditions." },
      { type: "intuition", title: "Policy incentives can have trade-offs", content: "Reliable procurement can reduce price risk and encourage production, but concentrated support may encourage water-intensive cropping, regional concentration or excess public stocks. Reform weighs income security, nutrition, fiscal cost and environmental sustainability." },
      { type: "exam-trap", title: "Announcement and procurement are different", content: "Keep the support-price declaration separate from actual government purchases and from the price received by all farmers." },
    ]},
  ],
  "land-reforms-farm-size-credit-kcc": [
    { id: "land-reform-and-farm-size", title: "Secure rights and reduce unequal access", blocks: [
      { type: "paragraph", content: "Land reforms included abolition of intermediaries, tenancy reform, ceilings on holdings and consolidation of fragmented plots. Implementation varied across states. Clear, secure land rights can improve incentives and access to formal credit, but paper titles may not capture customary or shared rights." },
      { type: "paragraph", content: "Small farms can use family labour intensively and achieve high output per hectare, yet face limits in mechanisation, bargaining power, irrigation and risk-bearing. Farm-size productivity comparisons depend on land quality, crop choice and how labour and family work are valued." },
    ]},
    { id: "agricultural-credit", title: "Match credit to the farm's cash cycle", blocks: [
      { type: "paragraph", content: "Agricultural credit finances seasonal inputs and longer-term assets such as irrigation and machinery. Institutional sources include cooperative banks, commercial banks and regional rural banks; informal lenders may remain important where access is limited. The Kisan Credit Card system is designed to make working-capital credit more flexible around farm needs." },
      { type: "intuition", title: "Credit access can raise productivity and risk", content: "Timely credit lets a farmer buy inputs when needed rather than after income arrives. But loans do not remove weather or price risk, so insurance, extension and viable repayment terms matter too." },
      { type: "exam-trap", title: "Land reform and farm size are separate questions", content: "Redistribution changes who owns land; tenancy reform changes rights and contracts; consolidation changes fragmentation. Do not treat all land reforms as redistribution." },
    ]},
  ],
  "poverty-rural-development-mgnrega": [
    { id: "poverty-measurement", title: "Measure poverty with a clear threshold and dimension", blocks: [
      { type: "paragraph", content: "A poverty line defines a minimum standard for classifying people as poor, often using consumption expenditure adjusted for prices. The headcount ratio measures the share below the line; the poverty gap measures how far below they are. Multidimensional measures add deprivations such as health, education and living conditions." },
      { type: "definition", term: "Rural development", content: "Rural development combines farm productivity with nonfarm employment, roads, health, education, local institutions and access to finance. Raising agricultural output alone may not provide enough secure work or services." },
    ]},
    { id: "employment-guarantee", title: "Employment guarantee as income support and public work", blocks: [
      { type: "paragraph", content: "The Mahatma Gandhi National Rural Employment Guarantee Act creates a legal framework for demanding wage employment in rural areas, with a stated guarantee of up to 100 days of unskilled work per rural household per financial year, subject to the Act's provisions. It can support consumption during lean seasons and create community assets when projects are well selected." },
      { type: "intuition", title: "A work guarantee changes bargaining power", content: "A credible public option can raise the wage floor and improve workers' alternatives, even if not every household uses the full entitlement. Timely work, payments and grievance resolution determine whether the option is credible." },
      { type: "exam-trap", title: "The entitlement is per household", content: "The statutory guarantee is framed per rural household, not per individual worker. Keep legal entitlement separate from actual days worked or wages received." },
    ]},
  ],
  "population-demographics-dividend": [
    { id: "demographic-transition", title: "Understand population change through transitions", blocks: [
      { type: "paragraph", content: "Demographic transition describes movement from high birth and death rates toward low birth and death rates as health, education, urbanisation and income change. Mortality often falls before fertility, producing rapid population growth for a period. Age structure changes with this transition." },
      { type: "formula", title: "Dependency ratio", latex: "\\text{Dependency ratio}=\\frac{\\text{young population}+\\text{older population}}{\\text{working-age population}}", explanation: "The ratio compares conventionally dependent age groups with working-age people. Actual dependency also depends on labour-force participation, employment and the support system." },
    ]},
    { id: "demographic-dividend", title: "A young population is an opportunity, not an automatic gain", blocks: [
      { type: "paragraph", content: "A demographic dividend is the potential boost to growth when the working-age share rises relative to dependants. It depends on health, education, women's participation, job creation, productivity and institutions. Without decent work, a large working-age population can mean underemployment rather than a dividend." },
      { type: "exam-trap", title: "Population size is not the dividend measure", content: "The opportunity comes from age structure and productive employment, not from a rising total population alone." },
    ]},
  ],
  "government-schemes-upi-pli-gst": [
    { id: "schemes-and-digital-public-infrastructure", title: "Connect schemes to the problem they address", blocks: [
      { type: "paragraph", content: "Public schemes work through different channels: direct transfers support household income; insurance pools risk; credit guarantees reduce lender exposure; and public investment provides infrastructure. Evaluate a scheme by its target group, delivery mechanism, take-up, leakage, additionality and outcomes—not only by its announced budget." },
      { type: "paragraph", content: "Digital public infrastructure can lower the cost of identifying beneficiaries, transferring funds and making payments. UPI is an interoperable real-time payment system that enables bank-account-based transfers between users. Access, connectivity, privacy, fraud prevention and grievance support affect who benefits." },
    ]},
    { id: "industrial-and-tax-reforms", title: "Production incentives and a unified indirect tax", blocks: [
      { type: "paragraph", content: "Production-linked incentive programmes offer support tied to qualifying incremental production or sales in selected sectors, aiming to build scale and supply capacity. Their impact depends on investment additionality, domestic value added, jobs, exports and fiscal cost." },
      { type: "paragraph", content: "The Goods and Services Tax replaced many central and state indirect taxes with a destination-based tax on supply, using input-tax credits to reduce cascading. Multiple rates, compliance costs, exemptions and revenue-sharing arrangements remain important design questions." },
      { type: "exam-trap", title: "A digital payment is not automatically financial inclusion", content: "A payment rail improves the ability to transact, but inclusion also requires an accessible account, reliable connectivity, consumer protection and useful financial services." },
    ]},
  ],
  "financial-regulatory-institutions-committees": [
    { id: "financial-system", title: "Map institutions to their roles", blocks: [
      { type: "paragraph", content: "The financial system moves savings toward investment, provides payment services and shares risk. The Reserve Bank of India conducts monetary policy and regulates important parts of banking; SEBI regulates securities markets; IRDAI oversees insurance; and PFRDA regulates the pension sector. Their mandates differ even when a financial product touches multiple areas." },
      { type: "paragraph", content: "NABARD supports agricultural and rural finance, while SIDBI focuses on micro, small and medium enterprises. Development finance institutions, commercial banks and regulators have different functions: lending, refinancing, supervision and rule-setting should not be conflated." },
    ]},
    { id: "reform-committees", title: "Learn committees by the problem they examined", blocks: [
      { type: "paragraph", content: "Financial reform committees have reviewed issues such as banking competition, prudential regulation, financial inclusion, capital markets and public debt. A recommendation is not the same as a law or a policy adopted in full. Link each committee to its subject and distinguish proposals from implementation." },
      { type: "exam-trap", title: "Regulation and ownership are different", content: "A public or private institution can be regulated by the same sectoral authority. Ownership alone does not identify a regulator's mandate." },
    ]},
  ],
  "indian-fiscal-monetary-survey": [
    { id: "budget-and-fiscal-indicators", title: "Read the Union Budget as a set of flows", blocks: [
      { type: "paragraph", content: "The Union Budget presents estimated receipts and expenditure for a financial year. Revenue receipts do not create a repayment obligation or reduce government assets; capital receipts do one of those things. Revenue expenditure generally supports current services, while capital expenditure creates assets or reduces liabilities, though classification rules matter." },
      { type: "formula", title: "Fiscal deficit", latex: "\\text{Fiscal deficit}=\\text{Total expenditure}-\\text{Revenue receipts}-\\text{Non-debt capital receipts}", explanation: "The fiscal deficit is the government's borrowing requirement before financing. The revenue deficit compares revenue expenditure with revenue receipts; the primary deficit is fiscal deficit minus interest payments." },
    ]},
    { id: "macro-indicators", title: "Interpret macro indicators together", blocks: [
      { type: "paragraph", content: "GDP growth measures changes in real output; CPI inflation tracks consumer prices; the current account records trade and income flows with the rest of the world; and public debt is a stock accumulated from past borrowing. Read each with its time period, base, coverage and revision status." },
      { type: "intuition", title: "A deficit is a flow; debt is a stock", content: "The fiscal deficit measures borrowing over a period. Debt is the outstanding liability at a point in time. Interest cost, growth, inflation and primary balances affect how debt evolves relative to GDP." },
      { type: "exam-trap", title: "Use comparable series", content: "Before comparing two years, check whether an indicator is nominal or real, its base year, accounting treatment, and whether the latest number is provisional or revised." },
    ]},
  ],
};
