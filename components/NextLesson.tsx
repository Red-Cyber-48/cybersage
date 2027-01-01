"use client";

import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { useNextLesson, type NextStep } from "@/lib/use-next-lesson";
import { Icon } from "./icons";
import styles from "./NextLesson.module.css";

export const nextLessonTexts: Record<
  Lang,
  Record<NextStep["kind"], { label: string; action: string }> & { exercises: string }
> = {
  fr: {
    first: { label: "Vous êtes ici, au départ", action: "Commencer" },
    resume: { label: "Vous êtes ici", action: "Reprendre" },
    next: { label: "Vous êtes ici", action: "Commencer" },
    review: { label: "À revoir, pour ne pas oublier", action: "Revoir" },
    done: { label: "Toutes vos étapes sont faites", action: "M’entraîner" },
    exercises: "Place aux exercices",
  },
  en: {
    first: { label: "You are here, at the start", action: "Start" },
    resume: { label: "You are here", action: "Continue" },
    next: { label: "You are here", action: "Start" },
    review: { label: "To review, so you remember", action: "Review" },
    done: { label: "You have done all your steps", action: "Practise" },
    exercises: "Time for the exercises",
  },
};

type NextLessonProps = { lang: Lang; titles: Record<string, string> };

/** What to do next, in one title and one button, so nobody has to search. */
export function NextLesson({ lang, titles }: NextLessonProps) {
  const text = nextLessonTexts[lang];
  const { step } = useNextLesson();

  return (
    <div className={styles.next}>
      <p className={styles.label}>{text[step.kind].label}</p>
      <p className={styles.title}>{step.slug ? titles[step.slug] : text.exercises}</p>
      <Link href={toPath(lang, step.href)} className="button button-large">
        {text[step.kind].action}
        <Icon name="arrow" />
      </Link>
    </div>
  );
}
