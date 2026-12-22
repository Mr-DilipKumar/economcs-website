"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_STUDY_STATE,
  STORAGE_KEY,
  localStorageStudyAdapter,
  parseImportedProgressJson,
  touchActivityDate,
  type ExtendedStudyProgressState,
  type ReaderFontSize,
  type SprintHistoryEntry,
} from "@/lib/storage";
import type { QuizAttempt, ThemeMode } from "@/types/syllabus";
import type {
  MistakeEntry,
  MistakeErrorTag,
  PYQMockAttempt,
  PYQPaperId,
} from "@/types/pyq";

interface StudyStoreContextValue {
  state: ExtendedStudyProgressState;
  hydrated: boolean;
  saveFailed: boolean;
  setDisplayName: (name: string) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setPreferredFontSize: (size: ReaderFontSize) => void;
  setDailyGoalPyqs: (goal: number) => void;
  setTargetExamDate: (date: string | null) => void;
  setPreferredTargetScore: (score: number) => void;
  recordSprintResult: (entry: Omit<SprintHistoryEntry, "id" | "date">) => void;
  toggleTopicCompleted: (topicId: string) => void;
  setTopicCompleted: (topicId: string, completed: boolean) => void;
  toggleTopicBookmark: (topicId: string) => void;
  toggleVaultBookmark: (vaultId: string) => void;
  markTopicRead: (topicId: string) => void;
  saveTopicNote: (topicId: string, content: string) => void;
  saveQuizAttempt: (
    topicId: string,
    attempt: Omit<QuizAttempt, "updatedAt">
  ) => void;
  resetQuizAttempt: (topicId: string) => void;
  setFlashcardStatus: (cardId: string, status: "mastered" | "review") => void;
  resetFlashcards: () => void;
  savePyqPracticeAnswer: (
    questionId: string,
    selectedIndex: number,
    isCorrect: boolean
  ) => void;
  bulkSavePyqPracticeAnswers: (
    entries: Array<{ questionId: string; selectedIndex: number; isCorrect: boolean }>
  ) => void;
  clearBankPracticeAnswers: (bank: "pyq" | "ugc" | "cuetUg") => void;
  saveUgcPracticeAnswer: (
    questionId: string,
    selectedIndex: number,
    isCorrect: boolean
  ) => void;
  toggleUgcBookmark: (questionId: string) => void;
  saveCuetUgPracticeAnswer: (
    questionId: string,
    selectedIndex: number,
    isCorrect: boolean
  ) => void;
  toggleCuetUgBookmark: (questionId: string) => void;
  savePyqMockAttempt: (
    paperId: PYQPaperId,
    attempt: Omit<PYQMockAttempt, "updatedAt">
  ) => void;
  resetPyqMockAttempt: (paperId: PYQPaperId) => void;
  upsertMistakeEntry: (
    questionId: string,
    patch?: Partial<Pick<MistakeEntry, "errorTag" | "takeaway" | "resolved">>
  ) => void;
  bulkAddMistakes: (questionIds: string[], errorTag?: MistakeErrorTag) => void;
  removeMistakeEntry: (questionId: string) => void;
  togglePyqBookmark: (questionId: string) => void;
  toggleTopperChecklist: (itemId: string) => void;
  importProgress: (rawJson: string) => boolean;
  resetAllProgress: () => void;
}

const StudyStoreContext = createContext<StudyStoreContextValue | null>(null);

