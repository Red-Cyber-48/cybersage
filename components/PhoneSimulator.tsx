"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createServiceEvent } from "@/content/simulator";
import type { PhoneEvent } from "@/content/types";
import { draw } from "@/lib/draw";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { getSeen, rememberSeen, saveResult } from "@/lib/progress-store";
import { personalise } from "@/lib/services";
import { servicesStore } from "@/lib/services-store";
import { useStudyTime } from "@/lib/use-study-time";
import { AnswerResult } from "./AnswerResult";
import { Icon, type IconName } from "./icons";
import { FakeVideo } from "./MessageMock";
import styles from "./PhoneSimulator.module.css";
import { StepBar } from "./StepBar";

const texts = {
  fr: {
    intro: "Voici un téléphone d’essai. Il va recevoir des SMS, des appels et des e-mails, comme le vôtre. À vous de décider quoi faire. Chaque partie est différente.",
    calm: "Rien n’est réel : aucun message ne part, aucun appel n’est passé.",
    habits: "Ajouter ma banque et mes services",
    start: "Allumer le téléphone",
    invented: "Exemple inventé",
    step: (step: number, total: number) => `Message ${step} sur ${total}`,
    newItem: { sms: "Nouveau SMS", chat: "Nouveau message WhatsApp", social: "Nouveau message privé", email: "Nouvel e-mail", call: "Appel entrant", video: "Appel vidéo entrant" },
    open: { sms: "Lire le SMS", chat: "Lire le message", social: "Lire le message", email: "Lire l’e-mail", call: "Décrocher", video: "Décrocher" },
    question: "Que faites-vous ?",
    you: "Vous",
    safe: "Bonne décision",
    unsafe: "Attention",
    next: "Continuer",
    finish: "Voir mon résultat",
    score: (score: number, total: number) =>
      `${score} ${score > 1 ? "bonnes décisions" : "bonne décision"} sur ${total}`,
    end: "Dans la vraie vie, vous avez toujours une décision de plus : attendre, et en parler à quelqu’un.",
    restart: "Recommencer",
    back: "Autres exercices",
  },
  en: {
    intro: "This is a practice phone. It will receive texts, calls and e-mails, just like yours. You decide what to do. Every game is different.",
    calm: "Nothing is real: no message is sent, no call is made.",
    habits: "Add my bank and my services",
    start: "Turn on the phone",
    invented: "Invented example",
    step: (step: number, total: number) => `Message ${step} of ${total}`,
    newItem: { sms: "New text", chat: "New WhatsApp message", social: "New private message", email: "New e-mail", call: "Incoming call", video: "Incoming video call" },
    open: { sms: "Read the text", chat: "Read the message", social: "Read the message", email: "Read the e-mail", call: "Pick up", video: "Pick up" },
    question: "What do you do?",
    you: "You",
    safe: "Good decision",
    unsafe: "Careful",
    next: "Continue",
    finish: "See my result",
    score: (score: number, total: number) =>
      `${score} good ${score === 1 ? "decision" : "decisions"} out of ${total}`,
    end: "In real life, you always have one more choice: wait, and talk to someone.",
    restart: "Start again",
    back: "Other exercises",
  },
};

const icons = { sms: "sms", chat: "sms", social: "sms", email: "email", call: "phone", video: "camera" } satisfies Record<string, IconName>;

/** Each day on the practice phone has four traps and two normal events. */
const SCAM_COUNT = 4;
const NORMAL_COUNT = 2;
const SEEN_KEY = "simulator";

/** A new day: other events than the last time, still in the order of the clock. */
function drawEvents(events: PhoneEvent[]): PhoneEvent[] {
  const seen = getSeen(SEEN_KEY);
  const getId = (event: PhoneEvent) => event.id;
  const drawn = [
    ...draw(events.filter((event) => event.isScam), SCAM_COUNT, seen, getId),
    ...draw(events.filter((event) => !event.isScam), NORMAL_COUNT, seen, getId),
  ];
  rememberSeen(SEEN_KEY, drawn.map(getId));
  return events.filter((event) => drawn.includes(event));
}

/** Events for the person's own services: three at most, so the exercise stays short. */
const MAX_SERVICE_EVENTS = 3;

