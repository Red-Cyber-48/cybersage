import type { Translated } from "./i18n.ts";

export const SITE_NAME = "Cyber-Sage";

/**
 * An invented address: ".example" is reserved, so no message can reach a stranger.
 * Replace it, and the sentence next to it in app/[lang]/confidentialite/page.tsx,
 * before real people open accounts.
 */
export const CONTACT_EMAIL = "contact@cyber-sage.example";

export const siteTitle: Translated<string> = {
  fr: `${SITE_NAME} : apprendre à éviter les arnaques`,
  en: `${SITE_NAME}: learn how to avoid scams`,
};

export const siteDescription: Translated<string> = {
  fr: "Leçons gratuites en petites étapes, exercices et aide immédiate pour reconnaître les arnaques du quotidien : faux conseiller bancaire, faux SMS, appels louches, faux e-mails.",
  en: "Free step-by-step lessons, practice and immediate help to spot everyday scams: fake bank advisers, fake texts, strange calls, fake e-mails.",
};

/** Picture shown when a link to the site is sent (1200 x 630), with its description. */
export const shareImage: Translated<{ url: string; alt: string; width: number; height: number }> = {
  fr: {
    url: "/share-fr.png",
    alt: "Apprenez à repérer les arnaques. À droite, un faux SMS inventé, dont les pièges sont surlignés en jaune.",
    width: 1200,
    height: 630,
  },
  en: {
    url: "/share-en.png",
    alt: "Learn how to spot scams. On the right, an invented fake text, with its traps highlighted in yellow.",
    width: 1200,
    height: 630,
  },
};

/** Last time the texts were checked. Shown on the sheets, and given to search engines. */
export const CONTENT_DATE = "2026-12-31";

// Vercel fills this variable with the production address at build time.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = productionHost ? `https://${productionHost}` : "http://localhost:3000";
