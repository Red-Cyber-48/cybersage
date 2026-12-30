import { Icon } from "./icons";
import styles from "./Questions.module.css";

type QuestionsProps = { title: string; questions: { question: string; answer: string }[] };

/** Questions to open one by one. The answers are in the page from the start, so search engines read them. */
export function Questions({ title, questions }: QuestionsProps) {
  return (
    <section>
      <h2>{title}</h2>
      {questions.map(({ question, answer }) => (
        <details key={question} className={styles.question}>
          <summary>
            <h3>{question}</h3>
            <Icon name="arrow" className={styles.chevron} />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
