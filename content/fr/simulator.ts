import type { PhoneEvent } from "../types.ts";

export const phoneEvents: PhoneEvent[] = [
  {
    id: "parcel",
    time: "9 h 12",
    message: {
      kind: "sms",
      sender: "06 39 98 41 27",
      lines: ["Livraison impossible : votre colis repart demain. Choisissez un nouveau créneau (0,95 €) : nouveau-creneau-colis…"],
    },
    choices: [
      { text: "Toucher le lien", isSafe: false, result: "Le lien ouvre une page qui imite un livreur et demande votre carte. Dans la vraie vie, fermez la page sans rien écrire." },
      { text: "Répondre « Je n'attends rien »", isSafe: false, result: "L'escroc sait maintenant que votre numéro est utilisé. D'autres messages peuvent suivre." },
      { text: "Transférer au 33700 et effacer", isSafe: true, result: "Parfait. Le SMS est signalé, et il ne peut plus vous tenter." },
    ],
  },
  {
    id: "bank",
    time: "10 h 40",
    message: {
      kind: "call",
      caller: "« {bank|Votre banque} »",
      turns: [
        { speaker: "caller", text: "Bonjour, service sécurité. Une notification vient d'arriver dans votre application. Validez-la pour annuler la fraude." },
        { speaker: "you", text: "Annuler, vous êtes sûr ?" },
        { speaker: "caller", text: "Tout à fait. Faites vite, je reste en ligne." },
      ],
    },
    choices: [
      { text: "Valider dans l'application", isSafe: false, result: "Valider, c'est dire oui à un paiement. L'argent serait parti. Dans la vraie vie, appelez votre banque tout de suite." },
      { text: "Raccrocher et appeler ma banque", isSafe: true, result: "Bravo. Vous choisissez le numéro, donc vous parlez à votre vraie banque." },
      { text: "Rester en ligne pour écouter la suite", isSafe: false, result: "Plus l'appel dure, plus la pression monte. Raccrocher est toujours permis." },
    ],
  },
  {
    id: "dentist",
    time: "11 h 25",
    context: "Vous avez rendez-vous chez le dentiste jeudi.",
    message: {
      kind: "sms",
      sender: "Cabinet dentaire",
      lines: ["Bonjour, nous vous rappelons votre rendez-vous de jeudi à 14 h. À bientôt."],
    },
    choices: [
      { text: "Garder le message", isSafe: true, result: "Oui. Vous connaissez ce rendez-vous, et on ne vous demande rien." },
      { text: "Le signaler au 33700", isSafe: false, result: "Pas besoin : ce message est normal. Pas de lien, pas d'argent, pas de surprise. Être prudent n'est jamais grave." },
    ],
  },
  {
    id: "son",
    time: "14 h 05",
    message: {
      kind: "sms",
      sender: "06 39 98 65 10",
      lines: ["Papa, c'est mon numéro provisoire, j'ai fait tomber mon téléphone dans l'eau.", "J'ai une facture à régler aujourd'hui, tu peux avancer 780 € ? Je t'envoie le RIB."],
    },
    choices: [
      { text: "Demander « C'est toi, Julien ? »", isSafe: false, result: "L'escroc répondra « Oui, c'est Julien ». Vous venez de lui donner le prénom." },
      { text: "Appeler mon enfant sur son numéro habituel", isSafe: true, result: "Exactement. S'il décroche, tout est clair en dix secondes." },
      { text: "Faire le virement, il est pressé", isSafe: false, result: "Un virement est très difficile à récupérer. L'urgence est là pour vous empêcher d'appeler." },
    ],
  },
  {
    id: "health",
    time: "16 h 30",
    message: {
      kind: "email",
      senderName: "Assurance santé",
      senderAddress: "contact@sante-mise-a-jour…",
      subject: "Votre dossier est incomplet",
      lines: ["Bonjour,", "Sans mise à jour avant ce soir, vos remboursements seront suspendus."],
      button: "Mettre à jour mon dossier",
    },
    choices: [
      { text: "Toucher le bouton", isSafe: false, result: "Le bouton mène à un faux formulaire. Tout ce que vous y écrivez part chez l'escroc." },
      { text: "Fermer l'e-mail et ouvrir mon compte ameli moi-même", isSafe: true, result: "Très bien. Si votre dossier a vraiment un problème, c'est là que vous le verrez." },
      { text: "Appeler le numéro au bas de l'e-mail", isSafe: false, result: "Ce numéro est celui de l'escroc. Utilisez un numéro que vous avez déjà." },
    ],
  },
  {
    id: "neighbour",
    time: "18 h 10",
    context: "Votre voisine Monique est enregistrée dans vos contacts.",
    message: {
      kind: "call",
      caller: "Monique (voisine)",
      turns: [
        { speaker: "caller", text: "Bonsoir ! J'ai un colis pour vous, le livreur me l'a laissé." },
        { speaker: "you", text: "C'est gentil, je passe le prendre." },
        { speaker: "caller", text: "Quand vous voulez, je suis là." },
      ],
    },
    choices: [
      { text: "Passer chercher le colis", isSafe: true, result: "Oui. Vous connaissez Monique, et elle ne vous demande rien." },
      { text: "Raccrocher tout de suite", isSafe: false, result: "Ce n'était pas nécessaire : vous connaissez sa voix et elle ne demande rien. Mais raccrocher ne vous met jamais en danger." },
    ],
  },
];
