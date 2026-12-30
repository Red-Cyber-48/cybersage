"use client";

import { useState } from "react";
import { channels } from "@/content/channels";
import { answerDoubt, getScreenshot, type Doubt, type DoubtAnswer } from "@/lib/doubts";
import type { Student } from "@/lib/follow-up";
import type { Lang } from "@/lib/i18n";
import styles from "./DoubtInbox.module.css";

const texts = {
  fr: {
    title: (count: number) => (count > 1 ? `${count} questions à répondre` : "Une question à répondre"),
    asks: (name: string) => `${name} a un doute`,
    levels: {
      stop: "L’outil a répondu : risque très élevé.",
      caution: "L’outil a répondu : risque réel.",
      "no-sign": "L’outil n’a relevé aucun signe.",
    },
    show: "Voir la photo",
    noPhoto: "Pas de photo avec cette question.",
    photoAlt: (name: string) => `Photo envoyée par ${name}`,
    ok: "C’est bon",
    stop: "Stop, appelle-moi",
    advice: "Vous hésitez ? Répondez « Stop » et appelez.",
    failed: "La réponse n’est pas partie. Quelqu’un a peut-être déjà répondu.",
  },
  en: {
    title: (count: number) => (count > 1 ? `${count} questions to answer` : "One question to answer"),
    asks: (name: string) => `${name} has a doubt`,
    levels: {
      stop: "The tool answered: very high risk.",
      caution: "The tool answered: real risk.",
      "no-sign": "The tool found no sign.",
    },
    show: "See the photo",
    noPhoto: "No photo with this question.",
    photoAlt: (name: string) => `Photo sent by ${name}`,
    ok: "It is fine",
    stop: "Stop, call me",
    advice: "Not sure? Answer “Stop” and call.",
    failed: "The answer was not sent. Someone may have answered already.",
  },
};

type DoubtInboxProps = {
  lang: Lang;
  doubts: Doubt[];
  students: Student[];
  onAnswered: () => void;
};

/** Questions that wait for an answer. Always at the top of the space: someone is hesitating now. */
export function DoubtInbox({ lang, doubts, students, onAnswered }: DoubtInboxProps) {
  const waiting = doubts.filter((doubt) => doubt.answer === null);
  if (waiting.length === 0) return null;

  return (
    <section className={styles.inbox}>
      <h2>{texts[lang].title(waiting.length)}</h2>
      {waiting.map((doubt) => {
        const student = students.find((item) => item.id === doubt.student_id);
        return (
          student && (
            <Question
              key={doubt.id}
              lang={lang}
              doubt={doubt}
              name={student.display_name}
              onAnswered={onAnswered}
            />
          )
        );
      })}
    </section>
  );
}

type QuestionProps = { lang: Lang; doubt: Doubt; name: string; onAnswered: () => void };

function Question({ lang, doubt, name, onAnswered }: QuestionProps) {
  const text = texts[lang];
  const [photo, setPhoto] = useState<string | null | undefined>(undefined);
  const [isWorking, setIsWorking] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const channel = channels[lang].find((item) => item.id === doubt.channel);
  const time = new Date(doubt.created_at).toLocaleString(lang === "fr" ? "fr-FR" : "en-GB", {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
  });

  async function answer(value: DoubtAnswer) {
    setIsWorking(true);
    setHasFailed(false);
    try {
      await answerDoubt(doubt.id, value);
    } catch {
      setHasFailed(true);
      setIsWorking(false);
    }
    onAnswered();
  }

  return (
    <article className={styles.question}>
      <h3>{text.asks(name)}</h3>
      <p>
        {channel ? `${channel.question}, ` : ""}
        {time}
      </p>
      {doubt.note && <blockquote>{doubt.note}</blockquote>}
      {doubt.level && <p>{text.levels[doubt.level]}</p>}

      {photo && (
        // A picture stored in the database: next/image has nothing to optimise.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt={text.photoAlt(name)} className={styles.photo} />
      )}
      {photo === null && <p role="status">{text.noPhoto}</p>}
      {photo === undefined && (
        <button
          type="button"
          className="button button-secondary"
          onClick={() => void getScreenshot(doubt.id).then(setPhoto, () => setHasFailed(true))}
        >
          {text.show}
        </button>
      )}

      <div className="button-row">
        <button
          type="button"
          className="button button-danger button-large"
          disabled={isWorking}
          onClick={() => void answer("stop")}
        >
          {text.stop}
        </button>
        <button
          type="button"
          className="button button-success button-large"
          disabled={isWorking}
          onClick={() => void answer("ok")}
        >
          {text.ok}
        </button>
      </div>
      <p>{text.advice}</p>
      <p role="alert">{hasFailed && text.failed}</p>
    </article>
  );
}
