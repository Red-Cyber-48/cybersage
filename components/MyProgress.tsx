"use client";

import Link from "next/link";
import { scamSlugs } from "@/content/scams";
import { skillStates } from "@/content/skills";
import { accountStore, deleteAccount, signOut } from "@/lib/account";
import { formatDuration, type Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import {
  countPassed,
  getBestResult,
  getSkillState,
  isPassed,
  sumSeconds,
} from "@/lib/progress";
import { progressStore } from "@/lib/progress-store";
import { ConfirmButton } from "./ConfirmButton";
import { DoMark } from "./marks";
import { NextLesson } from "./NextLesson";
import { NotificationToggle } from "./NotificationToggle";
import { ShareButton } from "./ShareButton";
import styles from "./MyProgress.module.css";

const texts = {
  fr: {
    title: "Mon parcours",
    hello: (name: string) => `Bonjour ${name}`,
    count: (passed: number, total: number) => `${passed} ${passed > 1 ? "badges" : "badge"} sur ${total}`,
    badges: "Mes badges",
    badgesText: "Chaque leçon réussie donne un badge : une chose que vous savez faire.",
    grade: (score: number, total: number) => `Note : ${score} sur ${total}`,
    diploma: "Diplôme",
    fullDiploma: "Voir mon diplôme complet",
    time: (duration: string) => `Temps de cours : ${duration}.`,
    quiz: (score: number, total: number) => `Meilleur score à « Arnaque ou normal ? » : ${score} sur ${total}.`,
    share: "Partager mes progrès",
    shareText: (passed: number, total: number) => `J’ai gagné ${passed} ${passed > 1 ? "badges" : "badge"} sur ${total} contre les arnaques avec Cyber-Sage !`,
    people: "Mes proches",
    peopleText: "Voir qui suit mes progrès, appeler un proche, inviter quelqu’un.",
    peopleLink: "Ouvrir la liste",
    reminders: "Recevoir un petit rappel quand une leçon est à revoir, et la réponse de vos proches.",
    accountTitle: "Garder mes progrès partout",
    accountText: "Pour l’instant, vos progrès sont seulement sur cet appareil. Un compte permet de les retrouver ailleurs et de les partager avec un proche.",
    number: "J’ai un numéro d’élève",
    signUp: "Créer un compte",
    signOutTitle: "Mon compte",
    signOut: "Me déconnecter",
    signOutQuestion: "Vos progrès seront retirés de cet appareil, mais gardés dans votre compte. Vous déconnecter ?",
    delete: "Supprimer mon compte",
    deleteQuestion: "Vos notes, vos questions et votre compte seront effacés pour toujours. Tout supprimer ?",
    supervisor: "Vous suivez des élèves : leurs progrès sont dans votre espace.",
    supervisorLink: "Ouvrir mon espace de suivi",
  },
  en: {
    title: "My progress",
    hello: (name: string) => `Hello ${name}`,
    count: (passed: number, total: number) => `${passed} of ${total} badges`,
    badges: "My badges",
    badgesText: "Each lesson you pass gives a badge: something you know how to do.",
    grade: (score: number, total: number) => `Grade: ${score} out of ${total}`,
    diploma: "Certificate",
    fullDiploma: "See my full certificate",
    time: (duration: string) => `Study time: ${duration}.`,
    quiz: (score: number, total: number) => `Best score at “Scam or normal?”: ${score} out of ${total}.`,
    share: "Share my progress",
    shareText: (passed: number, total: number) => `I have earned ${passed} of ${total} badges against scams with Cyber-Sage!`,
    people: "My people",
    peopleText: "See who follows my progress, call someone, invite someone.",
    peopleLink: "Open the list",
    reminders: "Get a gentle reminder when a lesson is due for review, and the answers of your relatives.",
    accountTitle: "Keep my progress everywhere",
    accountText: "For now, your progress is only on this device. With an account, you can find it elsewhere and share it with someone close.",
    number: "I have a student number",
    signUp: "Create an account",
    signOutTitle: "My account",
    signOut: "Sign out",
    signOutQuestion: "Your progress will be removed from this device, but kept in your account. Sign out?",
    delete: "Delete my account",
    deleteQuestion: "Your grades, your questions and your account will be erased for ever. Delete everything?",
    supervisor: "You follow students: their progress is in your space.",
    supervisorLink: "Open my follow-up space",
  },
};

type MyProgressProps = {
  lang: Lang;
  titles: Record<string, string>;
  skills: Record<string, string>;
};

/** The student's own page: what to do next, what they can already do, who helps them. */
export function MyProgress({ lang, titles, skills }: MyProgressProps) {
  const text = texts[lang];
  const account = accountStore.use();
  const { results, studySeconds } = progressStore.use();
  const passed = countPassed(results, scamSlugs);
  const bestQuiz = getBestResult(results, "quiz");
  const seconds = sumSeconds(studySeconds);
  const hasFinished = passed === scamSlugs.length;

  if (account.status === "supervisor") {
    return (
      <>
        <h1>{text.title}</h1>
        <p className="lead prose">{text.supervisor}</p>
        <Link href={toPath(lang, "/suivi")} className="button">
          {text.supervisorLink}
        </Link>
      </>
    );
  }

  return (
    <>
      <h1>{account.status === "student" ? text.hello(account.name) : text.title}</h1>
      <NextLesson lang={lang} titles={titles} />

      <h2>{text.badges}</h2>
      <p className={styles.count}>{text.count(passed, scamSlugs.length)}</p>
      <p className="prose">{text.badgesText}</p>
      <ul className={styles.badges}>
        {scamSlugs.map((slug) => {
          const best = getBestResult(results, slug);
          const isEarned = best !== undefined && isPassed(best);
          return (
            <li key={slug} className={isEarned ? styles.earned : undefined}>
              {isEarned ? (
                <DoMark className={styles.mark} />
              ) : (
                <span className={styles.empty} aria-hidden="true" />
              )}
              <span className={styles.skill}>
                {/* "Knows how to..." starts with a small letter in the content. */}
                {skills[slug].charAt(0).toUpperCase() + skills[slug].slice(1)}
              </span>
              <span className={styles.details}>
                {skillStates[lang][getSkillState(results, slug)]}
                {best && `. ${text.grade(best.score, best.total)}`}
              </span>
              {isEarned && (
                <Link href={toPath(lang, `/diplome/${slug}`)} className={styles.diploma}>
                  {text.diploma}
                  <span className="visually-hidden">, {titles[slug]}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      {(seconds > 0 || bestQuiz) && (
        <p>
          {seconds > 0 && text.time(formatDuration(seconds))}{" "}
          {bestQuiz && text.quiz(bestQuiz.score, bestQuiz.total)}
        </p>
      )}
      <div className="button-row">
        {hasFinished && (
          <Link href={toPath(lang, "/diplome/complet")} className="button">
            {text.fullDiploma}
          </Link>
        )}
        {passed > 0 && (
          <ShareButton
            lang={lang}
            label={text.share}
            text={text.shareText(passed, scamSlugs.length)}
          />
        )}
      </div>

      {account.status === "signed-out" && (
        <section>
          <h2>{text.accountTitle}</h2>
          <p className="prose">{text.accountText}</p>
          <div className="button-row">
            <Link href={toPath(lang, "/connexion")} className="button button-secondary">
              {text.number}
            </Link>
            <Link href={toPath(lang, "/inscription")} className="button button-secondary">
              {text.signUp}
            </Link>
          </div>
        </section>
      )}

      {account.status === "student" && (
        <>
          <section>
            <h2>{text.people}</h2>
            <p className="prose">{text.peopleText}</p>
            <Link href={toPath(lang, "/mes-proches")} className="button button-secondary">
              {text.peopleLink}
            </Link>
          </section>
          <section>
            <h2>{text.signOutTitle}</h2>
            <NotificationToggle lang={lang} reason={text.reminders} />
            <div className={styles.account}>
              <ConfirmButton
                lang={lang}
                label={text.signOut}
                question={text.signOutQuestion}
                onConfirm={signOut}
              />
              {/* An organisation keeps the record of the students it registered (see /confidentialite). */}
              {account.followers.every((follower) => !follower.isRequired) && (
                <ConfirmButton
                  lang={lang}
                  label={text.delete}
                  question={text.deleteQuestion}
                  onConfirm={deleteAccount}
                />
              )}
            </div>
          </section>
        </>
      )}
    </>
  );
}
