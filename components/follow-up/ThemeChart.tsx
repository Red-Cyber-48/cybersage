"use client";

import { shortTitles } from "@/content/skills";
import { scamSlugs } from "@/content/scams";
import { getThemeScores } from "@/lib/groups";
import type { Student } from "@/lib/follow-up";
import type { Lang } from "@/lib/i18n";
import styles from "./ThemeChart.module.css";

const texts = {
  fr: {
    title: "Les thèmes à retravailler",
    caption: "Part de bonnes réponses au dernier essai de chaque élève. Les thèmes les plus difficiles sont en haut.",
    theme: "Thème",
    score: "Bonnes réponses",
    count: (count: number) => (count > 1 ? `${count} élèves` : `${count} élève`),
    none: "Aucun essai",
    empty: "Le graphique apparaîtra après la première leçon terminée.",
  },
  en: {
    title: "Themes to work on",
    caption: "Share of right answers at the last try of each student. The hardest themes are at the top.",
    theme: "Theme",
    score: "Right answers",
    count: (count: number) => (count === 1 ? `${count} student` : `${count} students`),
    none: "No try yet",
    empty: "The chart will appear after the first finished lesson.",
  },
};

/**
 * Horizontal bars, all in the same color: there is only one measure.
 * It is a real table, so a screen reader or a printer gets the same information.
 */
export function ThemeChart({ lang, students }: { lang: Lang; students: Student[] }) {
  const text = texts[lang];
  const scores = getThemeScores(
    students.map((student) => ({ studentId: student.id, results: student.results })),
    scamSlugs,
  ).sort((a, b) => (a.percent ?? 101) - (b.percent ?? 101));

  return (
    <section>
      <h2>{text.title}</h2>
      {scores.every((score) => score.percent === null) ? (
        <p>{text.empty}</p>
      ) : (
        <table className={styles.chart}>
          <caption>{text.caption}</caption>
          <thead className="visually-hidden">
            <tr>
              <th scope="col">{text.theme}</th>
              <th scope="col">{text.score}</th>
            </tr>
          </thead>
          <tbody>
            {scores.map(({ slug, percent, studentCount }) => (
              <tr key={slug}>
                <th scope="row">{shortTitles[lang][slug]}</th>
                <td>
                  {percent === null ? (
                    <span className={styles.none}>{text.none}</span>
                  ) : (
                    <span className={styles.track}>
                      <span className={styles.bar} style={{ width: `${percent}%` }} />
                      <span className={styles.value}>
                        {percent}&nbsp;% <span>({text.count(studentCount)})</span>
                      </span>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
