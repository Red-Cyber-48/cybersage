"use client";

import { scamIcons } from "@/content/scams";
import type { Lang } from "@/lib/i18n";
import { useNextLesson } from "@/lib/use-next-lesson";
import { NextLesson } from "./NextLesson";
import { Stop } from "./Stop";
import styles from "@/app/[lang]/page.module.css";

/** The first stop of the home page: the line arrives from the side, and leads to the lesson to do. */
export function HomeNext({ lang, titles }: { lang: Lang; titles: Record<string, string> }) {
  const { step } = useNextLesson();
  return (
    <div className={`${styles.item} ${styles.next}`}>
      <svg
        className={`${styles.arrival} ${step.kind === "first" ? styles.departure : ""}`}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M100 12C50 0 0 8 0 100" />
      </svg>
      <Stop
        icon={step.slug ? scamIcons[step.slug] : "checklist"}
        state={step.kind === "review" ? "review" : "now"}
        className={styles.stop}
      />
      <NextLesson lang={lang} titles={titles} />
    </div>
  );
}
