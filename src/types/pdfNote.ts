import type { UnitId } from "@/types/syllabus";

export type PdfUnitId = UnitId | "general";

export type PdfExamScope = "all" | "cuet-pg" | "ugc-net" | "cuet-ug" | "both";

export type PdfReaderFitMode = "width" | "page" | "custom";

export type PdfReaderViewMode = "continuous" | "single" | "flip";

export type PdfReaderTheme = "paper" | "sepia" | "night";

export type PdfHighlightColor = "yellow" | "green" | "blue" | "pink";

export interface PdfRectPercent {
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

export interface PdfHighlight {
  id: string;
  page: number;
  quote: string;
  color: PdfHighlightColor;
  rects: PdfRectPercent[];
  note?: string;
  createdAt: string;
}

export interface PdfPageBookmark {
  id: string;
  page: number;
  label: string;
  createdAt: string;
}

export interface PdfPageNote {
  id: string;
  page: number;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PdfReadingProgress {
  lastPage: number;
  maxPageReached: number;
  zoom: number;
  fitMode: PdfReaderFitMode;
  rotation: 0 | 90 | 180 | 270;
  viewMode: PdfReaderViewMode;
  readerTheme: PdfReaderTheme;
}

export interface PdfNoteMeta {
  id: string;
  title: string;
  fileName: string;
  fileSize: number;
  fileHash: string;
  pageCount: number;
  unitId: PdfUnitId;
  examScope: PdfExamScope;
  folder: string;
  tags: string[];
  starred: boolean;
  pinned: boolean;
  thumbnailDataUrl?: string;
  extractedTextByPage?: string[];
  textIndexedAt?: string;
  readingProgress: PdfReadingProgress;
  bookmarks: PdfPageBookmark[];
  highlights: PdfHighlight[];
  pageNotes: PdfPageNote[];
  createdAt: string;
  updatedAt: string;
  lastOpenedAt: string;
}

export interface PdfOutlineNode {
  title: string;
  pageNumber: number | null;
  items: PdfOutlineNode[];
}
