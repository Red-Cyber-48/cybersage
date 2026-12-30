import type { ReactNode } from "react";
import { DutySign, StopSign, WarningSign } from "./signs";
import styles from "./SignList.module.css";

type SignListProps = {
  kind: "warning" | "never" | "do";
  title: string;
  items: string[];
  children?: ReactNode;
};

const signs = { warning: WarningSign, never: StopSign, do: DutySign };

/** A big road sign, a title and a list. Each kind has its own sign and its own shape. */
export function SignList({ kind, title, items, children }: SignListProps) {
  const Sign = signs[kind];
  return (
    <section className={`${styles.block} ${styles[kind]}`}>
      <Sign className={styles.sign} />
      <div className={styles.content}>
        <h2>{title}</h2>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  );
}
