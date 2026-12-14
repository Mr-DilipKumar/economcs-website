import type { StudyProgressState, ThemeMode } from "@/types/syllabus";
import type {
  MistakeEntry,
  MistakeErrorTag,
  PYQMockAttempt,
  PYQPaperId,
  PYQPracticeAnswer,
} from "@/types/pyq";

export const STORAGE_KEY = "cuet_pg_coqp10_study_store_v1";

export type ReaderFontSize = "sm" | "md" | "lg";

export interface SprintHistoryEntry {
  id: string;
  date: string;
  label: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  total: number;
  durationSeconds: number;
}

export interface ExtendedStudyProgressState
  extends Omit<StudyProgressState, "version"> {
  version: 2 | 3 | 4;
  pyqMockAttempts: Record<string, PYQMockAttempt>;
  pyqPracticeAnswers: Record<string, PYQPracticeAnswer>;
  ugcPracticeAnswers: Record<string, PYQPracticeAnswer>;
  cuetUgPracticeAnswers: Record<string, PYQPracticeAnswer>;
  mistakeNotebook: Record<string, MistakeEntry>;
  bookmarkedPyqIds: string[];
  bookmarkedUgcIds: string[];
  bookmarkedCuetUgIds: string[];
  topperChecklistIds: string[];
  studyActivityDates: string[];
  preferredFontSize: ReaderFontSize;
  displayName: string;
  dailyGoalPyqs: number;
  targetExamDate: string | null;
  preferredTargetScore: number;
  sprintHistory: SprintHistoryEntry[];
}

export const DEFAULT_STUDY_STATE: ExtendedStudyProgressState = {
  version: 4,
  theme: "light",
  completedTopicIds: [],
  bookmarkedTopicIds: [],
  bookmarkedVaultIds: [],
  lastReadTopicId: null,
  lastReadAt: null,
  topicNotes: {},
  quizAttempts: {},
  flashcardStatus: {},
  pyqMockAttempts: {},
  pyqPracticeAnswers: {},
  ugcPracticeAnswers: {},
  cuetUgPracticeAnswers: {},
  mistakeNotebook: {},
  bookmarkedPyqIds: [],
  bookmarkedUgcIds: [],
  bookmarkedCuetUgIds: [],
  topperChecklistIds: [],
  studyActivityDates: [],
  preferredFontSize: "md",
  displayName: "",
  dailyGoalPyqs: 15,
  targetExamDate: null,
  preferredTargetScore: 220,
  sprintHistory: [],
};

export interface StudyStorageAdapter {
  load(): ExtendedStudyProgressState;
  save(state: ExtendedStudyProgressState): boolean;
  clear(): void;
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function touchActivityDate(dates: string[], date = new Date()): string[] {
  const today = getLocalDateKey(date);
  if (dates.includes(today)) return dates;
  return [...dates, today].slice(-365);
}

export function computeStudyStreaks(dates: string[]): {
  currentStreak: number;
  longestStreak: number;
  activeToday: boolean;
} {
  if (dates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, activeToday: false };
  }
  const uniqueSorted = Array.from(new Set(dates)).sort();
  const set = new Set(uniqueSorted);
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  const activeToday = set.has(todayKey);

  // Compute current streak ending today or yesterday
  let currentStreak = 0;
  const cursor = new Date(today);
  if (!activeToday) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (set.has(getLocalDateKey(cursor))) {
    currentStreak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Compute longest consecutive day run
  let longestStreak = 0;
  let run = 0;
  let prevTime: number | null = null;
  for (const key of uniqueSorted) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) continue;
    const [y, m, d] = key.split("-").map(Number);
    const t = Date.UTC(y, m - 1, d);
    if (!Number.isFinite(t)) continue;
    if (prevTime !== null && Math.round((t - prevTime) / 86400000) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prevTime = t;
  }

  return { currentStreak, longestStreak, activeToday };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function finiteNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(value.filter((item): item is string => typeof item === "string"))
  );
}

function sanitizeDateArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(
      value.filter(
        (item): item is string =>
          typeof item === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item)
      )
    )
  ).sort();
}

function sanitizeTheme(value: unknown): ThemeMode {
  return value === "dark" ? "dark" : "light";
}

function sanitizeFontSize(value: unknown): ReaderFontSize {
  if (value === "sm" || value === "lg") return value;
  return "md";
}

function sanitizePracticeAnswersMap(
  rawMap: unknown
): Record<string, PYQPracticeAnswer> {
  const out: Record<string, PYQPracticeAnswer> = {};
  if (!isRecord(rawMap)) return out;
  for (const [key, val] of Object.entries(rawMap)) {
    if (
      isRecord(val) &&
      typeof val.selectedIndex === "number" &&
      Number.isInteger(val.selectedIndex) &&
      val.selectedIndex >= 0 &&
      val.selectedIndex <= 3
    ) {
      out[key] = {
        selectedIndex: val.selectedIndex,
        isCorrect: Boolean(val.isCorrect),
        updatedAt:
          typeof val.updatedAt === "string"
            ? val.updatedAt
            : new Date().toISOString(),
      };
    }
  }
  return out;
}

