import type { Topic } from "@/types/syllabus";

export const INDIAN_ECONOMY_PART2: Topic[] = [
  {
    id: "industrial-policy-mrtp-competition-ibc",
    unitId: "indian-economy",
    order: 8,
    syllabusCode: "5.8",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 1,
      "2026-s2": 1,
    },
    title: "Industrial Policy, Public Sector, Competition Act & IBC",
    subtitle:
      "IPR 1948 & 1956 (Schedules A, B, C), Hazari/Dutt Committees -> MRTP Act (1969), New Industrial Policy 1991 & Disinvestment (Maharatna/Navratna), Raghavan Committee -> Competition Act (2002), and Insolvency and Bankruptcy Code (IBC 2016).",
    estimatedMinutes: 22,
    isDeepChapter: true,
    tags: [
      "IPR 1956",
      "MRTP Act 1969",
      "New Industrial Policy 1991",
      "Competition Act 2002",
      "Maharatna",
      "MSME 2020",
      "IBC 2016",
    ],
    sections: [],
    quiz: [
      {
        id: "t58-q1",
        questionType: "match-following",
        yearTag: "PYQ Concept 2022",
        prompt: "Match List-I (Industrial / Corporate Regulatory Milestone) with List-II (Year):",
        matchList: {
          leftTitle: "List-I (Milestone)",
          rightTitle: "List-II (Year)",
          leftItems: [
            { key: "A", text: "Monopolies Inquiry Commission (Dasgupta) Report" },
            { key: "B", text: "MRTP Act came into force" },
            { key: "C", text: "Competition Act enacted" },
            { key: "D", text: "Insolvency and Bankruptcy Code (IBC) enacted" },
          ],
          rightItems: [
            { key: "I", text: "2016" },
            { key: "II", text: "1965" },
            { key: "III", text: "1970" },
            { key: "IV", text: "2002" },
          ],
        },
        options: [
          "A-II, B-III, C-IV, D-I",
          "A-I, B-II, C-III, D-IV",
          "A-II, B-IV, C-III, D-I",
          "A-III, B-II, C-IV, D-I",
        ],
        correctIndex: 0,
        explanation:
          "Monopolies Inquiry Commission submitted its report in **1965** (A-II); MRTP Act (passed 1969) became effective in June **1970** (B-III); Competition Act was enacted in **2002** (C-IV); and IBC was enacted in **2016** (D-I).",
      },
      {
        id: "t58-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Given below are two statements, one labelled as Assertion (A) and the other as Reason (R):",
        assertion:
          "The Competition Act, 2002 marked a fundamental paradigm shift away from the MRTP Act, 1969 in regulating Indian markets.",
        reason:
          "Unlike the MRTP Act which restricted corporate expansion based on asset-size thresholds, the Competition Act does not penalize dominance per se and prohibits only the abuse of dominant position and anti-competitive agreements.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "On the recommendation of the **S.V.S. Raghavan Committee (1999)**, India replaced size-based MRTP controls (₹20 cr / ₹100 cr asset threshold) with conduct-based regulation under the Competition Act, 2002 (CCI): dominance itself is permitted, while *abuse* of dominance is penalized.",
      },
      {
        id: "t58-q3",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding the Industrial Policy Resolution (IPR) 1956:",
        statement1:
          "IPR 1956 is known as the 'Economic Constitution of India' and reserved 17 strategic industries exclusively for the State under Schedule A.",
        statement2:
          "Under Schedule B of IPR 1956, 12 industries were left exclusively to private-sector ownership without any public-sector participation.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is true: IPR 1956 placed 17 industries in **Schedule A** (exclusive State domain). Statement II is false: **Schedule B** contained 12 industries to be *progressively state-owned* where private firms could only supplement the State; **Schedule C** was left to the private sector.",
      },
      {
        id: "t58-q4",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Under the 2020 Composite MSME classification norms in India, a firm with ₹8 crore investment in plant and machinery and ₹60 crore annual turnover is classified as:",
        options: [
          "Small Enterprise",
          "Medium Enterprise",
          "Micro Enterprise",
          "Large Enterprise (above MSME limit)",
        ],
        correctIndex: 1,
        explanation:
          "Under the 2020 composite 'AND' criteria, **Small** requires Investment $\\le ₹10$ cr **AND** Turnover $\\le ₹50$ cr. Because turnover is ₹60 crore ($> ₹50$ cr) while within Medium caps ($\\le ₹50$ cr investment and $\\le ₹250$ cr turnover), it is classified as a **Medium Enterprise**.",
      },
      {
        id: "t58-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Under the Insolvency and Bankruptcy Code (IBC), 2016, which adjudicating authority handles corporate insolvency resolution (CIRP), and what is the outer statutory completion limit introduced by the 2019 amendment?",
        options: [
          "NCLT; 330 days (including litigation delays)",
          "DRT; 180 days strictly with no extensions",
          "BIFR; 270 days",
          "CCI; 365 days",
        ],
        correctIndex: 0,
        explanation:
          "Corporate/LLP insolvency under IBC is adjudicated by **NCLT** (DRT handles individuals/partnerships). Originally 180+90 ($270$) days, the **2019 IBC Amendment** fixed an overall mandatory limit of **330 days** including legal delays.",
      },
    ],
  },
  {
    id: "agriculture-since-independence-green-revolution-msp",
    unitId: "indian-economy",
    order: 9,
    syllabusCode: "5.9",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 2.3,
    pyqCount: 4,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 1,
    },
    title: "Agriculture Since Independence: Green Revolution, MSP, FCI & PDS",
    subtitle:
      "Pre-1965 PL-480 dependence & IADP, Green Revolution Phases I & II (Swaminathan, Borlaug), CACP Cost Concepts (A2, A2+FL, C2) & CCEA approval for 22 MSP crops + Sugarcane FRP, FCI (1965), PDS -> TPDS -> NFSA (2013) & e-NAM.",
    estimatedMinutes: 22,
    isDeepChapter: true,
    tags: [
      "Green Revolution",
      "MSP",
      "CACP",
      "CCEA",
      "FCI 1965",
      "PDS",
      "NFSA 2013",
      "e-NAM",
    ],
    sections: [],
    quiz: [
      {
        id: "t59-q1",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Which CACP cost formula includes actual paid-out expenses, imputed value of family labour, AND imputed rental value of owned land and interest on owned fixed capital?",
        options: ["Cost $A_1$", "Cost $A_2$", "Cost $A_2 + FL$", "Cost $C_2$"],
        correctIndex: 3,
        explanation:
          "Cost **$C_2$** is CACP's comprehensive cost measure: $C_2 = (A_2 + FL) + \\text{imputed rent on owned land} + \\text{imputed interest on owned fixed capital}$. The Union Budget sets MSP at $1.5 \\times (A_2 + FL)$, whereas the Swaminathan Commission recommended $1.5 \\times C_2$.",
      },
      {
        id: "t59-q2",
        questionType: "statement",
        yearTag: "PYQ Concept 2024",
        prompt: "Consider the following statements regarding Minimum Support Price (MSP) in India:",
        statement1:
          "The Commission for Agricultural Costs and Prices (CACP) recommends MSP for 22 mandated crops, while sugarcane is covered by Fair and Remunerative Price (FRP).",
        statement2:
          "The final decision and approval on MSP levels in India is taken directly by the CACP without requiring Cabinet clearance.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is true (14 Kharif + 6 Rabi + 2 Commercial = 22 crops under MSP, plus FRP for sugarcane). Statement II is false: CACP is an advisory body, and final approval is granted by the **Cabinet Committee on Economic Affairs (CCEA)**.",
      },
      {
        id: "t59-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Food Security / Agricultural Reform Milestone) with List-II (Year):",
        matchList: {
          leftTitle: "List-I (Programme / Act)",
          rightTitle: "List-II (Year)",
          leftItems: [
            { key: "A", text: "Establishment of Food Corporation of India (FCI)" },
            { key: "B", text: "Targeted Public Distribution System (TPDS)" },
            { key: "C", text: "National Food Security Act (NFSA)" },
            { key: "D", text: "Launch of e-NAM electronic mandi platform" },
          ],
          rightItems: [
            { key: "I", text: "2013" },
            { key: "II", text: "1965" },
            { key: "III", text: "2016" },
            { key: "IV", text: "1997" },
          ],
        },
        options: [
          "A-II, B-IV, C-I, D-III",
          "A-II, B-I, C-IV, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-I, B-IV, C-II, D-III",
        ],
        correctIndex: 0,
        explanation:
          "FCI was established in **1965** (A-II); TPDS replaced RPDS in June **1997** (B-IV); NFSA became law in **2013** (C-I); and e-NAM launched on April 14, **2016** (D-III).",
      },
      {
        id: "t59-q4",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Under the National Food Security Act (NFSA), 2013, what percentage of the rural and urban population is legally entitled to subsidized foodgrains?",
        options: [
          "Up to $75\\%$ of rural and $50\\%$ of urban population",
          "Up to $50\\%$ of rural and $75\\%$ of urban population",
          "Up to $60\\%$ of rural and $40\\%$ of urban population",
          "Universal coverage ($100\\%$ rural and $50\\%$ urban)",
        ],
        correctIndex: 0,
        explanation:
          "NFSA 2013 covers up to **$75\\%$ of the rural** population and **$50\\%$ of the urban** population (approx. $67\\%$ overall), providing 5 kg/person/month to Priority Households and 35 kg/family/month to Antyodaya households.",
      },
      {
        id: "t59-q5",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2022",
        prompt: "Read Assertion (A) and Reason (R) carefully:",
        assertion:
          "The Shanta Kumar Committee (2015) recommended restructuring the Food Corporation of India (FCI) and scaling down its procurement role in surplus states like Punjab and Haryana.",
        reason:
          "Open-ended procurement by FCI had created excessive buffer-stock carrying costs and regional distortion while deficit eastern states lagged in decentralized MSP procurement infrastructure.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are true and (R) directly explains (A): the Shanta Kumar Committee proposed handing over procurement in experienced surplus states to state agencies so FCI could focus on eastern/deficit states and modernized storage.",
      },
    ],
  },
  {
    id: "land-reforms-farm-size-credit-kcc",
    unitId: "indian-economy",
    order: 10,
    syllabusCode: "5.10",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 2.3,
    pyqCount: 4,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 2,
    },
    title: "Land Reforms, Farm Size Debate & Agricultural Credit",
    subtitle:
      "4 Pillars of Land Reforms (Intermediary abolition, Tenancy regulation, Ceiling on holdings, Consolidation), Agricultural Census Operational Holding Sizes (Marginal <1 ha), Inverse Size-Productivity Debate (Amartya Sen/Mazumdar/Khusro), and KCC (1998), SHG-Bank Linkage & Priority Sector Lending.",
    estimatedMinutes: 20,
    isDeepChapter: true,
    tags: [
      "Land Reforms",
      "Operation Barga",
      "Operational Holdings",
      "Inverse Size-Productivity",
      "KCC 1998",
      "NABARD",
      "Priority Sector Lending",
    ],
    sections: [],
    quiz: [
      {
        id: "t510-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "According to India's Agriculture Census operational holding classification, 'Medium' farmers are those cultivating landholdings in the size range of:",
        options: [
          "1.0 to 2.0 hectares",
          "2.0 to 4.0 hectares",
          "4.0 to 10.0 hectares",
          "10.0 hectares and above",
        ],
        correctIndex: 2,
        explanation:
          "The five Agriculture Census size classes are: Marginal ($<1$ ha), Small ($1\\text{–}2$ ha), Semi-medium ($2\\text{–}4$ ha), **Medium ($4\\text{–}10$ ha)**, and Large ($>10$ ha).",
      },
      {
        id: "t510-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider Assertion (A) and Reason (R) regarding the Indian farm size–productivity debate:",
        assertion:
          "In Amartya Sen's (1962) dual-economy explanation of traditional Indian agriculture, small farms achieve higher output per hectare than large capitalist farms.",
        reason:
          "Small farms rely on unpaid family labour whose implicit opportunity cost is below the market wage, leading them to apply more labour per hectare.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Sen (1962) and Mazumdar (1965) showed that because small farms equate $MP_L$ to a low family shadow wage ($w_{\\text{shadow}} < w_{\\text{market}}$), they use labour more intensively per acre, raising land productivity ($Q/\\text{ha}$).",
      },
      {
        id: "t510-q3",
        questionType: "match-following",
        yearTag: "PYQ Concept 2022 & 2026",
        prompt: "Match List-I (Rural Credit Milestone) with List-II (Committee / Year):",
        matchList: {
          leftTitle: "List-I (Institution / Scheme)",
          rightTitle: "List-II (Committee / Origin)",
          leftItems: [
            { key: "A", text: "All-India Rural Credit Survey (1954)" },
            { key: "B", text: "Regional Rural Banks (RRBs, 1975)" },
            { key: "C", text: "NABARD (July 12, 1982)" },
            { key: "D", text: "Kisan Credit Card (KCC, 1998)" },
          ],
          rightItems: [
            { key: "I", text: "B. Sivaraman Committee (CRAFICARD)" },
            { key: "II", text: "R.V. Gupta Committee" },
            { key: "III", text: "A.D. Gorwala Committee" },
            { key: "IV", text: "M. Narasimham Working Group" },
          ],
        },
        options: [
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-I, B-IV, C-III, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Gorwala Committee (1954) authored the Rural Credit Survey (A-III); Narasimham Working Group proposed RRBs in 1975 (B-IV); B. Sivaraman / CRAFICARD created NABARD in 1982 (C-I); R.V. Gupta Committee designed KCC in 1998 (D-II).",
      },
      {
        id: "t510-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements on Indian land reforms and agricultural credit:",
        statement1:
          "Operation Barga (1978) in West Bengal succeeded in registering sharecroppers and providing security of tenure, unlike tenancy reforms in most other Indian states.",
        statement2:
          "In Regional Rural Banks (RRBs), the equity ownership ratio between the Central Government, Sponsor Bank, and State Government is 50 : 35 : 15.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are accurate: Operation Barga legally registered *bargadars* in West Bengal, and RRB equity is held $50\\%$ by Central Govt, $35\\%$ by the Sponsor Bank, and $15\\%$ by the State Govt.",
      },
      {
        id: "t510-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Under RBI's Priority Sector Lending (PSL) norms for domestic scheduled commercial banks, what are the overall PSL target and the Agriculture target (as % of ANBC)?",
        options: [
          "Overall $40\\%$; Agriculture $18\\%$",
          "Overall $50\\%$; Agriculture $25\\%$",
          "Overall $40\\%$; Agriculture $10\\%$",
          "Overall $75\\%$; Agriculture $18\\%$",
        ],
        correctIndex: 0,
        explanation:
          "Domestic scheduled commercial banks must allocate **$40\\%$** of Adjusted Net Bank Credit (ANBC) to Priority Sectors, of which **$18\\%$** is earmarked for Agriculture (including $10\\%$ for Small & Marginal Farmers). Note $75\\%$ applies to RRBs and SFBs.",
      },
    ],
  },
  {
    id: "poverty-rural-development-mgnrega",
    unitId: "indian-economy",
    order: 11,
    syllabusCode: "5.11",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 3,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Poverty Estimation, Rural Development & MGNREGA",
    subtitle:
      "Pre-1970 Jail Cost of Living (Naoroji) & Dandekar-Rath, Official Poverty Line Committees (Alagh 1979, Lakdawala 1993, Tendulkar 2009, Rangarajan 2014), Recall Periods (URP/MRP/MMRP), NITI Aayog National MPI, and Employment Programmes (NREP/RLEGP/JRY -> MGNREGA 2005).",
    estimatedMinutes: 22,
    isDeepChapter: true,
    tags: [
      "Poverty Committees",
      "Alagh 1979",
      "Lakdawala 1993",
      "Tendulkar 2009",
      "Rangarajan 2014",
      "FGT Index",
      "National MPI",
      "MGNREGA 2005",
    ],
    sections: [],
    quiz: [
      {
        id: "t511-q1",
        questionType: "match-following",
        yearTag: "PYQ Concept 2022 & 2024",
        prompt: "Match List-I (Indian Poverty Estimation Work / Committee) with List-II (Signature Methodology):",
        matchList: {
          leftTitle: "List-I (Committee / Thinker)",
          rightTitle: "List-II (Methodology)",
          leftItems: [
            { key: "A", text: "Dadabhai Naoroji" },
            { key: "B", text: "Y.K. Alagh Task Force (1979)" },
            { key: "C", text: "D.T. Lakdawala Expert Group (1993)" },
            { key: "D", text: "C. Rangarajan Committee (2014)" },
          ],
          rightItems: [
            { key: "I", text: "State-specific poverty lines updated via CPI-AL and CPI-IW" },
            { key: "II", text: "Separate rural/urban baskets using Modified Mixed Recall Period (MMRP)" },
            { key: "III", text: "Jail Cost of Living method in pre-independence India" },
            { key: "IV", text: "Official 2400 kcal rural / 2100 kcal urban nutritional norm" },
          ],
        },
        options: [
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-I, B-IV, C-II, D-III",
        ],
        correctIndex: 0,
        explanation:
          "Naoroji used the **Jail Cost of Living** (A-III); Alagh introduced the **2400/2100 kcal** norm (B-IV); Lakdawala created **state-specific CPI-AL/IW** lines (C-I); and Rangarajan used **separate baskets + MMRP** (D-II).",
      },
      {
        id: "t511-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Read Assertion (A) and Reason (R) carefully:",
        assertion:
          "Among the Foster–Greer–Thorbecke (FGT) poverty measures, the Headcount Ratio ($P_0$) fails the Transfer Axiom, whereas the Squared Poverty Gap ($P_2$) satisfies both the Monotonicity and Transfer Axioms.",
        reason:
          "Under the Headcount Ratio, an income transfer from a very poor person below the poverty line to a slightly less poor person (who remains below the line) leaves the number of poor unchanged, whereas squaring the normalized poverty shortfall weights the poorest households more heavily.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Both (A) and (R) are true, and (R) explains why $FGT_2$ ($\alpha = 2$) is distribution-sensitive while $H$ ($\alpha = 0$) and $PG$ ($\alpha = 1$) violate the Dalton–Pigou transfer axiom.",
      },
      {
        id: "t511-q3",
        questionType: "match-following",
        yearTag: "PYQ Concept 2022",
        prompt: "Match List-I (Rural Welfare / Employment Programme) with List-II (Launch Year):",
        matchList: {
          leftTitle: "List-I (Programme)",
          rightTitle: "List-II (Launch Year)",
          leftItems: [
            { key: "A", text: "National Rural Employment Programme (NREP)" },
            { key: "B", text: "Rural Landless Employment Guarantee Programme (RLEGP)" },
            { key: "C", text: "Jawahar Rozgar Yojana (JRY)" },
            { key: "D", text: "MGNREGA launch (operational rollout)" },
          ],
          rightItems: [
            { key: "I", text: "1983" },
            { key: "II", text: "1989" },
            { key: "III", text: "2006" },
            { key: "IV", text: "1980" },
          ],
        },
        options: [
          "A-IV, B-I, C-II, D-III",
          "A-I, B-IV, C-II, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-II, B-I, C-IV, D-III",
        ],
        correctIndex: 0,
        explanation:
          "NREP launched in October **1980** (A-IV); RLEGP in August **1983** (B-I); JRY merged NREP and RLEGP in April **1989** (C-II); MGNREGA (Act 2005) launched on February 2, **2006** (D-III).",
      },
      {
        id: "t511-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Evaluate the two statements regarding the Tendulkar Committee (2009) and NITI Aayog National MPI:",
        statement1:
          "The Tendulkar Committee shifted from the Uniform Recall Period (URP) to the Mixed Recall Period (MRP) and estimated India's 2011–12 poverty headcount ratio at 21.9%.",
        statement2:
          "NITI Aayog's National Multidimensional Poverty Index (MPI) applies the Alkire–Foster methodology across 3 dimensions and 12 indicators.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are accurate: Tendulkar used MRP + uniform urban PLB yielding $21.9\\%$ poverty for 2011–12; NITI Aayog's National MPI tracks 3 dimensions (Health, Education, Standard of Living) via 12 indicators (10 global MPI + maternal health and bank account).",
      },
      {
        id: "t511-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Which of the following is NOT a statutory provision under the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA, 2005)?",
        options: [
          "At least one-third ($33\\%$) of beneficiaries must be women",
          "Unemployment allowance is payable if work is not provided within 15 days of application",
          "At least $50\\%$ of works may be subcontracted to private road contractors for speed",
          "Minimum $60:40$ wage-to-material ratio and mandatory social audit by Gram Sabha",
        ],
        correctIndex: 2,
        explanation:
          "Private **contractors and labour-displacing machinery are strictly banned** under MGNREGA. All other three provisions—$1/3$ women reservation, 15-day unemployment allowance, and 60:40 wage-material ratio + Gram Sabha social audit—are statutory pillars.",
      },
    ],
  },
  {
    id: "population-demographics-dividend",
    unitId: "indian-economy",
    order: 12,
    syllabusCode: "5.12",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 0,
      "2024": 1,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Population Theory, Demographics & Demographic Dividend",
    subtitle:
      "Malthusian Population Trap, Theory of Demographic Transition (Thompson/Notestein 4-5 Stages), India's Four Demographic Phases (1921 & 1951 Divides), Dependency Ratio, NFHS-5 TFR ($2.0 < 2.1$) & Demographic Dividend.",
    estimatedMinutes: 19,
    isDeepChapter: true,
    tags: [
      "Malthus",
      "Demographic Transition",
      "1921 Great Divide",
      "Census 2011",
      "NFHS-5 TFR",
      "Dependency Ratio",
      "Demographic Dividend",
    ],
    sections: [],
    quiz: [
      {
        id: "t512-q1",
        questionType: "match-following",
        yearTag: "PYQ Concept 2024",
        prompt: "Match List-I (Population Characteristic) with List-II (Demographic Transition Stage):",
        matchList: {
          leftTitle: "List-I (Birth & Death Rates)",
          rightTitle: "List-II (Transition Stage)",
          leftItems: [
            { key: "A", text: "High Birth Rate and High Death Rate" },
            { key: "B", text: "Low Birth Rate and High Death Rate" },
            { key: "C", text: "High Birth Rate and Low Death Rate" },
            { key: "D", text: "Low Birth Rate and Low Death Rate" },
          ],
          rightItems: [
            { key: "I", text: "Stage I (High Stationary)" },
            { key: "II", text: "Stage II (Early Expanding / Explosion)" },
            { key: "III", text: "Stage III/IV (Low Stationary)" },
            { key: "IV", text: "Not a part of the Classical Transition Model" },
          ],
        },
        options: [
          "A-I, B-IV, C-II, D-III",
          "A-I, B-II, C-III, D-IV",
          "A-II, B-IV, C-I, D-III",
          "A-III, B-I, C-II, D-IV",
        ],
        correctIndex: 0,
        explanation:
          "Because mortality drops before fertility in the Demographic Transition Model, 'Low Birth Rate + High Death Rate' does not occur in the classical stages (B-IV). Stage I = High BR/High DR (A-I); Stage II = High BR/Low DR (C-II); Stage III/IV = Low BR/Low DR (D-III).",
      },
      {
        id: "t512-q2",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding India's Census demographic history:",
        statement1:
          "1921 is termed the 'Year of Great Divide' because the 1911–21 decade recorded an absolute decline (-0.31%) in India's population, after which population grew continuously.",
        statement2:
          "According to Census 2011, India's Child Sex Ratio (0–6 years) improved from 927 in 2001 to 943 in 2011.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is true (1911–21 saw $-0.31\\%$ decline due to the 1918 flu pandemic and famines). Statement II is false: **943** was the *overall* Sex Ratio in 2011 (up from 933), whereas the **Child Sex Ratio (0–6)** *declined* from 927 to **919**!",
      },
      {
        id: "t512-q3",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Per NFHS-5 (2019–21), India's Total Fertility Rate (TFR) stood at ______, compared to the standard replacement-level TFR of ______:",
        options: [
          "2.0 ; 2.1",
          "2.2 ; 2.1",
          "1.8 ; 2.5",
          "2.4 ; 2.0",
        ],
        correctIndex: 0,
        explanation:
          "NFHS-5 recorded India's TFR at **$2.0$** ($2.1$ rural, $1.6$ urban), falling below the replacement-level threshold of **$2.1$** for the first time.",
      },
      {
        id: "t512-q4",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Which formula defines the Total Demographic Dependency Ratio, and which Indian state among the following exhibited the highest dependency ratio in 2023–24?",
        options: [
          "$\\frac{\\text{Pop}_{0\\text{–}14} + \\text{Pop}_{65+}}{\\text{Pop}_{15\\text{–}64}} \\times 100$; Bihar",
          "$\\frac{\\text{Pop}_{15\\text{–}64}}{\\text{Pop}_{0\\text{–}14} + \\text{Pop}_{65+}} \\times 100$; Kerala",
          "$\\frac{\\text{Pop}_{65+}}{\\text{Total Pop}} \\times 100$; Andhra Pradesh",
          "$\\frac{\\text{Pop}_{0\\text{–}14}}{\\text{Total Pop}} \\times 100$; Uttar Pradesh",
        ],
        correctIndex: 0,
        explanation:
          "The Total Dependency Ratio divides dependents ($0\\text{–}14$ plus $65+$) by the working-age cohort ($15\\text{–}64$). Among major states, **Bihar** ($66.3$ in 2023–24, PYQ 2025) has the highest dependency ratio due to high youth share.",
      },
      {
        id: "t512-q5",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2022",
        prompt: "Given below are Assertion (A) and Reason (R) on India's demographic dividend:",
        assertion:
          "India possesses a large potential demographic dividend during the first half of the twenty-first century.",
        reason:
          "A declining overall population growth rate guarantees faster economic growth even without skill formation or employment generation.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 2,
        explanation:
          "(A) is true (India has a rising working-age share ~$2018\\text{–}2055$). (R) is false: demographic dividend stems from age-structure transition *combined* with human capital, skilling, and jobs—without them, a youth bulge becomes a demographic burden.",
      },
    ],
  },
  {
    id: "government-schemes-upi-pli-gst",
    unitId: "indian-economy",
    order: 13,
    syllabusCode: "5.13",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 1.7,
    pyqCount: 3,
    yearWiseCounts: {
      "2022": 0,
      "2023-s1": 1,
      "2023-s2": 2,
      "2024": 0,
      "2025": 0,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Flagship Schemes, Digital Infrastructure & Recent Reforms",
    subtitle:
      "JAM Trinity (PMJDY, Aadhaar, Mobile), UPI & Digital Public Infrastructure (NPCI 2008/UPI 2016), Ayushman Bharat PM-JAY, Production-Linked Incentive (PLI) across 14 sectors, Demonetisation (2016) & GST Council (Article 279A).",
    estimatedMinutes: 20,
    isDeepChapter: true,
    tags: [
      "JAM Trinity",
      "PMJDY",
      "NPCI",
      "UPI 2016",
      "Ayushman Bharat",
      "PLI Scheme",
      "Demonetisation",
      "GST Council",
    ],
    sections: [],
    quiz: [
      {
        id: "t513-q1",
        questionType: "match-following",
        yearTag: "PYQ Concept 2023",
        prompt: "Match List-I (Recent Reform / Digital Infrastructure) with List-II (Primary Objective):",
        matchList: {
          leftTitle: "List-I (Reform / Scheme)",
          rightTitle: "List-II (Objective / Role)",
          leftItems: [
            { key: "A", text: "Production-Linked Incentive (PLI)" },
            { key: "B", text: "Unified Payments Interface (UPI)" },
            { key: "C", text: "Ayushman Bharat (PM-JAY)" },
            { key: "D", text: "PM Gati Shakti Master Plan" },
          ],
          rightItems: [
            { key: "I", text: "₹5 lakh annual health cover for vulnerable households" },
            { key: "II", text: "Multi-modal GIS integration across 16 infrastructure ministries" },
            { key: "III", text: "Incremental sales incentives across 14 manufacturing sectors" },
            { key: "IV", text: "NPCI's instant interoperable digital retail payment rail" },
          ],
        },
        options: [
          "A-III, B-IV, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-II, B-IV, C-I, D-III",
        ],
        correctIndex: 0,
        explanation:
          "PLI incentivizes domestic manufacturing across 14 sectors (A-III); UPI is NPCI's digital payment rail (B-IV); PM-JAY provides ₹5 lakh hospitalization cover (C-I); and PM Gati Shakti integrates 16 ministries for multi-modal logistics (D-II).",
      },
      {
        id: "t513-q2",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Read Assertion (A) and Reason (R) regarding India's Goods and Services Tax (GST) framework:",
        assertion:
          "Under Article 279A of the Indian Constitution, neither the Union Government alone nor all State Governments collectively can pass a decision in the GST Council unilaterally.",
        reason:
          "The Central Government holds one-third (33.33%) voting weight and States collectively hold two-thirds (66.67%) weight, while Council decisions require a three-fourths (75%) weighted majority.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Since $1/3 < 3/4$ and $2/3 < 3/4$, the $75\\%$ weighted majority threshold mathematically enforces cooperative fiscal federalism between Centre and States.",
      },
      {
        id: "t513-q3",
        questionType: "mcq",
        yearTag: "PYQ Concept 2023",
        prompt:
          "Which chronological sequence from earliest to latest is strictly correct for India's digital and tax milestones?",
        options: [
          "PMJDY $\\to$ Digital India $\\to$ UPI Launch $\\to$ Demonetisation $\\to$ GST Rollout",
          "Digital India $\\to$ PMJDY $\\to$ Demonetisation $\\to$ UPI Launch $\\to$ GST Rollout",
          "PMJDY $\\to$ UPI Launch $\\to$ Digital India $\\to$ GST Rollout $\\to$ Demonetisation",
          "PMJDY $\\to$ Digital India $\\to$ Demonetisation $\\to$ UPI Launch $\\to$ GST Rollout",
        ],
        correctIndex: 0,
        explanation:
          "Exact chronology: **PMJDY** (Aug 28, 2014) $\\to$ **Digital India** (July 1, 2015) $\\to$ **UPI Launch** (April 2016) $\\to$ **Demonetisation** (Nov 8, 2016) $\\to$ **GST Rollout** (July 1, 2017).",
      },
      {
        id: "t513-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding Demonetisation (2016) and GST (2017):",
        statement1:
          "GST is a destination-based consumption tax designed to eliminate the cascading effect of indirect taxes through Input Tax Credit.",
        statement2:
          "Petroleum products such as petrol and diesel, as well as alcohol for human consumption, were brought fully under the 18% GST slab from July 1, 2017.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is true (GST accrues to the consuming/destination state via IGST/SGST and eliminates tax-on-tax). Statement II is false: alcohol for human consumption is constitutionally excluded, and five petroleum products (crude, diesel, petrol, ATF, natural gas) remain outside GST.",
      },
      {
        id: "t513-q5",
        questionType: "mcq",
        yearTag: "NTA CUET PG Pattern",
        prompt:
          "Which institution promoted by the RBI and IBA operates UPI, RuPay, IMPS, and AePS as India's umbrella retail payment utility?",
        options: [
          "National Payments Corporation of India (NPCI, est. 2008)",
          "Securities and Exchange Board of India (SEBI, est. 1988)",
          "Small Farmers' Agribusiness Consortium (SFAC, est. 1994)",
          "Deposit Insurance and Credit Guarantee Corporation (DICGC, est. 1978)",
        ],
        correctIndex: 0,
        explanation:
          "**NPCI** (incorporated in **2008** under Section 8/25 of Companies Act with RBI and IBA support under Payment and Settlement Systems Act, 2007) runs UPI, RuPay, IMPS, AePS, and FASTag.",
      },
    ],
  },
  {
    id: "financial-regulatory-institutions-committees",
    unitId: "indian-economy",
    order: 14,
    syllabusCode: "5.14",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 3.4,
    pyqCount: 6,
    highWeightage: true,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 2,
      "2023-s2": 2,
      "2024": 0,
      "2025": 1,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Financial Institutions, Regulators & Reform Committees",
    subtitle:
      "Establishment years, mandates & parent acts of RBI, SEBI, NABARD, IDBI, IFCI, ICICI, SIDBI, EXIM Bank, NHB, IRDAI, PFRDA + Chronological Master Matrix of Indian Reform Committees (Narasimham, Raghavan, Chelliah, Tarapore, Urjit Patel).",
    estimatedMinutes: 24,
    isDeepChapter: true,
    tags: [
      "RBI",
      "SEBI",
      "NABARD",
      "IFCI",
      "IDBI",
      "SIDBI",
      "EXIM Bank",
      "IRDAI",
      "PFRDA",
      "Reform Committees",
      "Basel III",
      "PCA",
    ],
    sections: [],
    quiz: [
      {
        id: "t514-q1",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025 & 2026",
        prompt:
          "Arrange the following Indian Development Finance Institutions in strictly chronological order from oldest to newest:",
        options: [
          "IFCI $\\to$ ICICI $\\to$ IDBI $\\to$ EXIM Bank $\\to$ NABARD $\\to$ SIDBI",
          "IDBI $\\to$ IFCI $\\to$ ICICI $\\to$ NABARD $\\to$ EXIM Bank $\\to$ SIDBI",
          "IFCI $\\to$ IDBI $\\to$ ICICI $\\to$ NABARD $\\to$ EXIM Bank $\\to$ NHB",
          "ICICI $\\to$ IFCI $\\to$ IDBI $\\to$ EXIM Bank $\\to$ SIDBI $\\to$ NABARD",
        ],
        correctIndex: 0,
        explanation:
          "Exact founding dates: **IFCI** (July 1948) $\\to$ **ICICI** (1955) $\\to$ **IDBI** (July 1964) $\\to$ **EXIM Bank** (Jan 1982) $\\to$ **NABARD** (July 1982) $\\to$ **SIDBI** (April 1990).",
      },
      {
        id: "t514-q2",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Indian Financial Regulator) with List-II (Parent Statute / Landmark Feature):",
        matchList: {
          leftTitle: "List-I (Regulator)",
          rightTitle: "List-II (Act / Year / Origin)",
          leftItems: [
            { key: "A", text: "SEBI" },
            { key: "B", text: "IRDAI" },
            { key: "C", text: "PFRDA" },
            { key: "D", text: "RBI" },
          ],
          rightItems: [
            { key: "I", text: "Recommended by Malhotra Committee (1993–94); HQ Hyderabad" },
            { key: "II", text: "Established 1935 under 1934 Act; Nationalized Jan 1, 1949" },
            { key: "III", text: "Non-statutory 1988; granted statutory status via 1992 Act" },
            { key: "IV", text: "Interim regulator 2003; statutory status via 2013 Act (NPS)" },
          ],
        },
        options: [
          "A-III, B-I, C-IV, D-II",
          "A-III, B-IV, C-I, D-II",
          "A-II, B-I, C-IV, D-III",
          "A-I, B-III, C-IV, D-II",
        ],
        correctIndex: 0,
        explanation:
          "SEBI (non-statutory 1988, Act 1992 $\\to$ III); IRDAI (Malhotra Committee, Hyderabad $\\to$ I); PFRDA (2003/2013 NPS $\\to$ IV); RBI (1935/1949 $\\to$ II).",
      },
      {
        id: "t514-q3",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Reform Committee) with List-II (Core Mandate):",
        matchList: {
          leftTitle: "List-I (Committee)",
          rightTitle: "List-II (Policy Domain)",
          leftItems: [
            { key: "A", text: "S.S. Tarapore Committee (1997 / 2006)" },
            { key: "B", text: "Nachiket Mor Committee (2013–14)" },
            { key: "C", text: "Raja Chelliah Committee (1991–93)" },
            { key: "D", text: "Urjit Patel Committee (2014)" },
          ],
          rightItems: [
            { key: "I", text: "Payments Banks & Small Finance Banks (Financial Inclusion)" },
            { key: "II", text: "Flexible Inflation Targeting (4% ± 2% CPI) & MPC" },
            { key: "III", text: "Direct and Indirect Tax Reforms (Service Tax & lower tariffs)" },
            { key: "IV", text: "Roadmap for Fuller Capital Account Convertibility (CAC)" },
          ],
        },
        options: [
          "A-IV, B-I, C-III, D-II",
          "A-IV, B-III, C-I, D-II",
          "A-III, B-I, C-IV, D-II",
          "A-I, B-IV, C-III, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Tarapore $\\to$ Capital Account Convertibility (IV); Nachiket Mor $\\to$ Differentiated/Payments Banks (I); Chelliah $\\to$ Tax Reforms (III); Urjit Patel $\\to$ Inflation Targeting & MPC (II).",
      },
      {
        id: "t514-q4",
        questionType: "statement",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Consider the following statements regarding Basel III norms and RBI's PCA framework in India:",
        statement1:
          "RBI requires Indian scheduled commercial banks to maintain a minimum total CRAR of 9% (plus 2.5% Capital Conservation Buffer = 11.5%), stricter than the global Basel III floor of 8% (+ 2.5% CCB = 10.5%).",
        statement2:
          "Under RBI's Prompt Corrective Action (PCA) framework, banks are monitored on Capital (CRAR), Asset Quality (Net NPA), and Leverage Ratio.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 0,
        explanation:
          "Both statements are true: RBI enforces a $1\\%$ higher minimum CRAR ($9\\% + 2.5\\%$ CCB $= 11.5\\%$) than Basel III ($10.5\\%$), and the revised 2021 PCA framework tracks Capital, Asset Quality, and Leverage.",
      },
      {
        id: "t514-q5",
        questionType: "assertion-reason",
        yearTag: "PYQ Concept 2022",
        prompt: "Read Assertion (A) and Reason (R) on India's 1991–98 financial reforms:",
        assertion:
          "Both Narasimham Committee I (1991) and Narasimham Committee II (1998) sought to improve commercial bank profitability and balance-sheet resilience in India.",
        reason:
          "Narasimham Committee I recommended reducing preemptive SLR and CRR preemption and phasing down directed credit, while Narasimham Committee II advocated stricter NPA recognition, Asset Reconstruction Companies, and bank consolidation.",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Narasimham I (1991) dismantled financial repression (high SLR/CRR, administered interest rates, directed credit—remember PYQ 2022-q41!), while Narasimham II (1998) upgraded prudential norms, ARCs, and consolidation.",
      },
    ],
  },
  {
    id: "indian-fiscal-monetary-survey",
    unitId: "indian-economy",
    order: 15,
    syllabusCode: "5.15",
    syllabusOrigin: "pyq-analysis",
    expectedMarks: 4.6,
    pyqCount: 8,
    yearWiseCounts: {
      "2022": 1,
      "2023-s1": 0,
      "2023-s2": 1,
      "2024": 1,
      "2025": 5,
      "2026-s1": 0,
      "2026-s2": 0,
    },
    title: "Union Budget Architecture & Recent Macro Indicators",
    subtitle:
      "Constitutional Budget provisions (Article 112 AFS, Article 266 Consolidated Fund), Revenue vs Capital Receipts & Expenditure, Deficit Indicators, Fiscal Consolidation Glide Path (<4.5% GDP FY26) & India's Sectoral/Trade Trends.",
    estimatedMinutes: 22,
    isDeepChapter: true,
    tags: [
      "Union Budget",
      "Article 112",
      "Consolidated Fund",
      "Revenue vs Capital",
      "Fiscal Deficit",
      "Capex Multiplier",
      "Economic Survey",
      "Trade Balance",
    ],
    sections: [],
    quiz: [
      {
        id: "t515-q1",
        questionType: "match-following",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Match List-I (Constitutional Budget Provision) with List-II (Article / Rule):",
        matchList: {
          leftTitle: "List-I (Provision)",
          rightTitle: "List-II (Constitutional Article / Rule)",
          leftItems: [
            { key: "A", text: "Annual Financial Statement ('Union Budget')" },
            { key: "B", text: "Consolidated Fund of India (CFI)" },
            { key: "C", text: "Public Account of India" },
            { key: "D", text: "Contingency Fund of India" },
          ],
          rightItems: [
            { key: "I", text: "Article 266(2); no Parliamentary vote required for withdrawal" },
            { key: "II", text: "Article 112; estimates of receipts & expenditure for fiscal year" },
            { key: "III", text: "Article 267(1); imprest at President's disposal for urgent expenses" },
            { key: "IV", text: "Article 266(1); requires Appropriation Bill nod before withdrawal" },
          ],
        },
        options: [
          "A-II, B-IV, C-I, D-III",
          "A-II, B-I, C-IV, D-III",
          "A-IV, B-II, C-I, D-III",
          "A-III, B-IV, C-I, D-II",
        ],
        correctIndex: 0,
        explanation:
          "Article **112** covers the Annual Financial Statement (A-II); Article **266(1)** defines the Consolidated Fund (B-IV); Article **266(2)** defines the Public Account (C-I); and Article **267(1)** establishes the Contingency Fund (D-III).",
      },
      {
        id: "t515-q2",
        questionType: "statement",
        yearTag: "PYQ Concept 2023 & 2025",
        prompt: "Consider the following two statements regarding Union Budget accounting in India:",
        statement1:
          "Every Union Budget presented for year T contains Budget Estimates (BE) for year T, Revised Estimates (RE) for year T-1, and Actuals for year T-2.",
        statement2:
          "Proceeds from disinvestment of Central Public Sector Enterprises and recovery of loans are classified as Revenue Receipts because they do not create fresh public debt.",
        options: [
          "Both Statement I and Statement II are true",
          "Both Statement I and Statement II are false",
          "Statement I is true, but Statement II is false",
          "Statement I is false, but Statement II is true",
        ],
        correctIndex: 2,
        explanation:
          "Statement I is true (PYQ 2023-s2!). Statement II is false: disinvestment and loan recoveries reduce government *assets* and are therefore classified as **Non-Debt Capital Receipts**, NOT Revenue Receipts.",
      },
      {
        id: "t515-q3",
        questionType: "assertion-reason",
        yearTag: "NTA CUET PG Pattern",
        prompt: "Read Assertion (A) and Reason (R) on Indian fiscal policy and public debt:",
        assertion:
          "Post-pandemic Indian fiscal policy emphasized expanding public Capital Expenditure while steadily compressing the Fiscal Deficit below 4.5% of GDP by FY 2025–26.",
        reason:
          "Capital expenditure has a significantly higher medium-term output multiplier than revenue expenditure and crowds in private investment, supporting nominal GDP growth ($g$) relative to borrowing costs ($r$).",
        options: [
          "Both (A) and (R) are true, and (R) is the correct explanation of (A)",
          "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)",
          "(A) is true, but (R) is false",
          "(A) is false, but (R) is true",
        ],
        correctIndex: 0,
        explanation:
          "Both (A) and (R) are true, and (R) explains why shifting expenditure composition toward Capex ($\\text{multiplier} \\approx 2.5\\text{–}3.2$) allows fiscal consolidation while sustaining $g > r$ for debt sustainability.",
      },
      {
        id: "t515-q4",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "During the COVID-19 fiscal shock in FY 2020–21, India's Central Fiscal Deficit, Revenue Deficit, and Primary Deficit as a % of GDP stood respectively at:",
        options: [
          "$9.2\\%$, $7.3\\%$, and $5.7\\%$",
          "$7.3\\%$, $9.2\\%$, and $5.7\\%$",
          "$5.7\\%$, $7.3\\%$, and $9.2\\%$",
          "$9.2\\%$, $5.7\\%$, and $7.3\\%$",
        ],
        correctIndex: 0,
        explanation:
          "In FY 2020–21 (PYQ 2025 Q15), India's Fiscal Deficit hit **$9.2\\%$**, Revenue Deficit **$7.3\\%$**, and Primary Deficit **$5.7\\%$** of GDP (note also the structural ordering $FD > RD$ and $FD > PD$).",
      },
      {
        id: "t515-q5",
        questionType: "mcq",
        yearTag: "PYQ Concept 2025",
        prompt:
          "Which statement accurately captures India's structural macroeconomic and external-sector profile in recent Economic Surveys?",
        options: [
          "Services contribute over half ($\\approx 54\\text{–}55\\%$) of GVA, and a strong services trade surplus plus remittances offset much of India's merchandise trade deficit",
          "Agriculture contributes over $45\\%$ of India's GVA while employing only $17\\%$ of the workforce",
          "India has consistently run a merchandise trade surplus since 1991, offset by a chronic services trade deficit",
          "India recorded a Current Account Surplus in FY 2018–19 and a Current Account Deficit in FY 2020–21",
        ],
        correctIndex: 0,
        explanation:
          "Services account for ~$54\\text{–}55\\%$ of GVA (agriculture contributes ~$17\\text{–}18\\%$ of GVA while employing ~$45\\text{–}46\\%$ of workers!), and net services exports + remittances cushion India's goods trade deficit (yielding a rare $+0.9\\%$ Current Account Surplus in FY 2020–21).",
      },
    ],
  },
];
