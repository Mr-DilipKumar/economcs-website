import type { MatchListData, UnitId } from "@/types/syllabus";

export type PYQPaperId =
  | "2026-s2"
  | "2026-s1"
  | "2025"
  | "2024"
  | "2023-s2"
  | "2023-s1"
  | "2022";

export type PYQFormat =
  | "mcq"
  | "assertion-reason"
  | "match-following"
  | "statement"
  | "chronology"
  | "multi-statement";

export interface PYQTableData {
  headers: string[];
  rows: string[][];
}

export interface PYQQuestion {
  id: string;
  paperId: PYQPaperId;
  year: 2022 | 2023 | 2024 | 2025 | 2026;
  shiftLabel: string;
  qNum: number;
  unitId: UnitId;
  topicId: string;
  format: PYQFormat;
  prompt: string;
  statements?: string[];
  assertion?: string;
  reason?: string;
  matchList?: MatchListData;
  table?: PYQTableData;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | null;
  dropped?: boolean;
  explanation: string;
  formulaLatex?: string;
  topperTip?: string;
  highYield?: boolean;
}

export interface PYQPaperMeta {
  id: PYQPaperId;
  title: string;
  year: 2022 | 2023 | 2024 | 2025 | 2026;
  shiftLabel: string;
  dateLabel: string;
  totalQuestions: number;
  maxMarks: number;
  durationMinutes: number;
  droppedCount: number;
  highlightNote: string;
}

export type MistakeErrorTag =
  | "conceptual"
  | "formula"
  | "silly-error"
  | "elimination-trap";

export interface MistakeEntry {
  questionId: string;
  errorTag: MistakeErrorTag;
  takeaway: string;
  resolved: boolean;
  addedAt: string;
  updatedAt: string;
}

export interface PYQMockAttempt {
  paperId: PYQPaperId;
  answers: Record<string, number>;
  reviewFlags: string[];
  visitedIds: string[];
  currentIndex?: number;
  submitted: boolean;
  elapsedSeconds: number;
  score: number;
  maxPossibleScore: number;
  correct: number;
  wrong: number;
  unattempted: number;
  updatedAt: string;
}

export interface PYQPracticeAnswer {
  selectedIndex: number;
  isCorrect: boolean;
  updatedAt: string;
}