export function PhoneSimulator({ lang, events }: { lang: Lang; events: PhoneEvent[] }) {
  const text = texts[lang];
  const services = servicesStore.use();
  // Drawn after a click, never during the first render.
  const [dayEvents, setDayEvents] = useState<PhoneEvent[]>([]);
  const [position, setPosition] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const allEvents = [
    ...dayEvents,
    ...services.others
      .slice(0, MAX_SERVICE_EVENTS)
      .map((service) => createServiceEvent(lang, service)),
  ];
  const isFinished = position === allEvents.length;
  useStudyTime(position !== null && !isFinished);

  useEffect(() => {
    if (position !== null) headingRef.current?.focus();
  }, [position, isOpen]);

  function showEvent(newPosition: number) {
    if (newPosition === allEvents.length) saveResult("simulator", score, allEvents.length);
    setPosition(newPosition);
    setIsOpen(false);
    setChosen(null);
  }

  function restart() {
    setScore(0);
    setDayEvents(drawEvents(events));
    showEvent(0);
  }

  if (position === null) {
    return (
      <div className="prose">
        <p className="lead">{text.intro}</p>
        <p>{text.calm}</p>
        <div className="button-row">
          <button type="button" className="button button-large" onClick={restart}>
            {text.start}
          </button>
          <Link href={toPath(lang, "/mes-habitudes")} className="button button-secondary">
            {text.habits}
          </Link>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="prose">
        <h2 ref={headingRef} tabIndex={-1}>
          {text.score(score, allEvents.length)}
        </h2>
        <p>{text.end}</p>
        <div className="button-row">
          <button type="button" className="button" onClick={restart}>
            {text.restart}
          </button>
          <Link href={toPath(lang, "/entrainement")} className="button button-secondary">
            {text.back}
          </Link>
        </div>
      </div>
    );
  }

  const event = allEvents[position];
  const message = personalise(event.message, services.bank);
  const sender = message.kind === "sms" ? message.sender : message.kind === "call" ? message.caller : message.senderName;
  const isVideo = message.kind === "call" && Boolean(message.isVideo);
  const app = message.kind === "sms" ? message.app : undefined;
  const kind = app === "whatsapp" ? "chat" : (app ?? (isVideo ? "video" : message.kind));
  const choice = chosen === null ? null : event.choices[chosen];

  return (
    <>
      <StepBar label={text.step(position + 1, allEvents.length)} step={position + 1} total={allEvents.length} />
      <div className={styles.layout}>
        <div className={styles.phone}>
          <div className={styles.status}>
            <span>{event.time}</span>
            <span>{text.invented}</span>
          </div>
          <div className={styles.screen}>
            {isOpen ? (
              <>
                <p className={styles.sender}>
                  {sender}
                  {message.kind === "email" && (
                    <>
                      <br />
                      <span className={styles.address}>{message.senderAddress}</span>
                      <br />
                      {message.subject}
                    </>
                  )}
                </p>
                {isVideo && <FakeVideo />}
                {message.kind === "call"
                  ? message.turns.map((turn) => (
                      <p key={turn.text} className={turn.speaker === "you" ? styles.you : styles.them}>
                        {turn.speaker === "you" && (
                          <span className="visually-hidden">{text.you}&nbsp;: </span>
                        )}
                        {turn.text}
                      </p>
                    ))
                  : message.lines.map((line) => (
                      <p key={line} className={message.kind === "sms" ? styles.them : undefined}>
                        {line}
                      </p>
                    ))}
                {/* Looks like a button, but it is only text. */}
                {message.kind === "email" && message.button && (
                  <p className={styles.fakeButton}>{message.button}</p>
                )}
              </>
            ) : (
              <div className={styles.notification}>
                <Icon name={icons[kind]} className={styles.icon} />
                <p>
                  <strong>{text.newItem[kind]}</strong>
                  <br />
                  {sender}
                </p>
              </div>
            )}
          </div>
        </div>

        <div>
          {!isOpen && (
            <>
              <h2 ref={headingRef} tabIndex={-1}>
                {text.newItem[kind]}
              </h2>
              {event.context && <p className="prose">{event.context}</p>}
              <button type="button" className="button button-large" onClick={() => setIsOpen(true)}>
                {text.open[kind]}
              </button>
            </>
          )}

          {isOpen && !choice && (
            <>
              <h2 ref={headingRef} tabIndex={-1}>
                {text.question}
              </h2>
              {event.choices.map((item, index) => (
                <button
                  key={item.text}
                  type="button"
                  className="choice"
                  onClick={() => {
                    setChosen(index);
                    if (item.isSafe) setScore(score + 1);
                  }}
                >
                  {item.text}
                </button>
              ))}
            </>
          )}

          {choice && (
            <>
              <p className="prose">
                <strong>{choice.text}</strong>
              </p>
              <AnswerResult
                isRight={choice.isSafe}
                title={choice.isSafe ? text.safe : text.unsafe}
              >
                <p>{choice.result}</p>
              </AnswerResult>
              <button
                type="button"
                className="button button-large"
                onClick={() => showEvent(position + 1)}
              >
                {position === allEvents.length - 1 ? text.finish : text.next}
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
