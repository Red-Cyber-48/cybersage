"use client";

import { useEffect, useRef, useState } from "react";
import { channels } from "@/content/channels";
import {
  contextOptions,
  doubtOptions,
  NONE_OPTION_ID,
  NONE_OPTION_LABEL,
  type ContextId,
} from "@/content/doubt";
import type { Channel } from "@/content/types";
import { accountStore } from "@/lib/account";
import { getDoubtLevel, toggleOption, type DoubtLevel } from "@/lib/doubt";
import type { Lang } from "@/lib/i18n";
import { stopSpeech } from "@/lib/speech";
import { useDoubts } from "@/lib/use-doubts";
import { AskRelative } from "./AskRelative";
import { DoubtAnswers } from "./DoubtAnswers";
import { DoubtResult } from "./DoubtResult";
import { Icon } from "./icons";
import { StepBar } from "./StepBar";
import styles from "./DoubtTool.module.css";

const texts = {
  fr: {
    title: "J’ai un doute",
    lead: "Si quelqu’un est au téléphone, raccrochez d’abord. Vous pourrez toujours rappeler.",
    step: (step: number) => `Question ${step} sur 3`,
    channel: "Qu’est-ce qui vous fait douter ?",
    requests: "Que vous demande-t-on ?",
    requestsHint: "Cochez tout ce qui correspond.",
    missing: "Cochez au moins une case. Si rien ne correspond, choisissez la dernière.",
    context: "Est-ce que vous vous y attendiez ?",
    next: "Continuer",
    back: "Revenir en arrière",
    direct: "Je préfère demander directement à un proche",
    private: "Rien n’est envoyé tant que vous n’avez pas touché « Envoyer ».",
    again: "Vérifier autre chose",
  },
  en: {
    title: "I have a doubt",
    lead: "If someone is on the phone, hang up first. You can always call back.",
    step: (step: number) => `Question ${step} of 3`,
    channel: "What makes you doubt?",
    requests: "What are they asking you to do?",
    requestsHint: "Tick everything that applies.",
    missing: "Tick at least one box. If nothing applies, choose the last one.",
    context: "Were you expecting it?",
    next: "Continue",
    back: "Go back",
    direct: "I would rather ask someone close",
    private: "Nothing is sent until you tap “Send”.",
    again: "Check something else",
  },
};

type Screen = "channel" | "requests" | "context" | "result" | "ask" | "sent";

const allOptions = [...doubtOptions, { id: NONE_OPTION_ID, label: NONE_OPTION_LABEL }];

/**
 * The only page for a doubt: three short questions, a piece of advice, and,
 * if the person wants, the opinion of someone they know.
 */
export function DoubtTool({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const account = accountStore.use();
  const { doubts, refresh } = useDoubts(account.status === "student");

  const [screen, setScreen] = useState<Screen>("channel");
  const [channel, setChannel] = useState<Channel | null>(null);
  const [requests, setRequests] = useState<string[]>([]);
  const [level, setLevel] = useState<DoubtLevel | null>(null);
  const [isMissingAnswer, setIsMissingAnswer] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isFirstDisplay = useRef(true);

  // Each new screen moves the reader to its title, except when the page opens.
  useEffect(() => {
    if (isFirstDisplay.current) {
      isFirstDisplay.current = false;
      return;
    }
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [screen]);

  function goTo(newScreen: Screen) {
    stopSpeech();
    setIsMissingAnswer(false);
    setScreen(newScreen);
  }

  function chooseContext(context: ContextId) {
    setLevel(getDoubtLevel(requests, context));
    goTo("result");
  }

  function startAgain() {
    setChannel(null);
    setRequests([]);
    setLevel(null);
    goTo("channel");
  }

  const backButton = (previous: Screen) => (
    <button type="button" className="button button-secondary" onClick={() => goTo(previous)}>
      {text.back}
    </button>
  );

  if (screen === "result" && level) {
    return (
      <>
        <DoubtResult lang={lang} level={level} headingRef={headingRef} onAsk={() => goTo("ask")} />
        <button type="button" className="button button-secondary" onClick={startAgain}>
          {text.again}
        </button>
      </>
    );
  }

  if (screen === "ask") {
    return (
      <>
        <AskRelative
          lang={lang}
          channel={channel}
          level={level}
          headingRef={headingRef}
          onSent={() => {
            void refresh();
            goTo("sent");
          }}
        />
        {backButton(level ? "result" : "channel")}
      </>
    );
  }

  if (screen === "sent") {
    return (
      <>
        <h1 className="visually-hidden">{text.title}</h1>
        <DoubtAnswers lang={lang} doubts={doubts.slice(0, 1)} headingRef={headingRef} />
        <button type="button" className="button button-secondary" onClick={startAgain}>
          {text.again}
        </button>
      </>
    );
  }

  return (
    <>
      {screen === "channel" && (
        <>
          <h1>{text.title}</h1>
          <p className="lead prose">{text.lead}</p>
          {/* An answer that has just arrived is the first thing to see. */}
          <DoubtAnswers lang={lang} doubts={doubts} />
          <StepBar label={text.step(1)} step={1} total={3} />
          <h2 ref={headingRef} tabIndex={-1} style={{ marginTop: 0 }}>
            {text.channel}
          </h2>
          <div className={styles.channels}>
            {channels[lang].map((option) => (
              <button
                key={option.id}
                type="button"
                className={styles.channel}
                onClick={() => {
                  setChannel(option.id);
                  goTo("requests");
                }}
              >
                <Icon name={option.id} className={styles.icon} />
                {option.question}
                <Icon name="arrow" className={styles.arrow} />
              </button>
            ))}
          </div>
          <div className="button-row">
            <button type="button" className="button button-secondary" onClick={() => goTo("ask")}>
              <Icon name="people" />
              {text.direct}
            </button>
          </div>
          <p className="prose">{text.private}</p>
        </>
      )}

      {screen === "requests" && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (requests.length === 0) setIsMissingAnswer(true);
            else goTo("context");
          }}
        >
          <StepBar label={text.step(2)} step={2} total={3} />
          <fieldset className="choice-group" aria-describedby="requests-hint">
            <legend>
              <h1 ref={headingRef} tabIndex={-1} style={{ marginBottom: 0 }}>
                {text.requests}
              </h1>
            </legend>
            <p id="requests-hint">{text.requestsHint}</p>
            {allOptions.map((option) => (
              <label key={option.id} className="choice">
                <input
                  type="checkbox"
                  checked={requests.includes(option.id)}
                  onChange={() => {
                    setRequests(toggleOption(requests, option.id));
                    setIsMissingAnswer(false);
                  }}
                />
                {option.label[lang]}
              </label>
            ))}
          </fieldset>
          <p role="alert" className={isMissingAnswer ? "form-message" : undefined}>
            {isMissingAnswer && text.missing}
          </p>
          <div className="button-row">
            <button type="submit" className="button button-large">
              {text.next}
            </button>
            {backButton("channel")}
          </div>
        </form>
      )}

      {screen === "context" && (
        <>
          <StepBar label={text.step(3)} step={3} total={3} />
          <h1 ref={headingRef} tabIndex={-1}>
            {text.context}
          </h1>
          {contextOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className="choice"
              onClick={() => chooseContext(option.id)}
            >
              {option.label[lang]}
            </button>
          ))}
          <div className="button-row">{backButton("requests")}</div>
        </>
      )}
    </>
  );
}
