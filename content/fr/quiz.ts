import type { QuizSituation } from "../types.ts";

export const quizSituations: QuizSituation[] = [
  {
    id: 1,
    channel: "sms",
    message: {
      kind: "sms",
      sender: "06 39 98 12 45",
      lines: ["Votre colis est en attente. Réglez [[1:1,99 €]] de frais [[2:sous 24 h]] : [[3:mon-colis-a-payer…]]"],
    },
    isScam: true,
    clues: [
      "Une petite somme, pour que vous ne vous méfiiez pas.",
      "Une urgence, pour que vous ne réfléchissiez pas.",
      "Un lien, qui ouvre un faux site.",
    ],
    explanation: "L’escroc ne veut pas vos 1,99 €. Il veut le numéro de votre carte bancaire. Pour un vrai colis, regardez le suivi dans votre commande.",
    scamSlug: "faux-sms",
  },
  {
    id: 2,
    channel: "phone",
    message: {
      kind: "call",
      caller: "« {bank|Votre banque} »",
      turns: [
        { speaker: "caller", text: "Bonjour, [[1:service anti-fraude]], {bank|votre banque}. Un achat de 890 € [[2:est en cours]]." },
        { speaker: "you", text: "Ce n’est pas moi !" },
        { speaker: "caller", text: "[[3:Donnez-moi le code reçu par SMS]] pour l’annuler." },
      ],
    },
    isScam: true,
    clues: [
      "On vous appelle sans que vous ayez rien demandé.",
      "On vous fait peur avec un achat à bloquer tout de suite.",
      "Une banque ne demande jamais un code.",
    ],
    explanation: "Ce code ne sert pas à annuler l’achat. Il sert à le valider. Raccrochez, puis appelez votre banque avec le numéro au dos de votre carte.",
    scamSlug: "faux-conseiller-bancaire",
  },
  {
    id: 3,
    channel: "sms",
    context: "Vous avez pris ce rendez-vous la semaine dernière.",
    message: {
      kind: "sms",
      sender: "Cabinet médical",
      lines: ["Rappel : [[1:rendez-vous mardi à 10 h 30]] avec votre médecin. En cas d’empêchement, [[2:appelez le cabinet]]."],
    },
    isScam: false,
    clues: [
      "Vous connaissez ce rendez-vous : c’est vous qui l’avez pris.",
      "Aucun lien, aucune demande d’argent ou de code. Vous appelez le cabinet avec le numéro que vous avez déjà.",
    ],
    explanation: "Ce message vous rappelle une chose que vous savez déjà et ne vous demande rien.",
  },
  {
    id: 4,
    channel: "sms",
    message: {
      kind: "sms",
      sender: "06 39 98 70 88",
      lines: ["Coucou maman, mon téléphone est cassé, [[1:voici mon nouveau numéro]]. [[2:Tu peux me faire un virement ?]] [[3:C’est urgent.]]"],
    },
    isScam: true,
    clues: [
      "Un nouveau numéro, que vous ne pouvez pas reconnaître.",
      "Une demande d’argent.",
      "Une urgence, pour vous empêcher de vérifier.",
    ],
    explanation: "Appelez votre enfant sur son numéro habituel. S’il répond, vous saurez tout de suite que le message était faux.",
    scamSlug: "faux-proche",
  },
  {
    id: 5,
    channel: "email",
    message: {
      kind: "email",
      senderName: "Service des remboursements",
      senderAddress: "[[1:info@mon-remboursement-rapide…]]",
      subject: "Votre remboursement est prêt",
      lines: ["Bonjour,", "Vous avez droit à [[2:un remboursement de 138 €]]. [[3:Indiquez votre numéro de carte bancaire.]]"],
      button: "Recevoir mon argent",
    },
    isScam: true,
    clues: [
      "L’adresse ne correspond à aucun organisme connu.",
      "Une bonne surprise, que vous n’attendiez pas.",
      "On ne demande pas un numéro de carte pour vous rembourser.",
    ],
    explanation: "Un organisme qui vous doit de l’argent n’a pas besoin de votre numéro de carte. Vérifiez dans votre espace client, en y allant par vous-même.",
    scamSlug: "faux-mail",
  },
  {
    id: 6,
    channel: "email",
    context: "Vous recevez cet e-mail chaque mois. Il ne contient ni lien ni pièce jointe.",
    message: {
      kind: "email",
      senderName: "{bank|Votre banque}",
      senderAddress: "(la même adresse que les autres mois)",
      subject: "Votre relevé est disponible",
      lines: ["Bonjour,", "[[1:Votre relevé est disponible.]] Connectez-vous à votre espace client [[2:comme d’habitude]]."],
    },
    isScam: false,
    clues: [
      "Un message habituel, sans menace et sans urgence.",
      "Aucun lien : vous allez dans votre espace client par vous-même.",
    ],
    explanation: "On ne vous demande ni clic, ni code, ni argent. Vous ouvrez votre espace client vous-même, comme les autres fois.",
  },
  {
    id: 7,
    channel: "phone",
    message: {
      kind: "call",
      caller: "« {bank|Votre banque} »",
      turns: [
        { speaker: "caller", text: "Votre carte a été piratée. [[1:Un coursier va passer]] prendre votre carte [[2:pour la sécuriser]]." },
        { speaker: "you", text: "Chez moi ?" },
        { speaker: "caller", text: "Oui, [[3:dans une demi-heure]]. Mettez-la dans une enveloppe avec votre code." },
      ],
    },
    isScam: true,
    clues: [
      "On ne remet jamais sa carte à quelqu’un. Une banque n’envoie pas de coursier la chercher.",
      "Une carte se bloque à distance. Personne n’a besoin de venir la prendre.",
      "Tout va très vite, pour que vous n’ayez pas le temps d’appeler votre banque.",
    ],
    explanation: "Le coursier travaille avec l’escroc, parfois sans le savoir. N’ouvrez pas, et appelez votre banque avec le numéro que vous connaissez.",
    scamSlug: "faux-conseiller-bancaire",
  },
  {
    id: 8,
    channel: "internet",
    context: "Vous lisez les nouvelles sur internet. Cette page s’ouvre d’un coup, avec une alarme.",
    message: {
      kind: "screen",
      title: "[[1:Votre ordinateur est infecté !]]",
      lines: ["[[2:N’éteignez pas.]]", "[[3:Appelez ce numéro]] : 01 99 00 58 26"],
    },
    isScam: true,
    clues: [
      "Un message qui fait peur.",
      "Un ordre étrange. Éteindre l’ordinateur ferait disparaître la page.",
      "Un numéro à appeler. Un vrai message de sécurité n’en affiche pas.",
    ],
    explanation: "Votre ordinateur va bien : c’est une page internet. Éteignez-le, rallumez-le, et n’appelez pas.",
    scamSlug: "faux-depannage",
  },
  {
    id: 9,
    channel: "phone",
    context: "Vous avez laissé une ordonnance à votre pharmacie ce matin.",
    message: {
      kind: "call",
      caller: "Votre pharmacie",
      turns: [
        { speaker: "caller", text: "Bonjour, c’est votre pharmacie. [[1:Vos médicaments sont prêts.]]" },
        { speaker: "you", text: "Merci, je dois faire quelque chose ?" },
        { speaker: "caller", text: "Non, [[2:passez quand vous voulez]] avant 19 h." },
      ],
    },
    isScam: false,
    clues: [
      "Vous attendiez cet appel.",
      "On ne vous demande ni argent, ni code, ni information.",
    ],
    explanation: "Vous avez déposé une ordonnance ce matin : l’appel est logique, et on ne vous demande rien.",
  },
  {
    id: 10,
    channel: "sms",
    message: {
      kind: "sms",
      sender: "06 39 98 33 90",
      lines: ["Amende impayée. [[1:Dernier rappel avant majoration]] : [[2:regler-mon-amende…]]"],
    },
    isScam: true,
    clues: [
      "Une menace, pour vous faire payer vite.",
      "Un lien qui n’est pas le site officiel. Le vrai site est amendes.gouv.fr.",
    ],
    explanation: "Ne payez jamais une amende depuis un lien reçu. Tapez vous-même amendes.gouv.fr. L’agence qui traite les amendes indique qu’elle n’envoie jamais de SMS.",
    scamSlug: "faux-sms",
  },
];
