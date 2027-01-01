/** The site exists in French and in English. The language is the first part of every address. */
export const languages = ["fr", "en"] as const;

export type Lang = (typeof languages)[number];

/** One version of the same thing for each language. TypeScript complains if one is missing. */
export type Translated<T> = Record<Lang, T>;

export function isLang(value: string): value is Lang {
  return languages.some((lang) => lang === value);
}

/** Pages receive their language as plain text: anything unknown falls back to French. */
export function toLang(value: string): Lang {
  return isLang(value) ? value : "fr";
}

/** Same page, other language: "/fr/doute" becomes "/en/doute". */
export function switchLang(pathname: string, lang: Lang): string {
  const [, , ...rest] = pathname.split("/");
  return `/${[lang, ...rest].filter(Boolean).join("/")}`;
}

export function formatDate(date: string | Date, lang: Lang): string {
  const text = new Date(date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  // In French, the first day of the month is written "1er".
  return lang === "fr" ? text.replace(/^1 /, "1er ") : text;
}

/** "45 min", "1 h 05". Anything shorter than a minute counts as one, once started. */
export function formatDuration(seconds: number): string {
  if (seconds === 0) return "0 min";
  const minutes = Math.max(1, Math.round(seconds / 60));
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`;
}
