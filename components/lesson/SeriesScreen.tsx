"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { SeriesScreen as Content } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { stopSpeech } from "@/lib/speech";
import { AnswerResult } from "../AnswerResult";
import { MessageMock } from "../MessageMock";
import { moveTo } from "./move-to";
import styles from "./Screens.module.css";

const texts = {
  fr: {
    judge: { yes: "C’est une arnaque", no: "C’est normal", item: "Message", isYes: "C’est une arnaque.", isNo: "Ce message est normal." },
    trueFalse: { yes: "Vrai", no: "Faux", item: "Idée", isYes: "C’est vrai.", isNo: "C’est faux." },
    of: "sur",
    right: "Bravo !",
    wrong: "Pas tout à fait",
    next: "Suivant",
  },
  en: {
    judge: { yes: "It is a scam", no: "It is normal", item: "Message", isYes: "It is a scam.", isNo: "This message is normal." },
    trueFalse: { yes: "True", no: "False", item: "Idea", isYes: "It is true.", isNo: "It is false." },
    of: "of",
    right: "Well done!",
    wrong: "Not quite",
    next: "Next",
  },
};

type SeriesScreenProps = { lang: Lang; screen: Content; next: ReactNode };

/** One item at a time, two big buttons, and the reason right after. */
export function SeriesScreen({ lang, screen, next }: SeriesScreenProps) {
  const text = texts[lang];
  const labels = text[screen.question];
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const itemRef = useRef<HTMLDivElement>(null);
  const item = screen.items[index];
  const isRight = answer === item.answer;

  useEffect(() => {
    if (index > 0) moveTo(itemRef.current);
  }, [index]);

  function choose(value: boolean) {
    stopSpeech();
    setAnswer(value);
  }

  return (
    <>
      <div ref={itemRef} tabIndex={-1} className={styles.item}>
        <p className={styles.count}>
          {labels.item} {index + 1} {text.of} {screen.items.length}
        </p>
        {item.context && <p>{item.context}</p>}
        {item.statement && <p className={styles.statement}>{item.statement}</p>}
        {item.message && <MessageMock lang={lang} message={item.message} />}
      </div>
      {answer === null ? (
        <div className={styles.answers}>
          <button
            type="button"
            className={`button ${screen.question === "judge" ? "button-danger" : ""}`}
            onClick={() => choose(true)}
          >
            {labels.yes}
          </button>
          <button
            type="button"
            className={`button ${screen.question === "judge" ? "button-success" : ""}`}
            onClick={() => choose(false)}
          >
            {labels.no}
          </button>
        </div>
      ) : (
        <>
          <AnswerResult key={index} isRight={isRight} title={isRight ? text.right : text.wrong}>
            <p>
              <strong>{item.answer ? labels.isYes : labels.isNo}</strong> {item.why}
            </p>
          </AnswerResult>
          {index < screen.items.length - 1 ? (
            <button
              type="button"
              className="button button-large"
              onClick={() => {
                stopSpeech();
                setAnswer(null);
                setIndex(index + 1);
              }}
            >
              {text.next}
            </button>
          ) : (
            next
          )}
        </>
      )}
    </>
  );
}
