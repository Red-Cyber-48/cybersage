import type { IconName } from "../components/icons.tsx";
import type { Lang, Translated } from "../lib/i18n.ts";
import { scams as en } from "./en/scams.ts";
import { scams as fr } from "./fr/scams.ts";
import type { Scam } from "./types.ts";

export const scams: Translated<Scam[]> = { fr, en };

/** The subjects of the site, in the order of the lessons. */
export const scamSlugs = fr.map((scam) => scam.slug);

/** The drawing of each subject, in the lists and on the lessons. */
export const scamIcons: Record<string, IconName> = {
  "faux-conseiller-bancaire": "card",
  "appel-allo": "phone",
  "faux-proche": "people",
  "faux-sms": "sms",
  "vol-de-compte-whatsapp": "lock",
  "voix-et-videos-truquees": "camera",
  "fausse-amende": "car",
  "faux-mail": "email",
  "faux-depannage": "internet",
  "faux-site-de-vente": "cart",
  "faux-concours": "gift",
  "arnaque-sentimentale": "heart",
  "faux-placement": "chart",
  "arnaque-cpf": "book",
};

export function getScam(lang: Lang, slug: string): Scam | undefined {
  return scams[lang].find((scam) => scam.slug === slug);
}
