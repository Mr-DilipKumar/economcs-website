import type { UnitId } from "@/types/syllabus";

export type UGCNETFormat =
  | "mcq"
  | "match-following"
  | "assertion-reason"
  | "chronology"
  | "multi-statement"
  | "passage";

export interface UGCNETSubtopic {
  code: string;
  unitId: UnitId;
  title: string;
  scope: string;
  questionCount: number;
}

export interface UGCNETPaperMeta {
  id: string;
  title: string;
  shortLabel: string;
  dateLabel: string;
  year: number;
  retainedCount: number;
}

export interface UGCNETQuestion {
  id: string;
  qIndex: number;
  paperId: string;
  paperTitle: string;
  year: number;
  paperQNum: number;
  unitId: UnitId;
  subtopicCode: string;
  subtopicTitle: string;
  format: UGCNETFormat;
  readingPassage?: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}
