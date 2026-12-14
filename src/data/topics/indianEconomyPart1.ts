import type { Topic } from "@/types/syllabus";

export const INDIAN_ECONOMY_PART1: Topic[] = [
  {
    id: "overview-colonial-economy",
    unitId: "indian-economy",
    order: 1,
    syllabusCode: "5.1",
    syllabusOrigin: "official",
    expectedMarks: 1.1,
    pyqCount: 2,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 0,
    },
    title: "Overview of the Colonial Indian Economy",
    subtitle:
      "Pre-colonial vibrant trade vs colonial stagnation (1757–1947), Historiographical Debate (Nationalist School Naoroji/R.C. Dutt vs Cambridge/Revisionist Tirthankar Roy/Morris), Dualism & Institutional Legacy.",
    estimatedMinutes: 16,
    isDeepChapter: true,
    tags: [
      "Colonial Economy",
      "Maddison",
      "Nationalist vs Revisionist",
      "Dualism",
      "De-industrialisation",
      "Institutional Legacy",
    ],
    sections: [],
    quiz: [
      {
        id: "t51-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "According to Angus Maddison's historical estimates, India's share in world GDP fell from roughly ____ in 1700 to ____ by Independence (1947–1950):",
        options: [
          "~24% to under 4%",
          "~12% to ~10%",
          "~35% to ~15%",
          "~18% to ~9%",
        ],
        correctIndex: 0,
        explanation:
          "Maddison's dataset estimates India's world GDP share at roughly $24.4\\%$ in 1700 (comparable to China), falling steadily under East India Company and Crown rule to about $4.2\\%$ in 1950 (below $4\\%$ on 1947 post-partition borders).",
      },
      {
        id: "t51-q2",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Match List-I (Economic Historians / Thinkers) with List-II (Books / Historiographical Positions on Colonial India):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "R.C. Dutt" },
            { key: "B", text: "Tirthankar Roy" },
            { key: "C", text: "Amiya Kumar Bagchi" },
            { key: "D", text: "M.G. Ranade" },
          ],
          rightItems: [
            { key: "I", text: "Revisionist view: artisanal adaptation & selective commercialization" },
            { key: "II", text: "*Essays on Indian Economics* (1898)" },
            { key: "III", text: "*The Economic History of India* (land tax & drain critique)" },
            { key: "IV", text: "Empirical de-industrialisation in Gangetic Bihar" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-II, B-I, C-IV, D-III",
          "A-III, B-IV, C-I, D-II",
          "A-I, B-III, C-IV, D-II",
        ],
        correctIndex: 0,
        explanation:
          "R.C. Dutt authored *The Economic History of India* (A-III); Tirthankar Roy represents the modern Revisionist/Cambridge interpretation emphasizing artisanal adaptation (B-I); Amiya Kumar Bagchi documented 19th-century de-industrialisation in Gangetic Bihar (C-IV); M.G. Ranade authored *Essays on Indian Economics* (D-II, tested in CUET PG 2023).",
      },
      {
        id: "t51-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following two statements regarding the colonial Indian economy:",
        assertion:
          "Despite expanding an extensive railway network and international merchandise trade after 1858, India experienced structural dualism rather than broad-based industrial transformation.",
        reason:
          "Railway construction, European banking, and managing agencies functioned primarily as port-linked enclaves whose backward linkages in capital goods and engineering leaked to Britain.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are accurate, and (R) directly explains why infrastructure and export enclaves failed to spark an economy-wide industrial take-off: steel, locomotives, and financial surpluses flowed outward instead of stimulating domestic backward linkages.",
      },
      {
        id: "t51-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Read the following two statements carefully:",
        statement1:
          "The Charter Act of 1813 ended the East India Company's trade monopoly in India (except tea and China trade), accelerating the inflow of machine-made British textiles.",
        statement2:
          "After acquiring Bengal Diwani rights in 1765, the East India Company dramatically increased imports of gold and silver bullion into Bengal to purchase export textiles.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is correct: the Charter Act of 1813 opened Indian markets to British industrialists. Statement II is incorrect: acquiring Diwani (revenue-collection) rights in 1765 allowed the Company to **halt** bullion imports and finance exports out of Bengal's own land taxes.",
      },
      {
        id: "t51-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Which of the following macroeconomic indicators accurately describes the colonial legacy inherited by India at Independence (c. 1947–51)?",
        options: [
          "Life expectancy around 32 years, literacy around 16–18%, and over 70% workforce in agriculture",
          "Life expectancy around 52 years, literacy around 45%, and 40% workforce in manufacturing",
          "Gross domestic savings above 25% of GDP and universal canal irrigation across eastern India",
          "Complete absence of railways and telegraph lines alongside surplus domestic steel capacity",
        ],
        correctIndex: 0,
        explanation:
          "At Independence, India had life expectancy of roughly $32$ years, overall literacy of $16\\%\\text{–}18\\%$, gross savings near $9\\%\\text{–}10\\%$, and roughly $70\\%\\text{–}72\\%$ of workers dependent on low-productivity agriculture.",
      },
    ],
  },
  {
    id: "colonial-macro-trends",
    unitId: "indian-economy",
    order: 2,
    syllabusCode: "5.2",
    syllabusOrigin: "official",
    expectedMarks: 2.3,
    pyqCount: 4,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 2,
      "2026-s2": 1,
    },
    title: "Colonial Macro Trends: National Income, Population & Occupation",
    subtitle:
      "Pre-independence National Income pioneers (Dadabhai Naoroji, William Digby, Findlay Shirras, V.K.R.V. Rao scientific estimate, S. Sivasubramonian, George Blyn), 1921 Year of Great Divide, & Kuznets structural stagnation in occupational shares.",
    estimatedMinutes: 18,
    isDeepChapter: true,
    tags: [
      "National Income Estimates",
      "V.K.R.V. Rao",
      "Sivasubramonian",
      "1921 Great Divide",
      "Occupational Structure",
      "Alice Thorner",
    ],
    sections: [],
    quiz: [
      {
        id: "t52-q1",
        questionType: "match-following",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Match List-I (Pre-Independence Estimators) with List-II (Contributions / Per-Capita Income Estimates):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Dadabhai Naoroji (1867–68)" },
            { key: "B", text: "V.K.R.V. Rao (1931–32)" },
            { key: "C", text: "William Digby (1898–99)" },
            { key: "D", text: "S. Sivasubramonian (1900–47)" },
          ],
          rightItems: [
            { key: "I", text: "₹18 per capita; argued acute colonial impoverishment" },
            { key: "II", text: "First scientific estimate (₹62) combining Inventory + Income methods" },
            { key: "III", text: "Constant-price series showing $<1\\%$ annual GDP growth" },
            { key: "IV", text: "First estimate in India (₹20) excluding non-material services" },
          ],
        },
        options: [
          "A-IV, B-II, C-I, D-III",
          "A-II, B-IV, C-I, D-III",
          "A-IV, B-I, C-II, D-III",
          "A-III, B-II, C-I, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "Dadabhai Naoroji (1867–68) computed ₹20 excluding services (A-IV); V.K.R.V. Rao (1931–32) made the first scientific estimate of ₹62 using Inventory + Income methods (B-II); William Digby gave the lowest figure ₹18 (C-I); S. Sivasubramonian built the 1900–47 constant-price series showing $<1\\%$ GDP growth (D-III).",
      },
      {
        id: "t52-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Why is the **1921 Census** called the **Year of Great Divide** in India's demographic history?",
        options: [
          "It marks the transition from erratic, stagnant/negative growth (due to famines and the 1918–19 influenza epidemic) to continuous, positive population growth",
          "India's Crude Birth Rate fell abruptly below 20 per 1,000 in 1921",
          "India experienced its highest ever decadal population growth rate between 1911 and 1921",
          "Urban population surpassed rural population in India for the first time in 1921",
        ],
        correctIndex: 0,
        explanation:
          "Between 1911 and 1921, the 1918–19 influenza pandemic caused an absolute population decline ($-0.31\\%$). From 1921 onward, death rates began declining steadily while birth rates remained high, yielding sustained population growth.",
      },
      {
        id: "t52-q3",
        questionType: "statement",
        yearTag: "PYQ Concept 2023",
        prompt: "Consider the following two statements regarding India's occupational and sectoral trends from 1901 to 1951:",
        statement1:
          "Between 1901 and 1951, relative product per worker in industry rose from above average to far above average, whereas relative product per worker in agriculture fell from below average to even further below average.",
        statement2:
          "Unlike Kuznets's standard growth pattern, India's agricultural workforce share remained rigidly stuck around 70–72% throughout 1901–1951.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are accurate: Sivasubramonian / CEHI data confirm widening intersectoral labour-productivity divergence (modern factory capital intensity vs stagnant agriculture), while roughly $70\\%\\text{–}72\\%$ of the workforce remained stuck in agriculture.",
      },
      {
        id: "t52-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the following Assertion (A) and Reason (R) on colonial census workforce data:",
        assertion:
          "Alice Thorner and J. Krishnamurty cautioned against taking raw 1881–1931 Indian Census declines in female manufacturing employment purely at face value.",
        reason:
          "Frequent shifts in census definitions of 'general/unspecified labour' and household artisanal versus agricultural work created statistical classification artifacts.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Daniel and Alice Thorner (*Land and Labour in India*) and J. Krishnamurty proved that changing census classifications shifted ambiguous/female workers between 'general labour', domestic/textile work, and agriculture—making male workforce ratios a cleaner gauge of 1901–51 occupational rigidity.",
      },
      {
        id: "t52-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Which statement is **NOT** true of macroeconomic trends in colonial India during 1900–1947?",
        options: [
          "Per-capita real income roughly doubled between 1900 and 1947",
          "Aggregate industrial output grew at less than 2% per year for most of the period",
          "Services sector output grew relatively faster after 1920",
          "At Independence, life expectancy at birth was approximately 32 years",
        ],
        correctIndex: 0,
        explanation:
          "Per-capita real income showed **no sustained increase**—growing only around $0.1\\%\\text{–}0.5\\%$ per annum across 1860–1947 (and virtually zero after 1914). Options B, C, and D are exact features of colonial macro stagnation.",
      },
    ],
  },
  {
    id: "colonial-agriculture-famines",
    unitId: "indian-economy",
    order: 3,
    syllabusCode: "5.3",
    syllabusOrigin: "official",
    expectedMarks: 3.4,
    pyqCount: 6,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 2,
      "2026-s2": 2,
    },
    title: "Colonial Agriculture: Land Relations, Credit & Famines",
    subtitle:
      "Zamindari/Permanent Settlement (1793), Ryotwari (Munro/Read), Mahalwari (Holt Mackenzie/Bird); Commercialization & Rural Indebtedness; George Blyn output stagnation; Famine Commissions & Amartya Sen's Entitlement Theory (1943 Bengal Famine).",
    estimatedMinutes: 20,
    isDeepChapter: true,
    tags: [
      "Zamindari",
      "Ryotwari",
      "Mahalwari",
      "George Blyn",
      "Deccan Riots",
      "Famine Commissions",
      "Amartya Sen",
    ],
    sections: [],
    quiz: [
      {
        id: "t53-q1",
        questionType: "statement",
        yearTag: "PYQ Concept 2022/2023",
        prompt: "Examine the following two statements on colonial land revenue settlements:",
        statement1:
          "Under the Permanent Settlement (1793) in Bengal and Bihar, land revenue was settled permanently with Zamindars, whereas under the Mahalwari system in UP and Punjab, revenue was assessed jointly on the village community.",
        statement2:
          "The Ryotwari system, pioneered by Alexander Read and Sir Thomas Munro, covered roughly 51% of British Indian area across Madras and Bombay Presidencies.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 0,
        explanation:
          "Statement I accurately distinguishes Permanent/Zamindari (Cornwallis 1793, Bengal/Bihar ~19% area) from Mahalwari (Holt Mackenzie/Bird, joint *mahal* responsibility in UP/Punjab ~30% area). Statement II correctly describes Ryotwari (Read & Munro, ~51% area across Madras and Bombay/Deccan).",
      },
      {
        id: "t53-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Arrange the following colonial famines and famine commissions chronologically from **earliest to latest**: (I) Colonel Baird Smith's Report, (II) Sir Richard Strachey Commission, (III) Sir James Lyall Commission, (IV) Sir Anthony MacDonnell Commission, (V) Fourth Famine Inquiry (Woodhead) Commission.",
        options: [
          "I, II, III, IV, V",
          "I, III, II, IV, V",
          "II, I, III, IV, V",
          "I, II, IV, III, V",
        ],
        correctIndex: 0,
        explanation:
          "Exact chronology: Baird Smith Report (1861) $\\to$ Campbell Commission (1866–67) $\\to$ Strachey Commission (1880, Famine Code 1883) $\\to$ Lyall Commission (1898) $\\to$ MacDonnell Commission (1901) $\\to$ Woodhead Commission (1944–45).",
      },
      {
        id: "t53-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding the 1943 Great Bengal Famine:",
        assertion:
          "Amartya Sen demonstrated that the 1943 Bengal Famine cannot be explained solely by a sharp decline in aggregate food availability (FAD).",
        reason:
          "Aggregate per-capita rice availability in Bengal in 1943 was higher than in 1941; starvation resulted from an exchange entitlement collapse triggered by wartime inflation, hoarding, and declining relative wages of landless labourers and fishermen.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Sen's *Poverty and Famines* (1981) showed that 1943 food availability exceeded 1941, proving the famine was an **exchange entitlement failure** caused by uneven wartime price shocks rather than aggregate crop collapse.",
      },
      {
        id: "t53-q4",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "In George Blyn's empirical study *Agricultural Trends in India (1891–1947)*, which combination of output trends was observed?",
        options: [
          "Foodgrain output nearly stagnated (~0.11%/yr) and declined per capita, while non-food cash crops grew faster (~1.3%/yr), with Greater Punjab expanding and Greater Bengal stagnating",
          "Foodgrain yields grew at over 3% per year in Bengal while Punjab's canal colonies stagnated",
          "Both foodgrains and cash crops grew identically at 2.5% per year across all provinces",
          "Institutional credit from commercial banks financed over 60% of small peasant inputs by 1930",
        ],
        correctIndex: 0,
        explanation:
          "Blyn found sharp divergence between stagnant foodgrains ($+0.11\\%$/yr, falling per capita) and faster cash crops ($+1.31\\%$/yr), and regionally between irrigated Greater Punjab and Zamindari-burdened Greater Bengal. Rural credit remained dominated by indigenous moneylenders.",
      },
      {
        id: "t53-q5",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Match List-I (Agrarian Protest / Act) with List-II (Primary Cause / Provision):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Deccan Riots (1875)" },
            { key: "B", text: "Champaran Movement (1917)" },
            { key: "C", text: "Cooperative Credit Societies Act (1904)" },
            { key: "D", text: "Sunset Law (1793)" },
          ],
          rightItems: [
            { key: "I", text: "Peasant freedom from forced *tinkathia* indigo cultivation" },
            { key: "II", text: "Auction of Zamindari estate if tax unpaid by sunset on due date" },
            { key: "III", text: "Uprising against usurious moneylenders and debt bonds" },
            { key: "IV", text: "First legislative push for formal rural credit cooperatives" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-I, B-III, C-IV, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-II, B-I, C-IV, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Deccan Riots 1875 targeted moneylender debt bonds (A-III); Champaran opposed compulsory *tinkathia* indigo (B-I); 1904 Act initiated credit cooperatives (C-IV); Sunset Law governed Permanent Settlement revenue defaults (D-II).",
      },
    ],
  },
  {
    id: "colonial-railways-industry-deindustrialisation",
    unitId: "indian-economy",
    order: 4,
    syllabusCode: "5.4",
    syllabusOrigin: "official",
    expectedMarks: 1.7,
    pyqCount: 3,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Colonial Railways, Industry & the De-industrialisation Debate",
    subtitle:
      "De-industrialisation debate (Bagchi Gangetic Bihar vs Morris D. Morris & Daniel Thorner); Railways Old Guarantee System (5% return); Managing Agency System; Interwar Discriminating Protection (Fiscal Commission 1921) & Trade Union Act 1926.",
    estimatedMinutes: 20,
    isDeepChapter: true,
    tags: [
      "De-industrialisation",
      "Amiya Bagchi",
      "Morris D. Morris",
      "Railways Old Guarantee",
      "Managing Agency",
      "Discriminating Protection",
      "Trade Unions Act 1926",
    ],
    sections: [],
    quiz: [
      {
        id: "t54-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Which economic historian famously described British-guaranteed colonial railway investment in India as **'private investment at public risk'**?",
        options: [
          "Daniel Thorner",
          "Morris D. Morris",
          "Amiya Kumar Bagchi",
          "Tirthankar Roy",
        ],
        correctIndex: 0,
        explanation:
          "Daniel Thorner (*Investment in Empire*, 1950) coined 'private investment at public risk' because the **Old Guarantee System** assured British private investors a $5\\%$ annual return paid from Indian tax revenues regardless of commercial performance.",
      },
      {
        id: "t54-q2",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Match List-I (Scholars / Institutions) with List-II (De-industrialisation & Industrial Arguments):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Amiya Kumar Bagchi" },
            { key: "B", text: "Morris D. Morris" },
            { key: "C", text: "Clingingsmith & Williamson" },
            { key: "D", text: "Indian Fiscal Commission (1921–22)" },
          ],
          rightItems: [
            { key: "I", text: "Recommended 'Discriminating Protection' under the Triple Formula" },
            { key: "II", text: "Secondary employment in Gangetic Bihar dropped from 18.6% to 8.5%" },
            { key: "III", text: "Cheap imported British yarn lowered costs for Indian handloom weavers" },
            { key: "IV", text: "Mughal decline + monsoon/grain-price shocks & 1810–60 terms-of-trade drop" },
          ],
        },
        options: [
          "A-II, B-III, C-IV, D-I",
          "A-III, B-II, C-IV, D-I",
          "A-II, B-IV, C-III, D-I",
          "A-I, B-III, C-IV, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Bagchi documented Gangetic Bihar's secondary employment fall (A-II); Morris D. Morris cited cheap imported yarn aiding handlooms (B-III); Clingingsmith & Williamson linked de-industrialisation to early food-wage shocks and 1810–60 terms-of-trade collapse (C-IV); the 1921–22 Fiscal Commission initiated Discriminating Protection (D-I).",
      },
      {
        id: "t54-q3",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2026",
        prompt: "Evaluate Assertion (A) and Reason (R) regarding colonial railways and industrial development:",
        assertion:
          "Colonial railways failed to trigger broad-based domestic capital-goods industrialization in 19th-century India despite Karl Marx's early expectation.",
        reason:
          "Railway freight tariffs favored port-to-hinterland raw-material exports and imported manufactures, while locomotives, steel rails, and engineering inputs were largely procured from Britain.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Unlike in Western Europe or the US, Indian railway construction imported its steel and rolling stock from Britain (leaking backward linkages) and structured block freight rates to serve imperial trade rather than domestic regional industrialization.",
      },
      {
        id: "t54-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Read the following two statements on colonial industrial & labour history:",
        statement1:
          "India's first modern cotton textile mill in Bombay (1854) was pioneered by Cowasjee Nanabhai Davar with indigenous capital, whereas the Bengal jute industry (1855) was largely controlled by European managing agencies.",
        statement2:
          "The Indian Trade Unions Act of 1926 denied legal registration and civil immunity to all labour unions in British India.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I accurately contrasts indigenous-led Bombay cotton textiles (Davar, 1854) with European-dominated Bengal jute (Acland, 1855). Statement II is incorrect: the **Trade Unions Act of 1926** for the first time **legalized** registered trade unions and granted limited civil/criminal immunity for legitimate union activity.",
      },
      {
        id: "t54-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Under the **Discriminating Protection** policy adopted on the recommendation of the 1921–22 Indian Fiscal Commission, which set of industries received key Tariff Board protection during the interwar period (1924–1939)?",
        options: [
          "Iron & Steel (TISCO), Cotton Textiles, Paper, Matches, and Sugar",
          "Software Services, Petrochemicals, Automobiles, and Semiconductors",
          "Shipbuilding, Aircraft Manufacturing, and Heavy Electrical Turbines",
          "Jute Export Processing Zones and Electronics Hardware",
        ],
        correctIndex: 0,
        explanation:
          "Protection began with Iron & Steel in **1924**, followed by Paper (1925), Matches (1928), Cotton Textiles (1927/30), and **Sugar (1932)**, driving rapid import substitution in those consumer and basic intermediate sectors.",
      },
    ],
  },
  {
    id: "imperial-context-drain-fiscal-policy",
    unitId: "indian-economy",
    order: 5,
    syllabusCode: "5.5",
    syllabusOrigin: "official",
    expectedMarks: 4.6,
    pyqCount: 8,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 4,
      "2024": 0,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 2,
    },
    title: "Economy & State in the Imperial Context",
    subtitle:
      "Dadabhai Naoroji's Drain of Wealth & Home Charges, Council Bills mechanism, Gold Exchange Standard & 1s 6d Rupee Ratio Controversy, Chamberlain/Hilton Young Commissions -> RBI 1935, Laissez-faire Fiscal & Tariff Policy.",
    estimatedMinutes: 22,
    isDeepChapter: true,
    tags: [
      "Drain of Wealth",
      "Home Charges",
      "Council Bills",
      "1s 6d Ratio",
      "Hilton Young Commission",
      "RBI 1935",
      "Garran Tribunal",
    ],
    sections: [],
    quiz: [
      {
        id: "t55-q1",
        questionType: "statement",
        yearTag: "PYQ Concept 2023",
        prompt: "Consider the following two statements on colonial fiscal remittances:",
        statement1:
          "A major share of the colonial government budget consisted of Home Charges, which represented obligations payable in pound sterling to Britain.",
        statement2:
          "Whenever the Indian Rupee depreciated against the pound sterling, the Rupee expenditure of the colonial government on Home Charges automatically decreased.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 2,
        explanation:
          "Home Charges were denominated in **pound sterling**. Consequently, Rupee depreciation **increased** the Rupee tax revenue needed to discharge the same sterling obligations (making Statement II false).",
      },
      {
        id: "t55-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "The **Garran Tribunal (1933)** was constituted during British rule primarily to:",
        options: [
          "Decide the apportionment of military/defence expenditure between the British Crown and the Government of India",
          "Recommend the establishment of the Reserve Bank of India",
          "Settle the 1s 4d versus 1s 6d Rupee exchange-rate ratio",
          "Fix railway freight block rates across Bombay and Calcutta",
        ],
        correctIndex: 0,
        explanation:
          "Tested directly in CUET PG 2023 Shift 2: the Garran Tribunal (1933) adjudicated how imperial defence and military costs were divided between Britain and colonial India.",
      },
      {
        id: "t55-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Which celebrated economist served as a member of the **Royal Commission on Indian Currency and Finance of 1913 (Chamberlain Commission)**?",
        options: [
          "John Maynard Keynes",
          "Alfred Marshall",
          "Lionel Robbins",
          "Arthur Cecil Pigou",
        ],
        correctIndex: 0,
        explanation:
          "J.M. Keynes served on the 1913 Chamberlain Commission alongside publishing *Indian Currency and Finance* (1913), endorsing the Gold Exchange Standard.",
      },
      {
        id: "t55-q4",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023/2026",
        prompt:
          "Match List-I (Colonial Fiscal/Monetary Concept) with List-II (Associated Feature / Institution):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Council Bills" },
            { key: "B", text: "Hilton Young Commission (1926)" },
            { key: "C", text: "Salt Tax" },
            { key: "D", text: "Imperial Bank of India (1921)" },
          ],
          rightItems: [
            { key: "I", text: "Amalgamation of the three Presidency Banks" },
            { key: "II", text: "Regressive colonial tax on an essential commodity" },
            { key: "III", text: "Recommended RBI creation & controversial 1s 6d Rupee ratio" },
            { key: "IV", text: "Sterling-purchased drafts in London cashed in Rupees to transfer Drain" },
          ],
        },
        options: [
          "A-IV, B-III, C-II, D-I",
          "A-III, B-IV, C-II, D-I",
          "A-IV, B-II, C-III, D-I",
          "A-I, B-III, C-II, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "Council Bills mechanized the unrequited sterling Drain (A-IV); Hilton Young Commission recommended RBI & 1s 6d ratio (B-III); Salt Tax was regressive (C-II); Imperial Bank merged the three Presidency Banks in 1921 (D-I).",
      },
      {
        id: "t55-q5",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2026",
        prompt: "Consider the following statements on the triangular imperial BoP system:",
        assertion:
          "During the high noon of the British Empire, India maintained a persistent merchandise export surplus with the rest of the world alongside recurring Home Charges remittances to London.",
        reason:
          "Britain used its current-account surplus with India (merchandise exports plus invisible Home Charges) to settle Britain's own current-account deficits with Europe and the United States.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Both Assertion and Reason accurately capture the multilateral imperial settlement architecture (S.B. Saul / Utsa Patnaik) tested in CUET PG 2023 Shift 2 & 2026 Shift 1: India's global merchandise surplus funded Britain's bilateral surplus with India and bridged Britain's global deficits.",
      },
    ],
  },
  {
    id: "reforms-1991-agriculture-industry",
    unitId: "indian-economy",
    order: 6,
    syllabusCode: "5.6",
    syllabusOrigin: "official",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 0,
    },
    title: "New Economic Policy (1991 Reforms & LPG)",
    subtitle:
      "Genesis of the 1991 BoP & Fiscal Crisis, IMF Stabilization vs World Bank Structural Adjustment, Two-step Rupee Devaluation, LERMS, Current Account Convertibility (1994) & LPG pillars.",
    estimatedMinutes: 18,
    isDeepChapter: true,
    tags: [
      "1991 Reforms",
      "LPG",
      "Twin Deficit",
      "Stabilization vs Structural Adjustment",
      "LERMS",
      "Narasimham",
      "Chelliah",
    ],
    sections: [],
    quiz: [
      {
        id: "t56-q1",
        questionType: "match-following",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Match List-I (1991 Reform Concept) with List-II (Accurate Economic Meaning):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "Liberalisation" },
            { key: "B", text: "Privatisation" },
            { key: "C", text: "Disinvestment" },
            { key: "D", text: "Globalisation" },
          ],
          rightItems: [
            { key: "I", text: "Selling minority government equity share in PSUs to private investors" },
            { key: "II", text: "Deregulation and removal of licensing and entry barriers" },
            { key: "III", text: "Transferring ownership and control of public enterprises to private hands" },
            { key: "IV", text: "Integrating domestic trade, capital flows, and FDI with the world economy" },
          ],
        },
        options: [
          "A-II, B-III, C-I, D-IV",
          "A-I, B-II, C-III, D-IV",
          "A-IV, B-III, C-I, D-II",
          "A-II, B-I, C-III, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "Tested directly in CUET PG 2026 Shift 1: Liberalisation removes entry/licensing controls (A-II); Privatisation transfers ownership/control (B-III); Disinvestment sells government equity stakes (C-I); Globalisation opens trade and FDI (D-IV).",
      },
      {
        id: "t56-q2",
        questionType: "statement",
        yearTag: "PYQ Concept 2022",
        prompt: "Read the two statements regarding the 1991 New Economic Policy reforms:",
        statement1:
          "Stabilization measures under the 1991 reforms were short-term, demand-side policies aimed at controlling inflation and restoring BoP equilibrium through fiscal compression and Rupee devaluation.",
        statement2:
          "The Narasimham Committee I (1991) recommended expanding the 40% priority-sector directed credit target alongside raising SLR and CRR above 50%.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 2,
        explanation:
          "Statement I correctly defines IMF-backed Stabilization measures. Statement II is false (a classic 2022 PYQ trap): Narasimham Committee I recommended **phasing down** directed credit (to 10% for weaker sections) and **lowering** SLR and CRR.",
      },
      {
        id: "t56-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Arrange India's post-1991 exchange-rate reforms in correct **chronological order** (earliest to latest): (I) Unified market-determined floating Rupee, (II) Acceptance of IMF Article VIII Current Account Convertibility, (III) Two-step devaluation of the Rupee, (IV) Introduction of LERMS (40:60 dual rate).",
        options: [
          "III, IV, I, II",
          "III, I, IV, II",
          "IV, III, I, II",
          "III, IV, II, I",
        ],
        correctIndex: 0,
        explanation:
          "Two-step Rupee devaluation occurred on July 1 & 3, **1991** (III) $\\to$ LERMS dual rate in March **1992** (IV) $\\to$ Unified float in March **1993** (I) $\\to$ Full Current Account Convertibility under IMF Article VIII in August **1994** (II).",
      },
      {
        id: "t56-q4",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate Assertion (A) and Reason (R) on the 1991 Balance of Payments crisis:",
        assertion:
          "By mid-1991, India's foreign exchange reserves fell to roughly USD 1.1 billion, covering barely two weeks of imports.",
        reason:
          "Persistent 1980s fiscal deficits spilled into Current Account Deficits ('twin deficits'), which combined with the 1990–91 Gulf War oil shock, Soviet trade disruption, and NRI deposit outflows.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Structural twin deficits in the 1980s made India fragile to external shocks; the Gulf War oil spike, collapse of Rupee-Rouble trade, and capital flight drained reserves to ~USD 1.1 billion, forcing emergency gold pledging and the 1991 NEP.",
      },
      {
        id: "t56-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024/2026",
        prompt:
          "Which committee recommended replacing the Monopolies and Restrictive Trade Practices (MRTP) Act 1969 with the modern **Competition Act 2002**?",
        options: [
          "S.V.S. Raghavan Committee (1999)",
          "Raja Chelliah Committee (1991)",
          "S.S. Tarapore Committee (1997)",
          "Bimal Jalan Committee",
        ],
        correctIndex: 0,
        explanation:
          "The S.V.S. Raghavan Committee (1999) recommended shifting from curbing absolute asset size (MRTP) to regulating anti-competitive behavior via the Competition Act 2002 (tested in CUET PG 2026 Shift 1 Q50).",
      },
    ],
  },
  {
    id: "indian-economy-planning-overview",
    unitId: "indian-economy",
    order: 7,
    syllabusCode: "5.7",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.1,
    pyqCount: 2,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 0,
    },
    title: "Economic Planning: Five-Year Plans, Planning Commission & NITI Aayog",
    subtitle:
      "Pre-1950 Plan blueprints (Visvesvaraya, Bombay Plan 1944, People's Plan, Gandhian, Sarvodaya), Complete 1st–12th Five-Year Plans table, Mahalanobis Model, Plan Holidays, Gadgil Formula, Rolling Plan & NITI Aayog (2015).",
    estimatedMinutes: 20,
    isDeepChapter: true,
    tags: [
      "Five-Year Plans",
      "Bombay Plan",
      "Mahalanobis Model",
      "Plan Holiday",
      "Rolling Plan",
      "Gadgil Formula",
      "NITI Aayog",
    ],
    sections: [],
    quiz: [
      {
        id: "t57-q1",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Match List-I (Pre-Independence Economic Plan) with List-II (Architect / Author):",
        matchList: {
          leftTitle: "List-I",
          rightTitle: "List-II",
          leftItems: [
            { key: "A", text: "*Planned Economy for India* (1934)" },
            { key: "B", text: "Bombay Plan (1944)" },
            { key: "C", text: "People's Plan (1945)" },
            { key: "D", text: "Sarvodaya Plan (1950)" },
          ],
          rightItems: [
            { key: "I", text: "M.N. Roy" },
            { key: "II", text: "Eight Leading Industrialists (Tata, Birla, Thakurdas, etc.)" },
            { key: "III", text: "Jayaprakash Narayan" },
            { key: "IV", text: "Sir M. Visvesvaraya" },
          ],
        },
        options: [
          "A-IV, B-II, C-I, D-III",
          "A-II, B-IV, C-I, D-III",
          "A-IV, B-I, C-II, D-III",
          "A-III, B-II, C-I, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "M. Visvesvaraya (1934, A-IV), Bombay Plan by 8 industrialists (1944, B-II), People's Plan by M.N. Roy (1945, C-I), and Sarvodaya Plan by Jayaprakash Narayan (1950, D-III). Shriman Narayan Agarwal authored the 1944 Gandhian Plan.",
      },
      {
        id: "t57-q2",
        questionType: "mcq",
        yearTag: "PYQ Concept 2026",
        prompt:
          "Which of the following Five-Year Plan periods is **INCORRECTLY** matched?",
        options: [
          "Fourth Five-Year Plan: 1972–1977",
          "First Five-Year Plan: 1951–1956",
          "Third Five-Year Plan: 1961–1966",
          "Eleventh Five-Year Plan: 2007–2012",
        ],
        correctIndex: 0,
        explanation:
          "Tested directly in CUET PG 2026 Shift 1 (Q66): following the 1966–69 Plan Holiday, the **Fourth Five-Year Plan ran during 1969–1974**, NOT 1972–1977.",
      },
      {
        id: "t57-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider Assertion (A) and Reason (R) on P.C. Mahalanobis's Second Five-Year Plan strategy:",
        assertion:
          "The Mahalanobis two-sector model (1956–61) allocated a higher share of investment ($\\lambda_k$) to the capital-goods sector rather than consumer-goods industries.",
        reason:
          "Because capital goods cannot be imported endlessly under export pessimism, raising the domestic capacity to produce machines raises the economy's long-run growth rate $(1 + \\lambda_k \\beta_k)^t$ over time.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Under export pessimism and binding foreign-exchange constraints, Mahalanobis proved mathematically that increasing $\\lambda_k$ (investment share in heavy/capital goods) elevates asymptotic output growth even though immediate consumption grows slower initially.",
      },
      {
        id: "t57-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the two statements comparing the Planning Commission and NITI Aayog:",
        statement1:
          "Unlike the Planning Commission (1950–2014), NITI Aayog (established January 1, 2015) has no authority to allocate central financial grants to states.",
        statement2:
          "In the Gadgil-Mukherjee Formula (1991) for Central Plan Assistance, the single highest weight (60%) was assigned to Population.",
        options: [
          "Both Statement I and Statement II are correct",
          "Both Statement I and Statement II are incorrect",
          "Statement I is correct, but Statement II is incorrect",
          "Statement I is incorrect, but Statement II is correct",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are exact: NITI Aayog serves strictly as a policy think-tank fostering cooperative/competitive federalism without fund-allocation powers, and both the original Gadgil Formula (1969) and Gadgil-Mukherjee Formula (1991) assigned $60\\%$ weight to Population.",
      },
      {
        id: "t57-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2024",
        prompt:
          "Which Five-Year Plan introduced the **Rao-Manmohan indicative planning model**, coinciding with the operationalization of the 1991 LPG reforms?",
        options: [
          "Eighth Five-Year Plan (1992–1997)",
          "Seventh Five-Year Plan (1985–1990)",
          "Sixth Five-Year Plan (1980–1985)",
          "Ninth Five-Year Plan (1997–2002)",
        ],
        correctIndex: 0,
        explanation:
          "After the two Annual Plans of 1990–92, the **Eighth Five-Year Plan (1992–97)** shifted from directive Soviet-style physical planning to **indicative planning** under the Rao-Manmohan framework, achieving $6.8\\%$ growth against a $5.6\\%$ target.",
      },
    ],
  },
];
