import assert from "node:assert/strict";
import { test } from "node:test";
import { getInactiveDays, getStuckLessons } from "../lib/alerts.ts";
import { getLabelStatus, getThemeScores } from "../lib/groups.ts";
import {
  countPassed,
  EMPTY_PROGRESS,
  getBestResult,
  getLessonsToReview,
  getLessonState,
  getNextLesson,
  getReviewDate,
  getSkillState,
  mergeProgress,
  sumSeconds,
  type Result,
} from "../lib/progress.ts";

let nextId = 0;
const result = (activity: string, score: number, day: string): Result => ({
  id: String(nextId++),
  activity,
  score,
  total: 3,
  completedAt: `${day}T10:00:00.000Z`,
});
const day = (date?: Date) => date?.toISOString().slice(0, 10);

test("a lesson is passed with two good answers out of three", () => {
  const results = [result("a", 1, "2026-01-01"), result("b", 2, "2026-01-01")];
  assert.equal(countPassed(results, ["a", "b", "c"]), 1);
  assert.equal(getBestResult([result("a", 3, "2026-01-01"), result("a", 1, "2026-01-02")], "a")?.score, 3);
});

test("next lesson: the one already started, then the first one not passed", () => {
  const results = [result("a", 3, "2026-01-01")];
  assert.equal(getNextLesson(EMPTY_PROGRESS, ["a", "b"]), "a");
  assert.equal(getNextLesson({ ...EMPTY_PROGRESS, results }, ["a", "b", "c"]), "b");
  assert.equal(getNextLesson({ ...EMPTY_PROGRESS, results, positions: { c: 2 } }, ["a", "b", "c"]), "c");
  assert.equal(getNextLesson({ ...EMPTY_PROGRESS, results }, ["a"]), undefined);
  assert.equal(getLessonState({ ...EMPTY_PROGRESS, results: [result("a", 0, "2026-01-01")] }, "a"), "retry");
});

test("spaced review: each success moves the next date further, a mistake brings it back", () => {
  const first = result("a", 3, "2026-01-01");
  const second = result("a", 3, "2026-01-05");
  assert.equal(getReviewDate([result("a", 1, "2026-01-01")], "a"), undefined);
  assert.equal(day(getReviewDate([first], "a")), "2026-01-04");
  assert.equal(day(getReviewDate([first, second], "a")), "2026-01-15");
  assert.equal(day(getReviewDate([first, second, result("a", 0, "2026-01-20")], "a")), "2026-01-23");
  assert.deepEqual(getLessonsToReview([first], ["a", "b"], new Date("2026-01-03T12:00:00Z")), []);
  assert.deepEqual(getLessonsToReview([first], ["a", "b"], new Date("2026-01-04T12:00:00Z")), ["a"]);
});

test("skills: not seen, learning, acquired, then to review", () => {
  const now = new Date("2026-01-02T00:00:00Z");
  assert.equal(getSkillState([], "a", now), "not-seen");
  assert.equal(getSkillState([result("a", 1, "2026-01-01")], "a", now), "learning");
  assert.equal(getSkillState([result("a", 3, "2026-01-01")], "a", now), "acquired");
  assert.equal(getSkillState([result("a", 3, "2025-12-01")], "a", now), "to-review");
});

test("synchronisation: results are never lost nor counted twice", () => {
  const shared = result("a", 3, "2026-01-01");
  const merged = mergeProgress(
    { results: [shared, result("b", 1, "2026-01-02")], positions: { b: 1 }, studySeconds: {} },
    { results: [shared], positions: { b: 3, c: 2 }, studySeconds: { "2026-01-01": 60 } },
  );
  assert.equal(merged.results.length, 2);
  assert.deepEqual(merged.positions, { b: 1, c: 2 });
});

test("study time is added between two days", () => {
  const seconds = { "2026-01-01": 60, "2026-01-15": 30, "2026-02-01": 10 };
  assert.equal(sumSeconds(seconds), 100);
  assert.equal(sumSeconds(seconds, "2026-01-02", "2026-01-31"), 30);
});

test("alerts: stuck after two failures, inactive since the last activity", () => {
  const failures = [result("a", 0, "2026-01-01"), result("a", 1, "2026-01-02")];
  assert.deepEqual(getStuckLessons(failures, ["a", "b"]), ["a"]);
  assert.deepEqual(getStuckLessons([...failures, result("a", 3, "2026-01-03")], ["a"]), []);
  const now = new Date("2026-01-20T12:00:00Z");
  const student = { created_at: "2025-12-01T00:00:00Z" };
  assert.equal(getInactiveDays(student, failures, ["2026-01-05"], now), 15);
  assert.equal(getInactiveDays(student, [], [], now), 50);
});

test("group chart: average of the last try of each student", () => {
  const students = [
    { studentId: "1", results: [result("a", 0, "2026-01-01"), result("a", 3, "2026-01-02")] },
    { studentId: "2", results: [result("a", 0, "2026-01-01")] },
  ];
  assert.deepEqual(getThemeScores(students, ["a", "b"]), [
    { slug: "a", percent: 50, studentCount: 2 },
    { slug: "b", percent: null, studentCount: 0 },
  ]);
});

test("label: three students at least, and three quarters of the group", () => {
  const passed = (id: string) => ({ studentId: id, results: [result("a", 3, "2026-01-01")] });
  const waiting = (id: string) => ({ studentId: id, results: [] });
  assert.equal(getLabelStatus([passed("1"), passed("2")], ["a"]).isEarned, false);
  assert.equal(getLabelStatus([passed("1"), passed("2"), passed("3")], ["a"]).isEarned, true);
  const group = [passed("1"), passed("2"), passed("3"), waiting("4"), waiting("5")];
  assert.deepEqual(getLabelStatus(group, ["a"]), { finished: 3, needed: 4, isEarned: false });
});
