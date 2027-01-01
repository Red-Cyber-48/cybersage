/** Learning results: types and calculations. Nothing here touches the browser. */

export type Result = {
  id: string;
  /** A lesson (address of the scam page), "quiz", "duo" or "simulator". */
  activity: string;
  score: number;
  total: number;
  completedAt: string;
};

export type Progress = {
  results: Result[];
  /** Screen where each unfinished lesson was left. */
  positions: Record<string, number>;
  /** Seconds of study for each day, such as "2026-12-30". */
  studySeconds: Record<string, number>;
};

export const EMPTY_PROGRESS: Progress = { results: [], positions: {}, studySeconds: {} };

/** A lesson is passed with at least two good answers out of three. */
export function isPassed(result: Pick<Result, "score" | "total">): boolean {
  return result.score / result.total >= 2 / 3;
}

export function getAttempts(results: Result[], activity: string): Result[] {
  return results
    .filter((result) => result.activity === activity)
    .sort((a, b) => a.completedAt.localeCompare(b.completedAt));
}

export function getBestResult(results: Result[], activity: string): Result | undefined {
  return getAttempts(results, activity).reduce<Result | undefined>(
    (best, result) =>
      !best || result.score / result.total > best.score / best.total ? result : best,
    undefined,
  );
}

/**
 * Spaced review: a lesson comes back just before it is forgotten.
 * Each success moves the next review further away, a mistake brings it back to the start.
 */
const REVIEW_AFTER_DAYS = [3, 10, 30, 90];
const DAY = 24 * 60 * 60 * 1000;

/** Date of the next review. Undefined while the lesson has never been passed. */
export function getReviewDate(results: Result[], slug: string): Date | undefined {
  const attempts = getAttempts(results, slug);
  const firstPass = attempts.findIndex(isPassed);
  if (firstPass === -1) return undefined;

  let level = -1;
  for (const attempt of attempts.slice(firstPass)) {
    level = isPassed(attempt) ? Math.min(level + 1, REVIEW_AFTER_DAYS.length - 1) : 0;
  }
  const last = attempts[attempts.length - 1];
  return new Date(new Date(last.completedAt).getTime() + REVIEW_AFTER_DAYS[level] * DAY);
}

export function getLessonsToReview(
  results: Result[],
  slugs: readonly string[],
  now = new Date(),
): string[] {
  return slugs.filter((slug) => {
    const date = getReviewDate(results, slug);
    return date !== undefined && date <= now;
  });
}

/** What someone can do, seen from their results. Each lesson teaches one skill. */
export type SkillState = "not-seen" | "learning" | "to-review" | "acquired";

export function getSkillState(results: Result[], slug: string, now = new Date()): SkillState {
  const attempts = getAttempts(results, slug);
  if (attempts.length === 0) return "not-seen";
  if (!attempts.some(isPassed)) return "learning";
  return getLessonsToReview(results, [slug], now).length > 0 ? "to-review" : "acquired";
}

/** A lesson on the line: behind, where the person is, worth seeing again, or still to come. */
export type StopState = "done" | "now" | "review" | "later";

export function getStopState(results: Result[], slug: string, nextSlug?: string): StopState {
  if (slug === nextSlug) return "now";
  const skill = getSkillState(results, slug);
  return skill === "to-review" ? "review" : skill === "acquired" ? "done" : "later";
}

export type LessonState = "todo" | "started" | "retry" | "passed";

export function getLessonState(progress: Progress, slug: string): LessonState {
  const best = getBestResult(progress.results, slug);
  if (best && isPassed(best)) return "passed";
  if (progress.positions[slug]) return "started";
  return best ? "retry" : "todo";
}

/** The lesson to suggest: first the one already started, then the first one not passed. */
export function getNextLesson(progress: Progress, slugs: readonly string[]): string | undefined {
  return (
    slugs.find((slug) => getLessonState(progress, slug) === "started") ??
    slugs.find((slug) => getLessonState(progress, slug) !== "passed")
  );
}

export function countPassed(results: Result[], slugs: readonly string[]): number {
  return slugs.filter((slug) => {
    const best = getBestResult(results, slug);
    return best !== undefined && isPassed(best);
  }).length;
}

/** Day in the person's own time zone, written "2026-12-30". */
export function toDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Total seconds between two days, both included. */
export function sumSeconds(studySeconds: Record<string, number>, from = "", to = "9999"): number {
  return Object.entries(studySeconds)
    .filter(([day]) => day >= from && day <= to)
    .reduce((total, [, seconds]) => total + seconds, 0);
}

/** Puts together what is on the device and what comes from the database. */
export function mergeProgress(local: Progress, remote: Progress): Progress {
  const results = new Map([...remote.results, ...local.results].map((item) => [item.id, item]));
  return {
    results: [...results.values()],
    positions: { ...remote.positions, ...local.positions },
    studySeconds: remote.studySeconds,
  };
}
