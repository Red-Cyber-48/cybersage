"use client";

import Link from "next/link";
import { scamSlugs } from "@/content/scams";
import { skillStates } from "@/content/skills";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { getLessonState, getSkillState, type SkillState } from "@/lib/progress";
import { progressStore } from "@/lib/progress-store";
import { sortLessons } from "@/lib/services";
import { servicesStore } from "@/lib/services-store";
import { Icon, type IconName } from "./icons";
import styles from "./LessonList.module.css";

export const stateIcons: Record<SkillState, IconName | null> = {
  "not-seen": null,
  learning: "clock",
  "to-review": "clock",
  acquired: "check",
};

/** The seven lessons, those that concern the person first, with their state in words. */
export function LessonList({ lang, titles }: { lang: Lang; titles: Record<string, string> }) {
  const progress = progressStore.use();
  const { habits } = servicesStore.use();
  const isStarted = (slug: string) => getLessonState(progress, slug) === "started";

  return (
    <ol className={styles.list}>
      {sortLessons(scamSlugs, habits).map((slug) => {
        const state = getSkillState(progress.results, slug);
        // A lesson left in the middle has no result yet, but it is not new.
        const shownState = state === "not-seen" && isStarted(slug) ? "learning" : state;
        const icon = stateIcons[shownState];
        return (
          <li key={slug}>
            <Link href={toPath(lang, `/cours/${slug}`)}>
              <span className={styles.title}>{titles[slug]}</span>
              <span className={`${styles.state} ${styles[shownState]}`}>
                {icon && <Icon name={icon} className={styles.icon} />}
                {skillStates[lang][shownState]}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
