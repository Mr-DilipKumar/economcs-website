import type { TopicSection } from "@/types/syllabus";

export const INTERNATIONAL_ECONOMICS_NOTES: Record<string, TopicSection[]> = {
  "trade-theories-ricardo-ho": [
    { id: "comparative-advantage", title: "Trade follows opportunity cost", blocks: [
      { type: "paragraph", content: "Absolute advantage means producing more with the same resources. Comparative advantage means producing at a lower opportunity cost. Trade can benefit both countries when each specializes in the good with lower opportunity cost, even if one country is more productive in every good." },
      { type: "paragraph", content: "Ricardo's model explains comparative advantage through differences in labour productivity. The Heckscher–Ohlin model explains it through relative factor abundance: countries export goods that use their abundant factor intensively, under assumptions such as common technology and competitive markets." },
    ]},
    { id: "trade-theorems-and-distribution", title: "Trade changes relative prices and income", blocks: [
      { type: "paragraph", content: "The Stolper–Samuelson theorem says a rise in the relative price of a good raises the real return to the factor used intensively in its production and lowers the real return to the other factor, under the model's assumptions. Rybczynski says that increasing one factor endowment expands output of the good using that factor intensively and contracts the other good at fixed goods prices." },
      { type: "intuition", title: "Aggregate gains do not guarantee every person gains", content: "Trade can expand total consumption possibilities while changing wages and returns to capital. Distributional effects depend on which factors people own and how easily workers and capital can move across sectors." },
      { type: "exam-trap", title: "Keep the models' assumptions in view", content: "The theorems describe comparative-static results under specific assumptions, including factor mobility between sectors and factor immobility across countries. Do not apply them mechanically to every real economy." },
    ]},
  ],
  "exchange-rate-dynamics-marshall-lerner-dornbusch": [
    { id: "depreciation-and-trade", title: "When does depreciation improve the trade balance?", blocks: [
      { type: "paragraph", content: "A depreciation makes domestic goods cheaper to foreign buyers and imports more expensive to domestic buyers. The value of trade can worsen at first because existing contracts and quantities adjust slowly: import bills rise before buyers can switch. As quantities respond, exports may expand and imports contract, producing the J-curve pattern." },
      { type: "formula", title: "Marshall–Lerner condition", latex: "|\\varepsilon_X|+|\\varepsilon_M|>1", explanation: "With initially balanced trade and sufficiently elastic supplies, depreciation improves the trade balance in the long run when the absolute demand elasticities for exports and imports sum to more than one. The general result depends on initial trade balance and supply responses." },
      { type: "definition", term: "Absorption approach", content: "National income accounting gives $NX=Y-A$, where $A=C+I+G$ is domestic absorption. A depreciation improves net exports only if output rises relative to domestic absorption; higher export competitiveness alone is not enough if domestic spending also rises." },
    ]},
    { id: "exchange-rate-overshooting", title: "Why the exchange rate can overshoot", blocks: [
      { type: "paragraph", content: "Dornbusch's overshooting model combines sticky goods prices with quickly adjusting asset markets. After an unexpected monetary expansion, the domestic interest rate falls before goods prices fully rise. To satisfy uncovered interest parity and make investors willing to hold domestic assets, the exchange rate depreciates beyond its eventual long-run level, then appreciates as prices adjust." },
      { type: "formula", title: "Uncovered interest parity", latex: "i_t-i_t^*\\approx E_t(\\Delta s_{t+1})", explanation: "With $s$ defined as domestic currency per unit of foreign currency, UIP relates the interest differential to expected depreciation. Risk premia and expectations can make the observed relationship deviate from this benchmark." },
      { type: "exam-trap", title: "Overshooting is a path, not the long-run destination", content: "The exchange rate initially moves farther than its eventual adjustment because asset prices respond faster than goods prices. Keep the short-run jump separate from the long-run proportional price adjustment." },
    ]},
  ],
  "intra-industry-trade-grubel-lloyd": [
    { id: "two-way-trade", title: "Trade can occur within the same industry", blocks: [
      { type: "paragraph", content: "Inter-industry trade exchanges goods from different sectors and is emphasized by comparative-advantage models. Intra-industry trade is simultaneous importing and exporting of products within the same industry, often differentiated by brand, quality or variety." },
      { type: "formula", title: "Grubel–Lloyd index", latex: "GL_i=1-\\frac{|X_i-M_i|}{X_i+M_i}", explanation: "For positive total trade, the index ranges from zero to one. Balanced two-way trade gives a value near one; trade concentrated in only exports or imports gives a value near zero." },
    ]},
    { id: "economies-of-scale", title: "Why similar countries trade similar products", blocks: [
      { type: "paragraph", content: "Product differentiation gives consumers variety, while economies of scale let firms spread fixed costs over more units. Countries with similar factor endowments can therefore trade varieties within an industry even without large comparative-cost differences." },
      { type: "exam-trap", title: "The index measures overlap, not welfare", content: "The Grubel–Lloyd index describes how balanced trade is within an industry. A high value does not prove that trade is fair, efficient or beneficial to every group." },
    ]},
  ],
  "haberler-opportunity-cost-offer-curves": [
    { id: "opportunity-cost-and-trade", title: "Build trade from production possibilities", blocks: [
      { type: "paragraph", content: "Haberler expressed comparative advantage through opportunity cost rather than labour alone. A production-possibility frontier shows the trade-off between goods; its slope is the marginal opportunity cost. Countries can gain when the world relative price lies between their domestic opportunity costs." },
      { type: "definition", term: "Terms of trade", content: "The terms of trade are the price of exports relative to the price of imports. An improvement means a unit of exports buys more imports, although the welfare effect also depends on quantities, income and who gains." },
    ]},
    { id: "reciprocal-demand", title: "Offer curves show how trade quantities respond", blocks: [
      { type: "paragraph", content: "Mill's reciprocal-demand analysis explains how the terms of trade are determined by each country's willingness to export goods in exchange for imports. An offer curve plots quantities of one good a country offers for different quantities of another. Its intersection with the partner's offer curve establishes equilibrium trade and relative prices." },
      { type: "intuition", title: "Supply and demand both shape trade prices", content: "Comparative costs identify the range in which trade can benefit both countries. Reciprocal demand determines where within that range the terms of trade settle." },
      { type: "exam-trap", title: "Cost advantage does not determine the exact terms of trade", content: "Technology or opportunity costs explain the basis for trade; relative demand influences the equilibrium price and division of gains." },
    ]},
  ],
  "bop-exchange-rates-wto-imf": [
    { id: "trade-policy-and-welfare", title: "Compare tariffs and quotas by their effects", blocks: [
      { type: "paragraph", content: "A tariff is a tax on imports. It raises the domestic price, reduces imports and generates government revenue, while creating production and consumption distortions. An import quota limits quantity; it can create quota rents, whose recipient depends on how licenses are allocated." },
      { type: "paragraph", content: "Regional integration ranges from preferential trade agreements and free-trade areas to customs unions, common markets and economic unions. Deeper integration removes more internal barriers and may coordinate external policy or factor movement." },
      { type: "simulator", simulatorId: "tariff-trade", title: "Import Tariff, Quota Rent & Terms-of-Trade Simulator", caption: "Simulate specific tariffs under Small Country vs Large Country Terms-of-Trade regimes to decompose producer gain, tariff revenue, and Harberger DWL triangles." },
    ]},
    { id: "institutions-and-payments", title: "Understand the roles of the IMF and WTO", blocks: [
      { type: "paragraph", content: "The WTO provides rules and a forum for negotiating and resolving trade disputes among members. The IMF supports international monetary cooperation, surveillance and balance-of-payments assistance. Neither institution sets every country's domestic policy; their agreements and lending arrangements operate through defined mandates." },
      { type: "definition", term: "Balance of payments", content: "The balance of payments records transactions between residents and nonresidents. Current, capital and financial account entries are linked through double-entry accounting; a deficit in one component is financed by other flows, reserve changes or errors and omissions." },
      { type: "exam-trap", title: "A trade deficit is not the whole balance of payments", content: "The trade balance covers exports and imports of goods or goods and services, depending on definition. The current account also includes income and transfers; the financial account records investment flows." },
    ]},
  ],
  "transfer-pricing-mncs": [
    { id: "intra-firm-trade", title: "Why multinational firms trade within the firm", blocks: [
      { type: "paragraph", content: "A multinational enterprise operates in more than one country and may move components, services, intellectual property and final goods between its affiliates. Internal trade can coordinate supply chains, protect technology, reduce transaction costs and place production near markets or inputs." },
      { type: "definition", term: "Transfer price", content: "A transfer price is the price charged for a transaction between related entities. It affects how reported profit is split across jurisdictions and is generally assessed under arm's-length principles that compare related-party terms with independent-party conditions." },
    ]},
    { id: "tax-and-policy", title: "Distinguish efficient organization from profit shifting", blocks: [
      { type: "paragraph", content: "Internal prices can reflect real differences in function, assets and risk, but manipulation may shift taxable profit away from where value is created. Tax authorities use documentation, comparables and allocation rules to challenge non-arm's-length pricing. Intangible assets make comparison especially difficult." },
      { type: "intuition", title: "One firm's accounts affect several tax bases", content: "A lower transfer price on an export reduces the seller affiliate's reported revenue and the buyer affiliate's cost. The change reallocates accounting profit even if the group's total real production is unchanged." },
      { type: "exam-trap", title: "Transfer pricing is not automatically tax evasion", content: "Related entities need internal prices to record transactions. The policy issue is whether prices comply with the applicable rules and reflect economic substance." },
    ]},
  ],
  "foreign-exchange-markets-instruments": [
    { id: "exchange-rates-and-quotes", title: "Read an exchange-rate quote precisely", blocks: [
      { type: "paragraph", content: "An exchange rate states the price of one currency in another. If a quote is units of domestic currency per unit of foreign currency, a rise means the foreign currency has appreciated against the domestic currency. Always identify the quote convention before interpreting a change." },
      { type: "definition", term: "Spot and forward rates", content: "A spot transaction exchanges currencies for near-term delivery. A forward contract agrees today on an exchange rate for a future date, allowing firms and investors to hedge exchange-rate risk." },
    ]},
    { id: "derivatives-and-arbitrage", title: "Use derivatives to hedge exposure", blocks: [
      { type: "paragraph", content: "Currency futures are standardized exchange-traded contracts; forwards are customized over-the-counter agreements. Options give the right, but not the obligation, to exchange at a specified rate. A currency swap exchanges cash flows in different currencies over time." },
      { type: "intuition", title: "Hedging trades risk for a known cost", content: "An importer facing a future foreign-currency payment can lock in a rate with a forward. This reduces uncertainty but also gives up gains if the currency later moves favorably." },
      { type: "exam-trap", title: "A hedge is not a forecast", content: "Using a derivative to reduce exposure does not mean the firm expects a particular exchange-rate movement. Identify the underlying risk, contract position and payment direction." },
    ]},
  ],
  "international-monetary-system-crises": [
    { id: "monetary-arrangements", title: "How international monetary regimes differ", blocks: [
      { type: "paragraph", content: "A gold standard links currency values to gold and limits monetary discretion. The Bretton Woods system used fixed but adjustable exchange rates tied to the US dollar, with the dollar convertible into gold for official holders; it ended in the early 1970s. Today's system includes floating, managed and pegged arrangements." },
      { type: "paragraph", content: "The impossible trinity says a country cannot simultaneously maintain a fixed exchange rate, free capital mobility and independent monetary policy. It must give up at least one objective." },
    ]},
    { id: "crises-and-adjustment", title: "Understand crisis mechanisms", blocks: [
      { type: "paragraph", content: "A balance-of-payments crisis can occur when a country cannot sustain external payments or defend its exchange-rate commitment. A currency crisis involves pressure on the exchange rate or reserves; a banking crisis involves failures or severe stress in financial institutions; a sovereign debt crisis concerns the government's ability to service debt. They can reinforce one another." },
      { type: "intuition", title: "Currency mismatch can amplify a shock", content: "If firms or governments borrow in foreign currency but earn domestic currency, depreciation raises the domestic value of their debt. Balance sheets weaken, credit contracts and the initial external shock can deepen." },
      { type: "exam-trap", title: "A crisis may have several causes", content: "Weak fundamentals, fixed-rate commitments, sudden capital-flow reversals, bank fragility and expectations can interact. Classify the mechanism rather than assigning every crisis to one universal cause." },
    ]},
  ],
};
