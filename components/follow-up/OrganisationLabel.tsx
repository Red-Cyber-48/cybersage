"use client";

import { scamSlugs } from "@/content/scams";
import { LABEL_MIN_STUDENTS, getLabelStatus } from "@/lib/groups";
import type { Profile } from "@/lib/account";
import type { FollowUp } from "@/lib/follow-up";
import type { Lang } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";
import { Logo } from "../Logo";
import { PrintButton } from "../PrintButton";
import { StepBar } from "../StepBar";
import { FollowUpGate } from "./FollowUpGate";
import styles from "./OrganisationLabel.module.css";

const texts = {
  fr: {
    title: "Le label de l’établissement",
    lead: `Une affiche à mettre à l’entrée, quand trois élèves sur quatre ont validé toutes les leçons, avec au moins ${LABEL_MIN_STUDENTS} élèves.`,
    progress: (finished: number, needed: number) => `${finished} ${finished > 1 ? "élèves ont" : "élève a"} tout validé, il en faut ${needed}`,
    keepGoing: "Encore un peu de patience. Le tableau de votre espace montre qui encourager.",
    earned: "Bravo, votre établissement a gagné son label.",
    print: "Imprimer l’affiche",
    poster: "Ici, on est formé aux arnaques",
    detail: (count: number) => `${count} personnes ont appris à déjouer ${scamSlugs.length} arnaques du quotidien.`,
    note: "Label délivré par un projet étudiant. Ce n’est pas une certification officielle.",
  },
  en: {
    title: "The label of the organisation",
    lead: `A poster to put at the entrance, when three students out of four have passed all the lessons, with at least ${LABEL_MIN_STUDENTS} students.`,
    progress: (finished: number, needed: number) => `${finished} ${finished === 1 ? "student has" : "students have"} passed everything, ${needed} are needed`,
    keepGoing: "A little more patience. The table in your space shows who to encourage.",
    earned: "Well done, your organisation has earned its label.",
    print: "Print the poster",
    poster: "Here, we know how to spot scams",
    detail: (count: number) => `${count} people have learned to avoid ${scamSlugs.length} everyday scams.`,
    note: "Label given by a student project. It is not an official certification.",
  },
};

export function OrganisationLabel({ lang }: { lang: Lang }) {
  return <FollowUpGate lang={lang}>{(space) => <Label lang={lang} {...space} />}</FollowUpGate>;
}

function Label({ lang, profile, data }: { lang: Lang; profile: Profile; data: FollowUp }) {
  const text = texts[lang];
  const { finished, needed, isEarned } = getLabelStatus(
    data.students.map((student) => ({ studentId: student.id, results: student.results })),
    scamSlugs,
  );

  return (
    <>
      <div className="no-print">
        <h1>{text.title}</h1>
        <p className="lead prose">{text.lead}</p>
        {isEarned ? (
          <>
            <p className="form-message is-good">{text.earned}</p>
            <PrintButton label={text.print} />
          </>
        ) : (
          <>
            <StepBar label={text.progress(finished, needed)} step={finished} total={needed} />
            <p className="prose">{text.keepGoing}</p>
          </>
        )}
      </div>
      {isEarned && (
        <article className={styles.poster}>
          <p className={styles.brand}>
            <Logo className={styles.logo} />
            {SITE_NAME}
          </p>
          <h2>{text.poster}</h2>
          <p className={styles.owner}>{profile.display_name}</p>
          <p>{text.detail(finished)}</p>
          <p className={styles.note}>{text.note}</p>
        </article>
      )}
    </>
  );
}
