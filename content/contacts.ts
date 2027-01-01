import type { Translated } from "../lib/i18n.ts";
import type { SourceId } from "./sources.ts";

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

export type ContactId = "infoScam" | "victimSupport" | "police";

export const contacts: Translated<Record<ContactId, Contact>> = {
  fr: {
    infoScam: {
      name: "Info Escroqueries",
      number: "0 805 805 817",
      dial: "0805805817",
      price: "Appel gratuit",
      hours: "Du lundi au vendredi, de 9 h à 18 h 30",
      purpose: "Pour demander un conseil, même si vous avez juste un doute.",
      source: "thesee",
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
  },
  en: {
    infoScam: {
      name: "Info Escroqueries, the scam helpline",
      number: "0 805 805 817",
      dial: "0805805817",
      price: "Free call",
      hours: "Monday to Friday, 9 am to 6.30 pm",
      purpose: "Official French helpline. Ask for advice, even if you only have a doubt.",
      source: "thesee",
    },
    victimSupport: {
      name: "Victim support",
      number: "116 006",
      dial: "116006",
      price: "Free and confidential call",
      hours: "7 days a week, 9 am to 8 pm",
      purpose: "Someone to listen and to help you after a scam.",
      source: "victimSupport",
    },
    police: {
      name: "Police emergency",
      number: "17",
      dial: "17",
      price: "Free call",
      hours: "24 hours a day, 7 days a week",
      purpose: "Only if you are in danger right now.",
      source: "cyber17",
    },
  },
};

export const cyber17Url = "https://17cyber.gouv.fr";
