import { ListenToPageButton } from "./ListenButton";
import { TextSizeControl } from "./TextSizeControl";
import styles from "./Toolbar.module.css";

/** Reading tools, shown on every page. */
export function Toolbar() {
  return (
    <div className={styles.toolbar} role="region" aria-label="Aides à la lecture">
      <div className={`container ${styles.inner}`}>
        <TextSizeControl />
        <ListenToPageButton className={styles.listen} />
      </div>
    </div>
  );
}
