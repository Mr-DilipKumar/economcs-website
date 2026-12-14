import type { PYQPaperId } from "@/types/pyq";

export type MindMapStatus =
  | "Syllabus + PYQ"
  | "Both + extension"
  | "PYQ extension"
  | "Syllabus only"
  | "Study detail";

export type MindMapCoverageKey = "both" | "extra" | "syll";

export interface MindMapBranch {
  title: string;
  leaves: string[];
  refs: number[];
  status: MindMapStatus;
}

export interface MindMapEntry {
  id: number;
  subject: string;
  title: string;
  nodes: Array<[string, string[]]>;
  q: string;
  a: string;
  page: number;
  extra?: boolean;
  anchor: string;
  branches: MindMapBranch[];
  refs: number[];
}

export type MindMapEventTarget = [mapId: number, branchOneBased: number, isExtension: boolean];

export interface MindMapEvent {
  p: number;
  n: number;
  orig: number | null;
  d: boolean;
  label: string;
  to: MindMapEventTarget[];
}

export interface MindMapDataset {
  maps: MindMapEntry[];
  groups: Record<string, [color: string, subtitle: string, description: string]>;
  sources: Record<string, string>;
  bookref: Record<string, string>;
  events: MindMapEvent[];
  papers: string[];
  short: string[];
  sourcefile: string;
  display: number[];
}

export const MIND_MAP_PAPER_INDEX_TO_ID: Record<number, PYQPaperId> = {
  0: "2022",
  1: "2023-s1",
  2: "2023-s2",
  3: "2024",
  4: "2025",
  5: "2026-s1",
  6: "2026-s2",
};
