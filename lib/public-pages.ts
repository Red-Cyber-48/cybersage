import { scamSlugs } from "../content/scams.ts";

/**
 * The pages that search engines may show, without their language.
 * The others are personal (settings, progress, follow-up) or useless to someone searching.
 */
export const publicPages = [
  "/",
  "/arnaques",
  ...scamSlugs.map((slug) => `/arnaques/${slug}`),
  "/cours",
  ...scamSlugs.map((slug) => `/cours/${slug}`),
  "/urgence",
  "/doute",
  "/numeros",
  "/entrainement",
  "/entrainement/situations",
  "/entrainement/telephone",
  "/entrainement/a-deux",
  "/dictionnaire",
  "/fiche",
  "/histoires",
  "/accompagner",
  "/presentation",
  "/installer",
  "/a-propos",
  "/confidentialite",
  "/plan",
];

export function isPublicPage(href: string): boolean {
  return publicPages.includes(href);
}
