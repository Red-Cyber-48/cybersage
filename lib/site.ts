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
  fr: "Leçons de cinq minutes, exercices et aide immédiate pour reconnaître les arnaques du quotidien : faux conseiller bancaire, faux SMS, appels louches, faux e-mails.",
  en: "Five-minute lessons, practice and immediate help to spot everyday scams: fake bank advisers, fake texts, strange calls, fake e-mails.",
};

// Vercel fills this variable with the production address at build time.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = productionHost ? `https://${productionHost}` : "http://localhost:3000";
