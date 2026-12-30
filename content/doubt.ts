export type DoubtOption = {
  id: string;
  label: string;
  /** Serious signs are enough, alone, to say "stop". */
  isSerious: boolean;
};

export const doubtOptions: DoubtOption[] = [
  { id: "code", label: "Donner un code ou un mot de passe", isSerious: true },
  { id: "validate", label: "Valider une opération dans l’application de ma banque", isSerious: true },
  { id: "transfer", label: "Faire un virement ou acheter des cartes cadeaux", isSerious: true },
  { id: "card", label: "Donner ma carte bancaire à quelqu’un", isSerious: true },
  { id: "link", label: "Cliquer sur un lien", isSerious: false },
  { id: "remote", label: "Installer un logiciel, ou laisser quelqu’un prendre la main sur mon appareil", isSerious: true },
  { id: "hurry", label: "Agir très vite", isSerious: false },
  { id: "secret", label: "N’en parler à personne", isSerious: true },
];

/** The last checkbox. It cannot be combined with the others. */
export const NONE_OPTION_ID = "none";
export const NONE_OPTION_LABEL = "Rien de tout cela";
