import type { Translated } from "../lib/i18n.ts";

export type DoubtOption = {
  id: string;
  label: Translated<string>;
  /** Serious signs are enough, alone, to say "stop". */
  isSerious: boolean;
};

export const doubtOptions: DoubtOption[] = [
  {
    id: "code",
    label: { fr: "Donner un code ou un mot de passe", en: "Give a code or a password" },
    isSerious: true,
  },
  {
    id: "validate",
    label: {
      fr: "Valider une opération dans l’application de ma banque",
      en: "Approve something in my banking app",
    },
    isSerious: true,
  },
  {
    id: "transfer",
    label: {
      fr: "Faire un virement ou acheter des cartes cadeaux",
      en: "Make a bank transfer or buy gift cards",
    },
    isSerious: true,
  },
  {
    id: "card",
    label: { fr: "Donner ma carte bancaire à quelqu’un", en: "Hand my bank card to someone" },
    isSerious: true,
  },
  {
    id: "link",
    label: { fr: "Cliquer sur un lien", en: "Click on a link" },
    isSerious: false,
  },
  {
    id: "remote",
    label: {
      fr: "Installer un logiciel, ou laisser quelqu’un prendre la main sur mon appareil",
      en: "Install software, or let someone take control of my device",
    },
    isSerious: true,
  },
  { id: "hurry", label: { fr: "Agir très vite", en: "Act very quickly" }, isSerious: false },
  { id: "secret", label: { fr: "N’en parler à personne", en: "Tell nobody about it" }, isSerious: true },
];

/** The last checkbox. It cannot be combined with the others. */
export const NONE_OPTION_ID = "none";
export const NONE_OPTION_LABEL = { fr: "Rien de tout cela", en: "None of these" };

/** Second question: does the person recognise the situation? */
export const contextOptions = [
  {
    id: "expected",
    label: { fr: "Oui, je l’attendais", en: "Yes, I was expecting it" },
  },
  { id: "unexpected", label: { fr: "Non, c’est une surprise", en: "No, it is a surprise" } },
  { id: "unsure", label: { fr: "Je ne sais pas trop", en: "I am not sure" } },
] as const;

export type ContextId = (typeof contextOptions)[number]["id"];
