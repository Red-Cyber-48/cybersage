"use client";

import Link from "next/link";
import { scamSlugs } from "@/content/scams";
import { shortTitles, skillStates } from "@/content/skills";
import type { Student } from "@/lib/follow-up";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { getBestResult, getSkillState } from "@/lib/progress";
import { stateIcons } from "../state-icons";
import { Icon } from "../icons";
import styles from "./GradeBook.module.css";

const texts = {
  fr: {
    title: "Le carnet de notes",
    caption: "Meilleure note de chaque élève, sur 3. Une note de 2 ou 3 valide la leçon.",
    student: "Élève",
    legend: "Signes :",
  },
  en: {
    title: "The gradebook",
    caption: "Best grade of each student, out of 3. A grade of 2 or 3 passes the lesson.",
    student: "Student",
    legend: "Signs:",
  },
};

/** One line per student, one column per lesson: the best grade and what it means. */
export function GradeBook({ lang, students }: { lang: Lang; students: Student[] }) {
  const text = texts[lang];
  if (students.length === 0) return null;

  return (
    <section>
      <h2>{text.title}</h2>
      {/* The table is wider than a phone: it scrolls inside its own frame. */}
      <div className={styles.frame} tabIndex={0} role="region" aria-label={text.title}>
        <table className={styles.table}>
          <caption>{text.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{text.student}</th>
              {scamSlugs.map((slug) => (
                <th key={slug} scope="col">
                  {shortTitles[lang][slug]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <th scope="row">
                  <Link href={toPath(lang, `/suivi/eleve?id=${student.id}`)}>
                    {student.display_name}
                  </Link>
                </th>
                {scamSlugs.map((slug) => {
                  const best = getBestResult(student.results, slug);
                  const state = getSkillState(student.results, slug);
                  const icon = stateIcons[state];
                  return (
                    <td key={slug}>
                      {best && icon ? (
                        <span className={`${styles.grade} ${styles[state]}`}>
                          {best.score}
                          <Icon name={icon} className={styles.icon} />
                          <span className="visually-hidden">{skillStates[lang][state]}</span>
                        </span>
                      ) : (
                        <span className="visually-hidden">{skillStates[lang]["not-seen"]}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.legend}>
        {text.legend}{" "}
        <span className={`${styles.grade} ${styles.acquired}`}>
          <Icon name="check" className={styles.icon} />
        </span>{" "}
        {skillStates[lang].acquired}{" "}
        <span className={`${styles.grade} ${styles.learning}`}>
          <Icon name="clock" className={styles.icon} />
        </span>{" "}
        {skillStates[lang].learning}, {skillStates[lang]["to-review"].toLowerCase()}
      </p>
    </section>
  );
}
