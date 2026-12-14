import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_STUDY_STATE, computeStudyStreaks, exportProgressJson,
  parseImportedProgressJson, sanitizeStudyState, touchActivityDate,
} from "../src/lib/storage.ts";
import { sampleQuestions } from "../src/lib/sprint.ts";

test("a backup preserves settings, practice and a partially completed mock", () => {
  const state = structuredClone(DEFAULT_STUDY_STATE);
  state.displayName = "Test Student";
  state.dailyGoalPyqs = 25;
  state.bookmarkedPyqIds.push("2025-q1");
  const updatedAt = new Date().toISOString();
  state.pyqPracticeAnswers["2025-q1"] = { selectedIndex: 1, isCorrect: true, updatedAt };
  state.pyqMockAttempts["2025"] = {
    paperId: "2025", answers: {"2025-q1": 1}, visitedIds: ["2025-q1", "2025-q3"],
    currentIndex: 2, reviewFlags: ["2025-q1"], submitted: false, elapsedSeconds: 61,
    score: 4, maxPossibleScore: 300, correct: 1, wrong: 0, unattempted: 74, updatedAt,
  };
  assert.deepEqual(parseImportedProgressJson(exportProgressJson(state)), state);
});

test("unrelated JSON and unsupported versions cannot overwrite a study profile", () => {
  for (const file of ["{}", '{"data":{}}', "bad json", "null", "[]",
    JSON.stringify({ ...DEFAULT_STUDY_STATE, version: 100 })]) {
    assert.equal(parseImportedProgressJson(file), null);
  }
});

test("earlier profiles load safely and invalid values fall back to defaults", () => {
  const result = sanitizeStudyState({version: 3, dailyGoalPyqs: -1,
    bookmarkedPyqIds: ["x", "x", 0], pyqMockAttempts: {"2024": {answers:{}}}});
  assert.equal(result.displayName, "");
  assert.equal(result.dailyGoalPyqs, DEFAULT_STUDY_STATE.dailyGoalPyqs);
  assert.equal(result.pyqMockAttempts["2024"].currentIndex, 0);
  assert.deepEqual(result.bookmarkedPyqIds, ["x"]);
});

test("activity is counted once per local day, including consecutive days across years", () => {
  const date = new Date(2025, 0, 1, 21);
  const dates = touchActivityDate(touchActivityDate(["2024-12-31"], date), date);
  assert.deepEqual(dates, ["2024-12-31", "2025-01-01"]);
  assert.equal(computeStudyStreaks(dates).longestStreak, 2);
});

test("a sprint draws distinct questions only from its matching pool", () => {
  const pool = Object.freeze(["a", "b", "c"]);
  assert.deepEqual(sampleQuestions([], 10), []);
  assert.deepEqual(sampleQuestions(pool, 25).sort(), [...pool]);
  const pair = sampleQuestions(pool, 2);
  assert.equal(new Set(pair).size, 2);
  assert.ok(pair.every(item => pool.includes(item)));
});
