import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { settingsLink, toPath } from "@/lib/navigation";
import { Icon } from "./icons";
import { LanguageLink } from "./LanguageLink";
import { ListenToPageButton } from "./ListenButton";
import styles from "./Toolbar.module.css";

/** Reading tools, shown on every page. On a phone, settings and language are in the menu. */
export function Toolbar({ lang }: { lang: Lang }) {
  return (
    <div
      className={styles.toolbar}
      role="region"
      aria-label={lang === "fr" ? "Aides à la lecture" : "Reading tools"}
    >
      <div className={`container ${styles.inner}`}>
        <ListenToPageButton lang={lang} className={styles.listen} />
        <div className={styles.wideOnly}>
          <Link href={toPath(lang, settingsLink.href)} className={styles.link}>
            <Icon name="settings" />
            {settingsLink.label[lang]}
          </Link>
          <LanguageLink lang={lang} className={styles.link} />
        </div>
      </div>
    </div>
  );
}
