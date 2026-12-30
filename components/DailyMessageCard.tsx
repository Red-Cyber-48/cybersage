"use client";

import { useSyncExternalStore } from "react";
import { sources } from "@/content/sources";
import type { DailyMessage } from "@/content/types";
import { formatDate, type Lang } from "@/lib/i18n";
import { AlertMark } from "./marks";
import styles from "./DailyMessageCard.module.css";

const texts = {
  fr: { title: "L’arnaque du jour", advice: "Le bon réflexe", source: "Source :", date: "page du" },
  en: { title: "Today’s scam", advice: "What to do", source: "Source:", date: "page dated" },
};

const DAY = 24 * 60 * 60 * 1000;
const noSubscription = () => () => {};

/** A real scam, a different one each day. The page is static, so the browser picks it. */
export function DailyMessageCard({ lang, messages }: { lang: Lang; messages: DailyMessage[] }) {
  const text = texts[lang];
  const day = useSyncExternalStore(
    noSubscription,
    () => Math.floor(Date.now() / DAY),
    () => 0,
  );
  const message = messages[day % messages.length];
  const source = sources[message.source];

  return (
    <section className={styles.card}>
      <h2>{text.title}</h2>
      <div className={styles.chat}>
        <h3>
          <AlertMark className={styles.mark} />
          {message.title}
        </h3>
        {message.story.map((sentence) => (
          <p key={sentence} className={styles.bubble}>
            {sentence}
          </p>
        ))}
        <p className={styles.answer}>
          <strong>{text.advice}</strong>
          {message.advice}
        </p>
      </div>
      <p className={styles.source} data-speech-skip>
        {text.source} <a href={source.url}>{source.publisher}</a>, {text.date}{" "}
        {formatDate(message.date, lang)}
      </p>
    </section>
  );
}
