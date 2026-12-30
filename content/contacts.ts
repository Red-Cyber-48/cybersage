import type { SourceId } from "./sources";

export type Contact = {
  name: string;
  /** Number as displayed. */
  number: string;
  /** Number used in the tel: link. */
  dial: string;
  price: string;
  hours: string;
  purpose: string;
  source: SourceId;
};

export const contacts = {
  cardBlocking: {
    name: "Bloquer ma carte bancaire",
    number: "0 892 705 705",
    dial: "0892705705",
    price: "0,35 € la minute, plus le prix de l’appel",
    hours: "24 h/24 et 7 j/7",
    purpose:
      "Ce numéro vous dirige vers le service de votre banque. Certaines banques n’y sont pas reliées.",
    source: "cardBlocking",
  },
  infoScam: {
    name: "Info Escroqueries",
    number: "0 805 805 817",
    dial: "0805805817",
    price: "Appel gratuit",
    hours: "Du lundi au vendredi, de 9 h à 18 h 30",
    purpose: "Pour demander un conseil, même si vous avez juste un doute.",
    source: "romanceScam",
  },
  victimSupport: {
    name: "Aide aux victimes",
    number: "116 006",
    dial: "116006",
    price: "Appel gratuit et confidentiel",
    hours: "7 j/7, de 9 h à 20 h",
    purpose: "Une écoute et un accompagnement après une arnaque.",
    source: "victimSupport",
  },
  police: {
    name: "Police secours",
    number: "17",
    dial: "17",
    price: "Appel gratuit",
    hours: "24 h/24 et 7 j/7",
    purpose: "Seulement si vous êtes en danger maintenant.",
    source: "cyber17",
  },
} satisfies Record<string, Contact>;

export const cyber17Url = "https://17cyber.gouv.fr";
