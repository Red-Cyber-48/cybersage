import type { Scam } from "@/content/types";
import { DutySign, WarningSign } from "./signs";
import styles from "./AddressLesson.module.css";

/** Shows which part of a web address must be read. */
export function AddressLesson({ lesson }: { lesson: NonNullable<Scam["addressLesson"]> }) {
  return (
    <section>
      <h2>Comment lire une adresse</h2>
      <div className="prose">
        {lesson.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <ul className={styles.examples}>
        {lesson.examples.map((example) => {
          const Sign = example.isTrusted ? DutySign : WarningSign;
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
                  <strong>{example.isTrusted ? "Site de l’État." : "Faux site."}</strong>{" "}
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
