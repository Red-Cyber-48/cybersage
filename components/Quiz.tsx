"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CallMessage, QuizSituation } from "@/content/types";
import { draw } from "@/lib/draw";
import type { Lang } from "@/lib/i18n";
import { toPlainText } from "@/lib/marked-text";
import { toPath } from "@/lib/navigation";
import { getSeen, rememberSeen, saveResult } from "@/lib/progress-store";
import { personalise } from "@/lib/services";
import { servicesStore } from "@/lib/services-store";
import { shuffle } from "@/lib/shuffle";
import { stopSpeech, type SpeechPart } from "@/lib/speech";
import { useStudyTime } from "@/lib/use-study-time";
import { ListenButton } from "./ListenButton";
import { AlertMark, DoMark } from "./marks";
import { MessageMock } from "./MessageMock";
import { StepBar } from "./StepBar";
import styles from "./Quiz.module.css";

const texts = {
  fr: {
    questions: {
      sms: "Que pensez-vous de ce SMS ?",
      email: "Que pensez-vous de cet e-mail ?",
      call: "Que pensez-vous de cet appel ?",
      screen: "Que pensez-vous de cette page ?",
      letter: "Que pensez-vous de ce courrier ?",
    },
    intro: "Dix situations, différentes à chaque partie. Pour chacune, dites si c’est une arnaque ou si c’est normal.",
    calm: "Prenez tout votre temps. Se tromper ici ne coûte rien, et c’est comme cela qu’on apprend.",
    duoIntro: "Passez-vous l’appareil. Chacun répond à son tour, et vous gagnez ensemble. Parlez-en avant de répondre, c’est tout l’intérêt.",
    player: (number: number) => `Prénom du joueur ${number}`,
    defaultPlayers: ["Joueur 1", "Joueur 2"],
    start: "Commencer",
    step: (step: number, total: number) => `Situation ${step} sur ${total}`,
    turn: (name: string) => `À ${name} de répondre`,
    right: "Bonne réponse :",
    wrong: "Pas tout à fait :",
    isScam: "c’est une arnaque.",
    isNormal: "c’est normal.",
    listen: "Écouter la scène",
    clues: "Les indices",
    reassuring: "Ce qui rassure",
    checkAnyway: "Et si vous aviez un doute ? Vous pouvez toujours vérifier par vous-même, avec un numéro que vous connaissez déjà. Ce n’est jamais du temps perdu.",
    seeResult: "Voir le résultat",
    next: "Situation suivante",
    scam: "C’est une arnaque",
    normal: "C’est normal",
    score: (score: number, total: number) =>
      `${score} ${score > 1 ? "bonnes réponses" : "bonne réponse"} sur ${total}`,
    duoScore: (score: number, total: number) => `À vous deux : ${score} sur ${total}`,
    encouragements: [
      "Bravo, vous avez déjoué tous les pièges. Gardez ces réflexes au quotidien.",
      "Très bien, vous repérez la plupart des pièges. Quelques détails à revoir et ce sera parfait.",
      "Vous avez déjà de bons réflexes. Revoyez les leçons ci-dessous, puis réessayez quand vous voulez.",
      "Merci d’avoir essayé. Ces pièges sont faits par des professionnels, pour tromper tout le monde. Chaque situation revue vous protège un peu plus.",
    ],
    review: "Les leçons à revoir",
    missedNormal: "Vous avez parfois vu une arnaque dans un message normal. Mieux vaut trop de prudence que pas assez : vérifiez par vous-même, et vous serez tranquille.",
    restart: "Recommencer",
    back: "Autres exercices",
  },
  en: {
    questions: {
      sms: "What do you think of this text?",
      email: "What do you think of this e-mail?",
      call: "What do you think of this call?",
      screen: "What do you think of this page?",
      letter: "What do you think of this letter?",
    },
    intro: "Ten situations, different each time. For each one, say whether it is a scam or whether it is normal.",
    calm: "Take all the time you need. A mistake here costs nothing, and it is how we learn.",
    duoIntro: "Pass the device to each other. You answer in turn, and you win together. Talk before you answer, that is the whole point.",
    player: (number: number) => `First name of player ${number}`,
    defaultPlayers: ["Player 1", "Player 2"],
    start: "Start",
    step: (step: number, total: number) => `Situation ${step} of ${total}`,
    turn: (name: string) => `${name}, your turn`,
    right: "Right answer:",
    wrong: "Not quite:",
    isScam: "it is a scam.",
    isNormal: "it is normal.",
    listen: "Listen to the scene",
    clues: "The clues",
    reassuring: "What is reassuring",
    checkAnyway: "And if you had a doubt? You can always check for yourself, with a number you already know. It is never a waste of time.",
    seeResult: "See the result",
    next: "Next situation",
    scam: "It is a scam",
    normal: "It is normal",
    score: (score: number, total: number) =>
      `${score} right ${score === 1 ? "answer" : "answers"} out of ${total}`,
    duoScore: (score: number, total: number) => `Together: ${score} out of ${total}`,
    encouragements: [
      "Well done, you avoided every trap. Keep these habits every day.",
      "Very good, you spot most of the traps. A few details to review and it will be perfect.",
      "You already have good habits. Review the lessons below, then try again whenever you like.",
      "Thank you for trying. These traps are made by professionals, to fool everyone. Each situation you review protects you a little more.",
    ],
    review: "Lessons to review",
    missedNormal: "You sometimes saw a scam in a normal message. Too careful is better than not careful enough: check for yourself, and you will have peace of mind.",
    restart: "Start again",
    back: "Other exercises",
  },
};

