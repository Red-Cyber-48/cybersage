import type { Channel, Scam } from "./types";

export const channels: { id: Channel; title: string }[] = [
  { id: "phone", title: "Par téléphone" },
  { id: "sms", title: "Par SMS" },
  { id: "email", title: "Par e-mail" },
  { id: "internet", title: "Sur internet" },
];

export const scams: Scam[] = [
  {
    slug: "faux-conseiller-bancaire",
    title: "Le faux conseiller bancaire",
    channel: "phone",
    summary: "On vous appelle du « service anti-fraude » pour protéger votre argent. C’est l’escroc qui appelle.",
    story: [
      "Votre téléphone sonne. La personne dit appeler du « service anti-fraude » de votre banque. Elle est calme et polie. Elle connaît parfois votre nom ou votre adresse.",
      "Le vrai numéro de votre banque peut même s’afficher sur votre écran. Les escrocs savent truquer le numéro affiché.",
      "On vous parle d’un achat suspect, à annuler tout de suite. En réalité, on vous pousse à donner un code, à valider un paiement ou à faire un virement vers un « compte sécurisé ». On peut aussi envoyer un coursier chez vous pour prendre votre carte.",
    ],
    example: {
      kind: "call",
      caller: "« Votre banque »",
      turns: [
        { speaker: "caller", text: "Bonjour, service anti-fraude de votre banque. Un achat de 1 240 € vient d’être tenté avec votre carte." },
        { speaker: "you", text: "Mais je n’ai rien acheté !" },
        { speaker: "caller", text: "Rassurez-vous, je vais le bloquer avec vous. Vous allez recevoir un code par SMS. Lisez-le-moi." },
        { speaker: "you", text: "Je préfère rappeler ma banque." },
        { speaker: "caller", text: "Surtout ne raccrochez pas, sinon l’argent part dans deux minutes !" },
      ],
    },
    warningSigns: [
      "On vous appelle sans que vous ayez rien demandé, pour un achat « suspect ».",
      "On vous demande un code, un mot de passe ou une validation dans l’application.",
      "On vous parle d’un « compte sécurisé » où mettre votre argent à l’abri.",
      "On vous annonce qu’un coursier va venir chercher votre carte.",
      "On vous empêche de raccrocher ou de réfléchir.",
    ],
    neverDo: [
      "Donner un code reçu par SMS, un mot de passe ou un identifiant.",
      "Valider une opération dans l’application pendant l’appel.",
      "Faire un virement parce qu’on vous le demande au téléphone.",
      "Remettre votre carte à quelqu’un, même coupée en deux.",
    ],
    doInstead: [
      "Raccrochez. Ce n’est pas impoli, c’est prudent.",
      "Attendez quelques minutes, puis appelez votre banque avec le numéro écrit au dos de votre carte ou sur un relevé.",
      "Regardez vos comptes vous-même, en ouvrant l’application ou le site comme d’habitude.",
      "Parlez-en à un proche.",
    ],
    sources: ["bankNeverAsks", "fakeAdviser", "fraudReport"],
  },
  {
    slug: "appel-allo",
    title: "L’appel « Allô ? » suivi d’un silence",
    channel: "phone",
    summary: "Vous décrochez, vous dites « Allô ? », personne ne répond et ça raccroche.",
    story: [
      "Le téléphone sonne. Vous dites « Allô ? ». Il y a un silence, puis ça raccroche.",
      "Le plus souvent, ces appels servent à savoir si votre numéro est utilisé. Si quelqu’un décroche, d’autres appels peuvent suivre.",
      "On lit parfois que votre voix est enregistrée pour être imitée. C’est un risque signalé, pas une certitude.",
      "Une chose est sûre : dire « Allô » ne vide pas un compte en banque. Si cela vous est arrivé, ne vous inquiétez pas.",
    ],
    example: {
      kind: "call",
      caller: "Numéro inconnu : 01 99 00 42 17",
      turns: [
        { speaker: "you", text: "Allô ?" },
        { speaker: "caller", text: "(silence)" },
        { speaker: "you", text: "Allô ? Qui est à l’appareil ?" },
        { speaker: "caller", text: "(on raccroche)" },
      ],
    },
    warningSigns: [
      "Vous ne connaissez pas le numéro.",
      "Personne ne parle, ou un silence dure plusieurs secondes.",
      "L’appel se coupe tout seul, et recommence un autre jour.",
    ],
    neverDo: [
      "Rappeler le numéro pour savoir qui c’était. L’appel peut coûter cher.",
      "Donner votre nom ou votre adresse à quelqu’un qui ne s’est pas présenté.",
    ],
    doInstead: [
      "Laissez sonner les numéros inconnus. Une vraie personne laissera un message.",
      "Si vous décrochez, attendez que l’autre parle en premier.",
      "Si personne ne parle, raccrochez.",
      "Signalez le numéro : envoyez un SMS au 33700 avec les mots « spam vocal », suivis du numéro qui vous a appelé.",
    ],
    sources: ["reporting33700", "voiceCloning"],
  },
  {
    slug: "faux-proche",
    title: "Le faux proche en difficulté",
    channel: "phone",
    summary: "« Mamie, c’est moi, j’ai eu un accident. » On se fait passer pour un enfant ou un petit-enfant.",
    story: [
      "On vous appelle ou on vous écrit en se faisant passer pour quelqu’un de votre famille. « Mamie, c’est moi, j’ai eu un accident. » Ou bien : « Papa, j’ai changé de numéro. »",
      "La situation est grave, il faut de l’argent, et il faut faire vite. Parfois, une autre personne prend la suite : un faux policier, un faux avocat, un faux médecin.",
      "La voix peut ressembler à celle de votre proche. Aujourd’hui, un ordinateur peut imiter une voix à partir d’un court enregistrement.",
    ],
    example: {
      kind: "call",
      caller: "Numéro inconnu : 06 39 98 24 61",
      turns: [
        { speaker: "caller", text: "Mamie ? C’est moi... J’ai eu un accident de voiture." },
        { speaker: "you", text: "Lucas ? C’est toi ? Tu es blessé ?" },
        { speaker: "caller", text: "Oui, c’est Lucas. Il me faut 3 000 € tout de suite pour régler ça. Surtout, ne dis rien à papa." },
      ],
    },
    warningSigns: [
      "Votre proche appelle ou écrit depuis un numéro que vous ne connaissez pas.",
      "On vous demande de l’argent en urgence.",
      "On vous demande de garder le secret.",
      "On attend que vous donniez vous-même le prénom.",
    ],
    neverDo: [
      "Envoyer de l’argent sans avoir parlé à votre proche sur son numéro habituel.",
      "Donner un prénom pour aider la personne à se présenter.",
      "Remettre de l’argent ou des bijoux à quelqu’un qui vient chez vous.",
    ],
    doInstead: [
      "Raccrochez, même si vous avez peur pour lui.",
      "Rappelez votre proche sur son numéro habituel, celui que vous avez déjà.",
      "S’il ne répond pas, appelez un autre membre de la famille.",
      "Choisissez ensemble un mot de passe familial, connu seulement de vous. En cas de doute, demandez-le.",
    ],
    sources: ["voiceCloning", "fakeChild"],
  },
  {
    slug: "faux-sms",
    title: "Le faux SMS",
    channel: "sms",
    summary: "Colis bloqué, amende impayée, carte Vitale à renouveler : une petite somme, une urgence et un lien.",
    story: [
      "Vous recevez un SMS qui semble venir d’un service connu. Un colis est bloqué. Une amende n’est pas payée. Votre carte Vitale doit être renouvelée.",
      "On vous demande souvent une petite somme, un ou deux euros. Le but n’est pas ces deux euros : c’est le numéro de votre carte bancaire.",
      "Le lien ouvre un faux site, qui ressemble beaucoup au vrai. Quelques jours plus tard, un faux conseiller bancaire peut vous appeler avec les informations que vous avez données.",
    ],
    example: {
      kind: "sms",
      sender: "06 39 98 57 03",
      lines: [
        "Assurance santé : votre carte Vitale arrive à expiration.",
        "Commandez la nouvelle avant ce soir pour garder vos droits : ma-carte-a-renouveler…",
      ],
    },
    warningSigns: [
      "Le message contient un lien.",
      "Il faut agir vite : « avant ce soir », « sous 24 h », « dernier rappel ».",
      "On vous demande une petite somme ou votre numéro de carte.",
      "Vous n’attendiez rien : ni colis, ni amende, ni carte.",
    ],
    neverDo: [
      "Toucher le lien, même « juste pour voir ».",
      "Payer une amende depuis un lien reçu.",
      "Donner votre numéro de carte bancaire après un SMS.",
      "Répondre au message, même pour dire non.",
    ],
    doInstead: [
      "Allez vous-même sur le site officiel, en tapant son adresse. Pour une amende : amendes.gouv.fr.",
      "Pour un colis, regardez le numéro de suivi dans votre commande.",
      "Pour votre carte Vitale, regardez dans votre compte ameli. Cette carte n’a pas de date d’expiration.",
      "Transférez le SMS au 33700, sans rien ajouter. Puis effacez-le.",
    ],
    sources: ["fines", "healthInsurance", "reporting33700"],
  },
  {
    slug: "faux-mail",
    title: "Le faux e-mail, ou phishing",
    channel: "email",
    summary: "Le phishing est un faux message qui imite un organisme connu pour voler vos informations.",
    story: [
      "Le phishing (on dit aussi « hameçonnage ») est un faux message qui imite un organisme connu : une banque, un service public, un fournisseur d’énergie.",
      "Il contient une menace, comme un compte bientôt fermé, ou une bonne surprise, comme un remboursement. Puis un bouton vous invite à cliquer.",
      "Le bouton ouvre un faux site. Tout ce que vous y tapez part chez l’escroc : mot de passe, adresse, numéro de carte.",
    ],
    example: {
      kind: "email",
      senderName: "Service des remboursements",
      senderAddress: "dossier4471@remboursement-express…",
      subject: "Votre compte sera fermé dans 48 heures",
      lines: [
        "Cher client, chère cliente,",
        "Nous n’avons pas pu vérifier vos informations. Sans réponse de votre part, votre compte sera fermé et votre remboursement de 212 € sera annulé.",
      ],
      button: "Confirmer mes informations",
    },
    addressLesson: {
      intro: [
        "Dans un e-mail, le nom affiché peut être inventé. Touchez ce nom, ou cliquez dessus, pour voir la vraie adresse. Regardez surtout ce qui est écrit après le signe @.",
        "Pour un site, c’est la fin du nom qui compte : les mots placés juste avant la première barre « / ». Le début peut contenir n’importe quoi.",
      ],
      examples: [
        {
          before: "www.impots",
          key: ".gouv.fr",
          after: "/avis",
          isTrusted: true,
          comment: "Le nom se termine par .gouv.fr. Cette fin est réservée à l’État.",
        },
        {
          before: "impots.gouv.fr.",
          key: "mon-dossier…",
          after: "",
          isTrusted: false,
          comment: "Ici, .gouv.fr est au milieu. Le nom continue après : ce n’est pas un site de l’État.",
        },
        {
          before: "impots-gouv-fr",
          key: ".remboursement…",
          after: "",
          isTrusted: false,
          comment: "Des tirets remplacent les points. C’est une imitation.",
        },
      ],
      outro: "Une adresse d’expéditeur peut aussi être truquée. Même si elle semble bonne, ne cliquez pas : allez sur le site par vous-même.",
    },
    warningSigns: [
      "On vous menace, ou on vous promet de l’argent.",
      "L’adresse de l’expéditeur ne correspond pas à l’organisme.",
      "Un bouton ou une pièce jointe vous est proposé.",
      "On vous demande un mot de passe ou un numéro de carte.",
      "Le message commence par « Cher client », sans votre nom. Attention : certains faux messages connaissent votre nom.",
    ],
    neverDo: [
      "Cliquer sur le bouton ou ouvrir la pièce jointe.",
      "Donner un mot de passe ou un numéro de carte après un e-mail.",
      "Répondre au message ou appeler le numéro qu’il contient.",
    ],
    doInstead: [
      "Fermez le message.",
      "Ouvrez votre navigateur et tapez vous-même l’adresse du site, comme d’habitude.",
      "Si un vrai message vous attend, il sera dans votre espace client.",
      "Au moindre doute, appelez l’organisme avec un numéro que vous avez déjà.",
    ],
    sources: ["phishing", "fakeOfficialMessages"],
  },
  {
    slug: "faux-depannage",
    title: "Le faux dépannage informatique",
    channel: "internet",
    summary: "L’écran se bloque, une alarme sonne, un numéro s’affiche. Votre ordinateur va bien.",
    story: [
      "Vous êtes sur internet. D’un coup, l’écran se remplit de messages rouges. Une alarme sonne, plus rien ne répond, et un numéro de « support technique » s’affiche.",
      "Votre ordinateur n’est pas cassé. C’est une simple page internet, faite pour vous faire peur.",
      "Si vous appelez, un faux technicien vous demande d’installer un logiciel. Il peut alors voir votre écran et utiliser votre ordinateur à votre place. Puis il fait payer un dépannage inutile, ou se sert dans vos comptes.",
    ],
    example: {
      kind: "screen",
      title: "ALERTE ! Virus détecté",
      lines: [
        "Vos photos et vos comptes sont en danger. N’éteignez pas votre ordinateur.",
        "Appelez tout de suite le support technique : 01 99 00 36 80",
      ],
    },
    warningSigns: [
      "Un message fait peur et prend tout l’écran.",
      "Une alarme ou une voix vous presse d’agir.",
      "Un numéro de téléphone s’affiche.",
      "On vous interdit d’éteindre l’ordinateur.",
    ],
    neverDo: [
      "Appeler le numéro affiché.",
      "Installer un logiciel à la demande d’un inconnu.",
      "Laisser quelqu’un prendre le contrôle de votre ordinateur.",
      "Payer un dépannage que vous n’avez pas demandé.",
    ],
    doInstead: [
      "Coupez le son et respirez : rien n’est cassé.",
      "Éteignez l’ordinateur en appuyant longtemps sur le bouton de démarrage, puis rallumez-le.",
      "Si le navigateur propose de rouvrir les pages, refusez.",
      "Si quelque chose vous inquiète encore, demandez à un proche ou à un réparateur que vous connaissez.",
    ],
    sources: ["fakeSupport"],
  },
  {
    slug: "arnaque-sentimentale",
    title: "L’arnaque sentimentale",
    channel: "internet",
    summary: "Une belle rencontre en ligne, beaucoup d’affection très vite, puis une demande d’argent.",
    story: [
      "Faire une rencontre sur internet peut être une vraie joie, à tout âge. Des escrocs profitent de cette confiance.",
      "La personne est attentionnée et écrit tous les jours. Très vite, elle parle d’amour ou d’avenir. Mais elle ne peut jamais vous voir : elle travaille à l’étranger, sa caméra est en panne, son voyage est annulé.",
      "Puis un problème arrive : un accident, un billet d’avion, un héritage bloqué. Elle a besoin d’argent. Si vous aidez une fois, un autre problème suit.",
      "Vos sentiments sont sincères. C’est l’escroc qui ment, et c’est son métier. Il n’y a aucune honte à avoir.",
    ],
    example: {
      kind: "sms",
      sender: "Daniel (rencontré en ligne il y a trois semaines)",
      lines: [
        "Mon cœur, je pense à toi chaque minute. J’avais enfin mon billet pour venir te voir.",
        "Mais on m’a volé mon portefeuille à l’aéroport. Peux-tu m’envoyer 600 € ? Je te rembourse dès mon arrivée. N’en parle pas à ta fille, elle ne comprendrait pas.",
      ],
    },
    warningSigns: [
      "Beaucoup d’affection, très vite, sans vous être jamais vus.",
      "Pas d’appel vidéo, ou toujours une excuse.",
      "Une urgence, puis une demande d’argent.",
      "On vous conseille de ne pas en parler à vos proches.",
    ],
    neverDo: [
      "Envoyer de l’argent à une personne que vous n’avez jamais rencontrée.",
      "Envoyer des cartes cadeaux, ou recevoir de l’argent pour quelqu’un.",
      "Envoyer une copie de votre carte d’identité ou des photos intimes.",
    ],
    doInstead: [
      "Demandez un appel vidéo. Si c’est toujours impossible, c’est un signe fort.",
      "Racontez cette rencontre à une personne de confiance. Un regard extérieur aide.",
      "Si on vous demande de l’argent, arrêtez d’écrire et gardez les messages.",
      "Appelez Info Escroqueries au 0 805 805 817. L’appel est gratuit et on ne vous jugera pas.",
    ],
    sources: ["romanceScam"],
  },
];

export function getScam(slug: string): Scam | undefined {
  return scams.find((scam) => scam.slug === slug);
}
