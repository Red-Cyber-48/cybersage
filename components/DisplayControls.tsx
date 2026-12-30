"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { sizes, textSizeSetting, themes, themeSetting, type Theme } from "@/lib/display";
import { switchLang, type Lang } from "@/lib/i18n";
import styles from "./Toolbar.module.css";

/** Three letters "A", from small to large. */
export function TextSizeControl({ lang }: { lang: Lang }) {
  const current = useSyncExternalStore(
    textSizeSetting.subscribe,
    textSizeSetting.get,
    () => textSizeSetting.defaultValue,
  );
  const title = lang === "fr" ? "Taille du texte" : "Text size";

  return (
    <div className={styles.sizes} role="group" aria-label={title}>
      <span className={styles.sizesLabel} aria-hidden="true">
        {title}
      </span>
      {sizes.map((size) => (
        <button
          key={size.id}
          type="button"
          className={`${styles.size} ${styles[size.id]}`}
          aria-pressed={current === size.id}
          aria-label={size.label[lang]}
          title={size.label[lang]}
          onClick={() => textSizeSetting.set(size.id)}
        >
          A
        </button>
      ))}
    </div>
  );
}

/** Light, dark or high contrast. */
export function ThemeSelect({ lang }: { lang: Lang }) {
  const current = useSyncExternalStore(
    themeSetting.subscribe,
    themeSetting.get,
    () => themeSetting.defaultValue,
  );

  return (
    <label className={styles.theme}>
      {lang === "fr" ? "Couleurs" : "Colours"}
      <select value={current} onChange={(event) => themeSetting.set(event.target.value as Theme)}>
        {themes.map((theme) => (
          <option key={theme.id} value={theme.id}>
            {theme.label[lang]}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Opens the same page in the other language. The page reloads, so <html lang> changes too. */
export function LanguageLink({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const other: Lang = lang === "fr" ? "en" : "fr";

  return (
    <a
      href={switchLang(pathname, other)}
      hrefLang={other}
      lang={other}
      className={styles.language}
      // The query string and the anchor are kept.
      onClick={(event) => {
        event.currentTarget.href = switchLang(pathname, other) + location.search + location.hash;
      }}
    >
      {other === "fr" ? "Français" : "English"}
    </a>
  );
}
