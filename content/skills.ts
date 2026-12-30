import type { Translated } from "../lib/i18n.ts";
import type { SkillState } from "../lib/progress.ts";

/** What each lesson teaches to do. The words follow "Knows how to...". */
export const skills: Translated<Record<string, string>> = {
  fr: {
    "faux-conseiller-bancaire": "réagir à un faux conseiller bancaire",
    "appel-allo": "gérer un appel inconnu ou silencieux",
    "faux-proche": "vérifier que c’est bien un proche",
    "faux-sms": "repérer un faux SMS",
    "faux-mail": "repérer un faux e-mail et lire une adresse",
    "faux-depannage": "réagir à un écran bloqué",
    "arnaque-sentimentale": "reconnaître une arnaque sentimentale",
  },
  en: {
    "faux-conseiller-bancaire": "react to a fake bank adviser",
    "appel-allo": "handle an unknown or silent call",
    "faux-proche": "check that it really is a relative",
    "faux-sms": "spot a fake text message",
    "faux-mail": "spot a fake e-mail and read an address",
    "faux-depannage": "react to a frozen screen",
    "arnaque-sentimentale": "recognise a romance scam",
  },
};

/** Short names, for tables and charts. */
export const shortTitles: Translated<Record<string, string>> = {
  fr: {
    "faux-conseiller-bancaire": "Faux conseiller",
    "appel-allo": "Appel « Allô »",
    "faux-proche": "Faux proche",
    "faux-sms": "Faux SMS",
    "faux-mail": "Faux e-mail",
    "faux-depannage": "Faux dépannage",
    "arnaque-sentimentale": "Sentimentale",
  },
  en: {
    "faux-conseiller-bancaire": "Fake adviser",
    "appel-allo": "“Hello?” call",
    "faux-proche": "Fake relative",
    "faux-sms": "Fake text",
    "faux-mail": "Fake e-mail",
    "faux-depannage": "Fake repair",
    "arnaque-sentimentale": "Romance",
  },
};

export const skillStates: Translated<Record<SkillState, string>> = {
  fr: {
    "not-seen": "Pas encore vu",
    learning: "En cours",
    "to-review": "À revoir",
    acquired: "Acquis",
  },
  en: {
    "not-seen": "Not seen yet",
    learning: "In progress",
    "to-review": "To review",
    acquired: "Acquired",
  },
};