function sanitizeErrorTag(value: unknown): MistakeErrorTag {
  if (
    value === "conceptual" ||
    value === "formula" ||
    value === "silly-error" ||
    value === "elimination-trap"
  ) {
    return value;
  }
  return "conceptual";
}

export function sanitizeStudyState(raw: unknown): ExtendedStudyProgressState {
  if (!isRecord(raw)) return { ...DEFAULT_STUDY_STATE };

  const topicNotes: ExtendedStudyProgressState["topicNotes"] = {};
  if (isRecord(raw.topicNotes)) {
    for (const [key, val] of Object.entries(raw.topicNotes)) {
      if (isRecord(val) && typeof val.content === "string") {
        topicNotes[key] = {
          content: val.content,
          updatedAt:
            typeof val.updatedAt === "string"
              ? val.updatedAt
              : new Date().toISOString(),
        };
      }
    }
  }

  const quizAttempts: ExtendedStudyProgressState["quizAttempts"] = {};
  if (isRecord(raw.quizAttempts)) {
    for (const [key, val] of Object.entries(raw.quizAttempts)) {
      if (isRecord(val) && isRecord(val.selectedAnswers)) {
        const cleanedAnswers: Record<string, number> = {};
        for (const [qId, ans] of Object.entries(val.selectedAnswers)) {
          if (typeof ans === "number" && Number.isInteger(ans)) {
            cleanedAnswers[qId] = ans;
          }
        }
        quizAttempts[key] = {
          selectedAnswers: cleanedAnswers,
          submitted: Boolean(val.submitted),
          score: typeof val.score === "number" ? val.score : 0,
          total: typeof val.total === "number" ? val.total : 0,
          updatedAt:
            typeof val.updatedAt === "string"
              ? val.updatedAt
              : new Date().toISOString(),
        };
      }
    }
  }

  const flashcardStatus: ExtendedStudyProgressState["flashcardStatus"] = {};
  if (isRecord(raw.flashcardStatus)) {
    for (const [key, val] of Object.entries(raw.flashcardStatus)) {
      if (val === "mastered" || val === "review") {
        flashcardStatus[key] = val;
      }
    }
  }

  const pyqMockAttempts: Record<string, PYQMockAttempt> = {};
  if (isRecord(raw.pyqMockAttempts)) {
    for (const [key, val] of Object.entries(raw.pyqMockAttempts)) {
      if (isRecord(val) && isRecord(val.answers)) {
        const answers: Record<string, number> = {};
        for (const [qId, ans] of Object.entries(val.answers)) {
          if (typeof ans === "number" && Number.isInteger(ans)) {
            answers[qId] = ans;
          }
        }
        pyqMockAttempts[key] = {
          paperId: (typeof val.paperId === "string"
            ? val.paperId
            : key) as PYQPaperId,
          answers,
          reviewFlags: sanitizeStringArray(val.reviewFlags),
          visitedIds: sanitizeStringArray(val.visitedIds),
          currentIndex: Math.max(0, Math.floor(finiteNumber(val.currentIndex, 0))),
          submitted: Boolean(val.submitted),
          elapsedSeconds: Math.max(0, finiteNumber(val.elapsedSeconds, 0)),
          score: finiteNumber(val.score, 0),
          maxPossibleScore: Math.max(0, finiteNumber(val.maxPossibleScore, 300)),
          correct: Math.max(0, finiteNumber(val.correct, 0)),
          wrong: Math.max(0, finiteNumber(val.wrong, 0)),
          unattempted: Math.max(0, finiteNumber(val.unattempted, 0)),
          updatedAt:
            typeof val.updatedAt === "string"
              ? val.updatedAt
              : new Date().toISOString(),
        };
      }
    }
  }

  const pyqPracticeAnswers = sanitizePracticeAnswersMap(raw.pyqPracticeAnswers);
  const ugcPracticeAnswers = sanitizePracticeAnswersMap(raw.ugcPracticeAnswers);
  const cuetUgPracticeAnswers = sanitizePracticeAnswersMap(
    raw.cuetUgPracticeAnswers
  );

  const mistakeNotebook: Record<string, MistakeEntry> = {};
  if (isRecord(raw.mistakeNotebook)) {
    for (const [key, val] of Object.entries(raw.mistakeNotebook)) {
      if (isRecord(val) && typeof val.questionId === "string") {
        mistakeNotebook[key] = {
          questionId: val.questionId,
          errorTag: sanitizeErrorTag(val.errorTag),
          takeaway: typeof val.takeaway === "string" ? val.takeaway : "",
          resolved: Boolean(val.resolved),
          addedAt:
            typeof val.addedAt === "string"
              ? val.addedAt
              : new Date().toISOString(),
          updatedAt:
            typeof val.updatedAt === "string"
              ? val.updatedAt
              : new Date().toISOString(),
        };
      }
    }
  }

  const dailyGoalPyqs =
    typeof raw.dailyGoalPyqs === "number" &&
    Number.isFinite(raw.dailyGoalPyqs) &&
    raw.dailyGoalPyqs >= 5 &&
    raw.dailyGoalPyqs <= 75
      ? Math.round(raw.dailyGoalPyqs)
      : 15;

  const targetExamDate =
    typeof raw.targetExamDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.targetExamDate)
      ? raw.targetExamDate
      : null;

  const preferredTargetScore =
    typeof raw.preferredTargetScore === "number" &&
    Number.isFinite(raw.preferredTargetScore) &&
    raw.preferredTargetScore >= 100 &&
    raw.preferredTargetScore <= 300
      ? Math.round(raw.preferredTargetScore)
      : 220;

  const sprintHistory: SprintHistoryEntry[] = [];
  if (Array.isArray(raw.sprintHistory)) {
    for (const item of raw.sprintHistory) {
      if (
        isRecord(item) &&
        typeof item.id === "string" &&
        typeof item.date === "string" &&
        typeof item.label === "string" &&
        typeof item.score === "number" &&
        Number.isFinite(item.score) &&
        typeof item.maxScore === "number" &&
        Number.isFinite(item.maxScore)
      ) {
        sprintHistory.push({
          id: item.id,
          date: item.date,
          label: item.label,
          score: item.score,
          maxScore: item.maxScore,
          correct: Math.max(0, finiteNumber(item.correct, 0)),
          wrong: Math.max(0, finiteNumber(item.wrong, 0)),
          total: Math.max(0, finiteNumber(item.total, 15)),
          durationSeconds: Math.max(0, finiteNumber(item.durationSeconds, 0)),
        });
      }
    }
  }

  return {
    version: 4,
    theme: sanitizeTheme(raw.theme),
    completedTopicIds: sanitizeStringArray(raw.completedTopicIds),
    bookmarkedTopicIds: sanitizeStringArray(raw.bookmarkedTopicIds),
    bookmarkedVaultIds: sanitizeStringArray(raw.bookmarkedVaultIds),
    lastReadTopicId:
      typeof raw.lastReadTopicId === "string" ? raw.lastReadTopicId : null,
    lastReadAt: typeof raw.lastReadAt === "string" ? raw.lastReadAt : null,
    topicNotes,
    quizAttempts,
    flashcardStatus,
    pyqMockAttempts,
    pyqPracticeAnswers,
    ugcPracticeAnswers,
    cuetUgPracticeAnswers,
    mistakeNotebook,
    bookmarkedPyqIds: sanitizeStringArray(raw.bookmarkedPyqIds),
    bookmarkedUgcIds: sanitizeStringArray(raw.bookmarkedUgcIds),
    bookmarkedCuetUgIds: sanitizeStringArray(raw.bookmarkedCuetUgIds),
    topperChecklistIds: sanitizeStringArray(raw.topperChecklistIds),
    studyActivityDates: sanitizeDateArray(raw.studyActivityDates),
    preferredFontSize: sanitizeFontSize(raw.preferredFontSize),
    displayName: typeof raw.displayName === "string" ? raw.displayName.trim().slice(0, 40) : "",
    dailyGoalPyqs,
    targetExamDate,
    preferredTargetScore,
    sprintHistory: sprintHistory.slice(0, 15),
  };
}

