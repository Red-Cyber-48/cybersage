import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import styles from "./UrgentHelp.module.css";

const texts = {
  fr: {
    label: "En cas d’arnaque",
    question: "Vous avez déjà donné un code, une carte ou de l’argent ?",
    answer: "Ce n’est pas votre faute, et vous pouvez agir.",
    link: "Voir les gestes d’urgence",
  },
  en: {
    label: "If you have been scammed",
    question: "Have you already given a code, a card or money?",
    answer: "It is not your fault, and you can act.",
    link: "See what to do right now",
  },
};

/** Reminder shown at the end of a page: what to do if it is already too late. */
export function UrgentHelp({ lang }: { lang: Lang }) {
  const text = texts[lang];
  return (
    <aside className={styles.block} aria-label={text.label}>
      <p>
        <strong>{text.question}</strong> {text.answer}
      </p>
      <Link href={toPath(lang, "/urgence")} className="button button-danger">
        {text.link}
      </Link>
    </aside>
  );
}
