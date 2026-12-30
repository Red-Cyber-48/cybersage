"use client";

import Link from "next/link";
import { scamIcons, scamSlugs } from "@/content/scams";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { getLessonsToReview, getNextLesson } from "@/lib/progress";
import { progressStore } from "@/lib/progress-store";
import { servicesStore } from "@/lib/services-store";
import { sortLessons } from "@/lib/services";
import { Icon } from "./icons";
import { IconMark } from "./marks";
import styles from "./NextLesson.module.css";

const texts = {
  fr: {
    first: { label: "Votre première leçon", action: "Commencer" },
    resume: { label: "Votre leçon en cours", action: "Reprendre" },
    next: { label: "Votre prochaine leçon", action: "Commencer" },
    review: { label: "À revoir, pour ne pas oublier", action: "Revoir" },
    done: { label: "Toutes vos leçons sont validées", action: "M’entraîner" },
    exercises: "Place aux exercices",
  },
  en: {
    first: { label: "Your first lesson", action: "Start" },
    resume: { label: "Your current lesson", action: "Continue" },
    next: { label: "Your next lesson", action: "Start" },
    review: { label: "To review, so you remember", action: "Review" },
    done: { label: "You have passed all your lessons", action: "Practise" },
    exercises: "Time for the exercises",
  },
};

type NextLessonProps = { lang: Lang; titles: Record<string, string> };

/** One card that always knows what to do next, so nobody has to search. */
export function NextLesson({ lang, titles }: NextLessonProps) {
  const text = texts[lang];
  const progress = progressStore.use();
  const { habits } = servicesStore.use();
  const slugs = sortLessons(scamSlugs, habits);

  const nextSlug = getNextLesson(progress, slugs);
  const isStarted = nextSlug !== undefined && progress.positions[nextSlug] !== undefined;
  const [reviewSlug] = getLessonsToReview(progress.results, slugs);

  let href = "/entrainement";
  let words = text.done;
  let slug: string | undefined;

  if (reviewSlug && !isStarted) {
    href = `/cours/${reviewSlug}?revision`;
    words = text.review;
    slug = reviewSlug;
  } else if (nextSlug) {
    href = `/cours/${nextSlug}`;
    words = isStarted ? text.resume : progress.results.length > 0 ? text.next : text.first;
    slug = nextSlug;
  }

  return (
    <div className={styles.card}>
      <IconMark icon={slug ? scamIcons[slug] : "checklist"} className={styles.mark} />
      <p className={styles.words}>
        {words.label}
        <strong>{slug ? titles[slug] : text.exercises}</strong>
      </p>
      <Link href={toPath(lang, href)} className={`button button-large ${styles.action}`}>
        {words.action}
        <Icon name="arrow" />
      </Link>
    </div>
  );
}
