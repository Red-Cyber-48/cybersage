import type { AddressExample, Scam } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { DoMark, AlertMark } from "./marks";
import styles from "./AddressLesson.module.css";

const texts = {
  fr: { title: "Comment lire une adresse", trusted: "Site de l’État.", fake: "Faux site.", realAccount: "Vrai compte.", copiedAccount: "Compte copié." },
  en: { title: "How to read an address", trusted: "State website.", fake: "Fake website.", realAccount: "Real account.", copiedAccount: "Copied account." },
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
      <AddressExamples lang={lang} examples={lesson.examples} />
      <p className="prose">{lesson.outro}</p>
    </section>
  );
}

type AddressExamplesProps = {
  lang: Lang;
  examples: AddressExample[];
  /** The names of accounts on a social network, instead of web addresses. */
  isAccount?: boolean;
};

/** Good and bad addresses, with the part to read in bold. */
export function AddressExamples({ lang, examples, isAccount = false }: AddressExamplesProps) {
  const text = texts[lang];
  const trusted = isAccount ? text.realAccount : text.trusted;
  const fake = isAccount ? text.copiedAccount : text.fake;
  return (
    <ul className={styles.examples}>
      {examples.map((example) => {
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
                <strong>{example.isTrusted ? trusted : fake}</strong>{" "}
                {example.comment}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
