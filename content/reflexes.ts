import type { Translated } from "../lib/i18n.ts";

export type ReflexId = "stop" | "check" | "talk";

type Reflex = { id: ReflexId; title: string; text: string; short: string };

export const reflexes: Translated<Reflex[]> = {
  fr: [
    {
      id: "stop",
      title: "Je m’arrête",
      text: "Je raccroche. Je ne clique pas. Rien n’est urgent au point de ne pas pouvoir attendre dix minutes.",
      short: "Je raccroche. Je ne clique pas.",
    },
    {
      id: "check",
      title: "Je vérifie moi-même",
      text: "J’appelle avec un numéro que je connais déjà, comme celui au dos de ma carte. Jamais avec celui du message.",
      short: "J’appelle avec un numéro que je connais déjà.",
    },
    {
      id: "talk",
      title: "J’en parle",
      text: "À un proche, à un voisin, ou à Info Escroqueries. À deux, on voit mieux le piège.",
      short: "À un proche ou à Info Escroqueries.",
    },
  ],
  en: [
    {
      id: "stop",
      title: "I stop",
      text: "I hang up. I do not click. Nothing is so urgent that it cannot wait ten minutes.",
      short: "I hang up. I do not click.",
    },
    {
      id: "check",
      title: "I check for myself",
      text: "I call a number I already know, like the one on the back of my card. Never the one in the message.",
      short: "I call a number I already know.",
    },
    {
      id: "talk",
      title: "I talk about it",
      text: "To someone close, to a neighbour, or to the Info Escroqueries helpline. Two people see a trap better than one.",
      short: "To someone close or to Info Escroqueries.",
    },
  ],
};

/** What a real bank adviser never asks for. */
export const bankNeverAsks: Translated<string[]> = {
  fr: [
    "un code reçu par SMS ou le code de ma carte",
    "un mot de passe ou un identifiant",
    "de valider une opération dans l’application",
    "de faire un virement vers un « compte sécurisé »",
    "de donner ma carte à un coursier",
  ],
  en: [
    "a code received by text, or my card’s PIN",
    "a password or a login",
    "to approve something in the app",
    'to transfer money to a "safe account"',
    "to give my card to a courier",
  ],
};
