import type { IconName } from "../components/icons.tsx";
import type { Lang, Translated } from "./i18n.ts";

export type NavigationLink = {
  href: string;
  label: Translated<string>;
  icon: IconName;
  isUrgent?: boolean;
};

const lessons: NavigationLink = {
  href: "/cours",
  label: { fr: "Cours", en: "Lessons" },
  icon: "book",
};
const exercises: NavigationLink = {
  href: "/entrainement",
  label: { fr: "Exercices", en: "Exercises" },
  icon: "checklist",
};
const doubt: NavigationLink = {
  href: "/doute",
  label: { fr: "J’ai un doute", en: "I have a doubt" },
  icon: "question",
};

/** The menu: one entry for each thing a person comes to do. */
export const mainLinks: NavigationLink[] = [
  lessons,
  exercises,
  doubt,
  { href: "/mon-parcours", label: { fr: "Mon parcours", en: "My progress" }, icon: "check" },
  {
    href: "/urgence",
    label: { fr: "Je me suis fait avoir", en: "I’ve been scammed" },
    icon: "phone",
    isUrgent: true,
  },
];

/** The bar at the bottom of a phone. The words are short: four must fit side by side. */
export const tabs: NavigationLink[] = [
  { href: "/", label: { fr: "Accueil", en: "Home" }, icon: "home" },
  lessons,
  exercises,
  { ...doubt, label: { fr: "Un doute", en: "Doubt" } },
];

export const settingsLink: NavigationLink = {
  href: "/reglages",
  label: { fr: "Réglages", en: "Settings" },
  icon: "settings",
};

/** The page that lists footerLinks: on a phone, it replaces a very long footer. */
export const allPagesLink: NavigationLink = {
  href: "/plan",
  label: { fr: "Toutes les pages", en: "All pages" },
  icon: "menu",
};

/** Everything else, listed at the bottom of each page on a wide screen, and on /plan. */
export const footerLinks: { title: Translated<string>; links: NavigationLink[] }[] = [
  {
    title: { fr: "À lire et à imprimer", en: "To read and print" },
    links: [
      { href: "/arnaques", label: { fr: "Les fiches arnaques", en: "The scam sheets" }, icon: "exclamation" },
      { href: "/fiche", label: { fr: "La fiche près du téléphone", en: "The sheet by the phone" }, icon: "print" },
      { href: "/numeros", label: { fr: "Les numéros utiles", en: "Useful numbers" }, icon: "phone" },
      { href: "/dictionnaire", label: { fr: "Le dictionnaire", en: "The dictionary" }, icon: "search" },
      { href: "/histoires", label: { fr: "Trois histoires", en: "Three stories" }, icon: "book" },
    ],
  },
  {
    title: { fr: "Accompagner quelqu’un", en: "Helping someone" },
    links: [
      { href: "/accompagner", label: { fr: "Proches et établissements", en: "Families and organisations" }, icon: "heart" },
      { href: "/presentation", label: { fr: "Faire connaître le site", en: "Tell others about it" }, icon: "share" },
      { href: "/suivi", label: { fr: "Mon espace de suivi", en: "My follow-up space" }, icon: "people" },
      { href: "/connexion", label: { fr: "Se connecter", en: "Sign in" }, icon: "lock" },
    ],
  },
  {
    title: { fr: "Le site", en: "The site" },
    links: [
      settingsLink,
      { href: "/installer", label: { fr: "Mettre le site sur mon écran", en: "Put the site on my screen" }, icon: "home" },
      { href: "/a-propos", label: { fr: "À propos, sources et mentions légales", en: "About, sources and legal notice" }, icon: "question" },
      { href: "/confidentialite", label: { fr: "Vos données", en: "Your data" }, icon: "lock" },
    ],
  },
];

/** Address of a page in the current language. */
export function toPath(lang: Lang, href: string): string {
  return href === "/" ? `/${lang}` : `/${lang}${href}`;
}
