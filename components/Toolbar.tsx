import type { Lang } from "@/lib/i18n";
import { LanguageLink, TextSizeControl, ThemeSelect } from "./DisplayControls";
import { ListenToPageButton } from "./ListenButton";
import styles from "./Toolbar.module.css";

/** Reading tools, shown on every page. On a phone, colors and language are in the menu. */
export function Toolbar({ lang }: { lang: Lang }) {
  return (
    <div
      className={styles.toolbar}
      role="region"
      aria-label={lang === "fr" ? "Aides à la lecture" : "Reading tools"}
    >
      <div className={`container ${styles.inner}`}>
        <TextSizeControl lang={lang} />
        <div className={styles.wideOnly}>
          <ThemeSelect lang={lang} />
          <LanguageLink lang={lang} />
        </div>
        <ListenToPageButton lang={lang} className={styles.listen} />
      </div>
    </div>
  );
}
