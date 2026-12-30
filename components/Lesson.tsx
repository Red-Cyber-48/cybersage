"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { EasyLesson, EasyLine } from "@/content/easy-lessons";
import { scamIcons } from "@/content/scams";
import type { FullLesson, LessonQuestion, Scam } from "@/content/types";
import { draw } from "@/lib/draw";
import type { Lang } from "@/lib/i18n";
import { getCurrentPart, getPartStart, partIds, toSteps } from "@/lib/lesson-steps";
import { createLocalStore } from "@/lib/local-store";
import { toPath } from "@/lib/navigation";
import { getLessonsToReview, getLessonState, isPassed } from "@/lib/progress";
import { getSeen, progressStore, rememberSeen, savePosition, saveResult } from "@/lib/progress-store";
import { personalise } from "@/lib/services";
import { servicesStore } from "@/lib/services-store";
import { shuffle } from "@/lib/shuffle";
import { stopSpeech } from "@/lib/speech";
import { useStudyTime } from "@/lib/use-study-time";
import { AddressLesson } from "./AddressLesson";
import { AdviceList, AdvicePair } from "./AdviceList";
import { AnswerResult } from "./AnswerResult";
import { Icon, type IconName } from "./icons";
import { FullScreen } from "./lesson/FullScreen";
import { PartList, partTexts } from "./lesson/PartList";
import { PartPause } from "./lesson/PartPause";
import pauseStyles from "./lesson/PartPause.module.css";
import { DoMark, IconMark, NeverMark } from "./marks";
import { MessageMock } from "./MessageMock";
import { NextLesson } from "./NextLesson";
import { ShareButton } from "./ShareButton";
import { StepBar } from "./StepBar";
import styles from "./Lesson.module.css";

const texts = {
  fr: {
    duration: "Environ cinq minutes. Vous pouvez faire une pause à tout moment.",
    durationFull: "Quatre petites parties. Faites-en une seule, ou continuez si vous en avez envie.",
    plan: "Au programme",
    partOf: (part: number, title: string) => `Partie ${part} sur 4 : ${title}`,
    remember: "À retenir",
    questions: "Trois questions",
    start: "Commencer",
    resume: "Reprendre où j’en étais",
    restart: "Recommencer au début",
    review: "Répondre aux trois questions",
    reviewIntro: "Vous avez déjà validé cette leçon. Trois questions suffisent pour ne pas oublier.",
    easy: "Lecture facile",
    easyDetail: "Des phrases très courtes, avec des dessins.",
    step: (step: number, total: number) => `Étape ${step} sur ${total}`,
    next: "Continuer",
    toQuestions: "Passer aux questions",
    back: "Revenir en arrière",
    story: "Ce qui se passe",
    look: "À quoi cela ressemble",
    signs: "Ce qui doit vous alerter",
    advice: "Ce qu’il faut faire",
    never: "Ne faites jamais cela",
    do: "Les bons réflexes",
    question: (step: number, total: number) => `Question ${step} sur ${total}`,
    right: "Bravo !",
    wrong: "Pas tout à fait",
    seeResult: "Voir mon résultat",
    score: (score: number, total: number) =>
      `${score} ${score > 1 ? "bonnes réponses" : "bonne réponse"} sur ${total}`,
    passed: "Leçon validée. Vous savez maintenant :",
    failed: "Ce n’est pas grave, ces pièges sont faits pour tromper. Relisez la leçon, puis réessayez.",
    readAgain: "Relire la leçon",
    tryAgain: "Refaire les questions",
    diploma: "Voir mon diplôme",
    share: "Partager",
    shareText: (skill: string) => `J’ai appris à ${skill} avec Cyber-Sage. Et vous ?`,
    sheet: "Lire la fiche complète",
  },
  en: {
    duration: "About five minutes. You can take a break at any time.",
    durationFull: "Four small parts. Do just one, or carry on if you feel like it.",
    plan: "In this lesson",
    partOf: (part: number, title: string) => `Part ${part} of 4: ${title}`,
    remember: "To remember",
    questions: "Three questions",
    start: "Start",
    resume: "Continue where I stopped",
    restart: "Start again from the beginning",
    review: "Answer the three questions",
    reviewIntro: "You have already passed this lesson. Three questions are enough to remember it.",
    easy: "Easy reading",
    easyDetail: "Very short sentences, with drawings.",
    step: (step: number, total: number) => `Step ${step} of ${total}`,
    next: "Continue",
    toQuestions: "Go to the questions",
    back: "Go back",
    story: "What happens",
    look: "What it looks like",
    signs: "What should alert you",
    advice: "What to do",
    never: "Never do this",
    do: "Good habits",
    question: (step: number, total: number) => `Question ${step} of ${total}`,
    right: "Well done!",
    wrong: "Not quite",
    seeResult: "See my result",
    score: (score: number, total: number) =>
      `${score} right ${score === 1 ? "answer" : "answers"} out of ${total}`,
    passed: "Lesson passed. You now know how to:",
    failed: "Never mind, these traps are made to fool people. Read the lesson again, then have another try.",
    readAgain: "Read the lesson again",
    tryAgain: "Answer the questions again",
    diploma: "See my certificate",
    share: "Share",
    shareText: (skill: string) => `I have learned how to ${skill} with Cyber-Sage. How about you?`,
    sheet: "Read the full sheet",
  },
};

