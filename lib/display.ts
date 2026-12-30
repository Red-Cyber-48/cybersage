import type { Translated } from "./i18n.ts";

/**
 * Display settings: size of the text and colors. They are written on <html>
 * (data-text-size, data-theme) and app/globals.css does the rest.
 */

export const sizes = [
  { id: "normal", label: { fr: "Texte normal", en: "Normal text" } },
  { id: "large", label: { fr: "Grand texte", en: "Large text" } },
  { id: "extra-large", label: { fr: "Très grand texte", en: "Very large text" } },
] as const;

export const themes = [
  { id: "light", label: { fr: "Clair", en: "Light" } },
  { id: "dark", label: { fr: "Sombre", en: "Dark" } },
  { id: "contrast", label: { fr: "Contraste fort", en: "High contrast" } },
] as const;

type Option = { id: string; label: Translated<string> };

export type TextSize = (typeof sizes)[number]["id"];
export type Theme = (typeof themes)[number]["id"];

/**
 * Runs before the page is displayed, so nothing changes in front of the reader.
 * Without a saved choice, the colors follow the device. Storage may be blocked.
 */
export const displayScript = `(function(){var d=document.documentElement.dataset,s,t;try{s=localStorage.getItem("text-size");t=localStorage.getItem("theme")}catch(e){}if(s==="large"||s==="extra-large")d.textSize=s;d.theme=t==="dark"||t==="contrast"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`;

/** One setting: its value lives on <html>, and a copy is saved on the device. */
function createSetting<T extends string>(
  storageKey: string,
  attribute: "textSize" | "theme",
  options: readonly (Option & { id: T })[],
) {
  const listeners = new Set<() => void>();
  const defaultValue = options[0].id;

  return {
    defaultValue,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    get(): T {
      const current = document.documentElement.dataset[attribute];
      return options.find((option) => option.id === current)?.id ?? defaultValue;
    },
    set(value: T) {
      document.documentElement.dataset[attribute] = value;
      try {
        localStorage.setItem(storageKey, value);
      } catch {
        // Storage is blocked: the choice still works until the page is closed.
      }
      listeners.forEach((listener) => listener());
    },
  };
}

export const textSizeSetting = createSetting<TextSize>("text-size", "textSize", sizes);
export const themeSetting = createSetting<Theme>("theme", "theme", themes);
