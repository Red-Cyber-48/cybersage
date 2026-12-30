import assert from "node:assert/strict";
import { test } from "node:test";
import type { FullLesson, LessonScreen } from "../content/types.ts";
import { getCurrentPart, getPartStart, toSteps } from "../lib/lesson-steps.ts";

const screen: LessonScreen = { kind: "phrases", title: "Title", phrases: [] };
const lesson: FullLesson = [
  { id: "understand", screens: [screen, screen], remember: "One" },
  { id: "spot", screens: [screen], remember: "Two" },
  { id: "react", screens: [screen], remember: "Three" },
];
// 0 and 1: understand, 2: pause, 3: spot, 4: pause, 5: react, 6: pause, then the questions.
const steps = toSteps(lesson);

test("each part ends with a pause", () => {
  assert.deepEqual(
    steps.map((step) => step.kind),
    ["screen", "screen", "pause", "screen", "pause", "screen", "pause"],
  );
});

test("each part has its start, and the questions come after everything", () => {
  assert.deepEqual([0, 1, 2, 3].map((part) => getPartStart(steps, part)), [0, 3, 5, 7]);
});

test("a part is done as soon as its pause is reached", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map((position) => getCurrentPart(steps, position)), [0, 0, 1, 1, 2, 2, 3, 3]);
});
