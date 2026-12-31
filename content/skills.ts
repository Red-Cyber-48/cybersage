import type { Translated } from "../lib/i18n.ts";
import type { SkillState } from "../lib/progress.ts";

/** What each lesson teaches to do. The words follow "Knows how to...". */
export const skills: Translated<Record<string, string>> = {
  fr: {
    "faux-conseiller-bancaire": "réagir à un faux conseiller bancaire",
    "appel-allo": "gérer un appel inconnu ou silencieux",
    "faux-proche": "vérifier que c’est bien un proche",
    "faux-sms": "repérer un faux SMS",
    "vol-de-compte-whatsapp": "protéger son compte WhatsApp",
    "voix-et-videos-truquees": "réagir à une voix ou une vidéo truquée",
    "fausse-amende": "vérifier une amende",
    "faux-mail": "repérer un faux e-mail et lire une adresse",
    "faux-depannage": "réagir à un écran bloqué",
    "faux-site-de-vente": "repérer un faux site de vente",
    "faux-concours": "repérer un faux concours et un compte copié",
    "arnaque-sentimentale": "reconnaître une arnaque sentimentale",
    "faux-placement": "refuser un faux placement",
    "arnaque-cpf": "protéger son compte formation (CPF)",
  },
  en: {
    "faux-conseiller-bancaire": "react to a fake bank adviser",
    "appel-allo": "handle an unknown or silent call",
    "faux-proche": "check that it really is a relative",
    "faux-sms": "spot a fake text message",
    "vol-de-compte-whatsapp": "protect a WhatsApp account",
    "voix-et-videos-truquees": "react to a faked voice or video",
    "fausse-amende": "check a fine",
    "faux-mail": "spot a fake e-mail and read an address",
    "faux-depannage": "react to a frozen screen",
    "faux-site-de-vente": "spot a fake online shop",
    "faux-concours": "spot a fake prize draw and a copied account",
    "arnaque-sentimentale": "recognise a romance scam",
    "faux-placement": "turn down a fake investment",
    "arnaque-cpf": "protect a training account (CPF)",
  },
};

/** Short names, for tables and charts. \u2060 stops "e-mail" from being cut in two. */
export const shortTitles: Translated<Record<string, string>> = {
  fr: {
    "faux-conseiller-bancaire": "Faux conseiller",
    "appel-allo": "Appel « Allô »",
    "faux-proche": "Faux proche",
    "faux-sms": "Faux SMS",
    "vol-de-compte-whatsapp": "Vol de compte",
    "voix-et-videos-truquees": "Voix et vidéos",
    "fausse-amende": "Fausse amende",
    "faux-mail": "Faux e-\u2060mail",
    "faux-depannage": "Faux dépannage",
    "faux-site-de-vente": "Faux site",
    "faux-concours": "Faux concours",
    "arnaque-sentimentale": "Sentimentale",
    "faux-placement": "Faux placement",
    "arnaque-cpf": "CPF",
  },
  en: {
    "faux-conseiller-bancaire": "Fake adviser",
    "appel-allo": "“Hello?” call",
    "faux-proche": "Fake relative",
    "faux-sms": "Fake text",
    "vol-de-compte-whatsapp": "Stolen account",
    "voix-et-videos-truquees": "Faked videos",
    "fausse-amende": "Fake fine",
    "faux-mail": "Fake e-\u2060mail",
    "faux-depannage": "Fake repair",
    "faux-site-de-vente": "Fake shop",
    "faux-concours": "Fake prize",
    "arnaque-sentimentale": "Romance",
    "faux-placement": "Fake investment",
    "arnaque-cpf": "CPF",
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
