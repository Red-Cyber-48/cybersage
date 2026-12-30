import type { Lang, Translated } from "../lib/i18n.ts";
import { scams as en } from "./en/scams.ts";
import { scams as fr } from "./fr/scams.ts";
import type { Scam } from "./types.ts";

export const scams: Translated<Scam[]> = { fr, en };

/** The seven subjects of the site, in the order of the lessons. */
export const scamSlugs = fr.map((scam) => scam.slug);

export function getScam(lang: Lang, slug: string): Scam | undefined {
  return scams[lang].find((scam) => scam.slug === slug);
}
