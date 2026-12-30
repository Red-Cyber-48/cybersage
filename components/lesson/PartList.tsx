import type { Lang } from "@/lib/i18n";
import { partIds } from "@/lib/lesson-steps";
import { Icon, type IconName } from "../icons";
import { DoMark, IconMark } from "../marks";
import styles from "./PartList.module.css";

export const partTexts = {
  fr: {
    understand: { title: "Comprendre", detail: "Comment l’escroc s’y prend" },
    spot: { title: "Repérer", detail: "Trouver les pièges dans un message" },
    react: { title: "Réagir", detail: "Les bons gestes et les bons mots" },
    check: { title: "Vérifier", detail: "Trois questions, puis votre diplôme" },
  },
  en: {
    understand: { title: "Understand", detail: "How the scammer goes about it" },
    spot: { title: "Spot", detail: "Find the traps in a message" },
    react: { title: "React", detail: "What to do and what to say" },
    check: { title: "Check", detail: "Three questions, then your certificate" },
  },
};

const texts = {
  fr: { done: "Terminé", now: "À faire maintenant", later: "Ensuite" },
  en: { done: "Done", now: "To do now", later: "Later" },
};

const icons: Record<(typeof partIds)[number], IconName> = {
  understand: "people",
  spot: "search",
  react: "hand",
  check: "question",
};

type PartListProps = {
  lang: Lang;
  /** The part to do now. Everything before it is done. */
  current: number;
  onOpen: (part: number) => void;
};

/** The map of the lesson: what is done, what to do now, what comes later. */
export function PartList({ lang, current, onOpen }: PartListProps) {
  return (
    <ol className={styles.parts}>
      {partIds.map((id, index) => {
        const { title, detail } = partTexts[lang][id];
        const state = index < current ? "done" : index === current ? "now" : "later";
        const content = (
          <>
            {state === "done" ? (
              <DoMark className={styles.mark} />
            ) : (
              <IconMark icon={icons[id]} className={styles.mark} />
            )}
            <span>
              <span className={styles.title}>
                {index + 1}. {title}
              </span>
              <span>{detail}</span>
              <span className={styles.state}>{texts[lang][state]}</span>
            </span>
          </>
        );
        return (
          <li key={id} className={styles[state]}>
            {/* A later part cannot be opened yet: there is only one way to go. */}
            {state === "later" ? (
              <div className={styles.part}>{content}</div>
            ) : (
              <button type="button" className={styles.part} onClick={() => onOpen(index)}>
                {content}
                <Icon name="arrow" className={styles.arrow} />
              </button>
            )}
          </li>
        );
      })}
    </ol>
  );
}
