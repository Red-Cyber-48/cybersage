"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { scamIcons } from "@/content/scams";
import { shortTitles, skillStates } from "@/content/skills";
import { accountStore } from "@/lib/account";
import { formatDuration, type Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import {
  countPassed,
  getBestResult,
  getSkillState,
  getStopState,
  sumSeconds,
} from "@/lib/progress";
import { progressStore } from "@/lib/progress-store";
import { useNextLesson } from "@/lib/use-next-lesson";
import { CardLinks } from "./CardLinks";
import { Icon } from "./icons";
import { nextLessonTexts } from "./NextLesson";
import { ShareButton } from "./ShareButton";
import { Stop } from "./Stop";
import styles from "./LessonPath.module.css";

const texts = {
  fr: {
    title: "Mon chemin",
    hello: (name: string) => `Bonjour ${name}`,
    start: (total: number) => `${total} étapes pour repérer les arnaques.`,
    count: (passed: number, total: number) =>
      passed === total
        ? `Bravo, vos ${total} étapes sont faites.`
        : `${passed} ${passed > 1 ? "étapes faites" : "étape faite"}, ${total - passed} à découvrir.`,
    free: "Suivez la ligne, ou choisissez ce qui vous plaît. Rien ne presse.",
    here: "Vous êtes ici",
    end: "Au bout du chemin",
    endText: "Votre diplôme complet, à imprimer.",
    fullDiploma: "Voir mon diplôme complet",
    progress: "Mes progrès",
    diplomas: "Mes diplômes",
    time: (duration: string) => `Temps de cours : ${duration}.`,
    quiz: (score: number, total: number) =>
      `Meilleur score à « Arnaque ou normal ? » : ${score} sur ${total}.`,
    share: "Partager mes progrès",
    shareText: (passed: number, total: number) =>
      `J’ai fait ${passed} ${passed > 1 ? "étapes" : "étape"} sur ${total} contre les arnaques avec Cyber-Sage !`,
    accountTitle: "Garder mes progrès partout",
    accountText: "Avec un compte gratuit, même si je change d’appareil.",
    habits: "Choisir ce qui me concerne",
    habitsText: "Les étapes utiles pour vous passeront en premier.",
    supervisor: "Les progrès de vos élèves sont dans votre espace.",
    supervisorLink: "Ouvrir mon espace de suivi",
  },
  en: {
    title: "My path",
    hello: (name: string) => `Hello ${name}`,
    start: (total: number) => `${total} steps to spot scams.`,
    count: (passed: number, total: number) =>
      passed === total
        ? `Well done, all your ${total} steps are done.`
        : `${passed} ${passed === 1 ? "step" : "steps"} done, ${total - passed} to discover.`,
    free: "Follow the line, or choose what you like. There is no rush.",
    here: "You are here",
    end: "At the end of the path",
    endText: "Your full certificate, to print.",
    fullDiploma: "See my full certificate",
    progress: "My progress",
    diplomas: "My certificates",
    time: (duration: string) => `Study time: ${duration}.`,
    quiz: (score: number, total: number) =>
      `Best score at “Scam or normal?”: ${score} out of ${total}.`,
    share: "Share my progress",
    shareText: (passed: number, total: number) =>
      `I have done ${passed} of ${total} steps against scams with Cyber-Sage!`,
    accountTitle: "Keep my progress everywhere",
    accountText: "With a free account, even if I change device.",
    habits: "Choose what concerns me",
    habitsText: "The steps that are useful for you will come first.",
    supervisor: "The progress of your students is in your space.",
    supervisorLink: "Open my follow-up space",
  },
};

/** The line swings between three places: left, middle, right, middle... */
const PLACES = ["2.3rem", "42%", "calc(100% - 2.6rem)", "42%"];
const getPlace = (index: number) => PLACES[index % PLACES.length];
/** Where the line goes from each place to the next one. */
const GOES_LEFT = [false, false, true, true];

/** Every lesson on one line, with what is done, where the person is, and what is left. */
export function LessonPath({ lang, titles }: { lang: Lang; titles: Record<string, string> }) {
  const text = texts[lang];
  const account = accountStore.use();
  const progress = progressStore.use();
  const { slugs, nextSlug } = useNextLesson();

  const { results, positions } = progress;
  const passed = countPassed(results, slugs);
  const seconds = sumSeconds(progress.studySeconds);
  const bestQuiz = getBestResult(results, "quiz");
  const diplomas = slugs.filter((slug) =>
    ["acquired", "to-review"].includes(getSkillState(results, slug)),
  );
  const hasProgress = passed > 0 || seconds > 0 || bestQuiz !== undefined;
  const action =
    nextLessonTexts[lang][nextSlug && positions[nextSlug] !== undefined ? "resume" : "first"]
      .action;

  return (
    <div className={styles.page}>
      <div>
        <h1>{account.status === "student" ? text.hello(account.name) : text.title}</h1>
        <p className="lead">
          <strong>
            {passed === 0 ? text.start(slugs.length) : text.count(passed, slugs.length)}
          </strong>
          <br />
          {text.free}
        </p>

        <ol className={styles.path}>
          {slugs.map((slug, index) => {
            const skill = getSkillState(results, slug);
            const isHere = slug === nextSlug;
            const isDone = skill === "acquired" || skill === "to-review";
            const state = getStopState(results, slug, nextSlug);
            // A lesson left in the middle has no result yet, but it is not new.
            const words =
              skillStates[lang][
                skill === "not-seen" && positions[slug] !== undefined ? "learning" : skill
              ];
            const isWorthSaying = skill === "to-review" || words === skillStates[lang].learning;
            const isRight = index % PLACES.length === 2;
            return (
              <li
                key={slug}
                className={`${styles.step} ${isRight ? styles.right : ""} ${isHere ? styles.here : ""}`}
                style={
                  {
                    "--x": getPlace(index),
                    "--next": getPlace(index + 1),
                  } as CSSProperties
                }
              >
                {index < slugs.length - 1 && (
                  <svg
                    className={`${styles.line} ${isDone ? styles.lineDone : ""} ${GOES_LEFT[index % PLACES.length] ? styles.toLeft : ""}`}
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M0 0C0 55 100 45 100 100" />
                  </svg>
                )}
                {isHere ? (
                  <>
                    <div className={styles.link}>
                      <Stop icon={scamIcons[slug]} state={state} className={styles.stop} />
                      <span className={styles.name}>{text.here}</span>
                    </div>
                    <div className={styles.card}>
                      <h2>{titles[slug]}</h2>
                      <Link href={toPath(lang, `/cours/${slug}`)} className="button button-large">
                        {action}
                        <Icon name="arrow" />
                      </Link>
                    </div>
                  </>
                ) : (
                  <Link
                    href={toPath(lang, `/cours/${slug}${skill === "to-review" ? "?revision" : ""}`)}
                    className={styles.link}
                  >
                    <Stop icon={scamIcons[slug]} state={state} className={styles.stop} />
                    <span className={styles.name}>
                      {shortTitles[lang][slug]}
                      <span className={isWorthSaying ? styles.state : "visually-hidden"}>
                        <span className="visually-hidden">, </span>
                        {words}
                      </span>
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>

        <div className={styles.end}>
          <Icon name="gift" className={styles.endIcon} />
          <div>
            <h2>{text.end}</h2>
            {passed === slugs.length ? (
              <Link href={toPath(lang, "/diplome/complet")} className="button">
                {text.fullDiploma}
              </Link>
            ) : (
              <p>{text.endText}</p>
            )}
          </div>
        </div>
      </div>

      <aside className={styles.aside}>
        {account.status === "supervisor" && (
          <section>
            <p>{text.supervisor}</p>
            <Link href={toPath(lang, "/suivi")} className="button button-secondary">
              {text.supervisorLink}
            </Link>
          </section>
        )}
        {hasProgress && (
          <section>
            <h2>{text.progress}</h2>
            {(seconds > 0 || bestQuiz) && (
              <p>
                {seconds > 0 && text.time(formatDuration(seconds))}{" "}
                {bestQuiz && text.quiz(bestQuiz.score, bestQuiz.total)}
              </p>
            )}
            {diplomas.length > 0 && (
              <>
                <h3>{text.diplomas}</h3>
                <ul className={styles.diplomas}>
                  {diplomas.map((slug) => (
                    <li key={slug}>
                      <Link href={toPath(lang, `/diplome/${slug}`)}>{shortTitles[lang][slug]}</Link>
                    </li>
                  ))}
                </ul>
                <ShareButton
                  lang={lang}
                  label={text.share}
                  text={text.shareText(passed, slugs.length)}
                />
              </>
            )}
          </section>
        )}
        <CardLinks
          links={[
            {
              href: toPath(lang, "/mes-habitudes"),
              icon: "checklist",
              title: text.habits,
              detail: text.habitsText,
            },
            ...(account.status === "signed-out"
              ? [
                  {
                    href: toPath(lang, "/reglages/compte"),
                    icon: "lock" as const,
                    title: text.accountTitle,
                    detail: text.accountText,
                  },
                ]
              : []),
          ]}
        />
      </aside>
    </div>
  );
}
