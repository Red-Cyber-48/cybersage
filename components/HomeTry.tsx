"use client";

import { useEffect, useRef, useState } from "react";
import type { QuizSituation } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { MessageMock } from "./MessageMock";
import styles from "./Quiz.module.css";

const texts = {
  fr: {
    question: "Ce SMS vient d’arriver. Qu’en pensez-vous ?",
    scam: "C’est une arnaque",
    normal: "C’est normal",
    right: "Exact, c’est une arnaque.",
    wrong: "C’était une arnaque. Tout le monde peut se faire avoir.",
  },
  en: {
    question: "This text has just arrived. What do you think?",
    scam: "It is a scam",
    normal: "It is normal",
    right: "Right, it is a scam.",
    wrong: "It was a scam. Anyone can be fooled.",
  },
};

/** One real exercise on the home page: it shows what the site does better than a speech. */
export function HomeTry({ lang, situation }: { lang: Lang; situation: QuizSituation }) {
  const text = texts[lang];
  const [answer, setAnswer] = useState<"scam" | "normal" | null>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (answer) resultRef.current?.focus();
  }, [answer]);

  return (
    <div className={styles.quiz}>
      <h2 ref={resultRef} tabIndex={-1} aria-live="polite" style={{ marginTop: 0 }}>
        {answer === null ? text.question : answer === "scam" ? text.right : text.wrong}
      </h2>
      <MessageMock lang={lang} message={situation.message} showClues={answer !== null} />
      {answer === null ? (
        <div className={styles.choices}>
          <button type="button" className="button button-danger" onClick={() => setAnswer("scam")}>
            {text.scam}
          </button>
          <button type="button" className="button button-success" onClick={() => setAnswer("normal")}>
            {text.normal}
          </button>
        </div>
      ) : (
        <ol className={styles.clues}>
          {situation.clues.map((clue) => (
            <li key={clue}>{clue}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
