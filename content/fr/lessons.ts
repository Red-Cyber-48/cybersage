import type { LessonQuestion } from "../types.ts";

/**
 * Six questions for each scam: three are drawn each time (see components/Lesson.tsx).
 * The key is the address of the scam page. New questions go at the end of a list:
 * the site remembers the ones already shown by their position.
 */
export const lessonQuestions: Record<string, LessonQuestion[]> = {
  "faux-conseiller-bancaire": [
    {
      question: "« Votre banque » vous appelle et demande le code reçu par SMS. Que faites-vous ?",
      choices: [
        { text: "Je raccroche, puis j’appelle le numéro au dos de ma carte", isCorrect: true },
        { text: "Je donne le code pour bloquer l’achat", isCorrect: false },
        { text: "Je donne seulement la moitié du code", isCorrect: false },
      ],
      explanation: "Ce code sert à valider un paiement, pas à l’annuler. Une banque ne le demande jamais.",
    },
    {
      question: "Le vrai numéro de votre banque s’affiche sur l’écran. Est-ce une preuve ?",
      choices: [
        { text: "Oui, le numéro affiché est toujours vrai", isCorrect: false },
        { text: "Non, le numéro affiché peut être truqué", isCorrect: true },
      ],
      explanation: "Les escrocs savent afficher le numéro d’une banque. Le seul moyen sûr, c’est de rappeler vous-même.",
    },
    {
      question: "On vous annonce un coursier qui vient chercher votre carte. Que faites-vous ?",
      choices: [
        { text: "Je coupe ma carte en deux et je la donne", isCorrect: false },
        { text: "Je la donne, mais sans le code", isCorrect: false },
        { text: "Je ne donne rien et j’appelle ma banque", isCorrect: true },
      ],
      explanation: "Même coupée, une carte peut encore servir. Une banque n’envoie personne la chercher.",
    },
    {
      question: "Que se passe-t-il si vous validez ?",
      message: {
        kind: "call",
        caller: "« {bank|Votre banque} »",
        turns: [
          { speaker: "caller", text: "Pour annuler la fraude, validez la notification qui vient d’arriver dans votre application." },
        ],
      },
      choices: [
        { text: "La fraude est annulée", isCorrect: false },
        { text: "Le paiement de l’escroc est accepté", isCorrect: true },
        { text: "Rien, c’est une simple vérification", isCorrect: false },
      ],
      explanation: "Valider, c’est dire oui à un paiement. Pour annuler une fraude, vous n’avez rien à valider.",
    },
    {
      question: "On vous demande de mettre votre argent sur un « compte sécurisé ». Qu’en pensez-vous ?",
      choices: [
        { text: "C’est plus prudent, j’accepte", isCorrect: false },
        { text: "Ce compte est celui de l’escroc", isCorrect: true },
      ],
      explanation: "Votre banque n’a pas besoin que vous déplaciez votre argent pour le protéger.",
    },
    {
      question: "La personne connaît votre nom, votre adresse et votre banque. Qu’est-ce que cela prouve ?",
      choices: [
        { text: "Rien, ces informations circulent", isCorrect: true },
        { text: "C’est bien ma banque", isCorrect: false },
      ],
      explanation: "Des fichiers de clients sont parfois volés. L’escroc s’en sert pour paraître sérieux.",
    },
  ],
  "appel-allo": [
    {
      question: "Vous dites « Allô ? », personne ne répond. Que faites-vous ?",
      choices: [
        { text: "Je raccroche", isCorrect: true },
        { text: "Je rappelle pour savoir qui c’était", isCorrect: false },
        { text: "Je donne mon nom pour lancer la conversation", isCorrect: false },
      ],
      explanation: "Rappeler peut coûter cher, et donner votre nom aide l’escroc. Raccrocher suffit.",
    },
    {
      question: "Vous avez dit « Allô » à un inconnu. Votre compte en banque est-il en danger ?",
      choices: [
        { text: "Oui, il faut bloquer ma carte", isCorrect: false },
        { text: "Non, dire « Allô » ne vide pas un compte", isCorrect: true },
      ],
      explanation: "Vous n’avez donné ni code, ni carte. Il n’y a rien à bloquer.",
    },
    {
      question: "Un numéro inconnu sonne. Quelle est l’habitude la plus tranquille ?",
      choices: [
        { text: "Laisser sonner et attendre un message", isCorrect: true },
        { text: "Décrocher vite, au cas où", isCorrect: false },
      ],
      explanation: "Une personne qui a vraiment besoin de vous laissera un message.",
    },
    {
      question: "Vous trouvez cet appel sur votre téléphone. Pourquoi ne pas rappeler ?",
      message: {
        kind: "call",
        caller: "Numéro inconnu : 01 99 00 63 08",
        turns: [
          { speaker: "caller", text: "(une seule sonnerie, puis plus rien)" },
        ],
      },
      choices: [
        { text: "La personne est sûrement occupée", isCorrect: false },
        { text: "Le numéro peut coûter cher", isCorrect: true },
      ],
      explanation: "L’escroc fait sonner une seule fois pour que vous rappeliez. Si c’est important, on vous laissera un message.",
    },
    {
      question: "Vous décrochez un numéro inconnu. Qui doit se présenter en premier ?",
      choices: [
        { text: "La personne qui appelle", isCorrect: true },
        { text: "Moi, en donnant mon nom", isCorrect: false },
      ],
      explanation: "C’est elle qui vous appelle. Attendez qu’elle dise qui elle est.",
    },
    {
      question: "Ces appels reviennent souvent. Comment les signaler ?",
      choices: [
        { text: "Je rappelle pour me plaindre", isCorrect: false },
        { text: "J’envoie « spam vocal » et le numéro au 33700", isCorrect: true },
        { text: "Je réponds à chaque fois pour les décourager", isCorrect: false },
      ],
      explanation: "Rappeler ou répondre montre que votre numéro est utilisé. Le 33700 sert justement à signaler ces appels.",
    },
  ],
  "faux-proche": [
    {
      question: "« Maman, c’est moi, j’ai changé de numéro. » Quelle est la première chose à faire ?",
      choices: [
        { text: "Enregistrer le nouveau numéro", isCorrect: false },
        { text: "Appeler mon enfant sur son ancien numéro", isCorrect: true },
        { text: "Demander combien il lui faut", isCorrect: false },
      ],
      explanation: "S’il répond à son numéro habituel, le message était faux. Vous le savez en une minute.",
    },
    {
      question: "La voix ressemble à celle de votre fille. Est-ce bien elle ?",
      choices: [
        { text: "Oui, une voix ne trompe pas", isCorrect: false },
        { text: "Pas forcément, une voix peut être imitée par ordinateur", isCorrect: true },
      ],
      explanation: "C’est pour cela qu’un mot de passe familial est utile : l’escroc ne le connaît pas.",
    },
    {
      question: "« Surtout, n’en parle à personne. » Que comprenez-vous ?",
      choices: [
        { text: "C’est un secret de famille, je le garde", isCorrect: false },
        { text: "C’est un signe d’arnaque, j’en parle tout de suite", isCorrect: true },
      ],
      explanation: "Le secret sert à vous isoler. Parler à quelqu’un casse le piège.",
    },
    {
      question: "Quel détail doit vous alerter le plus ?",
      message: {
        kind: "sms",
        sender: "06 39 98 52 76",
        lines: ["Papi, c’est ta petite-fille. Mon téléphone est cassé, écris-moi ici.", "Tu peux m’acheter deux cartes cadeaux et m’envoyer les codes ?"],
      },
      choices: [
        { text: "Le téléphone est cassé", isCorrect: false },
        { text: "Pas de prénom, et une demande de cartes cadeaux", isCorrect: true },
        { text: "C’est un SMS, pas un appel", isCorrect: false },
      ],
      explanation: "L’escroc ne connaît pas le prénom. Et une fois le code donné, une carte cadeau ne se récupère pas.",
    },
    {
      question: "À quoi sert un mot de passe familial ?",
      choices: [
        { text: "À vérifier que c’est bien un proche", isCorrect: true },
        { text: "À ouvrir l’ordinateur de la famille", isCorrect: false },
        { text: "À payer plus vite", isCorrect: false },
      ],
      explanation: "Choisissez un mot simple, et dites-le de vive voix. Si la personne au téléphone ne le connaît pas, raccrochez.",
    },
    {
      question: "Un « avocat » dit que votre fils a eu un accident. Il envoie quelqu’un prendre de l’argent chez vous. Que faites-vous ?",
      choices: [
        { text: "Je prépare l’argent, pour gagner du temps", isCorrect: false },
        { text: "Je demande un reçu", isCorrect: false },
        { text: "Je raccroche et j’appelle mon fils", isCorrect: true },
      ],
      explanation: "Après un accident, personne ne vient chercher de l’argent chez vous. Si quelqu’un se présente à la porte, n’ouvrez pas et appelez le 17.",
    },
  ],
  "faux-sms": [
    {
      question: "Un SMS demande 1,99 € pour débloquer un colis. Que veut vraiment l’escroc ?",
      choices: [
        { text: "Mes 1,99 €", isCorrect: false },
        { text: "Le numéro de ma carte bancaire", isCorrect: true },
        { text: "Mon adresse, pour livrer", isCorrect: false },
      ],
      explanation: "La petite somme sert à vous mettre en confiance. La carte servira ensuite à de gros achats.",
    },
    {
      question: "« Votre carte Vitale expire ce soir », dit un SMS. Est-ce possible ?",
      choices: [
        { text: "Oui, il faut la renouveler vite", isCorrect: false },
        { text: "Non, une carte Vitale n’a pas de date d’expiration", isCorrect: true },
      ],
      explanation: "C’est l’Assurance maladie qui le dit. En cas de doute, ouvrez vous-même votre compte ameli.",
    },
    {
      question: "À quel numéro transférer un SMS louche ?",
      choices: [
        { text: "Au 33700", isCorrect: true },
        { text: "À l’expéditeur du SMS", isCorrect: false },
      ],
      explanation: "Le 33700 reçoit les signalements de SMS et d’appels indésirables.",
    },
    {
      question: "Vous attendez vraiment un colis. Que faites-vous ?",
      message: {
        kind: "sms",
        sender: "06 39 98 18 62",
        lines: ["Votre paquet n’entre pas dans la boîte aux lettres. Choisissez un autre jour : mon-creneau-livraison…"],
      },
      choices: [
        { text: "Je touche le lien, puisque j’attends un colis", isCorrect: false },
        { text: "Je regarde le suivi dans ma commande", isCorrect: true },
        { text: "Je réponds avec mon adresse", isCorrect: false },
      ],
      explanation: "L’escroc écrit à des milliers de personnes. Certaines attendent forcément un colis. Seul le suivi de votre commande est fiable.",
    },
    {
      question: "Vous avez touché le lien, mais vous n’avez rien écrit. Que faites-vous ?",
      choices: [
        { text: "Je ferme la page et je ne remplis rien", isCorrect: true },
        { text: "Je remplis le formulaire pour en sortir", isCorrect: false },
      ],
      explanation: "Le plus souvent, le danger vient de ce que l’on écrit ou installe. Fermez la page, et n’acceptez aucun téléchargement.",
    },
    {
      question: "Un SMS arrive dans la même conversation que les vrais messages de votre opérateur. Est-il sûr ?",
      choices: [
        { text: "Oui, sinon il serait ailleurs", isCorrect: false },
        { text: "Non, le nom de l’expéditeur peut être imité", isCorrect: true },
      ],
      explanation: "Le téléphone range les messages selon le nom affiché. Un escroc peut copier ce nom.",
    },
  ],
  "vol-de-compte-whatsapp": [
    {
      question: "Une amie vous demande de voter pour un enfant. Il faut écrire un code. Que faites-vous ?",
      choices: [
        { text: "Je vote, c’est gentil", isCorrect: false },
        { text: "J’appelle mon amie", isCorrect: true },
        { text: "J’envoie le lien à d’autres amis", isCorrect: false },
      ],
      explanation: "Aucun concours n’a besoin d’un code WhatsApp. Son compte est sans doute volé : votre appel va l’aider.",
    },
    {
      question: "Quel détail montre que c’est un piège ?",
      message: {
        kind: "sms",
        app: "whatsapp",
        sender: "Monique",
        lines: ["Bonjour, comment vas-tu ?", "Je t’ai envoyé un code à six chiffres par erreur. Tu peux me le redonner ?"],
      },
      choices: [
        { text: "Elle demande un code", isCorrect: true },
        { text: "Elle dit bonjour", isCorrect: false },
        { text: "Elle écrit sur WhatsApp", isCorrect: false },
      ],
      explanation: "Ce code ouvre votre compte à vous. Il n’arrive jamais chez vous par erreur.",
    },
    {
      question: "Vous recevez un code WhatsApp que vous n’avez pas demandé. Que faites-vous ?",
      choices: [
        { text: "Je réponds au message", isCorrect: false },
        { text: "Je le garde pour moi, sans rien faire", isCorrect: true },
        { text: "Je le donne à la personne qui le réclame", isCorrect: false },
      ],
      explanation: "Quelqu’un essaie d’ouvrir votre compte. Sans ce code, il reste dehors.",
    },
    {
      question: "Comment savoir si quelqu’un d’autre lit vos messages ?",
      choices: [
        { text: "WhatsApp devient plus lent", isCorrect: false },
        { text: "Je regarde les « Appareils connectés » dans les réglages", isCorrect: true },
        { text: "C’est impossible à savoir", isCorrect: false },
      ],
      explanation: "La liste montre chaque appareil ouvert sur votre compte. Déconnectez ceux que vous ne connaissez pas.",
    },
    {
      question: "On vous a volé votre compte. Qui faut-il prévenir ?",
      choices: [
        { text: "Mes contacts, vite", isCorrect: true },
        { text: "Personne, c’est gênant", isCorrect: false },
      ],
      explanation: "L’escroc va leur demander de l’argent sous votre nom. Un appel ou un SMS suffit à les protéger.",
    },
    {
      question: "À quoi sert la vérification en deux étapes ?",
      choices: [
        { text: "À recevoir les messages deux fois", isCorrect: false },
        { text: "À payer plus vite", isCorrect: false },
        { text: "À ajouter un mot de passe, que vous seul connaissez", isCorrect: true },
      ],
      explanation: "Même avec le code reçu par SMS, l’escroc ne peut alors pas prendre votre compte sur son téléphone.",
    },
  ],
  "voix-et-videos-truquees": [
    {
      question: "Votre petit-fils vous appelle en vidéo, d’un numéro inconnu. Il veut 500 €. Que faites-vous ?",
      choices: [
        { text: "J’envoie l’argent, je vois bien que c’est lui", isCorrect: false },
        { text: "Je raccroche et je l’appelle sur son numéro habituel", isCorrect: true },
        { text: "Je lui demande de bouger la tête", isCorrect: false },
      ],
      explanation: "Un visage peut être copié, même quand il bouge. Son numéro habituel, lui, vous mène à la vraie personne.",
    },
    {
      question: "Quel détail doit vous alerter le plus ?",
      message: {
        kind: "screen",
        look: "page",
        address: "revenus-faciles…",
        title: "Une actrice connue raconte tout",
        lines: ["En vidéo : « J’ai placé 250 €. Aujourd’hui, je gagne 4 000 € par mois, sans risque. »"],
      },
      choices: [
        { text: "Un gros gain, sans risque", isCorrect: true },
        { text: "C’est une vidéo", isCorrect: false },
        { text: "Elle est connue", isCorrect: false },
      ],
      explanation: "Un gros gain sans risque n’existe pas. L’image et la voix de cette actrice peuvent être fausses.",
    },
    {
      question: "La vidéo est parfaite, sans aucun défaut. Est-elle vraie ?",
      choices: [
        { text: "Oui, un trucage se voit toujours", isCorrect: false },
        { text: "Pas forcément, il faut vérifier autrement", isCorrect: true },
      ],
      explanation: "Les trucages sont de plus en plus réussis. Cherchez qui a publié la vidéo, et ce que l’on vous demande.",
    },
    {
      question: "On menace de publier une fausse vidéo de vous si vous ne payez pas. Que faites-vous ?",
      choices: [
        { text: "Je paie une seule fois", isCorrect: false },
        { text: "J’explique que la vidéo est fausse", isCorrect: false },
        { text: "Je ne réponds pas, je garde les messages et j’en parle", isCorrect: true },
      ],
      explanation: "Payer ou répondre encourage l’escroc. Avec les messages, vous pouvez porter plainte.",
    },
    {
      question: "Quel est le meilleur mot de passe familial ?",
      choices: [
        { text: "Le prénom de la petite dernière", isCorrect: false },
        { text: "Un mot drôle, connu seulement de la famille", isCorrect: true },
        { text: "La date de naissance de papi", isCorrect: false },
      ],
      explanation: "Les prénoms et les dates se trouvent sur internet. Un mot inattendu, dit de vive voix, reste entre vous.",
    },
    {
      question: "Une fausse photo de vous est sur un réseau social. Par quoi commencez-vous ?",
      choices: [
        { text: "Je garde une preuve, puis je la signale au site", isCorrect: true },
        { text: "Je me fâche dans les commentaires", isCorrect: false },
        { text: "Je ferme mon compte, sans rien garder", isCorrect: false },
      ],
      explanation: "Prenez l’écran en photo et notez l’adresse de la page. Ensuite, le bouton « Signaler » demande son retrait.",
    },
  ],
  "fausse-amende": [
    {
      question: "Que faites-vous de ce SMS ?",
      message: {
        kind: "sms",
        sender: "06 39 98 29 83",
        lines: ["Dernier rappel : stationnement impayé. Réglez 17 € ici : payer-mon-stationnement…"],
      },
      choices: [
        { text: "Je paie vite, avant l’augmentation", isCorrect: false },
        { text: "Je tape moi-même l’adresse du site officiel", isCorrect: true },
        { text: "Je réponds que je n’ai pas de voiture", isCorrect: false },
      ],
      explanation: "Le lien d’un SMS ne prouve rien. En tapant l’adresse vous-même, vous arrivez sur le vrai site.",
    },
    {
      question: "Un SMS vous réclame une amende. Peut-il être vrai ?",
      choices: [
        { text: "Oui, si le montant est petit", isCorrect: false },
        { text: "Oui, si j’ai été flashé", isCorrect: false },
        { text: "Non, l’agence des amendes n’envoie jamais de SMS", isCorrect: true },
      ],
      explanation: "Cette agence de l’État s’appelle l’ANTAI. Elle l’écrit sur son site officiel.",
    },
    {
      question: "Laquelle de ces adresses sert à payer une vraie amende ?",
      choices: [
        { text: "amendes-gouv.paiement…", isCorrect: false },
        { text: "amendes.gouv.fr", isCorrect: true },
        { text: "amendes.gouv.fr.regler…", isCorrect: false },
      ],
      explanation: "C’est la fin du nom qui compte. Elle doit être .gouv.fr, avec des points et rien après.",
    },
    {
      question: "Ce courrier est arrivé dans votre boîte aux lettres. Est-ce une preuve ?",
      message: {
        kind: "letter",
        sender: "Service de recouvrement",
        title: "Amende à régler : 90 €",
        lines: ["Sans paiement sous 48 heures, la somme sera doublée.", "Photographiez ce code pour payer."],
        code: "mon-avis-a-payer…",
      },
      choices: [
        { text: "Oui, les escrocs n’envoient pas de papier", isCorrect: false },
        { text: "Non, un courrier peut aussi être faux", isCorrect: true },
      ],
      explanation: "De fausses amendes arrivent aussi par la poste. Ne photographiez pas le code : tapez vous-même amendes.gouv.fr.",
    },
    {
      question: "Qu’est-ce qu’un QR code ?",
      choices: [
        { text: "Un lien caché dans un dessin", isCorrect: true },
        { text: "La preuve qu’un document est officiel", isCorrect: false },
        { text: "Le numéro secret de l’amende", isCorrect: false },
      ],
      explanation: "N’importe qui peut en fabriquer un. Méfiez-vous-en comme d’un lien.",
    },
    {
      question: "Vous avez donné votre carte sur un faux site d’amendes. Que faites-vous en premier ?",
      choices: [
        { text: "J’attends le prochain relevé", isCorrect: false },
        { text: "J’écris au site pour être remboursé", isCorrect: false },
        { text: "Je bloque ma carte et j’appelle ma banque", isCorrect: true },
      ],
      explanation: "Plus vous agissez vite, moins l’escroc peut dépenser. Gardez aussi le message, comme preuve.",
    },
  ],
  "faux-mail": [
    {
      question: "Laquelle de ces adresses est un site de l’État ?",
      choices: [
        { text: "impots.gouv.fr.mon-dossier…", isCorrect: false },
        { text: "www.impots.gouv.fr", isCorrect: true },
        { text: "impots-gouv-fr.remboursement…", isCorrect: false },
      ],
      explanation: "C’est la fin du nom qui compte. Elle doit être .gouv.fr, avec des points.",
    },
    {
      question: "Un e-mail annonce un remboursement et demande votre numéro de carte. Est-ce logique ?",
      choices: [
        { text: "Oui, il faut bien savoir où envoyer l’argent", isCorrect: false },
        { text: "Non, on n’a pas besoin de ma carte pour me rembourser", isCorrect: true },
      ],
      explanation: "Votre numéro de carte sert à payer. Celui qui le demande veut prendre, pas donner.",
    },
    {
      question: "Vous avez un doute sur un e-mail de votre fournisseur. Que faites-vous ?",
      choices: [
        { text: "Je clique, puis je regarde si le site a l’air vrai", isCorrect: false },
        { text: "Je ferme l’e-mail et je vais sur le site moi-même", isCorrect: true },
      ],
      explanation: "Un faux site peut être une copie parfaite. Seul le chemin que vous prenez vous-même est sûr.",
    },
    {
      question: "Que faites-vous de cet e-mail ?",
      message: {
        kind: "email",
        senderName: "Votre fournisseur d’électricité",
        senderAddress: "facture@service-clients-energie…",
        subject: "Facture impayée",
        lines: ["Bonjour,", "Votre facture est jointe. Sans paiement aujourd’hui, le courant sera coupé."],
        button: "Ouvrir la facture",
      },
      choices: [
        { text: "J’ouvre la facture pour voir", isCorrect: false },
        { text: "Je réponds pour demander un délai", isCorrect: false },
        { text: "Je ne l’ouvre pas, et je vais dans mon espace client", isCorrect: true },
      ],
      explanation: "Une pièce jointe inattendue peut être dangereuse. Si une facture vous attend, vous la verrez dans votre espace client.",
    },
    {
      question: "Que regarder pour savoir qui écrit vraiment ?",
      choices: [
        { text: "Le logo", isCorrect: false },
        { text: "Les mots après le signe @", isCorrect: true },
        { text: "Le nom affiché", isCorrect: false },
      ],
      explanation: "Un logo se copie, et un nom s’invente. L’adresse en dit plus, même si elle peut aussi être truquée.",
    },
    {
      question: "Vous avez écrit votre mot de passe sur un faux site. Que faites-vous en premier ?",
      choices: [
        { text: "Je le change tout de suite, sur le vrai site", isCorrect: true },
        { text: "J’attends de voir s’il se passe quelque chose", isCorrect: false },
        { text: "J’efface l’e-mail", isCorrect: false },
      ],
      explanation: "Changez-le aussi partout où vous utilisez le même. Pour votre banque, appelez-la.",
    },
  ],
  "faux-depannage": [
    {
      question: "L’écran devient rouge et une alarme sonne. Que faites-vous en premier ?",
      choices: [
        { text: "J’appelle le numéro affiché", isCorrect: false },
        { text: "J’éteins l’ordinateur avec le bouton", isCorrect: true },
        { text: "Je paie le dépannage", isCorrect: false },
      ],
      explanation: "C’est une simple page internet. Éteindre l’ordinateur la fait disparaître.",
    },
    {
      question: "Un « technicien » veut vous faire installer un logiciel. Pourquoi est-ce dangereux ?",
      choices: [
        { text: "Il pourrait utiliser mon ordinateur à ma place", isCorrect: true },
        { text: "Cela ralentit l’ordinateur", isCorrect: false },
      ],
      explanation: "Avec ce logiciel, il voit votre écran et peut ouvrir vos comptes.",
    },
    {
      question: "À qui demander de l’aide si votre ordinateur vous inquiète ?",
      choices: [
        { text: "Au numéro trouvé dans le message", isCorrect: false },
        { text: "À un proche ou à un réparateur que je connais", isCorrect: true },
      ],
      explanation: "Choisissez vous-même la personne qui vous aide. Ne laissez pas un message la choisir.",
    },
    {
      question: "Le compte à rebours tourne. Que va-t-il se passer à zéro ?",
      message: {
        kind: "screen",
        look: "alarm",
        title: "Vos fichiers seront effacés dans 4 minutes 59",
        lines: ["Appelez l’assistance pour tout arrêter : 01 99 00 84 13"],
      },
      choices: [
        { text: "Mes fichiers seront effacés", isCorrect: false },
        { text: "Rien du tout", isCorrect: true },
      ],
      explanation: "Ce compte à rebours est un simple dessin sur la page. Il sert à vous faire peur.",
    },
    {
      question: "Vous avez laissé un inconnu utiliser votre ordinateur à distance. Que faites-vous ?",
      choices: [
        { text: "Je le laisse finir, par politesse", isCorrect: false },
        { text: "Je coupe internet et j’éteins l’ordinateur", isCorrect: true },
      ],
      explanation: "Ensuite, appelez votre banque et changez vos mots de passe depuis un autre appareil. Faites vérifier l’ordinateur par une personne de confiance.",
    },
    {
      question: "Un inconnu appelle : « Votre ordinateur a un virus. » Comment le sait-il ?",
      choices: [
        { text: "Il ne le sait pas, il ment", isCorrect: true },
        { text: "Il surveille les ordinateurs pour nous protéger", isCorrect: false },
      ],
      explanation: "Personne n’appelle les gens au hasard pour un virus. Raccrochez.",
    },
  ],
  "faux-site-de-vente": [
    {
      question: "Qu’est-ce qui doit vous alerter ?",
      message: {
        kind: "screen",
        look: "page",
        address: "vente-flash-electromenager…",
        title: "Machine à laver : 89 € au lieu de 599 €",
        lines: ["Plus que 2 articles. Fin de l’offre dans 04:12."],
      },
      choices: [
        { text: "Le prix trop bas et le compte à rebours", isCorrect: true },
        { text: "Rien, c’est une vente flash", isCorrect: false },
      ],
      explanation: "Un prix très bas attire, et le compte à rebours empêche de réfléchir. Ensemble, c’est un signe fort.",
    },
    {
      question: "Un petit cadenas s’affiche à côté de l’adresse du site. Que veut-il dire ?",
      choices: [
        { text: "Le vendeur est honnête", isCorrect: false },
        { text: "La liaison est protégée, rien de plus", isCorrect: true },
        { text: "Le site a été contrôlé par l’État", isCorrect: false },
      ],
      explanation: "Les faux sites ont aussi leur cadenas. Il ne dit rien sur le vendeur.",
    },
    {
      question: "Vous ne connaissez pas cette boutique. Comment la vérifier ?",
      choices: [
        { text: "Je lis les avis sur son site", isCorrect: false },
        { text: "Je commande un petit article pour voir", isCorrect: false },
        { text: "Je cherche son nom avec le mot « arnaque »", isCorrect: true },
      ],
      explanation: "Les avis du site peuvent être inventés. Et même un petit achat donne votre numéro de carte.",
    },
    {
      question: "Où trouver le nom et l’adresse du vendeur ?",
      choices: [
        { text: "Dans les mentions légales, souvent en bas du site", isCorrect: true },
        { text: "Dans les commentaires des clients", isCorrect: false },
      ],
      explanation: "Si vous ne trouvez ni société, ni adresse, ni téléphone, n’achetez pas.",
    },
    {
      question: "Le vendeur veut être payé par virement. Que faites-vous ?",
      choices: [
        { text: "J’accepte s’il baisse encore le prix", isCorrect: false },
        { text: "Je quitte le site sans payer", isCorrect: true },
      ],
      explanation: "Un virement est très difficile à récupérer. C’est pour cela que l’escroc le préfère.",
    },
    {
      question: "Vous avez payé, rien n’arrive, et le site ne répond plus. Que faites-vous ?",
      choices: [
        { text: "J’attends encore quelques mois", isCorrect: false },
        { text: "J’appelle ma banque et je porte plainte", isCorrect: true },
        { text: "Je commande une deuxième fois", isCorrect: false },
      ],
      explanation: "Gardez la commande, les e-mails et l’adresse du site. Pour un faux site de vente, la plainte peut se faire en ligne, avec THESEE.",
    },
  ],
  "faux-concours": [
    {
      question: "Un cuisinier célèbre vous écrit : vous avez gagné. Il reste 2 € de livraison. Que faites-vous ?",
      choices: [
        { text: "Je paie, 2 € ce n’est rien", isCorrect: false },
        { text: "Je ferme, et je vais voir son vrai compte", isCorrect: true },
        { text: "Je lui réponds pour le remercier", isCorrect: false },
      ],
      explanation: "La petite somme sert à obtenir votre carte. Un cadeau ne se paie jamais.",
    },
    {
      question: "Dans ses vidéos, Paul donne le nom de son compte : « jardin_de_paul… ». Lequel est le bon ?",
      choices: [
        { text: "« jardin_de_paul_gagnants… »", isCorrect: false },
        { text: "« jardin.de.paul… »", isCorrect: false },
        { text: "« jardin_de_paul… »", isCorrect: true },
      ],
      explanation: "Un mot ajouté ou un point à la place du trait : ce n’est plus le même compte.",
    },
    {
      question: "Quel détail montre que c’est un piège ?",
      message: {
        kind: "sms",
        app: "social",
        sender: "Supermarché, service cadeaux",
        lines: ["Vous gagnez 150 € de courses.", "Envoyez-nous le code que vous allez recevoir par SMS."],
      },
      choices: [
        { text: "On demande un code", isCorrect: true },
        { text: "Le cadeau vient d’un magasin", isCorrect: false },
        { text: "Le message est court", isCorrect: false },
      ],
      explanation: "Un code ouvre un compte ou valide un paiement. Il ne sert jamais à recevoir un cadeau.",
    },
    {
      question: "Sur quelles applications ce piège existe-t-il ?",
      choices: [
        { text: "Seulement sur Instagram", isCorrect: false },
        { text: "Sur toutes, même les messageries", isCorrect: true },
        { text: "Seulement sur celles des jeunes", isCorrect: false },
      ],
      explanation: "Le message change de place, pas de méthode. Vos bons réflexes marchent partout.",
    },
    {
      question: "Vous avez donné votre carte pour un faux concours. Que faut-il faire en premier ?",
      choices: [
        { text: "Attendre de voir si l’on me prend de l’argent", isCorrect: false },
        { text: "Écrire au faux compte pour me plaindre", isCorrect: false },
        { text: "Appeler ma banque pour bloquer la carte", isCorrect: true },
      ],
      explanation: "Plus vous appelez tôt, mieux c’est. Regardez ensuite vos relevés plusieurs mois : un abonnement peut s’y cacher.",
    },
    {
      question: "Une amie partage un concours : « 200 € offerts, envoyez à dix amis ». Que faites-vous ?",
      choices: [
        { text: "Je l’envoie, on ne sait jamais", isCorrect: false },
        { text: "Je préviens mon amie que c’est sans doute un faux", isCorrect: true },
      ],
      explanation: "Le partage sert à répandre le piège. Votre amie croyait faire plaisir : dites-le-lui gentiment.",
    },
  ],
  "arnaque-sentimentale": [
    {
      question: "Une personne rencontrée en ligne ne peut jamais faire d’appel vidéo. Qu’en pensez-vous ?",
      choices: [
        { text: "Elle est timide, ce n’est rien", isCorrect: false },
        { text: "C’est un signe fort qu’elle ment", isCorrect: true },
      ],
      explanation: "Une excuse peut être vraie. Dix excuses de suite, c’est un signe.",
    },
    {
      question: "Elle vous demande 600 € pour un billet d’avion. Que faites-vous ?",
      choices: [
        { text: "Je n’envoie rien et j’en parle à quelqu’un", isCorrect: true },
        { text: "J’envoie la moitié", isCorrect: false },
        { text: "J’achète des cartes cadeaux à la place", isCorrect: false },
      ],
      explanation: "On n’envoie jamais d’argent à une personne qu’on n’a pas rencontrée.",
    },
    {
      question: "Vous avez déjà envoyé de l’argent. Qui a mal agi ?",
      choices: [
        { text: "Moi, j’aurais dû me méfier", isCorrect: false },
        { text: "L’escroc, c’est son métier de mentir", isCorrect: true },
      ],
      explanation: "Il n’y a aucune honte à avoir. En parler est la meilleure façon d’arrêter l’arnaque.",
    },
    {
      question: "Pourquoi ne pas envoyer cette photo ?",
      message: {
        kind: "sms",
        sender: "Elena (rencontrée en ligne il y a dix jours)",
        lines: ["Tu es l’amour de ma vie, je veux venir te voir.", "Envoie-moi une photo de ta carte d’identité, pour préparer mon voyage."],
      },
      choices: [
        { text: "Parce que je n’aime pas cette photo", isCorrect: false },
        { text: "Parce qu’elle peut servir à voler mon identité", isCorrect: true },
      ],
      explanation: "Avec votre carte d’identité, un escroc peut se faire passer pour vous, par exemple pour ouvrir un compte.",
    },
    {
      question: "On vous demande de recevoir de l’argent sur votre compte, puis de l’envoyer à quelqu’un. Que faites-vous ?",
      choices: [
        { text: "J’accepte, ce n’est pas mon argent", isCorrect: false },
        { text: "Je refuse", isCorrect: true },
      ],
      explanation: "Cet argent peut venir d’autres victimes. Le faire passer par votre compte peut vous attirer de graves ennuis.",
    },
    {
      question: "Un appel vidéo a enfin eu lieu. Pouvez-vous envoyer de l’argent ?",
      choices: [
        { text: "Oui, je sais maintenant qui c’est", isCorrect: false },
        { text: "Non, la règle reste la même", isCorrect: true },
      ],
      explanation: "Une vidéo peut être truquée. Tant que vous ne vous êtes pas rencontrés en vrai, n’envoyez rien.",
    },
  ],
  "faux-placement": [
    {
      question: "Une célébrité recommande ce placement. Qu’en pensez-vous ?",
      message: {
        kind: "screen",
        look: "page",
        address: "gagner-avec-les-cryptos…",
        title: "« Ce placement a changé ma vie »",
        lines: ["Un animateur célèbre révèle son secret : 250 € au départ, puis 4 000 € par mois, garantis."],
      },
      choices: [
        { text: "Si elle le dit, c’est sérieux", isCorrect: false },
        { text: "Son image a sûrement été volée", isCorrect: true },
      ],
      explanation: "Les escrocs fabriquent de faux articles et de fausses vidéos avec des personnes connues.",
    },
    {
      question: "« Un gain élevé, garanti et sans risque. » Est-ce possible ?",
      choices: [
        { text: "Oui, avec un bon conseiller", isCorrect: false },
        { text: "Non, cela n’existe pas", isCorrect: true },
      ],
      explanation: "Plus un placement peut rapporter, plus il est risqué. Celui qui dit le contraire ment.",
    },
    {
      question: "On vous laisse retirer 50 € de vos gains. Qu’est-ce que cela prouve ?",
      choices: [
        { text: "Rien, on veut que je place plus", isCorrect: true },
        { text: "Que le placement est sérieux", isCorrect: false },
      ],
      explanation: "C’est un piège bien connu : on rend une petite somme pour en obtenir une grosse.",
    },
    {
      question: "Que faites-vous ?",
      message: {
        kind: "sms",
        sender: "Service clients (placement)",
        lines: ["Votre retrait de 9 400 € est prêt.", "Réglez d’abord la taxe de 940 € pour le débloquer."],
      },
      choices: [
        { text: "Je paie la taxe, puisque je récupère bien plus", isCorrect: false },
        { text: "Je propose de payer la moitié", isCorrect: false },
        { text: "Je ne paie rien et je porte plainte", isCorrect: true },
      ],
      explanation: "On ne paie pas pour reprendre son propre argent. Après cette taxe, il y en aurait une autre.",
    },
    {
      question: "Vous avez perdu de l’argent. Un « avocat » promet de le récupérer si vous payez 500 €. Que faites-vous ?",
      choices: [
        { text: "Je paie, c’est ma dernière chance", isCorrect: false },
        { text: "Je raccroche, c’est une deuxième arnaque", isCorrect: true },
      ],
      explanation: "Ni votre banque, ni l’AMF ne vous appellera d’elle-même pour récupérer l’argent perdu.",
    },
    {
      question: "La société n’est pas sur la liste noire de l’AMF. Peut-on lui faire confiance ?",
      choices: [
        { text: "Oui, elle a été vérifiée", isCorrect: false },
        { text: "Non, la liste noire n’est jamais complète", isCorrect: true },
      ],
      explanation: "De nouvelles arnaques apparaissent sans cesse. Regardez plutôt la liste des sociétés autorisées, sur le site de l’AMF.",
    },
  ],
  "arnaque-cpf": [
    {
      question: "Est-ce que cela peut être vrai ?",
      message: {
        kind: "call",
        caller: "Numéro inconnu : 06 39 98 90 47",
        turns: [
          { speaker: "caller", text: "Vos droits à la formation seront effacés vendredi. Il faut vous inscrire aujourd’hui." },
        ],
      },
      choices: [
        { text: "Oui, il faut se dépêcher", isCorrect: false },
        { text: "Non, mes droits restent toute ma vie professionnelle", isCorrect: true },
      ],
      explanation: "Vos droits ne s’effacent pas à une date donnée. L’urgence est inventée.",
    },
    {
      question: "À quoi peut servir l’argent du CPF ?",
      choices: [
        { text: "À ce que je veux, il est à moi", isCorrect: false },
        { text: "Seulement à des formations", isCorrect: true },
        { text: "À faire un cadeau à un proche", isCorrect: false },
      ],
      explanation: "On ne peut ni le retirer, ni le donner. Celui qui vous le propose ment.",
    },
    {
      question: "On vous demande votre numéro de sécurité sociale au téléphone. Que faites-vous ?",
      choices: [
        { text: "Je le donne, ce n’est pas un mot de passe", isCorrect: false },
        { text: "Je refuse et je raccroche", isCorrect: true },
      ],
      explanation: "Ce numéro sert à créer un compte formation. Avec lui, l’escroc peut agir à votre place.",
    },
    {
      question: "Une société inconnue vous appelle pour votre CPF. En a-t-elle le droit ?",
      choices: [
        { text: "Non, ce démarchage est interdit", isCorrect: true },
        { text: "Oui, si elle est polie", isCorrect: false },
      ],
      explanation: "La loi l’interdit depuis décembre 2022, sauf pour une formation que vous suivez déjà avec elle.",
    },
    {
      question: "Comment voir vos vrais droits ?",
      message: {
        kind: "sms",
        sender: "06 39 98 61 15",
        lines: ["Compte formation : 2 340 € disponibles. Choisissez votre cadeau avant dimanche : mes-droits-formation…"],
      },
      choices: [
        { text: "Je touche le lien", isCorrect: false },
        { text: "Je réponds OUI", isCorrect: false },
        { text: "Je tape moi-même moncompteformation.gouv.fr", isCorrect: true },
      ],
      explanation: "C’est le seul site officiel. L’adresse finit bien par .gouv.fr.",
    },
    {
      question: "Dans votre compte, une formation apparaît sans votre accord. Que faites-vous ?",
      choices: [
        { text: "J’attends la fin de la formation", isCorrect: false },
        { text: "Je préviens Mon Compte Formation et je change mon mot de passe", isCorrect: true },
      ],
      explanation: "Plus vous réagissez vite, plus il est facile de l’annuler.",
    },
  ],
};
