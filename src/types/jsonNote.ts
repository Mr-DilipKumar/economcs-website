import type { SimulatorId, UnitId } from "@/types/syllabus";

export type JsonNoteUnitId = UnitId | "general";

export type JsonNoteExamScope = "all" | "cuet-pg" | "ugc-net" | "cuet-ug" | "both";

export type JsonNoteBlock =
  | {
      type: "paragraph";
      content: string;
    }
  | {
      type: "markdown";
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
      type: "qa";
      question: string;
      answer: string;
      hint?: string;
    }
  | {
      type: "key-value";
      title?: string;
      pairs: Array<{ key: string; value: string }>;
    }
  | {
      type: "simulator";
      simulatorId: SimulatorId;
      title: string;
      caption: string;
    };

export interface JsonNoteSection {
  id: string;
  title: string;
  blocks: JsonNoteBlock[];
}

export interface JsonNoteRecord {
  id: string;
  title: string;
  summary?: string;
  sourceFileName?: string;
  detectedSchema: string;
  unitId: JsonNoteUnitId;
  examScope: JsonNoteExamScope;
  folder: string;
  tags: string[];
  starred: boolean;
  pinned: boolean;
  sections: JsonNoteSection[];
  rawJson: string;
  personalNotes: string;
  createdAt: string;
  updatedAt: string;
  lastOpenedAt: string;
}

export interface JsonImportDefaults {
  fileName?: string;
  unitId?: JsonNoteUnitId;
  examScope?: JsonNoteExamScope;
  folder?: string;
  tags?: string[];
}

export interface JsonImportParseResult {
  notes: JsonNoteRecord[];
  detectedSchema: string;
  warnings: string[];
}
