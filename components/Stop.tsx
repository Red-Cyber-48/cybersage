import type { StopState } from "@/lib/progress";
import { Icon, type IconName } from "./icons";
import styles from "./Stop.module.css";

/**
 * One stop on the line that runs through the site. The shape is the one of the logo.
 * It is decorative: the text next to it always says the same thing.
 */
export function Stop({
  icon,
  state,
  className = "",
}: {
  icon: IconName;
  state: StopState;
  className?: string;
}) {
  return (
    <span className={`${styles.stop} ${styles[state]} ${className}`} aria-hidden="true">
      <Icon name={icon} className={styles.icon} />
      {state === "done" && (
        <span className={styles.tick}>
          <Icon name="check" className={styles.tickIcon} />
        </span>
      )}
    </span>
  );
}
