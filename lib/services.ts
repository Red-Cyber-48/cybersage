/**
 * What the person really uses. It decides which lessons come first and
 * whose name appears in the examples. It never leaves the device:
 * the name of someone's bank is exactly what a scammer would like to know.
 */
export type HabitId =
  | "calls"
  | "texts"
  | "email"
  | "bank"
  | "shopping"
  | "dating"
  | "computer"
  | "driving"
  | "savings"
  | "work";

export type Services = {
  habits: HabitId[];
  /** Name of the person's bank, typed by them. Empty if not given. */
  bank: string;
  /** Other services added by the person: energy supplier, health cover... */
  others: string[];
};

export const NO_SERVICES: Services = { habits: [], bank: "", others: [] };

/** Which lessons matter most for each habit. */
export const lessonsByHabit: Record<HabitId, string[]> = {
  calls: ["faux-conseiller-bancaire", "appel-allo", "faux-proche", "voix-et-videos-truquees"],
  texts: ["faux-sms", "vol-de-compte-whatsapp", "faux-proche"],
  email: ["faux-mail"],
  bank: ["faux-conseiller-bancaire", "faux-mail"],
  shopping: ["faux-site-de-vente", "faux-concours", "faux-sms", "faux-mail"],
  dating: ["arnaque-sentimentale", "faux-concours", "voix-et-videos-truquees", "faux-placement"],
  computer: ["faux-depannage", "faux-site-de-vente"],
  driving: ["fausse-amende"],
  savings: ["faux-placement", "faux-conseiller-bancaire"],
  work: ["arnaque-cpf"],
};

/** Puts the lessons that concern the person first. No lesson is ever removed. */
export function sortLessons(slugs: readonly string[], habits: HabitId[]): string[] {
  const priority = new Set(habits.flatMap((habit) => lessonsByHabit[habit]));
  return [
    ...slugs.filter((slug) => priority.has(slug)),
    ...slugs.filter((slug) => !priority.has(slug)),
  ];
}

const TOKEN_PATTERN = /\{bank\|([^}]*)\}/g;

/** Replaces {bank|your bank} with the name given by the person, or with the default words. */
export function fillBank(text: string, bank: string): string {
  return text.replace(TOKEN_PATTERN, (_, defaultWords: string) => bank || defaultWords);
}

/** The same message, or the same screen, with the bank's name everywhere. */
export function personalise<T extends object>(message: T, bank: string): T {
  // The name is typed by the person: JSON.stringify protects quotes inside it.
  const safeBank = JSON.stringify(bank).slice(1, -1);
  return JSON.parse(fillBank(JSON.stringify(message), safeBank)) as T;
}
