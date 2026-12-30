import Link from "next/link";
import type { RefObject } from "react";
import type { Lang } from "@/lib/i18n";
import { partIds } from "@/lib/lesson-steps";
import { toPath } from "@/lib/navigation";
import { Icon } from "../icons";
import { DoMark } from "../marks";
import { partTexts } from "./PartList";
import styles from "./PartPause.module.css";

const texts = {
  fr: {
    done: (part: number) => `Partie ${part} terminée`,
    remember: "À retenir",
    next: "Continuer :",
    pause: "Faire une pause",
    saved: "Votre place est gardée. Vous pouvez reprendre quand vous voulez.",
  },
  en: {
    done: (part: number) => `Part ${part} done`,
    remember: "To remember",
    next: "Continue:",
    pause: "Take a break",
    saved: "Your place is kept. You can come back whenever you like.",
  },
};

type PartPauseProps = {
  lang: Lang;
  part: number;
  remember: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onNext: () => void;
};

/** The end of a part: one sentence to keep, then go on or stop without losing anything. */
export function PartPause({ lang, part, remember, headingRef, onNext }: PartPauseProps) {
  const text = texts[lang];
  return (
    <>
      <div className={styles.done}>
        <DoMark className={styles.mark} />
        <h2 ref={headingRef} tabIndex={-1}>
          {text.done(part + 1)}
        </h2>
      </div>
      <div className={styles.remember}>
        <h3>{text.remember}</h3>
        <p>{remember}</p>
      </div>
      <div className="button-row">
        <button type="button" className="button button-large" onClick={onNext}>
          {text.next} {partTexts[lang][partIds[part + 1]].title}
          <Icon name="arrow" />
        </button>
        <Link href={toPath(lang, "/cours")} className="button button-secondary">
          {text.pause}
        </Link>
      </div>
      <p>{text.saved}</p>
    </>
  );
}
