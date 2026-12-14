import type { UnitId } from "@/types/syllabus";

export type CUETUGFormat =
  | "mcq"
  | "match"
  | "assertion-reason"
  | "statements"
  | "chronology"
  | "passage"
  | "table";

export interface CUETUGSubtopicDef {
  code: string;
  title: string;
  unitId: UnitId;
  unitCode: string;
}

export interface CUETUGSubtopicStats extends CUETUGSubtopicDef {
  count: number;
  countByYear: Record<number, number>;
}

export interface CUETUGPaperMeta {
  id: string;
  year: number;
  paperNumber: number;
  title: string;
  shortLabel: string;
  shiftLabel: string;
  totalAnalysed?: number;
  retainedCount: number;
  removedCount?: number;
  duplicateRemovedCount?: number;
}

export interface CUETUGExclusionEntry {
  category: string;
  count: number;
  removedQuestionIds: string[];
}

export interface CUETUGExclusionSummary {
  year: number;
  totalAnalysed: number;
  retainedCount: number;
  removedCount: number;
  duplicateRemovedCount?: number;
  categories: CUETUGExclusionEntry[];
}

export interface CUETUGQuestion {
  id: string;
  year: number;
  paperId: string;
  paperNumber: number;
  paperTitle: string;
  paperQNum: number;
  unitId: UnitId;
  subtopicCode: string;
  subtopicTitle: string;
  subtopicQNum: number;
  format: CUETUGFormat;
  prompt: string;
  contextPassage?: string;
  alsoInPapers?: string[];
  options: [string, string, string, string];
  correctIndex?: number | null;
  explanation?: string;
  formulaLatex?: string;
  topperTip?: string;
}

export interface CUETUGYearBundle {
  year: number;
  sourceLabel: string;
  papers: CUETUGPaperMeta[];
  questions: CUETUGQuestion[];
  exclusionSummary?: CUETUGExclusionSummary;
}
