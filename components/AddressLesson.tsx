import type { Scam } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { DoMark, AlertMark } from "./marks";
import styles from "./AddressLesson.module.css";

const texts = {
  fr: { title: "Comment lire une adresse", trusted: "Site de l'État.", fake: "Faux site." },
  en: { title: "How to read an address", trusted: "State website.", fake: "Fake website." },
};

type AddressLessonProps = { lang: Lang; lesson: NonNullable<Scam["addressLesson"]> };

/** Shows which part of a web address must be read. */
export function AddressLesson({ lang, lesson }: AddressLessonProps) {
  return (
    <section>
      <h2>{texts[lang].title}</h2>
      <div className="prose">
        {lesson.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <ul className={styles.examples}>
        {lesson.examples.map((example) => {
          const Sign = example.isTrusted ? DoMark : AlertMark;
          return (
            <li key={example.comment}>
              <Sign className={styles.sign} />
              <div className={styles.content}>
                <p className={styles.address}>
                  {example.before}
                  <strong>{example.key}</strong>
                  {example.after}
                </p>
                <p>
                  <strong>{example.isTrusted ? texts[lang].trusted : texts[lang].fake}</strong>{" "}
                  {example.comment}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="prose">{lesson.outro}</p>
    </section>
  );
}
