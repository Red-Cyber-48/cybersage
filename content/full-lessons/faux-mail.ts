import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake email, or phishing, in full.
 *
 * Where the facts come from:
 * - what phishing is, usual stories, clues, showing an address with the mouse, Signal Spam, evidence: Service-Public F34800
 * - fake police summons by email: Service-Public F1520
 * - what the French health insurance never asks by email: Service-Public A18847
 * - refund forms and codes: Service-Public A17437
 * - a hacked mailbox can be reported online with THESEE: Service-Public A17437
 * - changing the password everywhere it is used: Cybermalveillance.gouv.fr
 */
export const fakeEmail: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "L’e-mail n’est que l’hameçon. Le vrai piège, c’est la page qui s’ouvre après.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Sylvie",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Mercredi, 20 h",
              text: "Sylvie lit ses e-mails. Celui-ci l’inquiète.",
              message: {
                kind: "email",
                senderName: "Votre messagerie",
                senderAddress: "alerte@boite-pleine-securite…",
                subject: "Votre boîte sera fermée ce soir",
                lines: ["Votre boîte est pleine. Sans action de votre part, vos messages seront effacés."],
                button: "Garder mes messages",
              },
            },
            {
              when: "Mercredi, 20 h 03",
              text: "Elle clique. La page ressemble à celle qu’elle connaît. Elle écrit son adresse et son mot de passe.",
              message: {
                kind: "screen",
                look: "page",
                address: "garder-mes-messages…",
                title: "Connexion",
                lines: ["Adresse e-mail", "Mot de passe"],
              },
            },
            {
              when: "Mercredi, 20 h 04",
              text: "La page affiche « Merci ». Tout semble réglé. En réalité, l’escroc vient de recevoir son mot de passe.",
            },
            {
              when: "Jeudi, 7 h",
              text: "Une amie l’appelle : « Tu as vraiment besoin d’argent ? » L’escroc a écrit à tout son carnet d’adresses, à sa place.",
            },
            {
              when: "Jeudi, 7 h 15",
              text: "Sylvie change son mot de passe et prévient ses contacts. Elle le change aussi sur les autres sites où elle utilisait le même.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Pourquoi cela marche si bien",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "email",
              title: "Pourquoi moi ?",
              text: "Ce n’est pas vous en particulier. Le même e-mail part vers des milliers d’adresses, souvent trouvées dans des fichiers volés.",
            },
            {
              icon: "people",
              title: "Comment connaît-il mon nom ?",
              text: "Il vient souvent des mêmes fichiers. Voir son nom dans un e-mail ne prouve donc rien.",
            },
            {
              icon: "exclamation",
              title: "Pourquoi une menace ou un cadeau ?",
              text: "La peur et la joie ont le même effet : on clique avant de réfléchir.",
            },
            {
              icon: "lock",
              title: "Que fait-il d’un mot de passe ?",
              text: "Il l’essaie partout : messagerie, magasins, banque. C’est pour cela qu’il faut un mot de passe différent pour chaque site important.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "Le nom change, le piège reste le même. Touchez pour voir.",
          cards: [
            {
              icon: "exclamation",
              title: "La fausse convocation",
              message: {
                kind: "email",
                senderName: "Brigade de police",
                senderAddress: "convocation@police-dossier…",
                subject: "CONVOCATION URGENTE",
                lines: ["Une enquête grave vous concerne. Répondez sous 72 h pour éviter la prison."],
              },
              text: "La police ne convoque pas ainsi et ne propose jamais de payer pour arrêter une enquête. Cet e-mail veut vous faire honte et vous faire taire.",
            },
            {
              icon: "card",
              title: "Le remboursement",
              message: {
                kind: "email",
                senderName: "Service des impôts",
                senderAddress: "remboursement@mes-impots-rendus…",
                subject: "186 € à vous rembourser",
                lines: ["Remplissez ce formulaire avec votre carte bancaire."],
                button: "Recevoir mon argent",
              },
              text: "Les impôts ne demandent jamais cela hors de votre espace personnel.",
            },
            {
              icon: "heart",
              title: "La carte de santé",
              message: {
                kind: "email",
                senderName: "Assurance santé",
                senderAddress: "carte@sante-renouvellement…",
                subject: "Votre nouvelle carte Vitale",
                lines: ["Commandez votre nouvelle carte avant vendredi pour rester remboursé."],
                button: "Commander",
              },
              text: "Un e-mail pressé qui propose une nouvelle carte Vitale est toujours faux. L’Assurance maladie ne demande ni code, ni paiement par e-mail.",
            },
            {
              icon: "book",
              title: "La facture en pièce jointe",
              message: {
                kind: "email",
                senderName: "Service facturation",
                senderAddress: "facture@paiement-en-attente…",
                subject: "Facture impayée 2207",
                lines: ["Vous trouverez en pièce jointe votre facture de 412 €. Ouvrez-la pour la contester."],
              },
              text: "On ouvre par curiosité, et le fichier peut contenir un virus. Vous n’attendiez rien ? N’ouvrez pas.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Je lis l’adresse après le signe @, et je regarde ce que l’on me demande.",
      screens: [
        {
          kind: "address",
          title: "Lire une adresse de site",
          intro: "C’est la fin du nom qui compte : les mots placés juste avant la première barre « / ».",
          examples: [
            {
              before: "amendes",
              key: ".gouv.fr",
              after: "/payer",
              isTrusted: true,
              comment: "Le nom finit par .gouv.fr. Cette fin est réservée à l’État.",
            },
            {
              before: "amendes.gouv.fr.",
              key: "payer-vite…",
              after: "",
              isTrusted: false,
              comment: "Ici, .gouv.fr est au milieu. Le nom continue après : c’est un piège.",
            },
            {
              before: "amendes-gouv-fr",
              key: ".paiement…",
              after: "",
              isTrusted: false,
              comment: "Des tirets remplacent les points. C’est une imitation.",
            },
          ],
          outro: "Un doute ? N’essayez pas de deviner. Allez sur le site par vos propres moyens.",
        },
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Dans cet e-mail, touchez tout ce qui vous semble louche.",
          frame: "email",
          pieces: [
            {
              text: "De : Service clients énergie",
              isTrap: false,
              why: "Un nom qui a l’air normal. Mais chacun peut écrire le nom qu’il veut.",
            },
            {
              text: "info@factures-remboursees…",
              isTrap: true,
              why: "La vraie adresse, elle, ne ressemble pas à celle d’un fournisseur d’énergie.",
            },
            { text: "Nous vous devons 94,60 €.", isTrap: true, why: "Une bonne surprise que vous n’attendiez pas : c’est l’appât." },
            { text: "L’offre expire dans 24 heures.", isTrap: true, why: "Un vrai remboursement n’expire pas en un jour." },
            {
              text: "Bouton : « Indiquer ma carte bancaire »",
              isTrap: true,
              why: "Votre carte sert à payer. Celui qui la demande veut prendre, pas donner.",
            },
            { text: "L’équipe vous remercie.", isTrap: false, why: "Une phrase polie, sans importance." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou message normal ?",
          intro: "Quatre situations. Prenez votre temps.",
          items: [
            {
              context: "Vous avez réservé ces billets hier.",
              message: {
                kind: "email",
                senderName: "Théâtre municipal",
                senderAddress: "billets@theatre-de-la-ville…",
                subject: "Vos deux places pour samedi",
                lines: ["Merci de votre réservation. Présentez ce numéro à l’entrée : 4471."],
              },
              answer: false,
              why: "Vous attendiez cet e-mail, et on ne vous demande rien.",
            },
            {
              message: {
                kind: "email",
                senderName: "Votre banque en ligne",
                senderAddress: "service@verification-client…",
                subject: "Nouvelle règle de sécurité",
                lines: ["Confirmez vos codes avant ce soir, sinon votre carte sera bloquée."],
                button: "Confirmer mes codes",
              },
              answer: true,
              why: "Une menace, un délai, vos codes : trois signes d’un coup.",
            },
            {
              context: "L’e-mail vient de l’adresse d’un ami.",
              message: {
                kind: "email",
                senderName: "Gérard",
                senderAddress: "gerard@messagerie…",
                subject: "Regarde cette photo de toi !",
                lines: ["C’est bien toi là-dessus ? Clique vite."],
                button: "Voir la photo",
              },
              answer: true,
              why: "Le compte de votre ami a peut-être été volé. Appelez-le avant d’ouvrir quoi que ce soit.",
            },
            {
              context: "Vous venez de demander un nouveau mot de passe.",
              message: {
                kind: "email",
                senderName: "Ma bibliothèque",
                senderAddress: "compte@bibliotheque-du-centre…",
                subject: "Votre nouveau mot de passe",
                lines: ["Vous avez demandé à changer votre mot de passe. Si ce n’est pas vous, ne faites rien."],
                button: "Choisir un mot de passe",
              },
              answer: false,
              why: "C’est vous qui l’avez demandé, à l’instant. Sans cette demande, il faudrait l’effacer.",
            },
          ],
        },
        {
          kind: "series",
          question: "trueFalse",
          title: "Vrai ou faux ?",
          intro: "Cinq idées que l’on entend souvent.",
          items: [
            {
              statement: "Ouvrir un e-mail suffit pour se faire voler.",
              answer: false,
              why: "Le plus souvent, le danger vient après : cliquer, ouvrir le fichier joint, ou écrire ses codes.",
            },
            {
              statement: "Sur un ordinateur, la souris montre où mène un lien.",
              answer: true,
              why: "Posez la souris sur le lien, sans cliquer. La vraie adresse s’affiche en entier.",
            },
            { statement: "Un beau logo prouve que l’e-mail est officiel.", answer: false, why: "Un logo se copie en deux secondes." },
            {
              statement: "Je peux vérifier sans cliquer sur l’e-mail.",
              answer: true,
              why: "Ouvrez votre espace client vous-même. Si le message est vrai, il y sera aussi.",
            },
            {
              statement: "Il vaut mieux répondre pour demander des explications.",
              answer: false,
              why: "Vous parleriez à l’escroc. Il saurait aussi que votre adresse fonctionne.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je ferme l’e-mail, et j’ouvre mon espace client moi-même.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "hand", title: "Je ne clique pas", text: "Ni sur le bouton, ni sur le fichier joint. Et je ne réponds pas." },
            {
              icon: "search",
              title: "Je vérifie par un autre chemin",
              text: "Je tape l’adresse du site, ou j’ouvre l’application, comme d’habitude.",
              help: [
                {
                  icon: "email",
                  title: "Voir la vraie adresse de l’expéditeur",
                  steps: [
                    "Touchez le nom affiché en haut de l’e-mail.",
                    "Lisez ce qui est écrit après le signe @.",
                    "Ce n’est pas le nom de l’organisme ? N’allez pas plus loin.",
                  ],
                },
                {
                  icon: "question",
                  title: "Et si l’adresse a l’air bonne ?",
                  text: "Elle peut être truquée. Vérifiez quand même dans votre espace client, ou par téléphone avec un numéro que vous avez déjà.",
                },
              ],
            },
            {
              icon: "share",
              title: "Je signale, puis j’efface",
              text: "Dans ma messagerie, je touche « Indésirable » ou « Spam ». Les suivants seront mieux filtrés.",
              help: [
                {
                  icon: "share",
                  title: "Pour aider encore plus",
                  text: "En France, le site signal-spam.fr transmet les faux e-mails aux enquêteurs. Il faut y créer un compte. Ce n’est pas obligatoire.",
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "L’e-mail fait peur. Que faites-vous ?",
          message: {
            kind: "email",
            senderName: "Fournisseur internet",
            senderAddress: "coupure@service-internet-impaye…",
            subject: "Coupure ce soir à 18 h",
            lines: ["Votre dernier paiement a échoué. Réglez 29,99 € pour garder votre ligne."],
            button: "Payer et garder ma ligne",
          },
          choices: [
            {
              text: "J’appelle le numéro écrit dans l’e-mail",
              isSafe: false,
              result: "C’est l’escroc qui a choisi ce numéro. Prenez celui de votre facture.",
            },
            {
              text: "J’ouvre mon espace client moi-même",
              isSafe: true,
              result: "S’il manque vraiment un paiement, vous le verrez là. Sinon, l’e-mail était faux.",
            },
            {
              text: "Je clique, mais je n’écris rien",
              isSafe: false,
              result: "C’est moins grave, mais inutile. La page est faite pour vous convaincre d’écrire.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Tout le monde reçoit ces e-mails. Agissez vite, sans honte. Touchez votre situation.",
          cards: [
            {
              icon: "internet",
              title: "J’ai seulement cliqué",
              steps: ["Fermez la page, sans rien écrire.", "Effacez l’e-mail.", "N’installez rien si l’on vous le propose."],
            },
            {
              icon: "lock",
              title: "J’ai donné un mot de passe",
              isEmergency: true,
              steps: [
                "Changez-le tout de suite, sur le vrai site.",
                "Commencez par votre messagerie : elle ouvre tous vos autres comptes.",
                "Changez-le partout où vous utilisez le même.",
                "Si vos contacts ont reçu des messages étranges, prévenez-les.",
              ],
            },
            {
              icon: "card",
              title: "J’ai donné ma carte ou mes codes",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite pour bloquer la carte.",
                "Gardez l’e-mail et l’adresse du site : ce sont des preuves.",
                "Regardez vos comptes chaque jour, et contestez tout achat inconnu.",
              ],
            },
            {
              icon: "book",
              title: "J’ai ouvert le fichier joint",
              isEmergency: true,
              steps: [
                "Débranchez internet, ou coupez le wifi.",
                "N’ouvrez plus votre banque sur cet appareil.",
                "Faites-le vérifier par un proche à l’aise ou par un réparateur que vous connaissez.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À vous-même, devant l’e-mail", text: "Je ferme, et j’y vais par mes propres moyens." },
            { to: "À l’organisme, au téléphone", text: "J’ai reçu un e-mail à votre nom. Est-il bien de vous ?" },
            {
              to: "À vos contacts, si votre messagerie est piratée",
              text: "N’ouvrez pas mes derniers e-mails, et n’envoyez pas d’argent. On a volé mon compte.",
            },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "The email is only the hook. The real trap is the page that opens next.",
      screens: [
        {
          kind: "story",
          title: "What happened to Sylvie",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Wednesday, 8 pm",
              text: "Sylvie is reading her emails. This one worries her.",
              message: {
                kind: "email",
                senderName: "Your mailbox",
                senderAddress: "alert@full-mailbox-security…",
                subject: "Your mailbox will be closed tonight",
                lines: ["Your mailbox is full. If you do nothing, your messages will be deleted."],
                button: "Keep my messages",
              },
            },
            {
              when: "Wednesday, 8:03 pm",
              text: "She clicks. The page looks like the one she knows. She enters her address and her password.",
              message: {
                kind: "screen",
                look: "page",
                address: "keep-my-messages…",
                title: "Sign in",
                lines: ["Email address", "Password"],
              },
            },
            {
              when: "Wednesday, 8:04 pm",
              text: "The page says “Thank you”. Everything seems fine. In fact, the scammer has just received her password.",
            },
            {
              when: "Thursday, 7 am",
              text: "A friend calls: “Do you really need money?” The scammer has written to her whole address book, in her name.",
            },
            {
              when: "Thursday, 7:15 am",
              text: "Sylvie changes her password and warns her contacts. She also changes it on the other websites where she used the same one.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Why it works so well",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "email",
              title: "Why me?",
              text: "It is not you in particular. The same email goes to thousands of addresses, often found in stolen files.",
            },
            {
              icon: "people",
              title: "How do they know my name?",
              text: "It often comes from the same files. So seeing your name in an email proves nothing.",
            },
            {
              icon: "exclamation",
              title: "Why a threat or a present?",
              text: "Fear and joy have the same effect: we click before thinking.",
            },
            {
              icon: "lock",
              title: "What do they do with a password?",
              text: "They try it everywhere: mailbox, shops, bank. That is why each important website needs its own password.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, many costumes",
          intro: "The name changes, the trap stays the same. Tap to see.",
          cards: [
            {
              icon: "exclamation",
              title: "The fake summons",
              message: {
                kind: "email",
                senderName: "Police brigade",
                senderAddress: "summons@police-file…",
                subject: "URGENT SUMMONS",
                lines: ["A serious investigation concerns you. Reply within 72 hours to avoid prison."],
              },
              text: "The police do not summon people like this and never offer to stop an investigation for money. This email wants to shame and silence you.",
            },
            {
              icon: "card",
              title: "The refund",
              message: {
                kind: "email",
                senderName: "Tax service",
                senderAddress: "refund@my-taxes-returned…",
                subject: "€186 to be refunded",
                lines: ["Fill in this form with your bank card."],
                button: "Receive my money",
              },
              text: "The French tax office never asks for this outside your personal account.",
            },
            {
              icon: "heart",
              title: "The health card",
              message: {
                kind: "email",
                senderName: "Health insurance",
                senderAddress: "card@health-renewal…",
                subject: "Your new carte Vitale",
                lines: ["Order your new card before Friday to keep your refunds."],
                button: "Order",
              },
              text: "A rushed email offering a new carte Vitale, the French health card, is always fake. The health insurance asks for no code and no payment by email.",
            },
            {
              icon: "book",
              title: "The invoice in an attachment",
              message: {
                kind: "email",
                senderName: "Billing department",
                senderAddress: "invoice@payment-pending…",
                subject: "Unpaid invoice 2207",
                lines: ["Your invoice of €412 is attached. Open it to dispute it."],
              },
              text: "We open it out of curiosity, and the file may contain a virus. You were not expecting anything? Do not open it.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "I read the address after the @ sign, and I look at what they ask of me.",
      screens: [
        {
          kind: "address",
          title: "Read a website address",
          intro: "The end of the name is what counts: the words right before the first slash “/”.",
          examples: [
            {
              before: "amendes",
              key: ".gouv.fr",
              after: "/pay",
              isTrusted: true,
              comment: "The name ends with .gouv.fr. This ending is reserved for the French State.",
            },
            {
              before: "amendes.gouv.fr.",
              key: "pay-fast…",
              after: "",
              isTrusted: false,
              comment: "Here, .gouv.fr is in the middle. The name goes on after it: it is a trap.",
            },
            {
              before: "amendes-gouv-fr",
              key: ".payment…",
              after: "",
              isTrusted: false,
              comment: "Hyphens replace the dots. It is an imitation.",
            },
          ],
          outro: "Any doubt? Do not try to guess. Go to the website your own way.",
        },
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "In this email, tap everything that looks suspicious to you.",
          frame: "email",
          pieces: [
            {
              text: "From: Energy customer service",
              isTrap: false,
              why: "A name that looks normal. But anyone can write the name they like.",
            },
            { text: "info@refunded-bills…", isTrap: true, why: "The real address does not look like that of an energy company." },
            { text: "We owe you €94.60.", isTrap: true, why: "A nice surprise you were not expecting: this is the bait." },
            { text: "The offer expires in 24 hours.", isTrap: true, why: "A real refund does not expire in a day." },
            {
              text: "Button: “Enter my bank card”",
              isTrap: true,
              why: "Your card is for paying. Whoever asks for it wants to take, not to give.",
            },
            { text: "The team thanks you.", isTrap: false, why: "A polite sentence, of no importance." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal message?",
          intro: "Four situations. Take your time.",
          items: [
            {
              context: "You booked these tickets yesterday.",
              message: {
                kind: "email",
                senderName: "City theatre",
                senderAddress: "tickets@city-theatre…",
                subject: "Your two seats for Saturday",
                lines: ["Thank you for your booking. Show this number at the entrance: 4471."],
              },
              answer: false,
              why: "You were expecting this email, and it asks you for nothing.",
            },
            {
              message: {
                kind: "email",
                senderName: "Your online bank",
                senderAddress: "service@customer-check…",
                subject: "New security rule",
                lines: ["Confirm your codes before tonight, or your card will be blocked."],
                button: "Confirm my codes",
              },
              answer: true,
              why: "A threat, a deadline, your codes: three signs at once.",
            },
            {
              context: "The email comes from a friend’s address.",
              message: {
                kind: "email",
                senderName: "Gérard",
                senderAddress: "gerard@mailbox…",
                subject: "Look at this photo of you!",
                lines: ["Is this really you? Click quickly."],
                button: "See the photo",
              },
              answer: true,
              why: "Your friend’s account may have been stolen. Call him before you open anything.",
            },
            {
              context: "You have just asked for a new password.",
              message: {
                kind: "email",
                senderName: "My library",
                senderAddress: "account@central-library…",
                subject: "Your new password",
                lines: ["You asked to change your password. If it was not you, do nothing."],
                button: "Choose a password",
              },
              answer: false,
              why: "You asked for it, just now. If you had not, you should delete it.",
            },
          ],
        },
        {
          kind: "series",
          question: "trueFalse",
          title: "True or false?",
          intro: "Five ideas people often repeat.",
          items: [
            {
              statement: "Just opening an email is enough to be robbed.",
              answer: false,
              why: "Most of the time, the danger comes later: clicking, opening the attached file, or entering your codes.",
            },
            {
              statement: "On a computer, the mouse shows where a link leads.",
              answer: true,
              why: "Rest the mouse on the link, without clicking. The real address is shown in full.",
            },
            { statement: "A nice logo proves that the email is official.", answer: false, why: "A logo can be copied in two seconds." },
            {
              statement: "I can check without clicking in the email.",
              answer: true,
              why: "Open your customer account yourself. If the message is real, it will be there too.",
            },
            {
              statement: "It is better to reply and ask for an explanation.",
              answer: false,
              why: "You would be talking to the scammer. They would also learn that your address works.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I close the email, and I open my customer account myself.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "hand", title: "I do not click", text: "Not on the button, not on the attached file. And I do not reply." },
            {
              icon: "search",
              title: "I check another way",
              text: "I type the address of the website, or I open the app, as usual.",
              help: [
                {
                  icon: "email",
                  title: "See the sender’s real address",
                  steps: [
                    "Tap the name shown at the top of the email.",
                    "Read what is written after the @ sign.",
                    "It is not the name of the organisation? Go no further.",
                  ],
                },
                {
                  icon: "question",
                  title: "What if the address looks right?",
                  text: "It can be faked. Still check in your customer account, or by phone with a number you already have.",
                },
              ],
            },
            {
              icon: "share",
              title: "I report it, then delete it",
              text: "In my mailbox, I tap “Junk” or “Spam”. The next ones will be filtered better.",
              help: [
                {
                  icon: "share",
                  title: "To help even more",
                  text: "In France, the website signal-spam.fr passes fake emails on to investigators. You need to create an account. It is not compulsory.",
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "The email is frightening. What do you do?",
          message: {
            kind: "email",
            senderName: "Internet provider",
            senderAddress: "cutoff@unpaid-internet-service…",
            subject: "Cut off tonight at 6 pm",
            lines: ["Your last payment failed. Pay €29.99 to keep your line."],
            button: "Pay and keep my line",
          },
          choices: [
            {
              text: "I call the number written in the email",
              isSafe: false,
              result: "The scammer chose this number. Use the one on your bill.",
            },
            {
              text: "I open my customer account myself",
              isSafe: true,
              result: "If a payment is really missing, you will see it there. Otherwise, the email was fake.",
            },
            {
              text: "I click, but I write nothing",
              isSafe: false,
              result: "It is less serious, but pointless. The page is made to persuade you to write.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "Everyone receives these emails. Act quickly, without shame. Tap your situation.",
          cards: [
            {
              icon: "internet",
              title: "I only clicked",
              steps: ["Close the page, without writing anything.", "Delete the email.", "Install nothing if they suggest it."],
            },
            {
              icon: "lock",
              title: "I gave a password",
              isEmergency: true,
              steps: [
                "Change it right away, on the real website.",
                "Start with your mailbox: it opens all your other accounts.",
                "Change it everywhere you use the same one.",
                "If your contacts received strange messages, warn them.",
              ],
            },
            {
              icon: "card",
              title: "I gave my card or my codes",
              isEmergency: true,
              steps: [
                "Call your bank right away to block the card.",
                "Keep the email and the address of the website: they are evidence.",
                "Look at your accounts every day, and dispute any unknown purchase.",
              ],
            },
            {
              icon: "book",
              title: "I opened the attached file",
              isEmergency: true,
              steps: [
                "Unplug the internet, or turn off the wifi.",
                "Do not open your bank on this device any more.",
                "Have it checked by someone close who is comfortable with computers, or by a repairer you know.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To yourself, in front of the email", text: "I close it, and I go there my own way." },
            { to: "To the organisation, on the phone", text: "I received an email in your name. Is it really from you?" },
            {
              to: "To your contacts, if your mailbox is hacked",
              text: "Do not open my latest emails, and send no money. My account has been stolen.",
            },
          ],
        },
      ],
    },
  ],
};