export function exportProgressJson(state: ExtendedStudyProgressState): string {
  return JSON.stringify(
    {
      app: "EconPrep CUET PG COQP10",
      exportedAt: new Date().toISOString(),
      data: state,
    },
    null,
    2
  );
}

export function parseImportedProgressJson(
  rawText: string
): ExtendedStudyProgressState | null {
  try {
    const parsed: unknown = JSON.parse(rawText);
    const data = isRecord(parsed) && isRecord(parsed.data) ? parsed.data : parsed;
    if (!isRecord(data) || ![2, 3, 4].includes(Number(data.version)) ||
        !isRecord(data.pyqPracticeAnswers) || !isRecord(data.pyqMockAttempts) ||
        !Array.isArray(data.bookmarkedPyqIds) || !isRecord(data.mistakeNotebook)) return null;
    return sanitizeStudyState(data);
  } catch {
    return null;
  }
}

export const localStorageStudyAdapter: StudyStorageAdapter = {
  load(): ExtendedStudyProgressState {
    if (typeof window === "undefined") {
      return { ...DEFAULT_STUDY_STATE };
    }
    try {
      const serialized = window.localStorage.getItem(STORAGE_KEY);
      if (!serialized) {
        return { ...DEFAULT_STUDY_STATE };
      }
      const parsed: unknown = JSON.parse(serialized);
      return sanitizeStudyState(parsed);
    } catch {
      return { ...DEFAULT_STUDY_STATE };
    }
  },
  save(state: ExtendedStudyProgressState): boolean {
    if (typeof window === "undefined") return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  },
  clear(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  },
};

