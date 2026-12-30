"use client";

import { useState, type ReactNode } from "react";
import type { ChoiceScreen as Content } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { stopSpeech } from "@/lib/speech";
import { AnswerResult } from "../AnswerResult";
import { MessageMock } from "../MessageMock";

const texts = {
  fr: { right: "Bravo !", wrong: "Mieux vaut éviter", again: "Choisir une autre réponse" },
  en: { right: "Well done!", wrong: "Better not", again: "Choose another answer" },
};

type ChoiceScreenProps = { lang: Lang; screen: Content; next: ReactNode };

/** The person tries, sees what would happen, and tries again: here, mistakes cost nothing. */
export function ChoiceScreen({ lang, screen, next }: ChoiceScreenProps) {
  const text = texts[lang];
  const [tried, setTried] = useState<string[]>([]);
  const [chosen, setChosen] = useState<Content["choices"][number] | null>(null);

  return (
    <>
      <MessageMock lang={lang} message={screen.message} />
      {chosen === null ? (
        <div>
          {screen.choices
            .filter((choice) => !tried.includes(choice.text))
            .map((choice) => (
              <button
                key={choice.text}
                type="button"
                className="choice"
                onClick={() => {
                  stopSpeech();
                  setChosen(choice);
                  setTried([...tried, choice.text]);
                }}
              >
                {choice.text}
              </button>
            ))}
        </div>
      ) : (
        <>
          <AnswerResult isRight={chosen.isSafe} title={chosen.isSafe ? text.right : text.wrong}>
            <p>
              <strong>{chosen.text}.</strong> {chosen.result}
            </p>
          </AnswerResult>
          {chosen.isSafe ? (
            next
          ) : (
            <button
              type="button"
              className="button button-large"
              onClick={() => {
                stopSpeech();
                setChosen(null);
              }}
            >
              {text.again}
            </button>
          )}
        </>
      )}
    </>
  );
}
