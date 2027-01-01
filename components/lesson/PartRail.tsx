import type { CSSProperties } from "react";
import type { Lang } from "@/lib/i18n";
import { partIds } from "@/lib/lesson-steps";
import { Stop } from "../Stop";
import { partIcons, partTexts } from "./PartList";
import styles from "./PartRail.module.css";

const texts = {
  fr: (part: number, title: string) => `Partie ${part} sur 4 : ${title}`,
  en: (part: number, title: string) => `Part ${part} of 4: ${title}`,
};

type PartRailProps = {
  lang: Lang;
  /** The part being done, from 0 to 3. */
  part: number;
  /** How much of this part is behind, from 0 to 1. */
  done?: number;
};

/** The four parts of a lesson, lying on the line: where the person is, in words and in colour. */
export function PartRail({ lang, part, done = 0 }: PartRailProps) {
  return (
    <div className={styles.rail}>
      <p className={styles.label}>{texts[lang](part + 1, partTexts[lang][partIds[part]].title)}</p>
      <ol className={styles.stops} aria-hidden="true">
        {partIds.map((id, index) => {
          const state = index < part ? "done" : index === part ? "now" : "later";
          const behind = index < part ? 1 : index === part ? done : 0;
          return (
            <li key={id} className={styles[state]} style={{ "--behind": behind } as CSSProperties}>
              <Stop
                icon={state === "done" ? "check" : partIcons[id]}
                state={state}
                className={styles.stop}
              />
              <span className={styles.name}>{partTexts[lang][id].title}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