/** The drawings of the four parts, on the first screen. */
const planIcons: IconName[] = ["people", "search", "hand", "question"];

/** Every try has three questions, so all the grades are out of 3. */
const QUESTION_COUNT = 3;

/** Three questions, different from the last ones, with their choices in a new order. */
function drawQuestions(slug: string, questions: LessonQuestion[]): LessonQuestion[] {
  const numbered = questions.map((question, index) => ({ id: String(index), question }));
  const drawn = draw(numbered, QUESTION_COUNT, getSeen(slug), (item) => item.id);
  rememberSeen(slug, drawn.map((item) => item.id));
  return drawn.map(({ question }) => ({ ...question, choices: shuffle(question.choices) }));
}

/** Kept for all the lessons once chosen. */
const easyReadingStore = createLocalStore("easy-reading", false);

type LessonProps = {
  lang: Lang;
  scam: Scam;
  easy: EasyLesson;
  /** The four parts, for the lessons that have them. */
  full?: FullLesson;
  /** All the questions of this lesson. Only some of them are asked. */
  questions: LessonQuestion[];
  skill: string;
  titles: Record<string, string>;
};

/** A lesson: a few screens, three questions, then the result. */
export function Lesson({ lang, scam, easy, full, questions, skill, titles }: LessonProps) {
  const text = texts[lang];
  const progress = progressStore.use();
  const isEasy = easyReadingStore.use();
  const { bank } = servicesStore.use();

  // Null: the start screen. Then reading screens, questions, and the result.
  const [step, setStep] = useState<number | null>(null);
  // Drawn when the questions start, never during the first render:
  // the server and the browser must display the same thing.
  const [asked, setAsked] = useState<LessonQuestion[]>([]);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const screens = scam.addressLesson && !isEasy
    ? (["story", "signs", "address", "advice"] as const)
    : (["story", "signs", "advice"] as const);
  // "Easy reading" always uses the short version, with its drawings.
  const steps = full && !isEasy ? toSteps(personalise(full, bank)) : null;
  // The questions come right after the last screen.
  const questionStart = steps ? steps.length : screens.length;
  const total = questionStart + QUESTION_COUNT;
  const isFinished = step === total;

  useStudyTime(step !== null && !isFinished);

  // Each new screen starts at the top, with the keyboard focus on its title.
  useEffect(() => {
    if (step === null) return;
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  function goTo(newStep: number) {
    stopSpeech();
    // The questions are quick: someone who stops there finds the first one again.
    // Reading an earlier part again does not lose the parts already done.
    const furthest = steps ? Math.max(newStep, progress.positions[scam.slug] ?? 0) : newStep;
    savePosition(scam.slug, Math.min(furthest, questionStart));
    if (newStep === questionStart) {
      setAsked(drawQuestions(scam.slug, questions));
      setAnswers([]);
    }
    setStep(newStep);
  }

  function goToNextQuestion() {
    if (step === null) return;
    stopSpeech();
    if (answers.length === QUESTION_COUNT) {
      const score = answers.filter(Boolean).length;
      savePosition(scam.slug, null);
      saveResult(scam.slug, score, QUESTION_COUNT);
    }
    setStep(step + 1);
  }

  if (step === null) {
    const position = progress.positions[scam.slug];
    const hasPassed = getLessonState(progress, scam.slug) === "passed";
    const isReview = getLessonsToReview(progress.results, [scam.slug]).length > 0;
    return (
      <div className={styles.lesson}>
        <div className={styles.cover}>
          <IconMark icon={scamIcons[scam.slug]} className={styles.coverMark} />
          <h1>{scam.title}</h1>
        </div>
        <p className="lead">{isReview ? text.reviewIntro : scam.summary}</p>

        <div className="button-row">
          <button
            type="button"
            className="button button-large"
            onClick={() => goTo(isReview ? questionStart : Math.min(position ?? 0, questionStart))}
          >
            {isReview ? text.review : position ? text.resume : hasPassed ? text.readAgain : text.start}
          </button>
          {(isReview || Boolean(position)) && (
            <button type="button" className="button button-secondary" onClick={() => goTo(0)}>
              {isReview ? text.readAgain : text.restart}
            </button>
          )}
        </div>
        <p>{steps ? text.durationFull : text.duration}</p>

        {steps && (
          <>
            <h2>{text.plan}</h2>
            <PartList
              lang={lang}
              current={hasPassed ? partIds.length : getCurrentPart(steps, position ?? 0)}
              onOpen={(part) => goTo(getPartStart(steps, part))}
            />
          </>
        )}

        {!steps && !isReview && (
          <>
            <h2>{text.plan}</h2>
            <ol className={styles.plan}>
              {[text.story, text.look, text.advice, text.questions].map((part, index) => (
                <li key={part}>
                  <Icon name={planIcons[index]} className={styles.planIcon} />
                  {part}
                </li>
              ))}
            </ol>
          </>
        )}

        <label className="choice">
          <input
            type="checkbox"
            checked={isEasy}
            onChange={(event) => easyReadingStore.set(event.target.checked)}
          />
          <span>
            <strong>{text.easy}</strong>
            <br />
            {text.easyDetail}
          </span>
        </label>
      </div>
    );
  }

  // Each screen starts with its own visible heading. The page title stays for screen readers.
  const pageTitle = <h1 className="visually-hidden">{scam.title}</h1>;

  if (isFinished) {
    const score = answers.filter(Boolean).length;
    const hasPassed = isPassed({ score, total: QUESTION_COUNT });
    return (
      <div className={styles.lesson}>
        {pageTitle}
        <h2 ref={headingRef} tabIndex={-1} className={styles.score}>
          {text.score(score, QUESTION_COUNT)}
        </h2>
        {hasPassed ? (
          <>
            <p className={styles.skill}>
              <DoMark className={styles.mark} />
              <span>
                {text.passed} <strong>{skill}</strong>.
              </span>
            </p>
            <NextLesson lang={lang} titles={titles} />
            <div className="button-row">
              <Link href={toPath(lang, `/diplome/${scam.slug}`)} className="button button-secondary">
                {text.diploma}
              </Link>
              <ShareButton
                lang={lang}
                label={text.share}
                text={text.shareText(skill)}
                path={toPath(lang, `/cours/${scam.slug}`)}
              />
            </div>
          </>
        ) : (
          <>
            <p>{text.failed}</p>
            <div className="button-row">
              <button type="button" className="button" onClick={() => goTo(0)}>
                {text.readAgain}
              </button>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => goTo(questionStart)}
              >
                {text.tryAgain}
              </button>
            </div>
          </>
        )}
        {steps && (
          <div className={pauseStyles.remember}>
            <h3>{text.remember}</h3>
            <ul>
              {steps.map((item) => item.kind === "pause" && <li key={item.id}>{item.remember}</li>)}
            </ul>
          </div>
        )}
        <p>
          <Link href={toPath(lang, `/arnaques/${scam.slug}`)}>{text.sheet}</Link>
        </p>
      </div>
    );
  }

  const questionIndex = step - questionStart;
  if (questionIndex >= 0) {
    return (
      <div className={styles.lesson}>
        {pageTitle}
        {steps ? (
          <StepBar
            label={text.partOf(4, partTexts[lang].check.title)}
            step={questionIndex + 1}
            total={QUESTION_COUNT}
          />
        ) : (
          <StepBar label={text.question(questionIndex + 1, QUESTION_COUNT)} step={step + 1} total={total} />
        )}
        <Question
          key={questionIndex}
          lang={lang}
          question={asked[questionIndex]}
          bank={bank}
          isLast={questionIndex === QUESTION_COUNT - 1}
          headingRef={headingRef}
          onAnswer={(isCorrect) => setAnswers([...answers, isCorrect])}
          onNext={goToNextQuestion}
        />
      </div>
    );
  }

  if (steps) {
    const current = steps[step];
    const title = partTexts[lang][partIds[current.part]].title;
    if (current.kind === "pause") {
      return (
        <div className={styles.lesson}>
          {pageTitle}
          <PartPause
            lang={lang}
            part={current.part}
            remember={current.remember}
            headingRef={headingRef}
            onNext={() => goTo(step + 1)}
          />
        </div>
      );
    }
    return (
      <div className={styles.lesson}>
        {pageTitle}
        <StepBar label={text.partOf(current.part + 1, title)} step={current.index + 1} total={current.count} />
        {/* The key starts each exercise afresh. */}
        <FullScreen
          key={step}
          lang={lang}
          screen={current.screen}
          headingRef={headingRef}
          next={
            <button type="button" className="button button-large" onClick={() => goTo(step + 1)}>
              {text.next}
              <Icon name="arrow" />
            </button>
          }
        />
        {current.index > 0 && (
          <button type="button" className={`button button-secondary ${styles.back}`} onClick={() => goTo(step - 1)}>
            {text.back}
          </button>
        )}
      </div>
    );
  }

  const screen = screens[step];
  return (
    <div className={styles.lesson}>
      {pageTitle}
      <StepBar label={text.step(step + 1, total)} step={step + 1} total={total} />

      {screen === "story" && (
        <>
          <h2 ref={headingRef} tabIndex={-1}>
            {text.story}
          </h2>
          {isEasy ? (
            <EasyLines lines={easy.story} />
          ) : (
            <Story paragraphs={scam.story} />
          )}
        </>
      )}

      {screen === "signs" && (
        <>
          <h2 ref={headingRef} tabIndex={-1}>
            {text.look}
          </h2>
          <MessageMock lang={lang} message={personalise(scam.example, bank)} />
          {isEasy ? (
            <>
              <h3>{text.signs}</h3>
              <EasyLines lines={easy.signs} />
            </>
          ) : (
            <AdviceList kind="warning" title={text.signs} items={scam.warningSigns} />
          )}
        </>
      )}

      {screen === "address" && scam.addressLesson && (
        <div ref={headingRef} tabIndex={-1} className={styles.address}>
          <AddressLesson lang={lang} lesson={scam.addressLesson} />
        </div>
      )}

      {screen === "advice" && (
        <>
          <h2 ref={headingRef} tabIndex={-1}>
            {text.advice}
          </h2>
          {isEasy ? (
            <EasyLines lines={easy.actions} />
          ) : (
            <AdvicePair>
              <AdviceList kind="never" title={text.never} items={scam.neverDo} />
              <AdviceList kind="do" title={text.do} items={scam.doInstead} />
            </AdvicePair>
          )}
        </>
      )}

      <div className="button-row">
        <button type="button" className="button button-large" onClick={() => goTo(step + 1)}>
          {step === screens.length - 1 ? text.toQuestions : text.next}
          <Icon name="arrow" />
        </button>
        {step > 0 && (
          <button type="button" className="button button-secondary" onClick={() => goTo(step - 1)}>
            {text.back}
          </button>
        )}
      </div>
    </div>
  );
}

/** The story, one moment at a time. The first sentence of each moment stands out. */
function Story({ paragraphs }: { paragraphs: string[] }) {
  return (
    <ol className={styles.story}>
      {paragraphs.map((paragraph) => {
        const end = paragraph.search(/[.!?] [A-ZÀÉÊ]/) + 1 || paragraph.length;
        return (
          <li key={paragraph}>
            <p>
              <strong>{paragraph.slice(0, end)}</strong>
              {paragraph.slice(end)}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

function EasyLines({ lines }: { lines: EasyLine[] }) {
  return (
    <ul className={styles.easy}>
      {lines.map((line) => (
        <li key={line.text}>
          <IconMark icon={line.icon} className={styles.easyMark} />
          <span>
            {/* An address may only be cut before .gouv.fr, never in the middle of a word. */}
            {line.text.split(/(?=\.gouv)/).map((part, index) => (
              <Fragment key={part}>
                {index > 0 && <wbr />}
                {part}
              </Fragment>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

type QuestionProps = {
  lang: Lang;
  question: LessonQuestion;
  bank: string;
  isLast: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
};

/** One question. The answer is explained right after the choice, right or wrong. */
function Question({ lang, question, bank, isLast, headingRef, onAnswer, onNext }: QuestionProps) {
  const text = texts[lang];
  const [chosen, setChosen] = useState<number | null>(null);

  function choose(index: number) {
    stopSpeech();
    setChosen(index);
    onAnswer(question.choices[index].isCorrect);
  }

  return (
    <>
      <h2 ref={headingRef} tabIndex={-1}>
        {question.question}
      </h2>
      {question.message && <MessageMock lang={lang} message={personalise(question.message, bank)} />}
      {chosen === null ? (
        <div>
          {question.choices.map((choice, index) => (
            <button
              key={choice.text}
              type="button"
              className="choice"
              onClick={() => choose(index)}
            >
              {choice.text}
            </button>
          ))}
        </div>
      ) : (
        <>
          <AnswerResult
            isRight={question.choices[chosen].isCorrect}
            title={question.choices[chosen].isCorrect ? text.right : text.wrong}
          >
            <p>{question.explanation}</p>
          </AnswerResult>
          <ul className={styles.answers}>
            {question.choices.map((choice, index) => {
              if (!choice.isCorrect && index !== chosen) return null;
              const AnswerMark = choice.isCorrect ? DoMark : NeverMark;
              return (
                <li key={choice.text}>
                  <AnswerMark className={styles.answerMark} />
                  {choice.text}
                </li>
              );
            })}
          </ul>
          <button type="button" className="button button-large" onClick={onNext}>
            {isLast ? text.seeResult : text.next}
          </button>
        </>
      )}
    </>
  );
}
