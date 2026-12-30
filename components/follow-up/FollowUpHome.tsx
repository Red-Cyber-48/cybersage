"use client";

import { useState } from "react";
import Link from "next/link";
import { scamSlugs } from "@/content/scams";
import { shortTitles } from "@/content/skills";
import type { Profile } from "@/lib/account";
import {
  addGroup,
  deleteGroup,
  getAlerts,
  getLastActivity,
  type Alert,
  type FollowUp,
  type Group,
  type Student,
} from "@/lib/follow-up";
import { formatDate, formatDuration, type Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { countPassed, sumSeconds } from "@/lib/progress";
import { useDoubts } from "@/lib/use-doubts";
import { ConfirmButton } from "../ConfirmButton";
import { Icon } from "../icons";
import { AlertMark } from "../marks";
import { NotificationToggle } from "../NotificationToggle";
import { DoubtInbox } from "./DoubtInbox";
import styles from "./FollowUpHome.module.css";
import { FollowUpGate } from "./FollowUpGate";
import { GradeBook } from "./GradeBook";
import { ThemeChart } from "./ThemeChart";

const texts = {
  fr: {
    title: "Mon espace de suivi",
    empty: "Vous ne suivez encore personne. Ajoutez une première personne : cela prend une minute.",
    add: "Ajouter un élève",
    notify: "Recevoir une alerte quand quelqu’un a un doute, bloque sur une leçon ou ne vient plus.",
    alerts: "À encourager",
    stuck: (name: string, lessons: string) => `${name} bloque sur : ${lessons}.`,
    inactive: (name: string, days: number) => `${name} : aucune visite depuis ${days} jours.`,
    students: "Mes élèves",
    group: "Groupe",
    all: "Tous les élèves",
    newGroup: "Créer un groupe",
    groupName: "Nom du groupe",
    save: "Créer",
    cancel: "Annuler",
    deleteGroup: "Supprimer ce groupe",
    deleteGroupQuestion: (name: string) => `Le groupe « ${name} » va disparaître. Les élèves et leurs notes restent. Supprimer le groupe ?`,
    emptyGroup: "Ce groupe est vide. Ouvrez la page d’un élève pour l’y ajouter.",
    lessons: (count: number) => `${count} ${count > 1 ? "leçons validées" : "leçon validée"} sur ${scamSlugs.length}`,
    time: (duration: string) => `${duration} de cours`,
    last: (date: string) => `Dernière visite le ${date}`,
    never: "Pas encore commencé",
    notConnected: "N’a pas encore utilisé son numéro",
    more: "Autres outils",
    report: "Le rapport du mois",
    label: "Le label de l’établissement",
    settings: "Mon profil et mon téléphone",
    failed: "Cela n’a pas marché. Réessayez dans un moment.",
  },
  en: {
    title: "My follow-up space",
    empty: "You do not follow anyone yet. Add a first person: it takes a minute.",
    add: "Add a student",
    notify: "Be notified when someone has a doubt, is stuck on a lesson or stops coming.",
    alerts: "Needs encouragement",
    stuck: (name: string, lessons: string) => `${name} is stuck on: ${lessons}.`,
    inactive: (name: string, days: number) => `${name} has not come for ${days} days.`,
    students: "My students",
    group: "Group",
    all: "All students",
    newGroup: "Create a group",
    groupName: "Name of the group",
    save: "Create",
    cancel: "Cancel",
    deleteGroup: "Delete this group",
    deleteGroupQuestion: (name: string) => `The group “${name}” will disappear. The students and their grades stay. Delete the group?`,
    emptyGroup: "This group is empty. Open a student’s page to add them to it.",
    lessons: (count: number) => `${count} of ${scamSlugs.length} lessons passed`,
    time: (duration: string) => `${duration} of study`,
    last: (date: string) => `Last visit on ${date}`,
    never: "Not started yet",
    notConnected: "Has not used their number yet",
    more: "Other tools",
    report: "The monthly report",
    label: "The label of the organisation",
    settings: "My profile and my phone number",
    failed: "It did not work. Try again in a moment.",
  },
};

export function FollowUpHome({ lang }: { lang: Lang }) {
  return (
    <FollowUpGate lang={lang} isHome>
      {(space) => <Home lang={lang} {...space} />}
    </FollowUpGate>
  );
}

function Home({ lang, profile, data }: { lang: Lang; profile: Profile; data: FollowUp }) {
  const text = texts[lang];
  const { doubts, refresh } = useDoubts(true);
  const [groupId, setGroupId] = useState("");
  const isOrganisation = profile.role === "organisation";

  const group = data.groups.find((item) => item.id === groupId);
  const students = group
    ? data.students.filter((student) => student.groupIds.includes(group.id))
    : data.students;

  return (
    <>
      <h1>{isOrganisation ? profile.display_name : text.title}</h1>
      <DoubtInbox
        lang={lang}
        doubts={doubts}
        students={data.students}
        onAnswered={() => void refresh()}
      />
      {data.students.length === 0 && <p className="lead prose">{text.empty}</p>}
      <Link href={toPath(lang, "/suivi/ajouter")} className="button">
        {text.add}
      </Link>

      {data.students.length > 0 && (
        <>
          <Alerts lang={lang} alerts={getAlerts(data.students, scamSlugs)} />
          <section>
            <h2>{text.students}</h2>
            {isOrganisation && (
              <GroupBar
                lang={lang}
                groups={data.groups}
                group={group}
                onChoose={(id) => setGroupId(id)}
              />
            )}
            {students.length === 0 && <p>{text.emptyGroup}</p>}
            <ul className={styles.students}>
              {students.map((student) => (
                <StudentLine key={student.id} lang={lang} student={student} />
              ))}
            </ul>
          </section>
          <GradeBook lang={lang} students={students} />
          {isOrganisation && <ThemeChart lang={lang} students={students} />}
        </>
      )}

      <section>
        <h2>{text.more}</h2>
        <ul className="link-list">
          {isOrganisation && (
            <>
              <li>
                <Link href={toPath(lang, "/suivi/rapport")}>{text.report}</Link>
              </li>
              <li>
                <Link href={toPath(lang, "/suivi/label")}>{text.label}</Link>
              </li>
            </>
          )}
          <li>
            <Link href={toPath(lang, "/suivi/reglages")}>{text.settings}</Link>
          </li>
        </ul>
        <NotificationToggle lang={lang} reason={text.notify} />
      </section>
    </>
  );
}

function Alerts({ lang, alerts }: { lang: Lang; alerts: Alert[] }) {
  const text = texts[lang];
  if (alerts.length === 0) return null;

  return (
    <section className={styles.alerts}>
      <h2>
        <AlertMark className={styles.mark} />
        {text.alerts}
      </h2>
      <ul>
        {alerts.map(({ student, stuckLessons, inactiveDays }) => (
          <li key={student.id}>
            <Link href={toPath(lang, `/suivi/eleve?id=${student.id}`)}>
              {stuckLessons.length > 0
                ? text.stuck(
                    student.display_name,
                    stuckLessons.map((slug) => shortTitles[lang][slug]).join(", "),
                  )
                : text.inactive(student.display_name, inactiveDays!)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StudentLine({ lang, student }: { lang: Lang; student: Student }) {
  const text = texts[lang];
  const lastActivity = getLastActivity(student);
  return (
    <li>
      <Link href={toPath(lang, `/suivi/eleve?id=${student.id}`)}>
        <span className={styles.name}>{student.display_name}</span>
        <span>{text.lessons(countPassed(student.results, scamSlugs))}</span>
        <span>{text.time(formatDuration(sumSeconds(student.studySeconds)))}</span>
        <span>
          {lastActivity
            ? text.last(formatDate(lastActivity, lang))
            : student.isConnected
              ? text.never
              : text.notConnected}
        </span>
        <Icon name="arrow" className={styles.arrow} />
      </Link>
    </li>
  );
}

type GroupBarProps = {
  lang: Lang;
  groups: Group[];
  group: Group | undefined;
  onChoose: (id: string) => void;
};

/** Chooses which group the lists and the chart are about, and manages the groups. */
function GroupBar({ lang, groups, group, onChoose }: GroupBarProps) {
  const text = texts[lang];
  const [newName, setNewName] = useState<string | null>(null);
  const [hasFailed, setHasFailed] = useState(false);

  async function create(event: React.FormEvent) {
    event.preventDefault();
    setHasFailed(false);
    try {
      await addGroup(newName!.trim());
      setNewName(null);
    } catch {
      setHasFailed(true);
    }
  }

  return (
    <div className={styles.groups}>
      {groups.length > 0 && (
        <div className="field">
          <label htmlFor="group">{text.group}</label>
          <select
            id="group"
            value={group?.id ?? ""}
            onChange={(event) => onChoose(event.target.value)}
          >
            <option value="">{text.all}</option>
            {groups.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      )}
      {newName === null ? (
        <button type="button" className="button button-secondary" onClick={() => setNewName("")}>
          {text.newGroup}
        </button>
      ) : (
        <form onSubmit={create} className={styles.newGroup}>
          <div className="field">
            <label htmlFor="new-group">{text.groupName}</label>
            <input
              id="new-group"
              required
              autoFocus
              maxLength={60}
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
            />
          </div>
          <button type="submit" className="button">
            {text.save}
          </button>
          <button type="button" className="button button-secondary" onClick={() => setNewName(null)}>
            {text.cancel}
          </button>
        </form>
      )}
      {group && newName === null && (
        <ConfirmButton
          key={group.id}
          lang={lang}
          label={text.deleteGroup}
          question={text.deleteGroupQuestion(group.name)}
          onConfirm={() => deleteGroup(group.id)}
        />
      )}
      <p role="alert">{hasFailed && text.failed}</p>
    </div>
  );
}
