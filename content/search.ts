import type { Translated } from "../lib/i18n.ts";

/**
 * What people type in a search engine, or ask an assistant, about each scam.
 *
 * - "title" and "description" are shown in the search results. They say what the page answers.
 * - "questions" are shown at the bottom of the sheet. The first sentence of an answer must be
 *   enough on its own, because it may be quoted without the rest.
 *
 * Every fact is already in the lesson of the same scam (content/full-lessons), with its source.
 */
export type SearchText = {
  title: string;
  description: string;
  questions: { question: string; answer: string }[];
};

export const searchTexts: Record<string, Translated<SearchText>> = {
  "faux-conseiller-bancaire": {
    fr: {
      title: "Faux conseiller bancaire : reconnaître l’arnaque",
      description:
        "Votre banque vous appelle pour bloquer une fraude ? Les signes d’un faux conseiller, les mots à dire pour raccrocher, et quoi faire si vous avez donné un code.",
      questions: [
        {
          question: "Comment savoir si c’est vraiment ma banque qui appelle ?",
          answer:
            "Raccrochez, puis rappelez votre banque avec le numéro écrit au dos de votre carte. Le numéro affiché sur votre écran ne prouve rien, car il peut être copié.",
        },
        {
          question: "Ma banque peut-elle me demander un code par téléphone ?",
          answer:
            "Non, jamais. Une banque ne demande ni code reçu par SMS, ni mot de passe, ni de valider une opération pour l’annuler. Elle n’envoie personne chercher votre carte.",
        },
        {
          question: "J’ai donné un code à un faux conseiller : serai-je remboursé ?",
          answer:
            "En France, votre banque doit en principe rembourser un paiement que vous n’avez pas accepté. Si elle parle de négligence grave, c’est à elle de la démontrer. Prévenez-la tout de suite, et au plus tard dans les 13 mois. Pour un paiement fait hors de l’Union européenne, le délai n’est que de 70 jours.",
        },
      ],
    },
    en: {
      title: "Fake bank adviser: how to spot the scam",
      description:
        "Your bank calls to stop a fraud? The signs of a fake adviser, what to say to hang up, and what to do if you gave a code.",
      questions: [
        {
          question: "How do I know if it is really my bank calling?",
          answer:
            "Hang up, then call your bank with the number written on the back of your card. The number shown on your screen proves nothing, because it can be copied.",
        },
        {
          question: "Can my bank ask me for a code over the phone?",
          answer:
            "No, never. A bank does not ask for a code received by text, for a password, or to approve a payment in order to cancel it. It sends nobody to collect your card.",
        },
        {
          question: "I gave a code to a fake adviser: will I get my money back?",
          answer:
            "In France, your bank must in principle refund a payment that you did not accept. If it talks about serious negligence, it has to prove it. Tell your bank at once, and within 13 months at the latest. For a payment made outside the European Union, you only have 70 days.",
        },
      ],
    },
  },
  "appel-allo": {
    fr: {
      title: "Appel silencieux : pourquoi on raccroche après « Allô »",
      description:
        "On vous appelle, vous dites « Allô ? » et ça raccroche. Pourquoi ces appels existent, faut-il rappeler, et comment les bloquer et les signaler.",
      questions: [
        {
          question: "Pourquoi m’appelle-t-on sans parler ?",
          answer:
            "Le plus souvent, une machine cherche les numéros où quelqu’un décroche. Elle appelle beaucoup de personnes à la fois, puis d’autres appels peuvent suivre.",
        },
        {
          question: "Est-ce dangereux d’avoir dit « Allô » ?",
          answer:
            "Non. Dire « Allô », ou même votre nom, ne permet pas de prendre votre argent. Vous n’avez rien à bloquer et personne à prévenir.",
        },
        {
          question: "Faut-il rappeler un numéro inconnu ?",
          answer:
            "Non, car l’appel peut coûter cher. Laissez sonner : si c’est important, la personne laissera un message. Vous pouvez signaler le numéro au 33700, puis le bloquer.",
        },
      ],
    },
    en: {
      title: "Silent calls: why they hang up after “Hello?”",
      description:
        "Someone calls, you say “Hello?” and the line goes dead. Why these calls exist, whether to call back, and how to block and report them.",
      questions: [
        {
          question: "Why does someone call me and say nothing?",
          answer:
            "Most of the time, a machine is looking for numbers where someone picks up. It calls many people at once, and other calls may follow.",
        },
        {
          question: "Is it dangerous to have said “Hello”?",
          answer:
            "No. Saying “Hello”, or even your name, does not let anyone take your money. You have nothing to block and nobody to warn.",
        },
        {
          question: "Should I call an unknown number back?",
          answer:
            "No, because the call may be expensive. Let it ring: if it matters, the person will leave a message. In France, you can report the number to 33700, then block it.",
        },
      ],
    },
  },
  "faux-proche": {
    fr: {
      title: "« Coucou maman, j’ai changé de numéro » : l’arnaque",
      description:
        "Un enfant ou un petit-enfant réclame de l’argent en urgence ? Comment vérifier que c’est bien votre proche, même si vous reconnaissez sa voix.",
      questions: [
        {
          question: "« Coucou maman, j’ai changé de numéro » : est-ce une arnaque ?",
          answer:
            "Méfiez-vous : c’est le début d’une arnaque connue. On vous demandera ensuite de l’argent. Ne répondez pas. Appelez votre enfant à son numéro habituel, celui que vous avez depuis longtemps.",
        },
        {
          question: "Peut-on imiter la voix d’un proche au téléphone ?",
          answer:
            "Oui. Un ordinateur peut imiter une voix à partir d’un court enregistrement trouvé sur internet. Raccrochez et rappelez votre proche vous-même.",
        },
        {
          question: "Qu’est-ce qu’un mot de passe familial ?",
          answer:
            "C’est un mot choisi en famille, que personne d’autre ne connaît. Si quelqu’un appelle au secours, demandez-lui ce mot. Choisissez-le de vive voix, et ne l’écrivez pas dans un message.",
        },
      ],
    },
    en: {
      title: "“Hi Mum, I have a new number”: the scam",
      description:
        "A child or a grandchild urgently asks for money? How to check that it really is them, even if you recognise the voice.",
      questions: [
        {
          question: "“Hi Mum, I have a new number”: is it a scam?",
          answer:
            "Be careful: this is how a well-known scam starts. They will then ask for money. Do not reply. Call your child on their usual number, the one you have had for a long time.",
        },
        {
          question: "Can someone imitate the voice of a relative on the phone?",
          answer:
            "Yes. A computer can imitate a voice from a short recording found on the internet. Hang up and call your relative yourself.",
        },
        {
          question: "What is a family password?",
          answer:
            "It is a word chosen by the family, that nobody else knows. If someone calls for help, ask them for this word. Choose it face to face, and do not write it in a message.",
        },
      ],
    },
  },
  "faux-sms": {
    fr: {
      title: "Faux SMS : colis, carte Vitale, banque",
      description:
        "Colis bloqué, carte Vitale à renouveler, compte suspendu : comment reconnaître un faux SMS, le signaler au 33700, et quoi faire si vous avez cliqué.",
      questions: [
        {
          question: "Comment reconnaître un faux SMS ?",
          answer:
            "Un faux SMS réunit souvent une urgence, une petite somme et un lien. Le nom de l’expéditeur ne prouve rien, car il peut être copié. Vérifiez dans votre application, sans toucher le lien.",
        },
        {
          question: "J’ai cliqué sur le lien d’un faux SMS : que faire ?",
          answer:
            "Si vous n’avez rien écrit, fermez la page et n’installez rien. Si vous avez donné votre carte, appelez votre banque tout de suite pour la bloquer. Si vous avez donné un mot de passe, changez-le sur le vrai site.",
        },
        {
          question: "La carte Vitale a-t-elle une date d’expiration ?",
          answer:
            "Non, une carte Vitale n’a pas de date d’expiration. Un SMS qui demande de la renouveler est donc une arnaque.",
        },
        {
          question: "Comment signaler un SMS frauduleux ?",
          answer:
            "En France, transférez le SMS au 33700, sans rien ajouter. C’est gratuit. Ensuite, effacez-le.",
        },
      ],
    },
    en: {
      title: "Fake texts: parcel, health card, bank",
      description:
        "Blocked parcel, health card to renew, suspended account: how to spot a fake text, report it to 33700 in France, and what to do if you tapped the link.",
      questions: [
        {
          question: "How do I spot a fake text message?",
          answer:
            "A fake text often combines a rush, a small sum and a link. The name of the sender proves nothing, because it can be copied. Check in your app, without tapping the link.",
        },
        {
          question: "I tapped the link in a fake text: what should I do?",
          answer:
            "If you wrote nothing, close the page and install nothing. If you gave your card, call your bank at once to block it. If you gave a password, change it on the real website.",
        },
        {
          question: "Does the French health card, the carte Vitale, expire?",
          answer:
            "No, a carte Vitale has no expiry date. A text that asks you to renew it is therefore a scam.",
        },
        {
          question: "How do I report a scam text in France?",
          answer: "Forward the text to 33700, without adding anything. It is free. Then delete it.",
        },
      ],
    },
  },
  "vol-de-compte-whatsapp": {
    fr: {
      title: "Vol de compte WhatsApp : faux vote et code",
      description:
        "Un ami vous demande de voter ou de lui redonner un code sur WhatsApp ? Comment reconnaître le piège, protéger votre compte et le récupérer.",
      questions: [
        {
          question: "Un ami me demande un code reçu sur WhatsApp : que faire ?",
          answer:
            "Ne le donnez pas. Ce code ouvre votre propre compte sur un autre téléphone. Appelez votre ami de vive voix : son compte a sans doute été volé.",
        },
        {
          question: "Comment savoir si mon compte WhatsApp est piraté ?",
          answer:
            "Ouvrez les réglages de WhatsApp, puis « Appareils connectés ». Si vous voyez un appareil que vous ne connaissez pas, déconnectez-le et prévenez vos contacts.",
        },
        {
          question: "Comment récupérer un compte WhatsApp volé ?",
          answer:
            "Ouvrez WhatsApp sur votre téléphone, écrivez votre numéro, puis le code reçu par SMS : les autres appareils sont déconnectés. Si l’on demande aussi un mot de passe ou un code que vous ne connaissez pas, attendez sept jours et recommencez.",
        },
      ],
    },
    en: {
      title: "Stolen WhatsApp account: fake vote and code",
      description:
        "A friend asks you to vote or to give back a code on WhatsApp? How to spot the trap, protect your account and get it back.",
      questions: [
        {
          question: "A friend asks me for a code I received on WhatsApp: what should I do?",
          answer:
            "Do not give it. This code opens your own account on another phone. Call your friend and speak to them: their account was probably stolen.",
        },
        {
          question: "How do I know if my WhatsApp account is hacked?",
          answer:
            "Open the WhatsApp settings, then “Linked devices”. If you see a device you do not know, log it out and warn your contacts.",
        },
        {
          question: "How do I get a stolen WhatsApp account back?",
          answer:
            "Open WhatsApp on your phone, type your number, then the code received by text: the other devices are logged out. If you are also asked for a password or a code that you do not know, wait seven days and try again.",
        },
      ],
    },
  },
  "voix-et-videos-truquees": {
    fr: {
      title: "Deepfake : fausse voix, fausse vidéo, arnaque à l’IA",
      description:
        "Voix copiée, faux appel vidéo d’un proche, célébrité truquée, chantage à la fausse photo : comment vérifier, réagir et faire retirer une image.",
      questions: [
        {
          question: "Comment reconnaître un deepfake ?",
          answer:
            "Des yeux étranges, une bouche mal synchronisée ou une image floue peuvent alerter. Mais un bon trucage n’a pas de défaut visible. Le plus sûr est de vérifier autrement : appelez la personne sur son numéro habituel.",
        },
        {
          question: "On me menace de publier une fausse photo ou une fausse vidéo de moi : que faire ?",
          answer:
            "Ne payez pas et ne répondez plus. Gardez les messages et des photos de l’écran, parlez-en à une personne de confiance, puis portez plainte à la police ou à la gendarmerie. Vous n’avez rien à vous reprocher.",
        },
        {
          question: "Comment faire retirer une fausse image de moi sur internet ?",
          answer:
            "Prenez l’écran en photo et notez l’adresse de la page. Utilisez le bouton « Signaler » du site, puis signalez le contenu sur internet-signalement.gouv.fr. Sans réponse du site après un mois, adressez une plainte à la CNIL.",
        },
      ],
    },
    en: {
      title: "Deepfake: faked voice, faked video, AI scam",
      description:
        "Copied voice, fake video call from a relative, faked celebrity, blackmail with a fake photo: how to check, react and have a picture removed.",
      questions: [
        {
          question: "How can I recognise a deepfake?",
          answer:
            "Strange eyes, a mouth out of step or a blurred picture can be signs. But a good fake has no visible flaw. The safest way is to check differently: call the person on their usual number.",
        },
        {
          question: "Someone threatens to post a fake photo or video of me: what should I do?",
          answer:
            "Do not pay, and stop replying. Keep the messages and photos of the screen, talk to someone you trust, then report it to the police. You have done nothing wrong.",
        },
        {
          question: "How do I have a fake picture of me removed from the internet?",
          answer:
            "Take a photo of the screen and note the address of the page. Use the “Report” button of the website, then, in France, report it on internet-signalement.gouv.fr. If the website has not replied after a month, send a complaint to the CNIL.",
        },
      ],
    },
  },
  "fausse-amende": {
    fr: {
      title: "SMS d’amende impayée : vrai ou faux ?",
      description:
        "Un SMS, un e-mail ou un courrier réclame une amende ? Comment vérifier sur le site officiel, et quoi faire si vous avez payé ou donné votre carte.",
      questions: [
        {
          question: "L’ANTAI envoie-t-elle des SMS pour une amende ?",
          answer:
            "Non. L’ANTAI, l’agence qui gère les amendes en France, n’envoie jamais de SMS. Un SMS qui réclame une amende est une arnaque.",
        },
        {
          question: "Quel est le vrai site pour payer une amende ?",
          answer:
            "Le site officiel est amendes.gouv.fr. Pour un stationnement, c’est stationnement.gouv.fr. Tapez l’adresse vous-même, sans passer par un lien ni par un QR code.",
        },
        {
          question: "J’ai payé une fausse amende : que faire ?",
          answer:
            "Appelez votre banque tout de suite pour bloquer la carte et contester le paiement. Gardez le message et l’adresse du site : ce sont des preuves. Méfiez-vous ensuite des appels de « votre banque ».",
        },
      ],
    },
    en: {
      title: "Unpaid fine text in France: real or fake?",
      description:
        "A text, an e-mail or a letter asks you to pay a French fine? How to check on the official website, and what to do if you paid or gave your card.",
      questions: [
        {
          question: "Does the French fines agency send text messages?",
          answer:
            "No. ANTAI, the agency that handles fines in France, never sends texts. A text that asks you to pay a fine is a scam.",
        },
        {
          question: "What is the real website to pay a fine in France?",
          answer:
            "The official website is amendes.gouv.fr. For parking, it is stationnement.gouv.fr. Type the address yourself, without using a link or a QR code.",
        },
        {
          question: "I paid a fake fine: what should I do?",
          answer:
            "Call your bank at once to block the card and dispute the payment. Keep the message and the address of the website: they are evidence. Then beware of calls from “your bank”.",
        },
      ],
    },
  },
  "faux-mail": {
    fr: {
      title: "Phishing : reconnaître un faux e-mail",
      description:
        "Qu’est-ce que le phishing, ou hameçonnage ? Comment lire l’adresse de l’expéditeur, vérifier sans cliquer, et réagir si vous avez donné un mot de passe.",
      questions: [
        {
          question: "Qu’est-ce que le phishing ?",
          answer:
            "Le phishing, ou hameçonnage, est un faux message qui imite un organisme connu pour voler vos informations. Il veut vous faire cliquer, puis écrire un mot de passe ou un numéro de carte.",
        },
        {
          question: "Comment vérifier un e-mail sans cliquer ?",
          answer:
            "Ouvrez vous-même le site ou l’application de l’organisme, comme d’habitude. Si le message est vrai, il y sera aussi. Regardez aussi l’adresse de l’expéditeur, après le signe @.",
        },
        {
          question: "J’ai donné mon mot de passe dans un faux e-mail : que faire ?",
          answer:
            "Changez-le tout de suite sur le vrai site, et partout où vous utilisez le même. Commencez par votre messagerie, car elle ouvre vos autres comptes.",
        },
      ],
    },
    en: {
      title: "Phishing: how to spot a fake e-mail",
      description:
        "What is phishing? How to read the address of the sender, check without clicking, and react if you gave a password.",
      questions: [
        {
          question: "What is phishing?",
          answer:
            "Phishing is a fake message that imitates a well-known organisation to steal your details. It wants you to click, then write a password or a card number.",
        },
        {
          question: "How do I check an e-mail without clicking?",
          answer:
            "Open the website or the app of the organisation yourself, as usual. If the message is true, it will be there too. Also look at the address of the sender, after the @ sign.",
        },
        {
          question: "I gave my password in a fake e-mail: what should I do?",
          answer:
            "Change it at once on the real website, and everywhere you use the same one. Start with your mailbox, because it opens your other accounts.",
        },
      ],
    },
  },
  "faux-depannage": {
    fr: {
      title: "Écran bloqué et numéro à appeler : l’arnaque",
      description:
        "Une alerte de virus bloque l’écran et affiche un numéro de technicien ? Comment fermer la page, et quoi faire si quelqu’un a pris la main sur votre ordinateur.",
      questions: [
        {
          question: "Mon écran est bloqué par une alerte de virus : que faire ?",
          answer:
            "N’appelez pas le numéro affiché, et fermez la page. Appuyez sur la touche « Échap », puis fermez avec la croix. Si rien ne marche, éteignez l’ordinateur : cela n’efface pas vos photos.",
        },
        {
          question: "Une grande marque peut-elle m’appeler pour un virus ?",
          answer:
            "Non. Personne ne surveille votre ordinateur pour vous appeler. Un technicien qui appelle sans que vous ayez rien demandé est un escroc.",
        },
        {
          question: "J’ai laissé un inconnu prendre la main sur mon ordinateur : que faire ?",
          answer:
            "Coupez internet tout de suite, puis appelez votre banque depuis votre téléphone. Faites supprimer le programme installé, et changez vos mots de passe depuis un autre appareil. En France, 17cyber.gouv.fr vous conseille gratuitement.",
        },
      ],
    },
    en: {
      title: "Frozen screen and a number to call: the scam",
      description:
        "A virus alert freezes the screen and shows the number of a technician? How to close the page, and what to do if someone took control of your computer.",
      questions: [
        {
          question: "A virus alert is blocking my screen: what should I do?",
          answer:
            "Do not call the number shown, and close the page. Press the “Esc” key, then close with the cross. If nothing works, switch the computer off: it does not erase your photos.",
        },
        {
          question: "Can a well-known brand call me about a virus?",
          answer:
            "No. Nobody watches your computer in order to call you. A technician who calls when you asked for nothing is a scammer.",
        },
        {
          question: "I let a stranger take control of my computer: what should I do?",
          answer:
            "Cut the internet at once, then call your bank from your phone. Have the installed program removed, and change your passwords from another device. In France, 17cyber.gouv.fr gives free advice.",
        },
      ],
    },
  },
  "faux-site-de-vente": {
    fr: {
      title: "Faux site de vente : le vérifier avant d’acheter",
      description:
        "Prix cassé, compte à rebours, boutique inconnue ? Comment vérifier un site en trois minutes, et récupérer son argent après un achat sur un faux site.",
      questions: [
        {
          question: "Comment vérifier qu’un site de vente est fiable ?",
          answer:
            "Cherchez le nom et l’adresse du vendeur, tout en bas du site, dans les « mentions légales ». S’ils manquent, n’achetez pas. Tapez aussi le nom du site suivi du mot « arnaque » dans un moteur de recherche.",
        },
        {
          question: "Le cadenas prouve-t-il qu’un site est sûr ?",
          answer:
            "Non. Le cadenas dit seulement que personne d’autre ne peut lire ce que vous envoyez. Il ne dit pas qui le reçoit, et un faux site peut aussi en avoir un.",
        },
        {
          question: "J’ai acheté sur un faux site : que faire ?",
          answer:
            "Appelez votre banque pour bloquer la carte et contester le paiement. Gardez la commande, les e-mails et l’adresse du site. En France, vous pouvez porter plainte en ligne avec le service officiel THESEE.",
        },
      ],
    },
    en: {
      title: "Fake online shop: check it before you buy",
      description:
        "Very low price, countdown, unknown shop? How to check a website in three minutes, and what to do after buying from a fake one.",
      questions: [
        {
          question: "How do I check that an online shop can be trusted?",
          answer:
            "Look for the name and the address of the seller, at the very bottom of the website. If they are missing, do not buy. Also type the name of the website followed by the word “scam” in a search engine.",
        },
        {
          question: "Does the padlock prove that a website is safe?",
          answer:
            "No. The padlock only says that nobody else can read what you send. It does not say who receives it, and a fake website can have one too.",
        },
        {
          question: "I bought from a fake website: what should I do?",
          answer:
            "Call your bank to block the card and dispute the payment. Keep the order, the e-mails and the address of the website. In France, you can make a complaint online with the official THESEE service.",
        },
      ],
    },
  },
  "faux-concours": {
    fr: {
      title: "Faux concours Instagram, Facebook, TikTok : l’arnaque",
      description:
        "Un influenceur ou un magasin vous écrit que vous avez gagné ? Comment reconnaître un compte copié, éviter l’abonnement caché et réagir.",
      questions: [
        {
          question: "Un influenceur m’écrit que j’ai gagné un concours : est-ce vrai ?",
          answer:
            "Méfiez-vous, surtout s’il faut payer une livraison ou donner un code. Un escroc a pu copier son compte. Ne touchez pas le lien : ouvrez vous-même le vrai compte, et regardez si les gagnants y sont annoncés.",
        },
        {
          question: "J’ai payé 2 € de livraison pour un faux concours : que faire ?",
          answer:
            "Appelez votre banque pour bloquer la carte et contester le paiement. Regardez ensuite vos relevés pendant plusieurs mois, car un abonnement peut se cacher derrière. Gardez les messages et portez plainte.",
        },
        {
          question: "Comment signaler un faux compte sur un réseau social ?",
          answer:
            "Ouvrez la page du faux compte, touchez les trois petits points, puis « Signaler » et « Bloquer ». Le chemin change un peu selon l’application. Prévenez aussi la personne dont le compte a été copié, sur son vrai compte.",
        },
      ],
    },
    en: {
      title: "Fake prize draw on Instagram, Facebook, TikTok",
      description:
        "An influencer or a shop writes that you have won? How to spot a copied account, avoid the hidden subscription and react.",
      questions: [
        {
          question: "An influencer writes that I have won a prize draw: is it true?",
          answer:
            "Be careful, especially if you must pay for delivery or give a code. A scammer may have copied their account. Do not tap the link: open the real account for yourself, and see if the winners are announced there.",
        },
        {
          question: "I paid €2 of delivery for a fake prize draw: what should I do?",
          answer:
            "Call your bank to block the card and dispute the payment. Then check your statements for several months, because a subscription may be hiding behind it. Keep the messages and report it to the police.",
        },
        {
          question: "How do I report a fake account on a social network?",
          answer:
            "Open the page of the fake account, tap the three small dots, then “Report” and “Block”. The path changes a little from one app to another. Also warn the person whose account was copied, on their real account.",
        },
      ],
    },
  },
  "arnaque-sentimentale": {
    fr: {
      title: "Arnaque sentimentale : la reconnaître et réagir",
      description:
        "Une rencontre en ligne qui demande de l’argent ? Comment vérifier une photo, réagir au chantage et porter plainte, sans honte.",
      questions: [
        {
          question: "Comment reconnaître une arnaque sentimentale ?",
          answer:
            "La personne est très affectueuse très vite, ne peut jamais vous rencontrer, puis demande de l’argent. Il y a toujours un obstacle juste avant le rendez-vous. Elle vous demande souvent de garder le secret.",
        },
        {
          question: "Comment vérifier la photo de quelqu’un rencontré en ligne ?",
          answer:
            "Enregistrez sa photo, puis cherchez-la avec Google Images, en touchant le petit appareil photo. Si elle apparaît sous un autre nom, c’est une arnaque.",
        },
        {
          question: "Peut-on porter plainte pour une arnaque sentimentale ?",
          answer:
            "Oui, même si vous n’avez rien versé. En France, la plainte est possible en ligne avec THESEE, si vous n’avez jamais rencontré la personne. Gardez tous les messages et les reçus.",
        },
      ],
    },
    en: {
      title: "Romance scam: how to spot it and react",
      description:
        "Someone you met online asks for money? How to check a photo, react to blackmail and make a complaint, without shame.",
      questions: [
        {
          question: "How do I recognise a romance scam?",
          answer:
            "The person is very loving very quickly, can never meet you, then asks for money. There is always an obstacle right before the meeting. They often ask you to keep it secret.",
        },
        {
          question: "How do I check the photo of someone I met online?",
          answer:
            "Save the photo, then search for it with Google Images, by tapping the small camera. If it appears under another name, it is a scam.",
        },
        {
          question: "Can I make a complaint about a romance scam?",
          answer:
            "Yes, even if you paid nothing. In France, you can do it online with THESEE, if you have never met the person. Keep all the messages and the receipts.",
        },
      ],
    },
  },
  "faux-placement": {
    fr: {
      title: "Faux placement et crypto : vérifier avant de verser",
      description:
        "Gros gains sans risque, célébrité en vidéo, livret miracle ? Comment vérifier une société avec l’AMF, et quoi faire si vous avez déjà versé de l’argent.",
      questions: [
        {
          question: "Comment vérifier qu’un placement n’est pas une arnaque ?",
          answer:
            "En France, demandez à l’AMF si la société est autorisée, au 01 53 45 62 00, du lundi au vendredi, de 9 h à 12 h 30. Une société absente de la liste noire n’est pas forcément honnête.",
        },
        {
          question: "Un placement peut-il rapporter beaucoup sans risque ?",
          answer:
            "Non. Un gain élevé et garanti n’existe pas. Une telle promesse est un signe d’arnaque, que ce soit pour une cryptomonnaie, un livret, du vin ou des diamants.",
        },
        {
          question: "On me demande une taxe pour récupérer mon argent : est-ce normal ?",
          answer:
            "Non, c’est la dernière étape de l’arnaque. Ne payez rien : après cette taxe, il y en aurait une autre. Appelez votre banque, gardez toutes les preuves et portez plainte.",
        },
      ],
    },
    en: {
      title: "Fake investment and crypto: check before paying",
      description:
        "Large gains without risk, a celebrity in a video, a miracle savings account? How to check a company in France, and what to do if you have already paid.",
      questions: [
        {
          question: "How do I check that an investment is not a scam?",
          answer:
            "In France, ask the AMF, the financial markets authority, whether the company is authorised, on 01 53 45 62 00, Monday to Friday, 9 am to 12:30 pm. A company that is not on the blacklist is not always honest.",
        },
        {
          question: "Can an investment earn a lot without any risk?",
          answer:
            "No. A high and guaranteed gain does not exist. Such a promise is a sign of a scam, whether for a cryptocurrency, a savings account, wine or diamonds.",
        },
        {
          question: "They ask for a tax to give my money back: is that normal?",
          answer:
            "No, it is the last step of the scam. Pay nothing: after this tax, there would be another one. Call your bank, keep all the evidence and make a complaint.",
        },
      ],
    },
  },
  "arnaque-cpf": {
    fr: {
      title: "Arnaque au CPF : appels et SMS sur vos droits",
      description:
        "On vous appelle parce que vos droits CPF vont être perdus ? Pourquoi c’est faux, comment vérifier votre compte, et annuler une formation inconnue.",
      questions: [
        {
          question: "Mes droits CPF peuvent-ils être perdus si je ne les utilise pas ?",
          answer:
            "Non, pas à une date annoncée au téléphone. En France, les droits restent disponibles d’une année sur l’autre pendant toute la vie professionnelle, même si vous changez d’employeur.",
        },
        {
          question: "A-t-on le droit de m’appeler pour mon CPF ?",
          answer:
            "Non. En France, démarcher quelqu’un pour son CPF est interdit, par téléphone, par SMS et par e-mail, sauf pour une formation déjà en cours. Raccrochez, et ne donnez pas votre numéro de sécurité sociale.",
        },
        {
          question: "Une formation inconnue est sur mon compte CPF : que faire ?",
          answer:
            "Annulez-la tout de suite depuis votre compte, sur moncompteformation.gouv.fr. Signalez la fraude, changez votre mot de passe, et appelez le 09 70 82 35 51 si vous êtes bloqué.",
        },
      ],
    },
    en: {
      title: "French CPF training account scam: calls and texts",
      description:
        "Someone calls because you are about to lose your CPF training rights? Why it is false, how to check your account, and cancel an unknown course.",
      questions: [
        {
          question: "Can I lose my CPF rights if I do not use them?",
          answer:
            "No, not on a date given over the phone. In France, the rights stay available from one year to the next during your whole working life, even if you change employers.",
        },
        {
          question: "Is anyone allowed to call me about my CPF?",
          answer:
            "No. In France, contacting people to sell training with their CPF is forbidden, by phone, by text and by e-mail, except about a course already under way. Hang up, and do not give your social security number.",
        },
        {
          question: "There is an unknown course on my CPF account: what should I do?",
          answer:
            "Cancel it at once from your account, on moncompteformation.gouv.fr. Report the fraud, change your password, and call 09 70 82 35 51 if you are stuck.",
        },
      ],
    },
  },
};
