import { getAttempts, isPassed, type Result } from "./progress.ts";

/** Reasons to call a student. Used on the follow-up pages and by the daily notifications. */

export const INACTIVE_DAYS = 14;

const DAY = 24 * 60 * 60 * 1000;

/** Lessons tried at least twice, without success the last two times. */
export function getStuckLessons(results: Result[], slugs: readonly string[]): string[] {
  return slugs.filter((slug) => {
    const attempts = getAttempts(results, slug);
    const isAlreadyPassed = attempts.some(isPassed);
    return !isAlreadyPassed && attempts.length >= 2;
  });
}

/** Whole days since the last activity. Someone who never started counts from their first day. */
export function getInactiveDays(
  student: { created_at: string },
  results: Result[],
  studyDays: string[],
  now = new Date(),
): number {
  const dates = [
    student.created_at,
    ...results.map((result) => result.completedAt),
    ...studyDays,
  ].map((date) => new Date(date).getTime());
  return Math.max(0, Math.floor((now.getTime() - Math.max(...dates)) / DAY));
}
