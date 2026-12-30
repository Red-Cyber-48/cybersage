"use client";

import { useState } from "react";
import type { QuizSituation } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { AnswerResult } from "./AnswerResult";
import { MessageMock } from "./MessageMock";
import styles from "./Quiz.module.css";

const texts = {
  fr: {
    question: "Ce SMS vient d’arriver. Qu’en pensez-vous ?",
    scam: "C’est une arnaque",
    normal: "C’est normal",
    right: "Bravo !",
    rightDetail: "C’est bien une arnaque. Vous avez eu le bon réflexe.",
    wrong: "C’était un piège",
    wrongDetail: "Ce SMS est une arnaque. Il est fait pour tromper tout le monde.",
    clues: "Les indices",
  },
  en: {
    question: "This text has just arrived. What do you think?",
    scam: "It is a scam",
    normal: "It is normal",
    right: "Well done!",
    rightDetail: "It is a scam. You had the right reflex.",
    wrong: "It was a trap",
    wrongDetail: "This text is a scam. It is made to fool everyone.",
    clues: "The clues",
  },
};

/** One real exercise on the home page: it shows what the site does better than a speech. */
export function HomeTry({ lang, situation }: { lang: Lang; situation: QuizSituation }) {
  const text = texts[lang];
  const [answer, setAnswer] = useState<"scam" | "normal" | null>(null);

  return (
    <div className={styles.quiz}>
      <h2 style={{ marginTop: 0 }}>{text.question}</h2>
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
        <>
          <AnswerResult
            isRight={answer === "scam"}
            title={answer === "scam" ? text.right : text.wrong}
          >
            <p>{answer === "scam" ? text.rightDetail : text.wrongDetail}</p>
          </AnswerResult>
          <h3>{text.clues}</h3>
          <ol className={styles.clues}>
            {situation.clues.map((clue) => (
              <li key={clue}>{clue}</li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}