/** Ten situations in each game. Some are normal: seeing scams everywhere is not the goal. */
const SCAM_COUNT = 7;
const NORMAL_COUNT = 3;

/** The game alone and the game for two share the same list of situations already seen. */
const SEEN_KEY = "quiz";

function drawSituations(situations: QuizSituation[]): QuizSituation[] {
  const seen = getSeen(SEEN_KEY);
  const getId = (situation: QuizSituation) => String(situation.id);
  const drawn = [
    ...draw(situations.filter((situation) => situation.isScam), SCAM_COUNT, seen, getId),
    ...draw(situations.filter((situation) => !situation.isScam), NORMAL_COUNT, seen, getId),
  ];
  rememberSeen(SEEN_KEY, drawn.map(getId));
  return shuffle(drawn);
}

type Answer = { situation: QuizSituation; isCorrect: boolean };

function getCallSpeech(message: CallMessage): SpeechPart[] {
  return message.turns.map((turn) => ({
    text: toPlainText(turn.text),
    // Two different pitches help to tell the two people apart.
    pitch: turn.speaker === "caller" ? 0.8 : 1.2,
  }));
}

type QuizProps = {
  lang: Lang;
  /** All the situations. Ten of them are drawn for each game. */
  situations: QuizSituation[];
  titles: Record<string, string>;
  /** Two people share the device and answer in turn. */
  isDuo?: boolean;
};

