"use client";

import { useState } from "react";
import Link from "next/link";
import { scamSlugs } from "@/content/scams";
import { accountStore } from "@/lib/account";
import { formatDate, type Lang } from "@/lib/i18n";
import { createLocalStore } from "@/lib/local-store";
import { toPath } from "@/lib/navigation";
import { getAttempts, isPassed } from "@/lib/progress";
import { progressStore } from "@/lib/progress-store";
import { SITE_NAME } from "@/lib/site";
import styles from "./Diploma.module.css";
import { Logo } from "./Logo";
import { PrintButton } from "./PrintButton";
import { ShareButton } from "./ShareButton";

const texts = {
  fr: {
    title: "Mon diplôme",
    notYet: "Ce diplôme vous attend",
    notYetText: "Terminez d’abord la leçon avec au moins deux bonnes réponses sur trois.",
    notYetFull: "Terminez d’abord toutes les leçons.",
    go: "Aller à la leçon",
    goAll: "Voir les leçons",
    name: "Le nom à écrire sur le diplôme",
    nameHint: "Il reste sur cet appareil.",
    print: "Imprimer",
    share: "Partager",
    shareText: (skill: string) => `J’ai obtenu mon diplôme Cyber-Sage : je sais ${skill}.`,
    fullSkill: `déjouer ${scamSlugs.length} arnaques du quotidien`,
    heading: "Diplôme",
    awarded: "décerné à",
    line: "__________________",
    canDo: "qui sait maintenant",
    date: "le",
    footer: "Attestation de participation à un projet étudiant. Ce n’est pas un diplôme officiel.",
  },
  en: {
    title: "My certificate",
    notYet: "This certificate is waiting for you",
    notYetText: "First finish the lesson with at least two right answers out of three.",
    notYetFull: "First finish all the lessons.",
    go: "Go to the lesson",
    goAll: "See the lessons",
    name: "The name to write on the certificate",
    nameHint: "It stays on this device.",
    print: "Print",
    share: "Share",
    shareText: (skill: string) => `I have earned my Cyber-Sage certificate: I know how to ${skill}.`,
    fullSkill: `avoid ${scamSlugs.length} everyday scams`,
    heading: "Certificate",
    awarded: "awarded to",
    line: "__________________",
    canDo: "who now knows how to",
    date: "on",
    footer: "Certificate of participation in a student project. It is not an official qualification.",
  },
};

const FULL_DIPLOMA = "complet";

const nameStore = createLocalStore("diploma-name", "");

type DiplomaProps = { lang: Lang; slug: string; skill?: string };

/** One certificate for each lesson, and one for the whole course. */
export function Diploma({ lang, slug, skill }: DiplomaProps) {
  const text = texts[lang];
  const account = accountStore.use();
  const { results } = progressStore.use();
  const savedName = nameStore.use();
  const [typedName, setTypedName] = useState<string | null>(null);

  const isFull = slug === FULL_DIPLOMA;
  const slugs = isFull ? scamSlugs : [slug];
  // The date of the certificate is the day the last missing lesson was passed.
  const dates = slugs.map((item) => getAttempts(results, item).find(isPassed)?.completedAt);
  const isEarned = dates.every((date) => date !== undefined);
  const name = typedName ?? (savedName || (account.status === "student" ? account.name : ""));
  const skillText = isFull ? text.fullSkill : skill!;

  if (!isEarned) {
    return (
      <>
        <h1>{text.notYet}</h1>
        <p className="lead prose">{isFull ? text.notYetFull : text.notYetText}</p>
        <Link href={toPath(lang, isFull ? "/cours" : `/cours/${slug}`)} className="button">
          {isFull ? text.goAll : text.go}
        </Link>
      </>
    );
  }

  return (
    <>
      <div className="no-print">
        <h1>{text.title}</h1>
        <div className="field">
          <label htmlFor="diploma-name">{text.name}</label>
          <span id="diploma-name-hint">{text.nameHint}</span>
          <input
            id="diploma-name"
            aria-describedby="diploma-name-hint"
            autoComplete="name"
            maxLength={60}
            value={name}
            onChange={(event) => {
              setTypedName(event.target.value);
              nameStore.set(event.target.value);
            }}
          />
        </div>
        <div className="button-row">
          <PrintButton label={text.print} />
          <ShareButton lang={lang} label={text.share} text={text.shareText(skillText)} />
        </div>
      </div>

      <article className={styles.diploma}>
        <Logo className={styles.logo} />
        <h2>{text.heading}</h2>
        <p>{text.awarded}</p>
        <p className={styles.name}>{name || text.line}</p>
        <p>{text.canDo}</p>
        <p className={styles.skill}>{skillText}</p>
        <p>
          {SITE_NAME}, {text.date} {formatDate(dates.sort().at(-1)!, lang)}
        </p>
        <p className={styles.footer}>{text.footer}</p>
      </article>
    </>
  );
}
