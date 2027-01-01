import type { Lang } from "@/lib/i18n";
import { ListenToPageButton } from "./ListenButton";
import styles from "./Toolbar.module.css";

/** On a phone, the button that reads the page aloud. On a wide screen, it is in SiteHeader. */
export function Toolbar({ lang }: { lang: Lang }) {
  return (
    <div
      className={styles.toolbar}
      role="region"
      aria-label={lang === "fr" ? "Aide à la lecture" : "Reading tool"}
    >
      <div className={`container ${styles.inner}`}>
        <ListenToPageButton lang={lang} className={styles.listen} />
      </div>
    </div>
  );
}