function applyThemeClass(theme: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function StudyStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] =
    useState<ExtendedStudyProgressState>(DEFAULT_STUDY_STATE);
  const [saveFailed, setSaveFailed] = useState(false);
  const setDisplayName = useCallback((name: string) => setState(prev => ({ ...prev, displayName: name.trim().slice(0, 40) })), []);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = localStorageStudyAdapter.load();
    let hasSaved = false;
    let prefersDark = false;
    try {
      if (typeof window !== "undefined") {
        hasSaved = window.localStorage.getItem(STORAGE_KEY) !== null;
        prefersDark = Boolean(
          window.matchMedia?.("(prefers-color-scheme: dark)").matches
        );
      }
    } catch {
      // Gracefully handle restricted localStorage/matchMedia environments
    }
    if (!hasSaved && prefersDark) {
      loaded.theme = "dark";
    }
    setState(loaded);
    applyThemeClass(loaded.theme);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    setSaveFailed(!localStorageStudyAdapter.save(state));
  }, [state, hydrated]);

  const updateState = useCallback(
    (
      updater: (
        prev: ExtendedStudyProgressState
      ) => ExtendedStudyProgressState
    ) => {
      setState(updater);
    },
    []
  );

  const setTheme = useCallback(
    (theme: ThemeMode) => {
      applyThemeClass(theme);
      updateState((prev) => ({ ...prev, theme }));
    },
    [updateState]
  );

  const toggleTheme = useCallback(() => {
    updateState((prev) => {
      const nextTheme: ThemeMode = prev.theme === "dark" ? "light" : "dark";
      applyThemeClass(nextTheme);
      return { ...prev, theme: nextTheme };
    });
  }, [updateState]);

  const setPreferredFontSize = useCallback(
    (preferredFontSize: ReaderFontSize) => {
      updateState((prev) => ({ ...prev, preferredFontSize }));
    },
    [updateState]
  );

  const setDailyGoalPyqs = useCallback(
    (dailyGoalPyqs: number) => {
      if (!Number.isFinite(dailyGoalPyqs)) return;
      const clamped = Math.max(5, Math.min(75, Math.round(dailyGoalPyqs)));
      updateState((prev) => ({ ...prev, dailyGoalPyqs: clamped }));
    },
    [updateState]
  );

  const setTargetExamDate = useCallback(
    (targetExamDate: string | null) => {
      updateState((prev) => ({
        ...prev,
        targetExamDate:
          targetExamDate && /^\d{4}-\d{2}-\d{2}$/.test(targetExamDate)
            ? targetExamDate
            : null,
      }));
    },
    [updateState]
  );

  const setPreferredTargetScore = useCallback(
    (score: number) => {
      if (!Number.isFinite(score)) return;
      const clamped = Math.max(100, Math.min(300, Math.round(score)));
      updateState((prev) => ({ ...prev, preferredTargetScore: clamped }));
    },
    [updateState]
  );

  const recordSprintResult = useCallback(
    (entry: Omit<SprintHistoryEntry, "id" | "date">) => {
      const newEntry: SprintHistoryEntry = {
        ...entry,
        id: `sprint-${Date.now()}`,
        date: new Date().toISOString(),
      };
      updateState((prev) => ({
        ...prev,
        sprintHistory: [newEntry, ...prev.sprintHistory].slice(0, 15),
        studyActivityDates: touchActivityDate(prev.studyActivityDates),
      }));
    },
    [updateState]
  );

  const toggleTopicCompleted = useCallback(
    (topicId: string) => {
      updateState((prev) => {
        const exists = prev.completedTopicIds.includes(topicId);
        const completedTopicIds = exists
          ? prev.completedTopicIds.filter((id) => id !== topicId)
          : [...prev.completedTopicIds, topicId];
        return {
          ...prev,
          completedTopicIds,
          studyActivityDates: exists
            ? prev.studyActivityDates
            : touchActivityDate(prev.studyActivityDates),
        };
      });
    },
    [updateState]
  );

  const setTopicCompleted = useCallback(
    (topicId: string, completed: boolean) => {
      updateState((prev) => {
        const exists = prev.completedTopicIds.includes(topicId);
        if (completed && !exists) {
          return {
            ...prev,
            completedTopicIds: [...prev.completedTopicIds, topicId],
            studyActivityDates: touchActivityDate(prev.studyActivityDates),
          };
        }
        if (!completed && exists) {
          return {
            ...prev,
            completedTopicIds: prev.completedTopicIds.filter(
              (id) => id !== topicId
            ),
          };
        }
        return prev;
      });
    },
    [updateState]
  );

  const toggleTopicBookmark = useCallback(
    (topicId: string) => {
      updateState((prev) => {
        const exists = prev.bookmarkedTopicIds.includes(topicId);
        const bookmarkedTopicIds = exists
          ? prev.bookmarkedTopicIds.filter((id) => id !== topicId)
          : [...prev.bookmarkedTopicIds, topicId];
        return { ...prev, bookmarkedTopicIds };
      });
    },
    [updateState]
  );

  const toggleVaultBookmark = useCallback(
    (vaultId: string) => {
      updateState((prev) => {
        const exists = prev.bookmarkedVaultIds.includes(vaultId);
        const bookmarkedVaultIds = exists
          ? prev.bookmarkedVaultIds.filter((id) => id !== vaultId)
          : [...prev.bookmarkedVaultIds, vaultId];
        return { ...prev, bookmarkedVaultIds };
      });
    },
    [updateState]
  );

  const markTopicRead = useCallback(
    (topicId: string) => {
      updateState((prev) => ({
        ...prev,
        lastReadTopicId: topicId,
        lastReadAt: new Date().toISOString(),
        studyActivityDates: touchActivityDate(prev.studyActivityDates),
      }));
    },
    [updateState]
  );

  const saveTopicNote = useCallback(
    (topicId: string, content: string) => {
      updateState((prev) => ({
        ...prev,
        topicNotes: {
          ...prev.topicNotes,
          [topicId]: {
            content,
            updatedAt: new Date().toISOString(),
          },
        },
        studyActivityDates:
          content.trim().length > 0
            ? touchActivityDate(prev.studyActivityDates)
            : prev.studyActivityDates,
      }));
    },
    [updateState]
  );

  const saveQuizAttempt = useCallback(
    (topicId: string, attempt: Omit<QuizAttempt, "updatedAt">) => {
      updateState((prev) => ({
        ...prev,
        quizAttempts: {
          ...prev.quizAttempts,
          [topicId]: {
            ...attempt,
            updatedAt: new Date().toISOString(),
          },
        },
        studyActivityDates: touchActivityDate(prev.studyActivityDates),
      }));
    },
    [updateState]
  );

  const resetQuizAttempt = useCallback(
    (topicId: string) => {
      updateState((prev) => {
        const nextQuizAttempts = { ...prev.quizAttempts };
        delete nextQuizAttempts[topicId];
        return {
          ...prev,
          quizAttempts: nextQuizAttempts,
        };
      });
    },
    [updateState]
  );

  const setFlashcardStatus = useCallback(
    (cardId: string, status: "mastered" | "review") => {
      updateState((prev) => ({
        ...prev,
        flashcardStatus: {
          ...prev.flashcardStatus,
          [cardId]: status,
        },
        studyActivityDates: touchActivityDate(prev.studyActivityDates),
      }));
    },
    [updateState]
  );

  const resetFlashcards = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      flashcardStatus: {},
    }));
  }, [updateState]);

  const savePyqPracticeAnswer = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      updateState((prev) => ({
        ...prev,
        pyqPracticeAnswers: {
          ...prev.pyqPracticeAnswers,
          [questionId]: {
            selectedIndex,
            isCorrect,
            updatedAt: new Date().toISOString(),
          },
        },
        studyActivityDates: touchActivityDate(prev.studyActivityDates),
      }));
    },
    [updateState]
  );

  const bulkSavePyqPracticeAnswers = useCallback(
    (
      entries: Array<{
        questionId: string;
        selectedIndex: number;
        isCorrect: boolean;
      }>
    ) => {
      if (entries.length === 0) return;
      updateState((prev) => {
        const now = new Date().toISOString();
        let changed = false;
        const nextAnswers = { ...prev.pyqPracticeAnswers };
        for (const entry of entries) {
          const existing = nextAnswers[entry.questionId];
          if (
            !existing ||
            existing.selectedIndex !== entry.selectedIndex ||
            existing.isCorrect !== entry.isCorrect
          ) {
            nextAnswers[entry.questionId] = {
              selectedIndex: entry.selectedIndex,
              isCorrect: entry.isCorrect,
              updatedAt: now,
            };
            changed = true;
          }
        }
        if (!changed) return prev;
        return {
          ...prev,
          pyqPracticeAnswers: nextAnswers,
          studyActivityDates: touchActivityDate(prev.studyActivityDates),
        };
      });
    },
    [updateState]
  );

  const clearBankPracticeAnswers = useCallback(
    (bank: "pyq" | "ugc" | "cuetUg") => {
      updateState((prev) => {
        if (bank === "pyq") {
          return { ...prev, pyqPracticeAnswers: {} };
        }
        if (bank === "ugc") {
          return { ...prev, ugcPracticeAnswers: {} };
        }
        return { ...prev, cuetUgPracticeAnswers: {} };
      });
    },
    [updateState]
  );

  const saveUgcPracticeAnswer = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      updateState((prev) => ({
        ...prev,
        ugcPracticeAnswers: {
          ...prev.ugcPracticeAnswers,
          [questionId]: {
            selectedIndex,
            isCorrect,
            updatedAt: new Date().toISOString(),
          },
        },
        studyActivityDates: touchActivityDate(prev.studyActivityDates),
      }));
    },
    [updateState]
  );

  const toggleUgcBookmark = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const exists = prev.bookmarkedUgcIds.includes(questionId);
        const bookmarkedUgcIds = exists
          ? prev.bookmarkedUgcIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedUgcIds, questionId];
        return { ...prev, bookmarkedUgcIds };
      });
    },
    [updateState]
  );

  const saveCuetUgPracticeAnswer = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      updateState((prev) => ({
        ...prev,
        cuetUgPracticeAnswers: {
          ...prev.cuetUgPracticeAnswers,
          [questionId]: {
            selectedIndex,
            isCorrect,
            updatedAt: new Date().toISOString(),
          },
        },
        studyActivityDates: touchActivityDate(prev.studyActivityDates),
      }));
    },
    [updateState]
  );

  const toggleCuetUgBookmark = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const exists = prev.bookmarkedCuetUgIds.includes(questionId);
        const bookmarkedCuetUgIds = exists
          ? prev.bookmarkedCuetUgIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedCuetUgIds, questionId];
        return { ...prev, bookmarkedCuetUgIds };
      });
    },
    [updateState]
  );

  const savePyqMockAttempt = useCallback(
    (paperId: PYQPaperId, attempt: Omit<PYQMockAttempt, "updatedAt">) => {
      updateState((prev) => ({
        ...prev,
        pyqMockAttempts: {
          ...prev.pyqMockAttempts,
          [paperId]: {
            ...attempt,
            updatedAt: new Date().toISOString(),
          },
        },
        studyActivityDates: touchActivityDate(prev.studyActivityDates),
      }));
    },
    [updateState]
  );

  const resetPyqMockAttempt = useCallback(
    (paperId: PYQPaperId) => {
      updateState((prev) => {
        const next = { ...prev.pyqMockAttempts };
        delete next[paperId];
        return { ...prev, pyqMockAttempts: next };
      });
    },
    [updateState]
  );

  const upsertMistakeEntry = useCallback(
    (
      questionId: string,
      patch?: Partial<Pick<MistakeEntry, "errorTag" | "takeaway" | "resolved">>
    ) => {
      updateState((prev) => {
        const existing = prev.mistakeNotebook[questionId];
        const now = new Date().toISOString();
        const nextEntry: MistakeEntry = {
          questionId,
          errorTag: patch?.errorTag ?? existing?.errorTag ?? "conceptual",
          takeaway: patch?.takeaway ?? existing?.takeaway ?? "",
          resolved: patch?.resolved ?? existing?.resolved ?? false,
          addedAt: existing?.addedAt ?? now,
          updatedAt: now,
        };
        return {
          ...prev,
          mistakeNotebook: {
            ...prev.mistakeNotebook,
            [questionId]: nextEntry,
          },
          studyActivityDates: touchActivityDate(prev.studyActivityDates),
        };
      });
    },
    [updateState]
  );

  const bulkAddMistakes = useCallback(
    (questionIds: string[], errorTag: MistakeErrorTag = "conceptual") => {
      updateState((prev) => {
        const now = new Date().toISOString();
        const nextNotebook = { ...prev.mistakeNotebook };
        for (const qId of questionIds) {
          const existing = nextNotebook[qId];
          nextNotebook[qId] = {
            questionId: qId,
            errorTag: existing?.errorTag ?? errorTag,
            takeaway: existing?.takeaway ?? "",
            resolved: false,
            addedAt: existing?.addedAt ?? now,
            updatedAt: now,
          };
        }
        return {
          ...prev,
          mistakeNotebook: nextNotebook,
          studyActivityDates: touchActivityDate(prev.studyActivityDates),
        };
      });
    },
    [updateState]
  );

  const removeMistakeEntry = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const next = { ...prev.mistakeNotebook };
        delete next[questionId];
        return { ...prev, mistakeNotebook: next };
      });
    },
    [updateState]
  );

  const togglePyqBookmark = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const exists = prev.bookmarkedPyqIds.includes(questionId);
        const bookmarkedPyqIds = exists
          ? prev.bookmarkedPyqIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedPyqIds, questionId];
        return { ...prev, bookmarkedPyqIds };
      });
    },
    [updateState]
  );

  const toggleTopperChecklist = useCallback(
    (itemId: string) => {
      updateState((prev) => {
        const exists = prev.topperChecklistIds.includes(itemId);
        const topperChecklistIds = exists
          ? prev.topperChecklistIds.filter((id) => id !== itemId)
          : [...prev.topperChecklistIds, itemId];
        return {
          ...prev,
          topperChecklistIds,
          studyActivityDates: touchActivityDate(prev.studyActivityDates),
        };
      });
    },
    [updateState]
  );

  const importProgress = useCallback((rawJson: string): boolean => {
    const imported = parseImportedProgressJson(rawJson);
    if (!imported) return false;
    if (!localStorageStudyAdapter.save(imported)) return false;
    applyThemeClass(imported.theme);
    setState(imported);
    return true;
  }, []);

  const resetAllProgress = useCallback(() => {
    const currentTheme = state.theme;
    const currentFontSize = state.preferredFontSize;
    const fresh: ExtendedStudyProgressState = {
      ...DEFAULT_STUDY_STATE,
      theme: currentTheme,
      preferredFontSize: currentFontSize,
    };
    localStorageStudyAdapter.save(fresh);
    setState(fresh);
  }, [state.theme, state.preferredFontSize]);

  const value = useMemo<StudyStoreContextValue>(
    () => ({
      state,
      hydrated,
      saveFailed,
      setDisplayName,
      setTheme,
      toggleTheme,
      setPreferredFontSize,
      setDailyGoalPyqs,
      setTargetExamDate,
      setPreferredTargetScore,
      recordSprintResult,
      toggleTopicCompleted,
      setTopicCompleted,
      toggleTopicBookmark,
      toggleVaultBookmark,
      markTopicRead,
      saveTopicNote,
      saveQuizAttempt,
      resetQuizAttempt,
      setFlashcardStatus,
      resetFlashcards,
      savePyqPracticeAnswer,
      bulkSavePyqPracticeAnswers,
      clearBankPracticeAnswers,
      saveUgcPracticeAnswer,
      toggleUgcBookmark,
      saveCuetUgPracticeAnswer,
      toggleCuetUgBookmark,
      savePyqMockAttempt,
      resetPyqMockAttempt,
      upsertMistakeEntry,
      bulkAddMistakes,
      removeMistakeEntry,
      togglePyqBookmark,
      toggleTopperChecklist,
      importProgress,
      resetAllProgress,
    }),
    [
      state,
      hydrated,
      saveFailed,
      setDisplayName,
      setTheme,
      toggleTheme,
      setPreferredFontSize,
      setDailyGoalPyqs,
      setTargetExamDate,
      setPreferredTargetScore,
      recordSprintResult,
      toggleTopicCompleted,
      setTopicCompleted,
      toggleTopicBookmark,
      toggleVaultBookmark,
      markTopicRead,
      saveTopicNote,
      saveQuizAttempt,
      resetQuizAttempt,
      setFlashcardStatus,
      resetFlashcards,
      savePyqPracticeAnswer,
      bulkSavePyqPracticeAnswers,
      clearBankPracticeAnswers,
      saveUgcPracticeAnswer,
      toggleUgcBookmark,
      saveCuetUgPracticeAnswer,
      toggleCuetUgBookmark,
      savePyqMockAttempt,
      resetPyqMockAttempt,
      upsertMistakeEntry,
      bulkAddMistakes,
      removeMistakeEntry,
      togglePyqBookmark,
      toggleTopperChecklist,
      importProgress,
      resetAllProgress,
    ]
  );

  return (
    <StudyStoreContext.Provider value={value}>
      {children}
    </StudyStoreContext.Provider>
  );
}

export function useStudyStore() {
  const ctx = useContext(StudyStoreContext);
  if (!ctx) {
    throw new Error("useStudyStore must be used inside StudyStoreProvider");
  }
  return ctx;
}
