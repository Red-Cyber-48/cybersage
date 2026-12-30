"use client";

import Link from "next/link";
import { channels } from "@/content/channels";
import { accountStore, type Follower } from "@/lib/account";
import type { Doubt } from "@/lib/doubts";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { CallRelative } from "./CallRelative";
import { AlertMark, DoMark, IconMark, NeverMark } from "./marks";
import { NotificationToggle } from "./NotificationToggle";
import styles from "./DoubtAnswers.module.css";

const texts = {
  fr: {
    waiting: "Votre question est envoyée.",
    waitingText: "En attendant, ne répondez pas et ne donnez rien. La réponse s’affichera ici toute seule.",
    nobody: "Personne ne répond ? Appelez un numéro officiel",
    notify: "Vous pouvez fermer cette page et recevoir une alerte quand la réponse arrive.",
    someone: "Votre proche",
    ok: (name: string) => `${name} vous répond : c’est bon.`,
    okText: "Aucun problème repéré. Si quelque chose vous gêne encore, appelez quand même.",
    okButRisky: "Vos réponses montraient pourtant un risque très élevé. Parlez-vous de vive voix avant de faire quoi que ce soit.",
    stop: (name: string) => `${name} vous répond : stop, appelle-moi.`,
    stopText: "Ne répondez pas au message et ne payez rien.",
    yourQuestion: "Votre question :",
    photoOnly: "une photo",
    past: "Mes questions précédentes",
    answers: { ok: "C’est bon", stop: "Stop", none: "Sans réponse" },
  },
  en: {
    waiting: "Your question has been sent.",
    waitingText: "In the meantime, do not reply and do not give anything. The answer will appear here by itself.",
    nobody: "Nobody answers? Call an official number",
    notify: "You can close this page and be notified when the answer arrives.",
    someone: "Your relative",
    ok: (name: string) => `${name} answers: it is fine.`,
    okText: "No problem spotted. If something still bothers you, call anyway.",
    okButRisky: "However, your answers showed a very high risk. Talk to each other out loud before you do anything.",
    stop: (name: string) => `${name} answers: stop, call me.`,
    stopText: "Do not reply to the message and do not pay anything.",
    yourQuestion: "Your question:",
    photoOnly: "a photo",
    past: "My previous questions",
    answers: { ok: "It is fine", stop: "Stop", none: "No answer" },
  },
};

const DAY = 24 * 60 * 60 * 1000;

type DoubtAnswersProps = {
  lang: Lang;
  doubts: Doubt[];
  /** Given right after sending: the reader is moved to this title. */
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
};

/** The latest question in large, with its answer. The older ones are folded below. */
export function DoubtAnswers({ lang, doubts, headingRef }: DoubtAnswersProps) {
  const text = texts[lang];
  const account = accountStore.use();
  const followers = account.status === "student" ? account.followers : [];
  const [latest] = doubts;
  if (!latest) return null;

  // After a day, a question is history: the page opens on the check again.
  const isRecent = headingRef !== undefined || isLessThanADayOld(latest);
  const past = isRecent ? doubts.slice(1) : doubts;

  return (
    <>
      {isRecent && (
        <LatestDoubt lang={lang} doubt={latest} followers={followers} headingRef={headingRef} />
      )}
      {past.length > 0 && (
        <details className={styles.past}>
          <summary>{text.past}</summary>
          <ul>
            {past.map((doubt) => (
              <li key={doubt.id}>
                <span>{describe(lang, doubt)}</span>
                <strong>{text.answers[doubt.answer ?? "none"]}</strong>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}

function isLessThanADayOld(doubt: Doubt): boolean {
  const lastEvent = new Date(doubt.answered_at ?? doubt.created_at).getTime();
  return Date.now() - lastEvent < DAY;
}

function describe(lang: Lang, doubt: Doubt): string {
  const channel = channels[lang].find((item) => item.id === doubt.channel)?.question;
  return doubt.note || channel || texts[lang].photoOnly;
}

type LatestDoubtProps = {
  lang: Lang;
  doubt: Doubt;
  followers: Follower[];
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
};

function LatestDoubt({ lang, doubt, followers, headingRef }: LatestDoubtProps) {
  const text = texts[lang];
  const { answer } = doubt;
  // A relative can be wrong too: their "fine" does not erase the signs of a scam.
  const isRiskyOk = answer === "ok" && doubt.level === "stop";
  const detail =
    answer === null ? text.waitingText : isRiskyOk ? text.okButRisky : text[`${answer}Text`];
  const author = followers.find((follower) => follower.id === doubt.answered_by);
  const name = author?.display_name ?? text.someone;
  const reachable = (author ? [author] : followers).filter((follower) => follower.phone);

  return (
    <section className={`${styles.latest} ${styles[isRiskyOk ? "waiting" : (answer ?? "waiting")]}`} aria-live="polite">
      {answer === "stop" && <NeverMark className={styles.mark} />}
      {answer === "ok" && !isRiskyOk && <DoMark className={styles.mark} />}
      {isRiskyOk && <AlertMark className={styles.mark} />}
      {answer === null &&
        (doubt.level === "stop" ? (
          <AlertMark className={styles.mark} />
        ) : (
          <IconMark icon="clock" className={styles.mark} />
        ))}
      <h2 ref={headingRef} tabIndex={-1}>
        {answer === null ? text.waiting : text[answer](name)}
      </h2>
      <p>{detail}</p>
      <p>
        {text.yourQuestion} {describe(lang, doubt)}
      </p>
      {reachable.map((follower) => (
        <CallRelative
          key={follower.id}
          lang={lang}
          name={follower.display_name}
          phone={follower.phone!}
        />
      ))}
      {answer === null && (
        <p>
          <Link href={toPath(lang, "/numeros")}>{text.nobody}</Link>
        </p>
      )}
      {answer === null && <NotificationToggle lang={lang} reason={text.notify} />}
    </section>
  );
}
