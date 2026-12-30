"use client";

import { useSyncExternalStore } from "react";
import { formatCode } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";
import { Logo } from "../Logo";
import { PrintButton } from "../PrintButton";
import { ShareButton } from "../ShareButton";
import styles from "./StudentCard.module.css";

const texts = {
  fr: {
    title: "La carte de l’élève",
    once: "Ce numéro s’affiche une seule fois. Imprimez la carte, ou recopiez-la.",
    print: "Imprimer la carte",
    share: "Envoyer le numéro",
    shareText: (name: string, code: string) => `Bonjour ${name}, voici ton numéro pour apprendre à éviter les arnaques avec Cyber-Sage : ${code}`,
    number: "Mon numéro d’élève",
    step1: "J’ouvre le site :",
    step2: "Je touche « Menu », « Réglages », puis « Mon compte ».",
    step3: "Je touche « J’ai un numéro d’élève » et j’écris mon numéro.",
    keep: "Ce numéro ouvre seulement mes leçons. Il ne donne accès ni à une banque, ni à de l’argent.",
  },
  en: {
    title: "The student’s card",
    once: "This number is shown only once. Print the card, or copy it.",
    print: "Print the card",
    share: "Send the number",
    shareText: (name: string, code: string) => `Hello ${name}, here is your number to learn how to avoid scams with Cyber-Sage: ${code}`,
    number: "My student number",
    step1: "I open the website:",
    step2: "I tap “Menu”, “Settings”, then “My account”.",
    step3: "I tap “I have a student number” and write my number.",
    keep: "This number only opens my lessons. It gives no access to a bank or to any money.",
  },
};

type StudentCardProps = { lang: Lang; name: string; code: string };

/** The number to give to a student, as a small card to print and cut out. */
export function StudentCard({ lang, name, code }: StudentCardProps) {
  const text = texts[lang];
  const host = useSyncExternalStore(
    () => () => {},
    () => location.host,
    () => "",
  );

  return (
    <section aria-label={text.title}>
      <p className="form-message is-good no-print">{text.once}</p>
      <article className={styles.card}>
        <p className={styles.brand}>
          <Logo className={styles.logo} />
          {SITE_NAME}
        </p>
        <p className={styles.name}>{name}</p>
        <p>{text.number}</p>
        <p className={styles.code}>{formatCode(code)}</p>
        <ol>
          <li>
            {text.step1} <strong>{host}</strong>
          </li>
          <li>{text.step2}</li>
          <li>{text.step3}</li>
        </ol>
        <p>{text.keep}</p>
      </article>
      <div className="button-row no-print">
        <PrintButton label={text.print} />
        <ShareButton
          lang={lang}
          label={text.share}
          text={text.shareText(name, formatCode(code))}
          path={`/${lang}/connexion`}
        />
      </div>
    </section>
  );
}