export function Quiz({ lang, situations, titles, isDuo = false }: QuizProps) {
  const text = texts[lang];
  const { bank } = servicesStore.use();
  // The order is only chosen after a click, never during the first render.
  // This way the server and the browser always display the same thing.
  const [order, setOrder] = useState<QuizSituation[]>([]);
  const [position, setPosition] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [names, setNames] = useState(["", ""]);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const situation = order[position];
  const currentAnswer = answers[position];
  const isFinished = order.length > 0 && position === order.length;

  useStudyTime(order.length > 0 && !isFinished);

  // After each click, move the keyboard focus to the new title.
  useEffect(() => {
    if (order.length > 0) headingRef.current?.focus();
  }, [order, position, currentAnswer]);

  function start() {
    setOrder(drawSituations(situations));
    setPosition(0);
    setAnswers([]);
  }

  function answer(saysScam: boolean) {
    stopSpeech();
    setAnswers([...answers, { situation, isCorrect: saysScam === situation.isScam }]);
  }

  function goToNext() {
    stopSpeech();
    if (position === order.length - 1) {
      const score = answers.filter((item) => item.isCorrect).length;
      saveResult(isDuo ? "duo" : "quiz", score, answers.length);
    }
    setPosition(position + 1);
  }

  if (order.length === 0) {
    return (
      <div className={styles.quiz}>
        <p>{text.intro}</p>
        <p>{isDuo ? text.duoIntro : text.calm}</p>
        {isDuo && (
          <div className={styles.players}>
            {names.map((name, index) => (
              <div key={index} className="field">
                <label htmlFor={`player-${index}`}>{text.player(index + 1)}</label>
                <input
                  id={`player-${index}`}
                  value={name}
                  maxLength={30}
                  autoComplete="off"
                  onChange={(event) =>
                    setNames(names.map((old, i) => (i === index ? event.target.value : old)))
                  }
                />
              </div>
            ))}
          </div>
        )}
        <button type="button" className="button button-large" onClick={start}>
          {text.start}
        </button>
      </div>
    );
  }

  if (isFinished) {
    return (
      <QuizSummary
        lang={lang}
        answers={answers}
        titles={titles}
        isDuo={isDuo}
        headingRef={headingRef}
        onRestart={start}
      />
    );
  }

  const message = personalise(situation.message, bank);
  const player = names[position % 2].trim() || text.defaultPlayers[position % 2];

  return (
    <div className={styles.quiz}>
      <StepBar
        label={text.step(position + 1, order.length) + (isDuo ? `. ${text.turn(player)}` : "")}
        step={position + 1}
        total={order.length}
      />

      <div aria-live="polite">
        {currentAnswer && (
          <div className={styles.result}>
            {situation.isScam ? (
              <AlertMark className={styles.resultMark} />
            ) : (
              <DoMark className={styles.resultMark} />
            )}
            <h2 ref={headingRef} tabIndex={-1}>
              {currentAnswer.isCorrect ? text.right : text.wrong}{" "}
              {situation.isScam ? text.isScam : text.isNormal}
            </h2>
          </div>
        )}
      </div>

      {!currentAnswer && (
        <h2 ref={headingRef} tabIndex={-1}>
          {text.questions[message.kind]}
        </h2>
      )}

      {situation.context && <p>{situation.context}</p>}

      <MessageMock lang={lang} message={message} showClues={currentAnswer !== undefined} />

      {message.kind === "call" && (
        <ListenButton
          lang={lang}
          id={`situation-${situation.id}`}
          label={text.listen}
          getParts={() => getCallSpeech(message)}
        />
      )}

      {currentAnswer ? (
        <div className={styles.explanation}>
          <h3>{situation.isScam ? text.clues : text.reassuring}</h3>
          <ol className={styles.clues}>
            {situation.clues.map((clue) => (
              <li key={clue}>{clue}</li>
            ))}
          </ol>
          <p>{situation.explanation}</p>
          {!situation.isScam && <p>{text.checkAnyway}</p>}
          <button type="button" className="button button-large" onClick={goToNext}>
            {position === order.length - 1 ? text.seeResult : text.next}
          </button>
        </div>
      ) : (
        <div className={styles.choices}>
          <button type="button" className="button button-danger" onClick={() => answer(true)}>
            {text.scam}
          </button>
          <button type="button" className="button button-success" onClick={() => answer(false)}>
            {text.normal}
          </button>
        </div>
      )}
    </div>
  );
}

/** From 0 (perfect) to 3: position in the list of encouragements. */
function getLevel(score: number, total: number): number {
  if (score === total) return 0;
  if (score >= total * 0.7) return 1;
  return score >= total * 0.4 ? 2 : 3;
}

type QuizSummaryProps = {
  lang: Lang;
  answers: Answer[];
  titles: Record<string, string>;
  isDuo: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
};

function QuizSummary({ lang, answers, titles, isDuo, headingRef, onRestart }: QuizSummaryProps) {
  const text = texts[lang];
  const mistakes = answers.filter((answer) => !answer.isCorrect);
  const score = answers.length - mistakes.length;
  const missedNormal = mistakes.some((mistake) => !mistake.situation.isScam);
  // Two mistakes can lead to the same lesson: a Set keeps each one once.
  const slugs = [...new Set(mistakes.flatMap((mistake) => mistake.situation.scamSlug ?? []))];

  return (
    <div className={styles.quiz}>
      <h2 ref={headingRef} tabIndex={-1} className={styles.score}>
        {(isDuo ? text.duoScore : text.score)(score, answers.length)}
      </h2>
      <p>{text.encouragements[getLevel(score, answers.length)]}</p>

      {slugs.length > 0 && (
        <>
          <h3>{text.review}</h3>
          <ul className="link-list">
            {slugs.map((slug) => (
              <li key={slug}>
                <Link href={toPath(lang, `/cours/${slug}`)}>{titles[slug]}</Link>
              </li>
            ))}
          </ul>
        </>
      )}

      {missedNormal && <p>{text.missedNormal}</p>}

      <div className="button-row">
        <button type="button" className="button" onClick={onRestart}>
          {text.restart}
        </button>
        <Link href={toPath(lang, "/entrainement")} className="button button-secondary">
          {text.back}
        </Link>
      </div>
    </div>
  );
}
