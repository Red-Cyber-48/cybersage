import type { Lang, Translated } from "./i18n.ts";

export type NavigationLink = { href: string; label: Translated<string>; isUrgent?: boolean };

/** The menu: one entry for each thing a person comes to do. */
export const mainLinks: NavigationLink[] = [
  { href: "/cours", label: { fr: "Apprendre", en: "Learn" } },
  { href: "/entrainement", label: { fr: "M'entraîner", en: "Practise" } },
  { href: "/doute", label: { fr: "J'ai un doute", en: "I have a doubt" } },
  { href: "/mon-parcours", label: { fr: "Mon parcours", en: "My progress" } },
  { href: "/urgence", label: { fr: "Je me suis fait avoir", en: "I've been scammed" }, isUrgent: true },
];

/** Everything else, listed at the bottom of each page. */
export const footerLinks: { title: Translated<string>; links: NavigationLink[] }[] = [
  {
    title: { fr: "À lire et à imprimer", en: "To read and print" },
    links: [
      { href: "/arnaques", label: { fr: "Les fiches arnaques", en: "The scam sheets" } },
      { href: "/fiche", label: { fr: "La fiche près du téléphone", en: "The sheet by the phone" } },
      { href: "/numeros", label: { fr: "Les numéros utiles", en: "Useful numbers" } },
      { href: "/dictionnaire", label: { fr: "Le dictionnaire", en: "The dictionary" } },
      { href: "/histoires", label: { fr: "Trois histoires", en: "Three stories" } },
    ],
  },
  {
    title: { fr: "Accompagner quelqu'un", en: "Helping someone" },
    links: [
      { href: "/accompagner", label: { fr: "Proches et établissements", en: "Families and organisations" } },
      { href: "/suivi", label: { fr: "Mon espace de suivi", en: "My follow-up space" } },
      { href: "/connexion", label: { fr: "Se connecter", en: "Sign in" } },
    ],
  },
  {
    title: { fr: "Le site", en: "The site" },
    links: [
      { href: "/installer", label: { fr: "Mettre le site sur mon écran", en: "Put the site on my screen" } },
      { href: "/a-propos", label: { fr: "À propos et sources", en: "About and sources" } },
      { href: "/confidentialite", label: { fr: "Vos données", en: "Your data" } },
    ],
  },
];

/** Address of a page in the current language. */
export function toPath(lang: Lang, href: string): string {
  return href === "/" ? `/${lang}` : `/${lang}${href}`;
}
