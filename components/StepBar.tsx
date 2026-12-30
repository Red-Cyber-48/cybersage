import styles from "./Quiz.module.css";

/** "Step 2 of 6", in words and as a bar. */
export function StepBar({ label, step, total }: { label: string; step: number; total: number }) {
  return (
    <>
      <p className={styles.progress}>{label}</p>
      <div className={styles.bar} aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={index < step ? styles.done : undefined} />
        ))}
      </div>
    </>
  );
}
