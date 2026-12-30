"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { quizSituations } from "@/content/quiz";
import { getScam } from "@/content/scams";
import type { CallMessage, Message, QuizSituation } from "@/content/types";
import { toPlainText } from "@/lib/marked-text";
import { shuffle } from "@/lib/shuffle";
import { stopSpeech, type SpeechPart } from "@/lib/speech";
import { ListenButton } from "./ListenButton";
import { kindIcons, MessageMock } from "./MessageMock";
import { DutySign, WarningSign } from "./signs";
import styles from "./Quiz.module.css";

const questions: Record<Message["kind"], string> = {
  sms: "Que pensez-vous de ce SMS ?",
  email: "Que pensez-vous de cet e-mail ?",
  call: "Que pensez-vous de cet appel ?",
  screen: "Que pensez-vous de cet écran ?",
};

type Answer = { situation: QuizSituation; isCorrect: boolean };

function getCallSpeech(message: CallMessage): SpeechPart[] {
  return message.turns.map((turn) => ({
    text: toPlainText(turn.text),
    // Two different pitches help to tell the two people apart.
    pitch: turn.speaker === "caller" ? 0.8 : 1.2,
  }));
}

export function Quiz() {
  // The order is only chosen after a click, never during the first render.
  // This way the server and the browser always display the same thing.
  const [order, setOrder] = useState<QuizSituation[]>([]);
  const [position, setPosition] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const situation = order[position];
  const currentAnswer = answers[position];
  const isFinished = order.length > 0 && position === order.length;

  // After each click, move the keyboard focus to the new title.
  useEffect(() => {
    if (order.length > 0) headingRef.current?.focus();
  }, [order, position, currentAnswer]);

  function start() {
    setOrder(shuffle(quizSituations));
    setPosition(0);
    setAnswers([]);
  }

  function answer(saysScam: boolean) {
    stopSpeech();
    setAnswers([...answers, { situation, isCorrect: saysScam === situation.isScam }]);
  }

  function goToNext() {
    stopSpeech();
    setPosition(position + 1);
  }

  if (order.length === 0) {
    return (
      <div className={styles.quiz}>
        <p>
          Vous allez voir {quizSituations.length} situations : des SMS, des e-mails et des appels.
          Pour chacune, dites si c’est une arnaque ou si c’est normal.
        </p>
        <p>
          Prenez tout votre temps. Se tromper ici ne coûte rien, et c’est comme cela qu’on
          apprend.
        </p>
        <button type="button" className="button" onClick={start}>
          Commencer l’entraînement
        </button>
      </div>
    );
  }

  if (isFinished) {
    return <QuizSummary answers={answers} headingRef={headingRef} onRestart={start} />;
  }

  const isLast = position === order.length - 1;

  return (
    <div className={styles.quiz}>
      <p className={styles.progress}>
        Situation {position + 1} sur {order.length}
      </p>
      {/* Decorative: the sentence above says the same thing. */}
      <div className={styles.road} aria-hidden="true">
        {order.map((item, index) => (
          <span key={item.id} className={index <= position ? styles.done : undefined} />
        ))}
      </div>

      <div aria-live="polite">
        {currentAnswer && (
          <div className={styles.result}>
            {situation.isScam ? (
              <WarningSign className={styles.resultSign} />
            ) : (
              <DutySign icon={kindIcons[situation.message.kind]} className={styles.resultSign} />
            )}
            <h2 ref={headingRef} tabIndex={-1}>
              {currentAnswer.isCorrect ? "Bonne réponse" : "Pas tout à fait"} :{" "}
              {situation.isScam ? "c’est une arnaque." : "c’est normal."}
            </h2>
          </div>
        )}
      </div>

      {!currentAnswer && (
        <h2 ref={headingRef} tabIndex={-1}>
          {questions[situation.message.kind]}
        </h2>
      )}

      {situation.context && <p>{situation.context}</p>}

      <MessageMock message={situation.message} showClues={currentAnswer !== undefined} />

      {situation.message.kind === "call" && (
        <ListenButton
          id={`situation-${situation.id}`}
          label="Écouter la scène"
          getParts={() => getCallSpeech(situation.message as CallMessage)}
        />
      )}

      {currentAnswer ? (
        <div className={styles.explanation}>
          <h3>{situation.isScam ? "Les indices" : "Ce qui rassure"}</h3>
          <ol className={styles.clues}>
            {situation.clues.map((clue) => (
              <li key={clue}>{clue}</li>
            ))}
          </ol>
          <p>{situation.explanation}</p>
          {!situation.isScam && (
            <p>
              Et si vous aviez un doute ? Vous pouvez toujours vérifier par vous-même, avec un numéro
              que vous connaissez déjà. Ce n’est jamais du temps perdu.
            </p>
          )}
          <button type="button" className="button" onClick={goToNext}>
            {isLast ? "Voir mon résultat" : "Situation suivante"}
          </button>
        </div>
      ) : (
        <div className={styles.choices}>
          <button type="button" className="button button-danger" onClick={() => answer(true)}>
            C’est une arnaque
          </button>
          <button type="button" className="button button-success" onClick={() => answer(false)}>
            C’est normal
          </button>
        </div>
      )}
    </div>
  );
}

function getEncouragement(score: number, total: number): string {
  if (score === total) return "Bravo, vous avez déjoué tous les pièges. Gardez ces réflexes au quotidien.";
  if (score >= total * 0.7) return "Très bien, vous repérez la plupart des pièges. Quelques détails à revoir et ce sera parfait.";
  if (score >= total * 0.4) return "Vous avez déjà de bons réflexes. Relisez les fiches ci-dessous, puis réessayez quand vous voulez.";
  return "Merci d’avoir essayé. Ces pièges sont faits par des professionnels, pour tromper tout le monde. Chaque situation revue vous protège un peu plus.";
}

type QuizSummaryProps = {
  answers: Answer[];
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
};

function QuizSummary({ answers, headingRef, onRestart }: QuizSummaryProps) {
  const mistakes = answers.filter((answer) => !answer.isCorrect);
  const score = answers.length - mistakes.length;
  const missedNormal = mistakes.some((mistake) => !mistake.situation.isScam);

  // Two mistakes can lead to the same page: a Set keeps each one once.
  const slugs = new Set(mistakes.map((mistake) => mistake.situation.scamSlug));
  const scamsToReview = [...slugs].flatMap((slug) => (slug ? (getScam(slug) ?? []) : []));

  return (
    <div className={styles.quiz}>
      <h2 ref={headingRef} tabIndex={-1} className={styles.score}>
        {score} {score > 1 ? "bonnes réponses" : "bonne réponse"} sur {answers.length}
      </h2>
      <p>{getEncouragement(score, answers.length)}</p>

      {scamsToReview.length > 0 && (
        <>
          <h3>{scamsToReview.length > 1 ? "Les fiches à relire" : "La fiche à relire"}</h3>
          <ul className="link-list">
            {scamsToReview.map((scam) => (
              <li key={scam.slug}>
                <Link href={`/arnaques/${scam.slug}`}>{scam.title}</Link>
              </li>
            ))}
          </ul>
        </>
      )}

      {missedNormal && (
        <p>
          Vous avez parfois vu une arnaque dans un message normal. Mieux vaut trop de prudence que pas
          assez : vérifiez par vous-même, et vous serez tranquille.
        </p>
      )}

      <button type="button" className="button" onClick={onRestart}>
        Recommencer
      </button>
    </div>
  );
}
