import { MIND_MAP_DATASET } from "@/data/mindMap/dataset";
import { PYQS_BY_PAPER } from "@/data/pyqs";
import {
  MIND_MAP_PAPER_INDEX_TO_ID,
  type MindMapBranch,
  type MindMapCoverageKey,
  type MindMapEntry,
  type MindMapEvent,
} from "@/types/mindMap";

export { MIND_MAP_DATASET };

export const MIND_MAP_ENTRIES = MIND_MAP_DATASET.maps;
export const MIND_MAP_GROUPS = MIND_MAP_DATASET.groups;
export const MIND_MAP_SUBJECTS = Object.keys(MIND_MAP_DATASET.groups);
export const MIND_MAP_EVENTS = MIND_MAP_DATASET.events;
export const MIND_MAP_PAPERS = MIND_MAP_DATASET.papers;
export const MIND_MAP_SHORT_PAPERS = MIND_MAP_DATASET.short;
export const MIND_MAP_DISPLAY_ORDER = MIND_MAP_DATASET.display;
export const MIND_MAP_SOURCES = MIND_MAP_DATASET.sources;
export const MIND_MAP_BOOKREF = MIND_MAP_DATASET.bookref;

export const MIND_MAP_BY_ID: Record<number, MindMapEntry> = MIND_MAP_ENTRIES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<number, MindMapEntry>
);

export function getMapsBySubject(subject: string): MindMapEntry[] {
  return MIND_MAP_ENTRIES.filter((m) => m.subject === subject);
}

export function getEventPyqId(event: MindMapEvent): string | null {
  const paperId = MIND_MAP_PAPER_INDEX_TO_ID[event.p];
  if (!paperId) return null;
  const list = PYQS_BY_PAPER[paperId];
  if (!list) return null;
  const match = list.find((q) => q.qNum === event.n) ?? list[event.n - 1];
  return match ? match.id : null;
}

export function isEventExtensionForBranch(
  event: MindMapEvent,
  mapId: number,
  branchIndexZeroBased: number
): boolean {
  return event.to.some(
    ([targetMapId, branchOneBased, isExt]) =>
      targetMapId === mapId && branchOneBased === branchIndexZeroBased + 1 && isExt
  );
}

export const MIND_MAP_COVERAGE_LEGEND: Record<
  MindMapCoverageKey,
  { title: string; description: string }
> = {
  both: {
    title: "Syllabus + PYQ",
    description:
      "Questions that exercise an NTA heading or its standard applications.",
  },
  extra: {
    title: "PYQ extensions",
    description: "Additional material appearing in the question collection.",
  },
  syll: {
    title: "Syllabus only",
    description:
      "Explicit NTA topics with no direct question identified in the supplied collection.",
  },
};

export function branchMatchesCoverage(
  branch: MindMapBranch,
  key: MindMapCoverageKey
): boolean {
  if (key === "both") {
    return branch.status === "Syllabus + PYQ" || branch.status === "Both + extension";
  }
  if (key === "extra") {
    return branch.status === "PYQ extension" || branch.status === "Both + extension";
  }
  return branch.status === "Syllabus only";
}
