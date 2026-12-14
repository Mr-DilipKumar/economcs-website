import type { UnitId } from "@/types/syllabus";

export type InfographicUnitId = UnitId | "general";

export type InfographicExamScope = "both" | "cuet-pg" | "ugc-net";

export type InfographicKind = "image" | "note-board" | "builtin";

export type BuiltinArtId =
  | "islm-mundell"
  | "market-structures"
  | "cost-curves"
  | "growth-solow"
  | "deficits-rbi"
  | "public-externalities";

export interface InfographicItem {
  id: string;
  kind: InfographicKind;
  title: string;
  unitId: InfographicUnitId;
  examScope: InfographicExamScope;
  tags: string[];
  notes: string;
  imageDataUrl?: string;
  builtinArtId?: BuiltinArtId;
  accentHex?: string;
  sourceLabel?: string;
  starred: boolean;
  createdAt: string;
  updatedAt: string;
}
