"use client";

import Link from "next/link";
import { scamSlugs } from "@/content/scams";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { getLessonsToReview, getNextLesson } from "@/lib/progress";
import { progressStore } from "@/lib/progress-store";
import { servicesStore } from "@/lib/services-store";
import { sortLessons } from "@/lib/services";
import { Icon } from "./icons";

const texts = {
  fr: {
    first: "Commencer la première leçon",
    resume: "Reprendre ma leçon",
    next: "Leçon suivante",
    review: "Revoir une leçon",
    done: "M’entraîner encore",
  },
  en: {
    first: "Start the first lesson",
    resume: "Continue my lesson",
    next: "Next lesson",
    review: "Review a lesson",
    done: "Practise again",
  },
};

type NextLessonProps = { lang: Lang; titles: Record<string, string>; showTitle?: boolean };

/** One button that always knows what to do next, so nobody has to search. */
export function NextLesson({ lang, titles, showTitle = true }: NextLessonProps) {
  const text = texts[lang];
  const progress = progressStore.use();
  const { habits } = servicesStore.use();
  const slugs = sortLessons(scamSlugs, habits);

  const nextSlug = getNextLesson(progress, slugs);
  const isStarted = nextSlug !== undefined && progress.positions[nextSlug] !== undefined;
  const [reviewSlug] = getLessonsToReview(progress.results, slugs);

  let href = "/entrainement";
  let label = text.done;
  let title: string | undefined;

  if (reviewSlug && !isStarted) {
    href = `/cours/${reviewSlug}?revision`;
    label = text.review;
    title = titles[reviewSlug];
  } else if (nextSlug) {
    href = `/cours/${nextSlug}`;
    label = isStarted ? text.resume : progress.results.length > 0 ? text.next : text.first;
    title = titles[nextSlug];
  }

  return (
    <>
      <Link href={toPath(lang, href)} className="button button-large">
        {label}
        <Icon name="arrow" />
      </Link>
      {showTitle && title && <p style={{ marginTop: "0.8rem" }}>{title}</p>}
    </>
  );
}
