import type { FullLesson, LessonScreen, PartId } from "../content/types.ts";

/** The four parts of a full lesson. The last one is the three questions. */
export const partIds = ["understand", "spot", "react", "check"] as const;

/** One step of the lesson: a screen, or the pause at the end of a part. */
export type FullStep =
  | { kind: "screen"; part: number; index: number; count: number; screen: LessonScreen }
  | { kind: "pause"; part: number; id: PartId; remember: string };

/** All the steps before the questions, in order. */
export function toSteps(lesson: FullLesson): FullStep[] {
  return lesson.flatMap((part, partIndex): FullStep[] => [
    ...part.screens.map((screen, index) => ({
      kind: "screen" as const,
      part: partIndex,
      index,
      count: part.screens.length,
      screen,
    })),
    { kind: "pause", part: partIndex, id: part.id, remember: part.remember },
  ]);
}

/** Where a part starts. The questions start right after the last step. */
export function getPartStart(steps: FullStep[], part: number): number {
  const start = steps.findIndex((step) => step.part === part);
  return start === -1 ? steps.length : start;
}

/** The part to do now, from the furthest step reached. A pause already belongs to the next part. */
export function getCurrentPart(steps: FullStep[], position: number): number {
  const step = steps[position];
  if (!step) return partIds.length - 1;
  return step.kind === "pause" ? step.part + 1 : step.part;
}
