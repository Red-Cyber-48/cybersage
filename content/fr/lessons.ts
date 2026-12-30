import type { LessonQuestion } from "../types.ts";

/** Three questions for each scam. The key is the address of the scam page. */
export const lessonQuestions: Record<string, LessonQuestion[]> = {
  "faux-conseiller-bancaire": [
    {
      question: "« Votre banque » vous appelle et demande le code reçu par SMS. Que faites-vous ?",
      choices: [
        { text: "Je raccroche, puis j'appelle le numéro au dos de ma carte", isCorrect: true },
        { text: "Je donne le code pour bloquer l'achat", isCorrect: false },
        { text: "Je donne seulement la moitié du code", isCorrect: false },
      ],
      explanation: "Ce code sert à valider un paiement, pas à l'annuler. Une banque ne le demande jamais.",
    },
    {
      question: "Le vrai numéro de votre banque s'affiche sur l'écran. Est-ce une preuve ?",
      choices: [
        { text: "Oui, le numéro affiché est toujours vrai", isCorrect: false },
        { text: "Non, le numéro affiché peut être truqué", isCorrect: true },
      ],
      explanation: "Les escrocs savent afficher le numéro d'une banque. Le seul moyen sûr, c'est de rappeler vous-même.",
    },
    {
      question: "On vous annonce un coursier qui vient chercher votre carte. Que faites-vous ?",
      choices: [
        { text: "Je coupe ma carte en deux et je la donne", isCorrect: false },
        { text: "Je la donne, mais sans le code", isCorrect: false },
        { text: "Je ne donne rien et j'appelle ma banque", isCorrect: true },
      ],
      explanation: "Même coupée, une carte peut encore servir. Une banque n'envoie personne la chercher.",
    },
  ],
  "appel-allo": [
    {
      question: "Vous dites « Allô ? », personne ne répond. Que faites-vous ?",
      choices: [
        { text: "Je raccroche", isCorrect: true },
        { text: "Je rappelle pour savoir qui c'était", isCorrect: false },
        { text: "Je donne mon nom pour lancer la conversation", isCorrect: false },
      ],
      explanation: "Rappeler peut coûter cher, et donner votre nom aide l'escroc. Raccrocher suffit.",
    },
    {
      question: "Vous avez dit « Allô » à un inconnu. Votre compte en banque est-il en danger ?",
      choices: [
        { text: "Oui, il faut bloquer ma carte", isCorrect: false },
        { text: "Non, dire « Allô » ne vide pas un compte", isCorrect: true },
      ],
      explanation: "Vous n'avez donné ni code, ni carte. Il n'y a rien à bloquer.",
    },
    {
      question: "Un numéro inconnu sonne. Quelle est l'habitude la plus tranquille ?",
      choices: [
        { text: "Laisser sonner et attendre un message", isCorrect: true },
        { text: "Décrocher vite, au cas où", isCorrect: false },
      ],
      explanation: "Une personne qui a vraiment besoin de vous laissera un message.",
    },
  ],
  "faux-proche": [
    {
      question: "« Maman, c'est moi, j'ai changé de numéro. » Quelle est la première chose à faire ?",
      choices: [
        { text: "Enregistrer le nouveau numéro", isCorrect: false },
        { text: "Appeler mon enfant sur son ancien numéro", isCorrect: true },
        { text: "Demander combien il lui faut", isCorrect: false },
      ],
      explanation: "S'il répond à son numéro habituel, le message était faux. Vous le savez en une minute.",
    },
    {
      question: "La voix ressemble à celle de votre fille. Est-ce bien elle ?",
      choices: [
        { text: "Oui, une voix ne trompe pas", isCorrect: false },
        { text: "Pas forcément, une voix peut être imitée par ordinateur", isCorrect: true },
      ],
      explanation: "C'est pour cela qu'un mot de passe familial est utile : l'escroc ne le connaît pas.",
    },
    {
      question: "« Surtout, n'en parle à personne. » Que comprenez-vous ?",
      choices: [
        { text: "C'est un secret de famille, je le garde", isCorrect: false },
        { text: "C'est un signe d'arnaque, j'en parle tout de suite", isCorrect: true },
      ],
      explanation: "Le secret sert à vous isoler. Parler à quelqu'un casse le piège.",
    },
  ],
  "faux-sms": [
    {
      question: "Un SMS demande 1,99 € pour débloquer un colis. Que veut vraiment l'escroc ?",
      choices: [
        { text: "Mes 1,99 €", isCorrect: false },
        { text: "Le numéro de ma carte bancaire", isCorrect: true },
        { text: "Mon adresse, pour livrer", isCorrect: false },
      ],
      explanation: "La petite somme sert à vous mettre en confiance. La carte servira ensuite à de gros achats.",
    },
    {
      question: "Vous recevez un SMS pour une amende. Comment vérifier ?",
      choices: [
        { text: "Je touche le lien pour voir le montant", isCorrect: false },
        { text: "Je réponds au SMS pour demander", isCorrect: false },
        { text: "Je tape moi-même amendes.gouv.fr", isCorrect: true },
      ],
      explanation: "En tapant l'adresse vous-même, vous êtes sûr d'arriver sur le vrai site.",
    },
    {
      question: "À quel numéro transférer un SMS louche ?",
      choices: [
        { text: "Au 33700", isCorrect: true },
        { text: "À l'expéditeur du SMS", isCorrect: false },
      ],
      explanation: "Le 33700 reçoit les signalements de SMS et d'appels indésirables.",
    },
  ],
  "faux-mail": [
    {
      question: "Laquelle de ces adresses est un site de l'État ?",
      choices: [
        { text: "impots.gouv.fr.mon-dossier…", isCorrect: false },
        { text: "www.impots.gouv.fr", isCorrect: true },
        { text: "impots-gouv-fr.remboursement…", isCorrect: false },
      ],
      explanation: "C'est la fin du nom qui compte. Elle doit être .gouv.fr, avec des points.",
    },
    {
      question: "Un e-mail annonce un remboursement et demande votre numéro de carte. Est-ce logique ?",
      choices: [
        { text: "Oui, il faut bien savoir où envoyer l'argent", isCorrect: false },
        { text: "Non, on n'a pas besoin de ma carte pour me rembourser", isCorrect: true },
      ],
      explanation: "Votre numéro de carte sert à payer. Celui qui le demande veut prendre, pas donner.",
    },
    {
      question: "Vous avez un doute sur un e-mail de votre fournisseur. Que faites-vous ?",
      choices: [
        { text: "Je clique, puis je regarde si le site a l'air vrai", isCorrect: false },
        { text: "Je ferme l'e-mail et je vais sur le site moi-même", isCorrect: true },
      ],
      explanation: "Un faux site peut être une copie parfaite. Seul le chemin que vous prenez vous-même est sûr.",
    },
  ],
  "faux-depannage": [
    {
      question: "L'écran devient rouge et une alarme sonne. Que faites-vous en premier ?",
      choices: [
        { text: "J'appelle le numéro affiché", isCorrect: false },
        { text: "J'éteins l'ordinateur avec le bouton", isCorrect: true },
        { text: "Je paie le dépannage", isCorrect: false },
      ],
      explanation: "C'est une simple page internet. Éteindre l'ordinateur la fait disparaître.",
    },
    {
      question: "Un « technicien » veut vous faire installer un logiciel. Pourquoi est-ce dangereux ?",
      choices: [
        { text: "Il pourrait utiliser mon ordinateur à ma place", isCorrect: true },
        { text: "Cela ralentit l'ordinateur", isCorrect: false },
      ],
      explanation: "Avec ce logiciel, il voit votre écran et peut ouvrir vos comptes.",
    },
    {
      question: "À qui demander de l'aide si votre ordinateur vous inquiète ?",
      choices: [
        { text: "Au numéro trouvé dans le message", isCorrect: false },
        { text: "À un proche ou à un réparateur que je connais", isCorrect: true },
      ],
      explanation: "Choisissez vous-même la personne qui vous aide. Ne laissez pas un message la choisir.",
    },
  ],
  "arnaque-sentimentale": [
    {
      question: "Une personne rencontrée en ligne ne peut jamais faire d'appel vidéo. Qu'en pensez-vous ?",
      choices: [
        { text: "Elle est timide, ce n'est rien", isCorrect: false },
        { text: "C'est un signe fort qu'elle ment", isCorrect: true },
      ],
      explanation: "Une excuse peut être vraie. Dix excuses de suite, c'est un signe.",
    },
    {
      question: "Elle vous demande 600 € pour un billet d'avion. Que faites-vous ?",
      choices: [
        { text: "Je n'envoie rien et j'en parle à quelqu'un", isCorrect: true },
        { text: "J'envoie la moitié", isCorrect: false },
        { text: "J'achète des cartes cadeaux à la place", isCorrect: false },
      ],
      explanation: "On n'envoie jamais d'argent à une personne qu'on n'a pas rencontrée.",
    },
    {
      question: "Vous avez déjà envoyé de l'argent. Qui a mal agi ?",
      choices: [
        { text: "Moi, j'aurais dû me méfier", isCorrect: false },
        { text: "L'escroc, c'est son métier de mentir", isCorrect: true },
      ],
      explanation: "Il n'y a aucune honte à avoir. En parler est la meilleure façon d'arrêter l'arnaque.",
    },
  ],
};
