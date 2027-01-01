"use client";

import Link from "next/link";
import { scamIcons } from "@/content/scams";
import { shortTitles, skillStates } from "@/content/skills";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { getSkillState, getStopState } from "@/lib/progress";
import { progressStore } from "@/lib/progress-store";
import { useNextLesson } from "@/lib/use-next-lesson";
import { Icon } from "./icons";
import { Stop } from "./Stop";
import styles from "./PathPreview.module.css";

const texts = {
  fr: {
    label: "La suite de mon chemin",
    here: "Vous êtes ici",
    all: "Voir tout mon chemin",
  },
  en: {
    label: "Further along my path",
    here: "You are here",
    all: "See my whole path",
  },
};

/** Stops shown at once on a wide screen. */
const COUNT = 7;
/** Stops shown after the current one on a phone. */
const AFTER = 3;

/** A piece of the path around the current lesson: lying down on a wide screen, upright on a phone. */
export function PathPreview({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const { results } = progressStore.use();
  const { slugs, nextSlug } = useNextLesson();

  const current = nextSlug ? slugs.indexOf(nextSlug) : slugs.length;
  const start = Math.max(0, Math.min(current - 3, slugs.length - COUNT));
  const shown = slugs.slice(start, start + COUNT);

  return (
    <nav className={`container ${styles.preview}`} aria-label={text.label}>
      <ol className={styles.stops}>
        {shown.map((slug, position) => {
          const index = start + position;
          const state = getStopState(results, slug, nextSlug);
          const isNear = index > current && index <= current + AFTER;
          const isBehind = state === "done" || state === "review";
          return (
            <li
              key={slug}
              className={`${isNear ? styles.near : ""} ${isBehind ? styles.behind : ""}`}
            >
              {/* The line goes on after the last stop shown, unless it is the end of the path. */}
              {index < slugs.length - 1 && (
                <svg
                  className={styles.line}
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0 0C45 0 55 100 100 100" />
                </svg>
              )}
              {position === 0 && index > 0 && <span className={styles.before} aria-hidden="true" />}
              <Link href={toPath(lang, `/cours/${slug}`)} className={styles.link}>
                <Stop icon={scamIcons[slug]} state={state} className={styles.stop} />
                <span className={styles.name}>
                  {state === "now" && <span className={styles.here}>{text.here}</span>}
                  {shortTitles[lang][slug]}
                  <span className="visually-hidden">
                    , {skillStates[lang][getSkillState(results, slug)]}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <Link href={toPath(lang, "/cours")} className={styles.all}>
        {text.all}
        <Icon name="arrow" />
      </Link>
    </nav>
  );
}
