import type { CUETUGYearBundle } from "@/types/cuetUg";
import { CUET_UG_2026_EXCLUSION, CUET_UG_2026_PAPERS } from "./papers";
import { CUET_UG_2026_UNIT_1 } from "./unit1";
import { CUET_UG_2026_UNIT_2 } from "./unit2";
import { CUET_UG_2026_UNIT_5 } from "./unit5";
import { CUET_UG_2026_UNIT_6 } from "./unit6";
import { CUET_UG_2026_UNIT_7 } from "./unit7";

export const CUET_UG_2026_BUNDLE: CUETUGYearBundle = {
  year: 2026,
  sourceLabel: "16 CUET UG Economics (309) 2026 Papers (11 May – 7 June 2026)",
  papers: CUET_UG_2026_PAPERS,
  questions: [
    ...CUET_UG_2026_UNIT_1,
    ...CUET_UG_2026_UNIT_2,
    ...CUET_UG_2026_UNIT_5,
    ...CUET_UG_2026_UNIT_6,
    ...CUET_UG_2026_UNIT_7,
  ],
  exclusionSummary: CUET_UG_2026_EXCLUSION,
};
