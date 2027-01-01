"use client";

import Link from "next/link";
import type { RefObject } from "react";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { useNextLesson } from "@/lib/use-next-lesson";
import { Icon } from "./icons";
import { nextLessonTexts } from "./NextLesson";
import { ShareButton } from "./ShareButton";
import styles from "./LessonSuccess.module.css";

const texts = {
  fr: {
    title: "Étape réussie !",
    know: (skill: string) => `Vous savez maintenant ${skill}.`,
    next: "Étape suivante",
    review: "À revoir, pour ne pas oublier",
    done: "Toutes vos étapes sont faites",
    diploma: "Voir mon diplôme",
    share: "Partager",
    shareText: (skill: string) => `J’ai appris à ${skill} avec Cyber-Sage. Et vous ?`,
  },
  en: {
    title: "Step done!",
    know: (skill: string) => `You now know how to ${skill}.`,
    next: "Next step",
    review: "To review, so you remember",
    done: "You have done all your steps",
    diploma: "See my certificate",
    share: "Share",
    shareText: (skill: string) => `I have learned how to ${skill} with Cyber-Sage. How about you?`,
  },
};

type LessonSuccessProps = {
  lang: Lang;
  slug: string;
  skill: string;
  score: string;
  titles: Record<string, string>;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

/** The reward at the end of a lesson: the line reaches its stop, then shows where it goes. */
export function LessonSuccess({
  lang,
  slug,
  skill,
  score,
  titles,
  headingRef,
}: LessonSuccessProps) {
  const text = texts[lang];
  const { step } = useNextLesson();
  const label = step.kind === "review" ? text.review : step.slug ? text.next : text.done;

  return (
    <section className={styles.success}>
      <div className={styles.picture} aria-hidden="true">
        <svg className={styles.line} viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice">
          <path d="M-400 30C-60 30 60 -20 200 110" />
          <path className={styles.ahead} d="M200 110C330 220 460 60 800 90" />
        </svg>
        <span className={styles.tick}>
          <Icon name="check" className={styles.tickIcon} />
        </span>
      </div>
      <h2 ref={headingRef} tabIndex={-1}>
        {text.title}
      </h2>
      <p className={styles.words}>
        <strong>{score}</strong>
        <br />
        {text.know(skill)}
      </p>
      <Link href={toPath(lang, step.href)} className={styles.next}>
        <span>
          {label}
          <strong>{step.slug ? titles[step.slug] : nextLessonTexts[lang].exercises}</strong>
        </span>
        <Icon name="arrow" />
      </Link>
      <div className={styles.more}>
        <Link href={toPath(lang, `/diplome/${slug}`)} className="button">
          {text.diploma}
        </Link>
        <ShareButton
          lang={lang}
          label={text.share}
          text={text.shareText(skill)}
          path={toPath(lang, `/cours/${slug}`)}
        />
      </div>
    </section>
  );
}
