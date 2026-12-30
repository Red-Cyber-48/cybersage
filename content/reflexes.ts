export const reflexes = [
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
] as const;

export type ReflexId = (typeof reflexes)[number]["id"];

/** What a real bank adviser never asks for. */
export const bankNeverAsks = [
  "un code reçu par SMS ou le code de ma carte",
  "un mot de passe ou un identifiant",
  "de valider une opération dans l’application",
  "de faire un virement vers un « compte sécurisé »",
  "de donner ma carte à un coursier",
];
