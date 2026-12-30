import { getBestResult, isPassed, type Result } from "./progress.ts";

/** Calculations for a whole group: chart of difficulties and label. */

export type ThemeScore = {
  slug: string;
  /** Good answers out of 100, for the last try of each student. Null: nobody tried yet. */
  percent: number | null;
  studentCount: number;
};

export type StudentResults = { studentId: string; results: Result[] };

/** Average of the last try of each student, for each lesson. */
export function getThemeScores(students: StudentResults[], slugs: readonly string[]): ThemeScore[] {
  return slugs.map((slug) => {
    const lastTries = students.flatMap(({ results }) => {
      const tries = results
        .filter((result) => result.activity === slug)
        .sort((a, b) => b.completedAt.localeCompare(a.completedAt));
      return tries.slice(0, 1);
    });
    const sum = lastTries.reduce((total, result) => total + result.score / result.total, 0);
    return {
      slug,
      percent: lastTries.length === 0 ? null : Math.round((sum / lastTries.length) * 100),
      studentCount: lastTries.length,
    };
  });
}

/** The label asks for at least three students, and three quarters of them with every lesson passed. */
export const LABEL_MIN_STUDENTS = 3;
export const LABEL_MIN_SHARE = 0.75;

export function getLabelStatus(students: StudentResults[], slugs: readonly string[]) {
  const finished = students.filter(({ results }) =>
    slugs.every((slug) => {
      const best = getBestResult(results, slug);
      return best !== undefined && isPassed(best);
    }),
  ).length;
  const needed = Math.max(LABEL_MIN_STUDENTS, Math.ceil(students.length * LABEL_MIN_SHARE));
  return { finished, needed, isEarned: finished >= needed };
}
