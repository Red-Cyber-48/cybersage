"use client";

import { useState } from "react";
import { scamSlugs } from "@/content/scams";
import type { Profile } from "@/lib/account";
import type { FollowUp, Student } from "@/lib/follow-up";
import { formatDate, formatDuration, type Lang } from "@/lib/i18n";
import { countPassed, sumSeconds, toDay } from "@/lib/progress";
import { SITE_NAME } from "@/lib/site";
import { PrintButton } from "../PrintButton";
import { FollowUpGate } from "./FollowUpGate";
import styles from "./MonthlyReport.module.css";
import { ThemeChart } from "./ThemeChart";

const texts = {
  fr: {
    title: "Le rapport du mois",
    lead: "Choisissez un mois, puis imprimez. Dans la fenêtre d'impression, vous pouvez aussi choisir « Enregistrer en PDF ».",
    month: "Mois",
    group: "Groupe",
    all: "Tous les élèves",
    print: "Imprimer ou enregistrer en PDF",
    heading: (month: string) => `Rapport de ${month}`,
    facts: { students: "Élèves", active: "Actifs ce mois-ci", time: "Temps de cours", passed: "Leçons validées ce mois-ci" },
    table: "Élève par élève",
    columns: { name: "Élève", time: "Temps du mois", month: "Validées ce mois-ci", total: "Total validé" },
    chartNote: "Le graphique porte sur le dernier essai de chaque élève, tous mois confondus.",
    printed: (date: string) => `Édité le ${date} avec ${SITE_NAME}. Document à usage interne : il contient des prénoms et des notes.`,
    empty: "Aucun élève dans ce groupe.",
  },
  en: {
    title: "The monthly report",
    lead: "Choose a month, then print. In the print window, you can also choose “Save as PDF”.",
    month: "Month",
    group: "Group",
    all: "All students",
    print: "Print or save as PDF",
    heading: (month: string) => `Report for ${month}`,
    facts: { students: "Students", active: "Active this month", time: "Study time", passed: "Lessons passed this month" },
    table: "Student by student",
    columns: { name: "Student", time: "Time this month", month: "Passed this month", total: "Total passed" },
    chartNote: "The chart is about the last try of each student, whatever the month.",
    printed: (date: string) => `Made on ${date} with ${SITE_NAME}. For internal use: it contains first names and grades.`,
    empty: "No student in this group.",
  },
};

const MONTH_COUNT = 12;

/** The last twelve months, written "2026-12", the current one first. */
function getMonths(now = new Date()): string[] {
  return Array.from({ length: MONTH_COUNT }, (_, index) =>
    toDay(new Date(now.getFullYear(), now.getMonth() - index, 1)).slice(0, 7),
  );
}

function formatMonth(month: string, lang: Lang): string {
  const [year, number] = month.split("-").map(Number);
  return new Date(year, number - 1, 1).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    month: "long",
    year: "numeric",
  });
}

/** Lessons passed for the first time during this month. */
function countPassedIn(student: Student, month: string): number {
  const before = student.results.filter((result) => toDay(new Date(result.completedAt)) < month);
  const until = student.results.filter(
    (result) => toDay(new Date(result.completedAt)).slice(0, 7) <= month,
  );
  return countPassed(until, scamSlugs) - countPassed(before, scamSlugs);
}

export function MonthlyReport({ lang }: { lang: Lang }) {
  return (
    <FollowUpGate lang={lang}>{(space) => <Report lang={lang} {...space} />}</FollowUpGate>
  );
}

function Report({ lang, profile, data }: { lang: Lang; profile: Profile; data: FollowUp }) {
  const text = texts[lang];
  const [months] = useState(() => getMonths());
  const [month, setMonth] = useState(months[0]);
  const [groupId, setGroupId] = useState("");

  const group = data.groups.find((item) => item.id === groupId);
  const students = group
    ? data.students.filter((student) => student.groupIds.includes(group.id))
    : data.students;
  const lines = students.map((student) => ({
    student,
    seconds: sumSeconds(student.studySeconds, `${month}-01`, `${month}-31`),
    passedInMonth: countPassedIn(student, month),
    passed: countPassed(student.results, scamSlugs),
    isActive:
      sumSeconds(student.studySeconds, `${month}-01`, `${month}-31`) > 0 ||
      student.results.some((result) => toDay(new Date(result.completedAt)).startsWith(month)),
  }));
  const total = (key: "seconds" | "passedInMonth") =>
    lines.reduce((sum, line) => sum + line[key], 0);

  return (
    <>
      <div className="no-print">
        <h1>{text.title}</h1>
        <p className="lead prose">{text.lead}</p>
        <div className={styles.filters}>
          <div className="field">
            <label htmlFor="month">{text.month}</label>
            <select id="month" value={month} onChange={(event) => setMonth(event.target.value)}>
              {months.map((item) => (
                <option key={item} value={item}>
                  {formatMonth(item, lang)}
                </option>
              ))}
            </select>
          </div>
          {data.groups.length > 0 && (
            <div className="field">
              <label htmlFor="report-group">{text.group}</label>
              <select
                id="report-group"
                value={groupId}
                onChange={(event) => setGroupId(event.target.value)}
              >
                <option value="">{text.all}</option>
                {data.groups.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        <PrintButton label={text.print} />
      </div>

      <article className={styles.report}>
        <p className={styles.owner}>
          {profile.display_name}
          {group && `, ${group.name}`}
        </p>
        <h2 className={styles.title}>{text.heading(formatMonth(month, lang))}</h2>
        <dl className={styles.facts}>
          <div>
            <dt>{text.facts.students}</dt>
            <dd>{lines.length}</dd>
          </div>
          <div>
            <dt>{text.facts.active}</dt>
            <dd>{lines.filter((line) => line.isActive).length}</dd>
          </div>
          <div>
            <dt>{text.facts.time}</dt>
            <dd>{formatDuration(total("seconds"))}</dd>
          </div>
          <div>
            <dt>{text.facts.passed}</dt>
            <dd>{total("passedInMonth")}</dd>
          </div>
        </dl>

        {lines.length === 0 ? (
          <p>{text.empty}</p>
        ) : (
          <>
            <ThemeChart lang={lang} students={students} />
            <p>{text.chartNote}</p>
            <h2>{text.table}</h2>
            <div className={styles.frame} tabIndex={0} role="region" aria-label={text.table}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">{text.columns.name}</th>
                    <th scope="col">{text.columns.time}</th>
                    <th scope="col">{text.columns.month}</th>
                    <th scope="col">{text.columns.total}</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.student.id}>
                      <th scope="row">{line.student.display_name}</th>
                      <td>{formatDuration(line.seconds)}</td>
                      <td>{line.passedInMonth}</td>
                      <td>
                        {line.passed} / {scamSlugs.length}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        <p className={styles.footer}>{text.printed(formatDate(new Date(), lang))}</p>
      </article>
    </>
  );
}
