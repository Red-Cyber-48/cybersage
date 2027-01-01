"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { channels } from "@/content/channels";
import { scamSlugs } from "@/content/scams";
import { skills, skillStates } from "@/content/skills";
import { createAccessCode, type Profile } from "@/lib/account";
import {
  getLastActivity,
  renameStudent,
  setGroupMember,
  stopFollowing,
  type FollowUp,
  type Group,
  type Student,
} from "@/lib/follow-up";
import { formatDate, formatDuration, type Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { countPassed, getAttempts, getBestResult, getSkillState, sumSeconds } from "@/lib/progress";
import { useDoubts } from "@/lib/use-doubts";
import { ConfirmButton } from "../ConfirmButton";
import { Icon } from "../icons";
import { stateIcons } from "../state-icons";
import { DoubtInbox } from "./DoubtInbox";
import { FollowUpGate } from "./FollowUpGate";
import { StudentCard } from "./StudentCard";
import styles from "./StudentDetail.module.css";

const texts = {
  fr: {
    notFound: "Cette personne n’est pas dans votre espace",
    facts: { lessons: "Leçons validées", time: "Temps de cours", last: "Dernière visite" },
    never: "Pas encore commencé",
    skills: "Ce que la personne sait faire",
    columns: { skill: "Sait…", state: "Où elle en est", grade: "Meilleure note", tries: "Essais" },
    training: "Entraînements",
    activities: { quiz: "Arnaque ou normal ?", simulator: "Téléphone d’essai", duo: "Jeu à deux" },
    result: (date: string, score: number, total: number) => `${date} : ${score} sur ${total}`,
    noTraining: "Aucun entraînement pour le moment.",
    doubts: "Ses questions",
    answers: { ok: "C’est bon", stop: "Stop", none: "Sans réponse" },
    reuse: "D’accord pour en faire un exercice",
    photo: "Une photo",
    groups: "Ses groupes",
    settings: "Gérer",
    number: "Créer un nouveau numéro",
    numberQuestion: "L’ancien numéro ne marchera plus, et les appareils connectés seront déconnectés. Les notes restent. Continuer ?",
    name: "Prénom ou surnom",
    save: "Enregistrer",
    saved: "C’est enregistré.",
    failed: "Cela n’a pas marché. Réessayez dans un moment.",
    remove: "Ne plus suivre cette personne",
    removeQuestion: (name: string) => `Vous ne verrez plus les progrès de ${name}. Si personne d’autre ne suit cette personne et qu’elle n’utilise pas le site, ses notes seront effacées. Continuer ?`,
  },
  en: {
    notFound: "This person is not in your space",
    facts: { lessons: "Lessons passed", time: "Study time", last: "Last visit" },
    never: "Not started yet",
    skills: "What this person knows how to do",
    columns: { skill: "Knows how to…", state: "Where they are", grade: "Best grade", tries: "Tries" },
    training: "Practice",
    activities: { quiz: "Scam or normal?", simulator: "Practice phone", duo: "Game for two" },
    result: (date: string, score: number, total: number) => `${date}: ${score} out of ${total}`,
    noTraining: "No practice yet.",
    doubts: "Their questions",
    answers: { ok: "It is fine", stop: "Stop", none: "No answer" },
    reuse: "Agrees to make it an exercise",
    photo: "A photo",
    groups: "Their groups",
    settings: "Manage",
    number: "Create a new number",
    numberQuestion: "The old number will no longer work, and the connected devices will be signed out. The grades stay. Continue?",
    name: "First name or nickname",
    save: "Save",
    saved: "Saved.",
    failed: "It did not work. Try again in a moment.",
    remove: "Stop following this person",
    removeQuestion: (name: string) => `You will no longer see the progress of ${name}. If nobody else follows this person and they do not use the site, their grades will be erased. Continue?`,
  },
};

export function StudentDetail({ lang }: { lang: Lang }) {
  const id = useSearchParams().get("id");
  return (
    <FollowUpGate lang={lang}>
      {({ profile, data }) => {
        const student = data.students.find((item) => item.id === id);
        if (!student) return <h1>{texts[lang].notFound}</h1>;
        return <Detail key={student.id} lang={lang} profile={profile} data={data} student={student} />;
      }}
    </FollowUpGate>
  );
}

type DetailProps = { lang: Lang; profile: Profile; data: FollowUp; student: Student };

function Detail({ lang, profile, data, student }: DetailProps) {
  const text = texts[lang];
  const { doubts, refresh } = useDoubts(true);
  const lastActivity = getLastActivity(student);
  const ownDoubts = doubts.filter((doubt) => doubt.student_id === student.id);
  const answered = ownDoubts.filter((doubt) => doubt.answer !== null);

  return (
    <>
      <h1>{student.display_name}</h1>
      <DoubtInbox
        lang={lang}
        doubts={ownDoubts}
        students={[student]}
        onAnswered={() => void refresh()}
      />
      <dl className={styles.facts}>
        <div>
          <dt>{text.facts.lessons}</dt>
          <dd>
            {countPassed(student.results, scamSlugs)} / {scamSlugs.length}
          </dd>
        </div>
        <div>
          <dt>{text.facts.time}</dt>
          <dd>{formatDuration(sumSeconds(student.studySeconds))}</dd>
        </div>
        <div>
          <dt>{text.facts.last}</dt>
          <dd>{lastActivity ? formatDate(lastActivity, lang) : text.never}</dd>
        </div>
      </dl>

      <SkillTable lang={lang} student={student} />
      <Training lang={lang} student={student} />

      {answered.length > 0 && (
        <section>
          <h2>{text.doubts}</h2>
          <ul className={styles.doubts}>
            {answered.map((doubt) => (
              <li key={doubt.id}>
                <span>
                  {doubt.note ||
                    channels[lang].find((channel) => channel.id === doubt.channel)?.question ||
                    text.photo}
                  <br />
                  {formatDate(doubt.created_at, lang)}
                  {doubt.can_reuse && `. ${text.reuse}.`}
                </span>
                <strong>{text.answers[doubt.answer ?? "none"]}</strong>
              </li>
            ))}
          </ul>
        </section>
      )}

      {profile.role === "organisation" && data.groups.length > 0 && (
        <fieldset className="choice-group" style={{ marginTop: "3rem" }}>
          <legend>{text.groups}</legend>
          {data.groups.map((group) => (
            <GroupChoice key={group.id} lang={lang} group={group} student={student} />
          ))}
        </fieldset>
      )}

      <Settings lang={lang} student={student} isCreator={student.created_by === profile.id} />
    </>
  );
}

type GroupChoiceProps = { lang: Lang; group: Group; student: Student };

/** The box changes at once, then goes back if the change could not be saved. */
function GroupChoice({ lang, group, student }: GroupChoiceProps) {
  const [isMember, setIsMember] = useState(student.groupIds.includes(group.id));
  const [hasFailed, setHasFailed] = useState(false);

  async function change(isChecked: boolean) {
    setIsMember(isChecked);
    setHasFailed(false);
    try {
      await setGroupMember(group.id, student.id, isChecked);
    } catch {
      setIsMember(!isChecked);
      setHasFailed(true);
    }
  }

  return (
    <>
      <label className="choice">
        <input
          type="checkbox"
          checked={isMember}
          onChange={(event) => void change(event.target.checked)}
        />
        {group.name}
      </label>
      <p role="alert" className={hasFailed ? "form-message" : undefined}>
        {hasFailed && texts[lang].failed}
      </p>
    </>
  );
}

function SkillTable({ lang, student }: { lang: Lang; student: Student }) {
  const { columns, skills: title } = texts[lang];
  return (
    <section>
      <h2>{title}</h2>
      <table className={styles.skills}>
        <thead>
          <tr>
            <th scope="col">{columns.skill}</th>
            <th scope="col">{columns.state}</th>
            <th scope="col">{columns.grade}</th>
            <th scope="col">{columns.tries}</th>
          </tr>
        </thead>
        <tbody>
          {scamSlugs.map((slug) => {
            const state = getSkillState(student.results, slug);
            const icon = stateIcons[state];
            const best = getBestResult(student.results, slug);
            return (
              <tr key={slug}>
                <th scope="row">{skills[lang][slug]}</th>
                <td>
                  <span className={`${styles.state} ${styles[state]}`}>
                    {icon && <Icon name={icon} className={styles.icon} />}
                    {skillStates[lang][state]}
                  </span>
                </td>
                <td data-label={columns.grade}>{best ? `${best.score} / ${best.total}` : ""}</td>
                <td data-label={columns.tries}>
                  {getAttempts(student.results, slug).length || ""}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function Training({ lang, student }: { lang: Lang; student: Student }) {
  const text = texts[lang];
  const activities = Object.entries(text.activities)
    .map(([id, title]) => ({ id, title, attempts: getAttempts(student.results, id).reverse() }))
    .filter((activity) => activity.attempts.length > 0);

  return (
    <section>
      <h2>{text.training}</h2>
      {activities.length === 0 && <p>{text.noTraining}</p>}
      {activities.map((activity) => (
        <div key={activity.id}>
          <h3>{activity.title}</h3>
          <ul>
            {activity.attempts.slice(0, 5).map((result) => (
              <li key={result.id}>
                {text.result(formatDate(result.completedAt, lang), result.score, result.total)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

type SettingsProps = { lang: Lang; student: Student; isCreator: boolean };

function Settings({ lang, student, isCreator }: SettingsProps) {
  const text = texts[lang];
  const router = useRouter();
  const [name, setName] = useState(student.display_name);
  const [status, setStatus] = useState<"idle" | "saved" | "failed">("idle");
  const [code, setCode] = useState<string | null>(null);

  async function rename(event: React.FormEvent) {
    event.preventDefault();
    try {
      await renameStudent(student.id, name.trim());
      setStatus("saved");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section>
      <h2>{text.settings}</h2>
      {isCreator && (
        <>
          <form onSubmit={rename} className="field">
            <label htmlFor="rename">{text.name}</label>
            <input
              id="rename"
              required
              maxLength={60}
              autoComplete="off"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setStatus("idle");
              }}
            />
            {name.trim() !== student.display_name && (
              <button type="submit" className="button">
                {text.save}
              </button>
            )}
            <span role="status">{status !== "idle" && text[status]}</span>
          </form>
          {code ? (
            <StudentCard lang={lang} name={student.display_name} code={code} />
          ) : (
            <div className="button-row">
              <ConfirmButton
                lang={lang}
                label={text.number}
                question={text.numberQuestion}
                onConfirm={async () => setCode(await createAccessCode(student.id, "login"))}
              />
            </div>
          )}
        </>
      )}
      <ConfirmButton
        lang={lang}
        label={text.remove}
        question={text.removeQuestion(student.display_name)}
        onConfirm={async () => {
          await stopFollowing(student.id);
          router.push(toPath(lang, "/suivi"));
        }}
      />
    </section>
  );
}
