"use client";

import { useSyncExternalStore } from "react";
import { sizes, textSizeSetting, themes, themeSetting } from "@/lib/display";
import type { Lang } from "@/lib/i18n";
import styles from "./DisplaySettings.module.css";
import { LanguageLink } from "./LanguageLink";

const texts = {
  fr: { size: "Taille du texte", colors: "Couleurs", language: "Langue", current: "Le site est en français." },
  en: { size: "Text size", colors: "Colours", language: "Language", current: "The site is in English." },
};

/** Text size, colors and language. Each choice changes the page at once. */
export function DisplaySettings({ lang }: { lang: Lang }) {
  const text = texts[lang];
  return (
    <>
      <Choices lang={lang} title={text.size} name="text-size" options={sizes} setting={textSizeSetting} />
      <Choices lang={lang} title={text.colors} name="theme" options={themes} setting={themeSetting} />
      <section>
        <h2>{text.language}</h2>
        <p>{text.current}</p>
        <LanguageLink lang={lang} className="button button-secondary" />
      </section>
    </>
  );
}

type ChoicesProps<T extends string> = {
  lang: Lang;
  title: string;
  name: string;
  options: readonly { id: T; label: Record<Lang, string> }[];
  setting: {
    defaultValue: T;
    subscribe: (listener: () => void) => () => void;
    get: () => T;
    set: (value: T) => void;
  };
};

function Choices<T extends string>({ lang, title, name, options, setting }: ChoicesProps<T>) {
  const current = useSyncExternalStore(setting.subscribe, setting.get, () => setting.defaultValue);
  return (
    <fieldset className="choice-group">
      <legend>{title}</legend>
      {options.map((option) => (
        <label key={option.id} className="choice">
          <input
            type="radio"
            name={name}
            checked={current === option.id}
            onChange={() => setting.set(option.id)}
          />
          {option.label[lang]}
          <span className={`${styles.sample} ${styles[option.id]}`} aria-hidden="true">
            A
          </span>
        </label>
      ))}
    </fieldset>
  );
}
