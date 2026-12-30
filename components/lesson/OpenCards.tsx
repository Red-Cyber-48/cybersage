"use client";

import { useId, useState } from "react";
import Link from "next/link";
import type { LessonCard } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { Icon } from "../icons";
import { IconMark } from "../marks";
import { MessageMock } from "../MessageMock";
import styles from "./Screens.module.css";

const texts = {
  fr: { emergency: "M’aider pas à pas" },
  en: { emergency: "Help me step by step" },
};

/** Closed cards: the page stays short, and each person opens what they want to know. */
export function OpenCards({ lang, cards }: { lang: Lang; cards: LessonCard[] }) {
  return (
    <ul className={styles.cards}>
      {cards.map((card) => (
        <OpenCard key={card.title} lang={lang} card={card} />
      ))}
    </ul>
  );
}

function OpenCard({ lang, card }: { lang: Lang; card: LessonCard }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();

  return (
    <li className={styles.card}>
      <button
        type="button"
        className={styles.cardButton}
        aria-expanded={isOpen}
        aria-controls={isOpen ? contentId : undefined}
        onClick={() => setIsOpen(!isOpen)}
      >
        <IconMark icon={card.icon} className={styles.cardMark} />
        <span className={styles.cardTitle}>{card.title}</span>
        <Icon name="arrow" className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`} />
      </button>
      {isOpen && (
        <div id={contentId} className={styles.cardContent}>
          {card.message && <MessageMock lang={lang} message={card.message} />}
          {card.text && <p>{card.text}</p>}
          {card.steps && (
            <ol className={styles.steps}>
              {card.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
          {card.isEmergency && (
            <Link href={toPath(lang, "/urgence")} className="button button-danger">
              {texts[lang].emergency}
            </Link>
          )}
        </div>
      )}
    </li>
  );
}
