import type { ReactNode } from "react";
import { AlertMark, DoMark, NeverMark } from "./marks";
import styles from "./AdviceList.module.css";

type AdviceListProps = { kind: "warning" | "never" | "do"; title: string; items: string[] };

const marks = { warning: AlertMark, never: NeverMark, do: DoMark };

/** A mark, a title and a list. Each kind has its own mark and color. */
export function AdviceList({ kind, title, items }: AdviceListProps) {
  const Mark = marks[kind];
  return (
    <section className={`${styles.block} ${styles[kind] ?? ""}`}>
      <h2>
        <Mark className={styles.mark} />
        {title}
      </h2>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

/** Places "never do" and "do" side by side when there is room. */
export function AdvicePair({ children }: { children: ReactNode }) {
  return <div className={styles.pair}>{children}</div>;
}
