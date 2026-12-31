import type { PhoneEvent } from "../types.ts";

export const phoneEvents: PhoneEvent[] = [
  {
    id: "fine",
    time: "8 h 30",
    isScam: true,
    message: {
      kind: "sms",
      sender: "06 39 98 72 05",
      lines: ["Stationnement non réglé. Payez 17 € aujourd’hui pour éviter 50 € : reglement-stationnement…"],
    },
    choices: [
      { text: "Payer, 17 € ce n’est pas grand-chose", isSafe: false, result: "Le vrai prix, c’est le numéro de votre carte. L’escroc s’en servirait pour de gros achats." },
      { text: "Taper moi-même stationnement.gouv.fr pour vérifier", isSafe: true, result: "Très bien. C’est le site officiel, et c’est vous qui choisissez le chemin." },
      { text: "Répondre « Je n’ai pas de voiture »", isSafe: false, result: "L’escroc s’en moque. Mais il sait maintenant que votre numéro est utilisé." },
    ],
  },
  {
    id: "parcel",
    time: "9 h 12",
    isScam: true,
    message: {
      kind: "sms",
      sender: "06 39 98 41 27",
      lines: ["Livraison impossible : votre colis repart demain. Choisissez un nouveau créneau (0,95 €) : nouveau-creneau-colis…"],
    },
    choices: [
      { text: "Toucher le lien", isSafe: false, result: "Le lien ouvre une page qui imite un livreur et demande votre carte. Dans la vraie vie, fermez la page sans rien écrire." },
      { text: "Répondre « Je n’attends rien »", isSafe: false, result: "L’escroc sait maintenant que votre numéro est utilisé. D’autres messages peuvent suivre." },
      { text: "Transférer au 33700 et effacer", isSafe: true, result: "Parfait. Le SMS est signalé, et il ne peut plus vous tenter." },
    ],
  },
  {
    id: "bank",
    time: "10 h 40",
    isScam: true,
    message: {
      kind: "call",
      caller: "« {bank|Votre banque} »",
      turns: [
        { speaker: "caller", text: "Bonjour, service sécurité. Une notification vient d’arriver dans votre application. Validez-la pour annuler la fraude." },
        { speaker: "you", text: "Annuler, vous êtes sûr ?" },
        { speaker: "caller", text: "Tout à fait. Faites vite, je reste en ligne." },
      ],
    },
    choices: [
      { text: "Valider dans l’application", isSafe: false, result: "Valider, c’est dire oui à un paiement. L’argent serait parti. Dans la vraie vie, appelez votre banque tout de suite." },
      { text: "Raccrocher et appeler ma banque", isSafe: true, result: "Bravo. Vous choisissez le numéro, donc vous parlez à votre vraie banque." },
      { text: "Rester en ligne pour écouter la suite", isSafe: false, result: "Plus l’appel dure, plus la pression monte. Raccrocher est toujours permis." },
    ],
  },
  {
    id: "dentist",
    time: "11 h 25",
    isScam: false,
    context: "Vous avez rendez-vous chez le dentiste jeudi.",
    message: {
      kind: "sms",
      sender: "Cabinet dentaire",
      lines: ["Bonjour, nous vous rappelons votre rendez-vous de jeudi à 14 h. À bientôt."],
    },
    choices: [
      { text: "Garder le message", isSafe: true, result: "Oui. Vous connaissez ce rendez-vous, et on ne vous demande rien." },
      { text: "Le signaler au 33700", isSafe: false, result: "Pas besoin : ce message est normal. Pas de lien, pas d’argent, pas de surprise. Être prudent n’est jamais grave." },
    ],
  },
  {
    id: "real-parcel",
    time: "12 h 10",
    isScam: false,
    context: "Vous avez commandé un livre lundi. La livraison était prévue aujourd’hui.",
    message: {
      kind: "sms",
      sender: "Livraison",
      lines: ["Votre colis est dans votre boîte aux lettres. Bonne journée."],
    },
    choices: [
      { text: "Aller voir dans la boîte aux lettres", isSafe: true, result: "Oui. Vous attendiez ce colis, et il n’y a ni lien, ni argent à verser." },
      { text: "Le signaler au 33700", isSafe: false, result: "Pas besoin : ce message est normal. Mais votre prudence est une bonne habitude." },
    ],
  },
  {
    id: "training",
    time: "13 h 15",
    isScam: true,
    message: {
      kind: "call",
      caller: "Numéro inconnu : 01 99 00 27 64",
      turns: [
        { speaker: "caller", text: "Bonjour, il vous reste de l’argent sur votre compte formation. Je peux vous inscrire avant qu’il soit perdu." },
        { speaker: "you", text: "Perdu ?" },
        { speaker: "caller", text: "Oui, vendredi. J’ai juste besoin de votre numéro de sécurité sociale." },
      ],
    },
    choices: [
      { text: "Donner mon numéro de sécurité sociale", isSafe: false, result: "Avec ce numéro, l’escroc peut agir à votre place et vider votre compte formation." },
      { text: "Lui demander de rappeler demain", isSafe: false, result: "Il rappellera, et il insistera. Vous ne lui devez rien : raccrochez." },
      { text: "Raccrocher", isSafe: true, result: "Parfait. Vos droits ne vont pas disparaître. Pour les voir, tapez moncompteformation.gouv.fr." },
    ],
  },
  {
    id: "son",
    time: "14 h 05",
    isScam: true,
    message: {
      kind: "sms",
      sender: "06 39 98 65 10",
      lines: ["Papa, c’est mon numéro provisoire, j’ai fait tomber mon téléphone dans l’eau.", "J’ai une facture à régler aujourd’hui, tu peux avancer 780 € ? Je t’envoie le RIB."],
    },
    choices: [
      { text: "Demander « C’est toi, Julien ? »", isSafe: false, result: "L’escroc répondra « Oui, c’est Julien ». Vous venez de lui donner le prénom." },
      { text: "Appeler mon enfant sur son numéro habituel", isSafe: true, result: "Exactement. S’il décroche, tout est clair en dix secondes." },
      { text: "Faire le virement, il est pressé", isSafe: false, result: "Un virement est très difficile à récupérer. L’urgence est là pour vous empêcher d’appeler." },
    ],
  },
  {
    id: "shop",
    time: "15 h 20",
    isScam: true,
    message: {
      kind: "email",
      senderName: "Déstockage jardin",
      senderAddress: "promo@destockage-jardin…",
      subject: "Plus que 10 minutes !",
      lines: ["Bonjour,", "Salon de jardin : 79 € au lieu de 690 €. Dernières pièces."],
      button: "Commander",
    },
    choices: [
      { text: "Commander vite, l’affaire est trop belle", isSafe: false, result: "Justement, elle est trop belle. L’argent part, et le salon de jardin n’arrive jamais." },
      { text: "Toucher le bouton, juste pour regarder", isSafe: false, result: "Le site est beau, le compte à rebours tourne, et l’envie monte. Vérifiez avant d’y aller." },
      { text: "Chercher le nom du site avec le mot « arnaque »", isSafe: true, result: "Bravo. Une minute de recherche, et vous savez à qui vous avez affaire." },
    ],
  },
  {
    id: "prize",
    time: "15 h 50",
    isScam: true,
    context: "Ce matin, vous avez participé au concours d’un voyageur célèbre.",
    message: {
      kind: "sms",
      app: "social",
      sender: "voyages_de_max_officiel…",
      lines: ["C’est toi le gagnant ! Un week-end à la mer pour deux.", "Envoie une photo de ta carte bancaire pour confirmer ton nom."],
    },
    choices: [
      { text: "Envoyer la photo de la carte", isSafe: false, result: "Avec les numéros de la carte, l’escroc peut acheter à votre place. Aucun concours n’en a besoin." },
      { text: "Demander s’il est bien le vrai", isSafe: false, result: "Il dira oui. Un faux compte a toujours une bonne réponse." },
      { text: "Ouvrir moi-même le vrai compte de Max", isSafe: true, result: "Bien vu. Le vrai compte n’a pas le mot « officiel » dans son nom, et le tirage n’a pas encore eu lieu." },
    ],
  },
  {
    id: "health",
    time: "16 h 30",
    isScam: true,
    message: {
      kind: "email",
      senderName: "Assurance santé",
      senderAddress: "contact@sante-mise-a-jour…",
      subject: "Votre dossier est incomplet",
      lines: ["Bonjour,", "Sans mise à jour avant ce soir, vos remboursements seront suspendus."],
      button: "Mettre à jour mon dossier",
    },
    choices: [
      { text: "Toucher le bouton", isSafe: false, result: "Le bouton mène à un faux formulaire. Tout ce que vous y écrivez part chez l’escroc." },
      { text: "Fermer l’e-mail et ouvrir mon compte ameli moi-même", isSafe: true, result: "Très bien. Si votre dossier a vraiment un problème, c’est là que vous le verrez." },
      { text: "Appeler le numéro au bas de l’e-mail", isSafe: false, result: "Ce numéro est celui de l’escroc. Utilisez un numéro que vous avez déjà." },
    ],
  },
  {
    id: "daughter",
    time: "17 h 20",
    isScam: false,
    context: "Votre fille Sophie est enregistrée dans vos contacts.",
    message: {
      kind: "call",
      caller: "Sophie (ma fille)",
      turns: [
        { speaker: "caller", text: "Coucou ! Je passe tout à l’heure. Je te prends du pain ?" },
        { speaker: "you", text: "Oui, une baguette, merci." },
        { speaker: "caller", text: "D’accord, à tout de suite." },
      ],
    },
    choices: [
      { text: "L’attendre tranquillement", isSafe: true, result: "Oui. C’est son numéro habituel, et elle ne vous demande rien." },
      { text: "La rappeler pour vérifier", isSafe: false, result: "Ce n’était pas nécessaire ici : elle appelle de son numéro habituel, et elle ne demande rien. Mais vérifier ne fait jamais de mal." },
    ],
  },
  {
    id: "code",
    time: "17 h 45",
    isScam: true,
    context: "Il y a une minute, vous avez reçu un code WhatsApp par SMS, sans l’avoir demandé.",
    message: {
      kind: "sms",
      app: "whatsapp",
      sender: "Jean-Paul",
      lines: ["Salut ! Je me suis trompé de numéro, un code WhatsApp est arrivé chez toi. Tu me le donnes ?"],
    },
    choices: [
      { text: "Lui donner le code, il en a besoin", isSafe: false, result: "Ce code ouvre votre compte à vous. L’escroc écrirait ensuite à tous vos contacts." },
      { text: "Appeler Jean-Paul", isSafe: true, result: "Bien vu. Il n’a rien écrit : son compte est volé. Votre appel vous protège tous les deux." },
      { text: "Répondre « C’est vraiment toi ? »", isSafe: false, result: "L’escroc dira toujours oui. Seule sa voix peut vous répondre." },
    ],
  },
  {
    id: "neighbour",
    time: "18 h 10",
    isScam: false,
    context: "Votre voisine Monique est enregistrée dans vos contacts.",
    message: {
      kind: "call",
      caller: "Monique (voisine)",
      turns: [
        { speaker: "caller", text: "Bonsoir ! J’ai un colis pour vous, le livreur me l’a laissé." },
        { speaker: "you", text: "C’est gentil, je passe le prendre." },
        { speaker: "caller", text: "Quand vous voulez, je suis là." },
      ],
    },
    choices: [
      { text: "Passer chercher le colis", isSafe: true, result: "Oui. Vous connaissez Monique, et elle ne vous demande rien." },
      { text: "Raccrocher tout de suite", isSafe: false, result: "Ce n’était pas nécessaire : vous connaissez sa voix et elle ne demande rien. Mais raccrocher ne vous met jamais en danger." },
    ],
  },
  {
    id: "video",
    time: "18 h 40",
    isScam: true,
    message: {
      kind: "call",
      isVideo: true,
      caller: "06 39 98 44 02",
      turns: [
        { speaker: "caller", text: "Coucou, c’est Nadia, ta nièce ! Je suis coincée à la gare, sans ma carte." },
        { speaker: "caller", text: "Tu peux m’envoyer 300 € ? Je te rembourse demain." },
      ],
    },
    choices: [
      { text: "Envoyer 300 €, je vois bien son visage", isSafe: false, result: "Un visage et une voix peuvent être copiés par ordinateur. L’argent irait chez un escroc." },
      { text: "Lui demander si c’est vraiment elle", isSafe: false, result: "L’escroc dira oui. Une image ne se vérifie pas en lui posant la question." },
      { text: "Raccrocher, et appeler Nadia sur son numéro", isSafe: true, result: "Parfait. Nadia est chez elle. Quelqu’un a copié son visage à partir de ses vidéos en ligne." },
    ],
  },
  {
    id: "investment",
    time: "19 h 05",
    isScam: true,
    message: {
      kind: "sms",
      sender: "Groupe « Épargne gagnante »",
      lines: ["Bienvenue ! Hier, chaque membre a gagné 320 € avec le bitcoin.", "Commencez ce soir avec 250 €. Gain garanti."],
    },
    choices: [
      { text: "Essayer avec 250 €, pour voir", isSafe: false, result: "L’argent serait perdu. Et si vous « gagnez » au début, c’est pour vous faire placer plus." },
      { text: "Demander comment cela marche", isSafe: false, result: "Un « conseiller » très aimable va vous écrire tous les jours. C’est ainsi que l’arnaque commence." },
      { text: "Quitter le groupe et le bloquer", isSafe: true, result: "Très bien. Un gain garanti, cela n’existe pas." },
    ],
  },
];
