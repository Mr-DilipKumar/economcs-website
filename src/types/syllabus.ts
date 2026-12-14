export type UnitId =
  | "microeconomics"
  | "macroeconomics"
  | "statistics-econometrics"
  | "mathematical-methods"
  | "indian-economy"
  | "public-economics"
  | "international-economics";

export type SyllabusOrigin = "official" | "pyq-analysis";

export interface YearWiseQuestionCounts {
  "2022": number;
  "2023-s1": number;
  "2023-s2": number;
  "2024": number;
  "2025": number;
  "2026-s1": number;
  "2026-s2": number;
}

export type SimulatorId =
  | "is-lm"
  | "slutsky"
  | "monopoly-dwl"
  | "oligopoly"
  | "solow-growth"
  | "tax-incidence"
  | "tariff-trade"
  | "hypothesis-power";

export type ContentBlock =
  | {
      type: "paragraph";
      content: string;
    }
  | {
      type: "heading";
      level: 3 | 4;
      content: string;
    }
  | {
      type: "definition";
      term: string;
      content: string;
    }
  | {
      type: "intuition";
      title?: string;
      content: string;
    }
  | {
      type: "formula";
      title?: string;
      latex: string;
      explanation?: string;
      variables?: Array<{ symbol: string; meaning: string }>;
    }
  | {
      type: "list";
      ordered?: boolean;
      title?: string;
      items: string[];
    }
  | {
      type: "table";
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: "exam-trap";
      title: string;
      content: string;
      pyqHint?: string;
    }
  | {
      type: "simulator";
      simulatorId: SimulatorId;
      title: string;
      caption: string;
    };

export interface TopicSection {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export type QuestionType =
  | "mcq"
  | "assertion-reason"
  | "match-following"
  | "statement";

export interface MatchListData {
  leftTitle: string;
  rightTitle: string;
  leftItems: Array<{ key: string; text: string }>;
  rightItems: Array<{ key: string; text: string }>;
}

export interface QuizQuestion {
  id: string;
  questionType: QuestionType;
  yearTag?: string;
  prompt: string;
  assertion?: string;
  reason?: string;
  statement1?: string;
  statement2?: string;
  matchList?: MatchListData;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Topic {
  id: string;
  unitId: UnitId;
  order: number;
  syllabusCode: string;
  syllabusOrigin: SyllabusOrigin;
  expectedMarks: number;
  pyqCount: number;
  highWeightage?: boolean;
  yearWiseCounts: YearWiseQuestionCounts;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  isDeepChapter?: boolean;
  tags: string[];
  sections: TopicSection[];
  quiz: QuizQuestion[];
}

export interface Unit {
  id: UnitId;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  accentHex: string;
  expectedMarks: number;
  pyqCount: number;
  yearWiseCounts: YearWiseQuestionCounts;
  topics: Topic[];
}

export type VaultCategory =
  | "formula"
  | "theorem"
  | "economist-book"
  | "indian-economy-fact";

export interface VaultItem {
  id: string;
  unitId: UnitId;
  category: VaultCategory;
  title: string;
  latex?: string;
  summary: string;
  variables?: Array<{ symbol: string; meaning: string }>;
  examTip?: string;
  topicId?: string;
  tags: string[];
}

export type FlashcardCategory =
  | "Elasticity & Micro"
  | "Macro & Money"
  | "Economists & Books"
  | "Indian Five-Year Plans"
  | "Stats & Math"
  | "Trade & Public Finance";

export interface Flashcard {
  id: string;
  category: FlashcardCategory;
  front: string;
  back: string;
  latex?: string;
  examNote?: string;
}

export type ThemeMode = "light" | "dark";

export interface TopicNote {
  content: string;
  updatedAt: string;
}

export interface QuizAttempt {
  selectedAnswers: Record<string, number>;
  submitted: boolean;
  score: number;
  total: number;
  updatedAt: string;
}

export interface StudyProgressState {
  version: 1;
  theme: ThemeMode;
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  bookmarkedVaultIds: string[];
  lastReadTopicId: string | null;
  lastReadAt: string | null;
  topicNotes: Record<string, TopicNote>;
  quizAttempts: Record<string, QuizAttempt>;
  flashcardStatus: Record<string, "mastered" | "review">;
}
