import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake text message, in full. This is the model for the other lessons.
 *
 * Where the facts come from:
 * - copied names and numbers, fake websites, 33700 is free: Arcep
 * - forward the text without adding anything, do not tap the links: Service-Public F36525
 * - numbers found in data leaks: Service-Public A19052
 * - block the card, report the fraud, no text for an unpaid fine, no refund form: Service-Public A17437
 * - no expiry date on a carte Vitale: Assurance maladie
 * - suspicious app: disconnect, no banking, remove it, passwords from another device: Cybermalveillance.gouv.fr
 * - how to forward a text: help pages of Apple and Google
 */
export const fakeText: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "La petite somme est un appât. L’escroc veut votre carte, puis votre confiance.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Martine",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Lundi, 10 h",
              text: "Martine attend un colis. Elle reçoit ce SMS.",
              message: {
                kind: "sms",
                sender: "06 39 98 41 26",
                lines: ["Livraison : votre colis est bloqué. Réglez 1,99 € de frais avant ce soir : suivi-colis-frais…"],
              },
            },
            {
              when: "Lundi, 10 h 02",
              text: "Elle touche le lien. Le site ressemble à celui d’un vrai transporteur.",
              message: {
                kind: "screen",
                look: "page",
                address: "suivi-colis-frais…",
                title: "Votre colis vous attend",
                lines: ["Frais de livraison : 1,99 €", "Indiquez votre nom, votre téléphone et votre carte bancaire."],
              },
            },
            {
              when: "Lundi, 10 h 05",
              text: "Martine paie, puis elle n’y pense plus. L’escroc a maintenant son nom, son téléphone et sa carte.",
            },
            {
              when: "Jeudi, 18 h",
              text: "Son téléphone sonne. L’homme est calme et poli.",
              message: {
                kind: "call",
                caller: "01 99 00 37 42",
                turns: [
                  { speaker: "caller", text: "Bonjour Martine, ici votre banque. Quelqu’un essaie de payer avec votre carte." },
                  { speaker: "you", text: "Oh non ! Que dois-je faire ?" },
                  { speaker: "caller", text: "Ouvrez votre application et validez. Cela bloquera le paiement." },
                ],
              },
            },
            {
              when: "Jeudi, 18 h 10",
              text: "Martine valide. En réalité, elle vient d’accepter un gros achat. Le SMS à 1,99 € servait à préparer cet appel.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Pourquoi cela marche si bien",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "card",
              title: "Pourquoi seulement 1,99 € ?",
              text: "Une si petite somme ne fait pas peur. Mais pour la payer, il faut donner sa carte. C’est elle que l’escroc veut.",
            },
            {
              icon: "cart",
              title: "Comment sait-il que j’attends un colis ?",
              text: "Il ne le sait pas. Il envoie le même SMS à énormément de personnes. Certaines attendent forcément un colis.",
            },
            {
              icon: "phone",
              title: "Où a-t-il trouvé mon numéro ?",
              text: "Parfois dans un fichier volé à une entreprise ou à une administration. Vous n’avez rien fait de mal.",
            },
            {
              icon: "people",
              title: "Pourquoi voit-on parfois un vrai nom ?",
              text: "Un escroc peut copier un nom ou un numéro. Le faux SMS peut même se ranger à la suite des vrais messages de votre banque.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "Colis, santé, banque : l’histoire change, le piège reste le même. Touchez pour voir.",
          cards: [
            {
              icon: "heart",
              title: "La carte Vitale",
              message: {
                kind: "sms",
                sender: "06 39 98 57 03",
                lines: ["Assurance santé : votre carte Vitale expire ce soir. Commandez la nouvelle : ma-carte-a-renouveler…"],
              },
              text: "C’est faux : une carte Vitale n’a pas de date d’expiration.",
            },
            {
              icon: "lock",
              title: "Le compte bancaire",
              message: {
                kind: "sms",
                sender: "{bank|Votre banque}",
                lines: ["Un paiement de 749 € est en cours. Ce n’est pas vous ? Annulez ici : annuler-mon-paiement…"],
              },
              text: "La peur pousse à toucher le lien. Appelez plutôt votre banque, avec le numéro au dos de votre carte.",
            },
            {
              icon: "exclamation",
              title: "Le remboursement",
              message: {
                kind: "sms",
                sender: "06 39 98 20 68",
                lines: ["Impôts : 164,20 € vous attendent. Remplissez le formulaire : mon-remboursement-ouvert…"],
              },
              text: "Pour vous rembourser, les impôts ne vous demandent jamais de remplir un formulaire hors de votre espace personnel.",
            },
            {
              icon: "internet",
              title: "L’abonnement",
              message: {
                kind: "sms",
                sender: "06 39 98 84 17",
                lines: ["Votre abonnement vidéo est suspendu. Mettez à jour votre carte sous 24 h : mon-abonnement-video…"],
              },
              text: "Ouvrez votre application comme d’habitude. S’il y a un vrai problème, elle vous le dira.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Un lien, de l’argent, de l’urgence : un seul de ces signes suffit pour s’arrêter.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Dans ce SMS, touchez tout ce qui vous semble louche.",
          frame: "sms",
          pieces: [
            { text: "06 39 98 73 15", isTrap: true, why: "Un numéro de portable inconnu. Rien ne dit qui écrit vraiment." },
            { text: "Bonjour, ici le service d’électricité.", isTrap: false, why: "Cette phrase est banale. Mais attention : tout le monde peut l’écrire." },
            { text: "Votre courant sera coupé ce soir à 20 h.", isTrap: true, why: "On vous fait peur et on vous presse, pour que vous n’ayez pas le temps de réfléchir." },
            { text: "Il reste 3,40 € à payer.", isTrap: true, why: "Une petite somme, pour obtenir le numéro de votre carte." },
            { text: "payer-ma-facture-vite…", isTrap: true, why: "Le lien ouvre un faux site. C’est le piège principal." },
            { text: "Merci de votre confiance.", isTrap: false, why: "Une formule polie n’est pas un piège. Elle ne prouve rien non plus." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou message normal ?",
          intro: "Quatre SMS arrivent. Prenez votre temps.",
          items: [
            {
              context: "Vous avez commandé un livre.",
              message: { kind: "sms", sender: "Livraison", lines: ["Votre colis arrive demain entre 9 h et 12 h. Vous n’avez rien à faire."] },
              answer: false,
              why: "Vous attendiez ce colis. Le message ne contient ni lien, ni demande d’argent, ni urgence.",
            },
            {
              message: {
                kind: "sms",
                sender: "06 39 98 31 90",
                lines: ["Santé : 212,40 € à vous rembourser. Donnez votre carte bancaire avant minuit : mes-soins-rembourses…"],
              },
              answer: true,
              why: "Un lien, de l’urgence et votre numéro de carte : tout y est.",
            },
            {
              context: "Vous êtes en train de vous connecter à votre compte.",
              message: { kind: "sms", sender: "Mon compte", lines: ["Votre code est 48 29 13. Ne le donnez à personne."] },
              answer: false,
              why: "Vous venez de demander ce code. Mais si quelqu’un vous le réclame, c’est une arnaque.",
            },
            {
              context: "Ce SMS arrive à la suite des vrais messages de votre banque.",
              message: {
                kind: "sms",
                sender: "{bank|Votre banque}",
                lines: ["Un nouvel appareil utilise votre compte. Bloquez-le ici : securite-mon-compte…"],
              },
              answer: true,
              why: "Le nom peut être copié. N’utilisez pas le lien : appelez avec le numéro au dos de votre carte.",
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
              statement: "Un SMS sans faute d’orthographe est forcément vrai.",
              answer: false,
              why: "Beaucoup d’escrocs écrivent très bien. Regardez ce que l’on vous demande, pas seulement les fautes.",
            },
            {
              statement: "Signaler un SMS au 33700 est gratuit.",
              answer: true,
              why: "Et c’est utile : les opérateurs peuvent aller jusqu’à fermer le numéro de l’escroc.",
            },
            {
              statement: "Le petit cadenas prouve qu’un site est honnête.",
              answer: false,
              why: "Il dit seulement que personne ne peut lire ce que vous envoyez. Un faux site peut aussi avoir un cadenas.",
            },
            {
              statement: "L’État envoie un SMS quand une amende n’est pas payée.",
              answer: false,
              why: "Il n’envoie jamais de SMS pour une amende impayée. Un tel message est une arnaque.",
            },
            {
              statement: "On peut vérifier un message sans toucher son lien.",
              answer: true,
              why: "C’est même la seule bonne façon : ouvrez votre application, ou tapez vous-même l’adresse du site.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Dans le doute, je ne touche à rien. Je vérifie par moi-même.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "hand", title: "Je ne touche à rien", text: "Ni le lien, ni le numéro. Et je ne réponds pas." },
            {
              icon: "search",
              title: "Je vérifie moi-même",
              text: "J’ouvre mon application, ou je tape l’adresse du site. Pour un colis, je regarde le suivi dans ma commande.",
            },
            {
              icon: "share",
              title: "Je signale, puis j’efface",
              text: "Je transfère le SMS au 33700, sans rien ajouter. C’est gratuit.",
              help: [
                {
                  icon: "sms",
                  title: "Comment faire sur un iPhone",
                  steps: [
                    "Laissez votre doigt appuyé sur le message, à côté du lien.",
                    "Touchez « Plus ».",
                    "Touchez la flèche, en bas de l’écran.",
                    "Écrivez 33700, puis envoyez.",
                  ],
                },
                {
                  icon: "sms",
                  title: "Comment faire sur un autre téléphone",
                  text: "Les mots changent un peu selon le téléphone. Un proche peut vous montrer la première fois.",
                  steps: [
                    "Laissez votre doigt appuyé sur le message, à côté du lien.",
                    "Touchez « Transférer ». Si vous ne le voyez pas, touchez d’abord les trois petits points.",
                    "Écrivez 33700, puis envoyez.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "Le SMS insiste. Que faites-vous ?",
          message: {
            kind: "sms",
            sender: "06 39 98 66 52",
            lines: ["DERNIER RAPPEL : votre colis sera détruit dans 2 h. Payez 2,50 € : dernier-rappel-colis…"],
          },
          choices: [
            {
              text: "Je touche le lien, juste pour voir",
              isSafe: false,
              result: "Le faux site est très bien imité. Le plus sûr est de ne jamais l’ouvrir, même par curiosité.",
            },
            {
              text: "Je réponds : « Laissez-moi tranquille »",
              isSafe: false,
              result: "On comprend l’envie ! Mais votre réponse montre à l’escroc que quelqu’un lit ses messages.",
            },
            {
              text: "Je le transfère au 33700, puis je l’efface",
              isSafe: true,
              result: "Vous ne risquez rien, et vous aidez à protéger les autres. Un vrai transporteur ne vous presse pas ainsi.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Cela arrive à tout le monde. Agissez vite, sans honte. Touchez votre situation.",
          cards: [
            {
              icon: "internet",
              title: "J’ai seulement touché le lien",
              steps: [
                "Fermez la page. N’écrivez rien et n’installez rien.",
                "Effacez le SMS, après l’avoir transféré au 33700.",
                "Dans les jours qui suivent, méfiez-vous des appels de « votre banque ».",
              ],
            },
            {
              icon: "card",
              title: "J’ai donné mon numéro de carte",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite pour bloquer la carte. Le numéro est au dos de la carte ou sur un relevé.",
                "Gardez le SMS et prenez l’écran en photo : ce sont des preuves.",
                "Regardez vos comptes chaque jour. Signalez à la banque tout achat que vous ne reconnaissez pas.",
                "On vous appelle « de la banque » ? Raccrochez, et rappelez vous-même.",
              ],
            },
            {
              icon: "lock",
              title: "J’ai donné un mot de passe",
              isEmergency: true,
              steps: [
                "Changez ce mot de passe tout de suite, sur le vrai site.",
                "Changez-le aussi partout où vous utilisez le même.",
                "Si c’était celui de votre banque, appelez-la.",
              ],
            },
            {
              icon: "exclamation",
              title: "J’ai installé une application",
              isEmergency: true,
              steps: [
                "Mettez le téléphone en mode avion.",
                "N’ouvrez plus votre banque sur ce téléphone.",
                "Faites supprimer l’application par un proche à l’aise, ou par un réparateur que vous connaissez.",
                "Changez vos mots de passe depuis un autre appareil.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "Si « votre banque » vous appelle après un SMS", text: "Je raccroche, et je rappelle moi-même le numéro de ma carte." },
            { to: "À votre banque, si vous avez donné votre carte", text: "J’ai donné mon numéro de carte sur un faux site. Je veux la bloquer." },
            { to: "À un proche, quand vous hésitez", text: "J’ai reçu un message bizarre. Tu peux le regarder avec moi ?" },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "The small sum is bait. The scammer wants your card, then your trust.",
      screens: [
        {
          kind: "story",
          title: "What happened to Martine",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Monday, 10 am",
              text: "Martine is expecting a parcel. She receives this text.",
              message: {
                kind: "sms",
                sender: "06 39 98 41 26",
                lines: ["Delivery: your parcel is on hold. Pay a €1.99 fee before tonight: parcel-tracking-fee…"],
              },
            },
            {
              when: "Monday, 10:02 am",
              text: "She taps the link. The website looks like a real delivery company.",
              message: {
                kind: "screen",
                look: "page",
                address: "parcel-tracking-fee…",
                title: "Your parcel is waiting",
                lines: ["Delivery fee: €1.99", "Enter your name, your phone number and your bank card."],
              },
            },
            {
              when: "Monday, 10:05 am",
              text: "Martine pays, then forgets about it. The scammer now has her name, her phone number and her card.",
            },
            {
              when: "Thursday, 6 pm",
              text: "Her phone rings. The man is calm and polite.",
              message: {
                kind: "call",
                caller: "01 99 00 37 42",
                turns: [
                  { speaker: "caller", text: "Hello Martine, this is your bank. Someone is trying to pay with your card." },
                  { speaker: "you", text: "Oh no! What should I do?" },
                  { speaker: "caller", text: "Open your app and approve. That will block the payment." },
                ],
              },
            },
            {
              when: "Thursday, 6:10 pm",
              text: "Martine approves. In fact, she has just accepted a large purchase. The €1.99 text was there to prepare this call.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Why it works so well",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "card",
              title: "Why only €1.99?",
              text: "Such a small sum is not frightening. But to pay it, you have to give your card. That is what the scammer wants.",
            },
            {
              icon: "cart",
              title: "How do they know I am expecting a parcel?",
              text: "They do not know. They send the same text to a huge number of people. Some of them are bound to be expecting one.",
            },
            {
              icon: "phone",
              title: "Where did they find my number?",
              text: "Sometimes in a file stolen from a company or a public service. You did nothing wrong.",
            },
            {
              icon: "people",
              title: "Why does a real name sometimes appear?",
              text: "A scammer can copy a name or a number. The fake text can even land right below the real messages from your bank.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, many costumes",
          intro: "Parcel, health, bank: the story changes, the trap stays the same. Tap to see.",
          cards: [
            {
              icon: "heart",
              title: "The health card",
              message: {
                kind: "sms",
                sender: "06 39 98 57 03",
                lines: ["Health insurance: your carte Vitale expires tonight. Order the new one: my-card-to-renew…"],
              },
              text: "This is false: the French health card, the carte Vitale, has no expiry date.",
            },
            {
              icon: "lock",
              title: "The bank account",
              message: {
                kind: "sms",
                sender: "{bank|Your bank}",
                lines: ["A payment of €749 is in progress. Not you? Cancel here: cancel-my-payment…"],
              },
              text: "Fear makes people tap the link. Call your bank instead, with the number on the back of your card.",
            },
            {
              icon: "exclamation",
              title: "The refund",
              message: {
                kind: "sms",
                sender: "06 39 98 20 68",
                lines: ["Tax office: €164.20 is waiting for you. Fill in the form: my-refund-is-open…"],
              },
              text: "To refund you, the French tax office never asks you to fill in a form outside your personal account.",
            },
            {
              icon: "internet",
              title: "The subscription",
              message: {
                kind: "sms",
                sender: "06 39 98 84 17",
                lines: ["Your video subscription is suspended. Update your card within 24 hours: my-video-subscription…"],
              },
              text: "Open your app as usual. If there is a real problem, it will tell you.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "A link, money, a rush: just one of these signs is enough to stop.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "In this text, tap everything that looks suspicious to you.",
          frame: "sms",
          pieces: [
            { text: "06 39 98 73 15", isTrap: true, why: "An unknown mobile number. Nothing tells you who is really writing." },
            { text: "Hello, this is the electricity service.", isTrap: false, why: "This sentence is ordinary. But be careful: anyone can write it." },
            { text: "Your power will be cut off tonight at 8 pm.", isTrap: true, why: "They frighten you and rush you, so that you have no time to think." },
            { text: "You still have €3.40 to pay.", isTrap: true, why: "A small sum, to get your card number." },
            { text: "pay-my-bill-quickly…", isTrap: true, why: "The link opens a fake website. It is the main trap." },
            { text: "Thank you for your trust.", isTrap: false, why: "A polite phrase is not a trap. It proves nothing either." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal message?",
          intro: "Four texts arrive. Take your time.",
          items: [
            {
              context: "You have ordered a book.",
              message: { kind: "sms", sender: "Delivery", lines: ["Your parcel arrives tomorrow between 9 am and 12 noon. You have nothing to do."] },
              answer: false,
              why: "You were expecting this parcel. The message has no link, asks for no money and does not rush you.",
            },
            {
              message: {
                kind: "sms",
                sender: "06 39 98 31 90",
                lines: ["Health: €212.40 to be refunded. Give your bank card before midnight: my-care-refunded…"],
              },
              answer: true,
              why: "A link, a rush and your card number: everything is there.",
            },
            {
              context: "You are signing in to your account.",
              message: { kind: "sms", sender: "My account", lines: ["Your code is 48 29 13. Do not give it to anyone."] },
              answer: false,
              why: "You have just asked for this code. But if someone asks you for it, it is a scam.",
            },
            {
              context: "This text arrives right below the real messages from your bank.",
              message: {
                kind: "sms",
                sender: "{bank|Your bank}",
                lines: ["A new device is using your account. Block it here: secure-my-account…"],
              },
              answer: true,
              why: "The name can be copied. Do not use the link: call the number on the back of your card.",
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
              statement: "A text without spelling mistakes must be real.",
              answer: false,
              why: "Many scammers write very well. Look at what they ask for, not only at the mistakes.",
            },
            {
              statement: "In France, reporting a text to 33700 is free.",
              answer: true,
              why: "And it is useful: phone companies can go as far as closing the scammer’s number.",
            },
            {
              statement: "The little padlock proves that a website is honest.",
              answer: false,
              why: "It only means that nobody else can read what you send. A fake website can have a padlock too.",
            },
            {
              statement: "The French State sends a text when a fine is unpaid.",
              answer: false,
              why: "It never sends a text about an unpaid fine. A message like that is a scam.",
            },
            {
              statement: "You can check a message without tapping its link.",
              answer: true,
              why: "It is even the only good way: open your app, or type the address of the website yourself.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "When in doubt, I touch nothing. I check for myself.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "hand", title: "I touch nothing", text: "Not the link, not the number. And I do not reply." },
            {
              icon: "search",
              title: "I check for myself",
              text: "I open my app, or I type the address of the website. For a parcel, I look at the tracking in my order.",
            },
            {
              icon: "share",
              title: "I report it, then delete it",
              text: "In France, I forward the text to 33700 without adding anything. It is free.",
              help: [
                {
                  icon: "sms",
                  title: "How to do it on an iPhone",
                  steps: [
                    "Keep your finger on the message, next to the link.",
                    "Tap “More”.",
                    "Tap the arrow at the bottom of the screen.",
                    "Write 33700, then send.",
                  ],
                },
                {
                  icon: "sms",
                  title: "How to do it on another phone",
                  text: "The words change a little from one phone to another. Someone close can show you the first time.",
                  steps: [
                    "Keep your finger on the message, next to the link.",
                    "Tap “Forward”. If you cannot see it, tap the three small dots first.",
                    "Write 33700, then send.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "The text insists. What do you do?",
          message: {
            kind: "sms",
            sender: "06 39 98 66 52",
            lines: ["FINAL REMINDER: your parcel will be destroyed in 2 hours. Pay €2.50: final-parcel-reminder…"],
          },
          choices: [
            {
              text: "I tap the link, just to see",
              isSafe: false,
              result: "The fake website is a very good copy. The safest thing is never to open it, even out of curiosity.",
            },
            {
              text: "I reply: “Leave me alone”",
              isSafe: false,
              result: "It is tempting! But your reply shows the scammer that someone reads their messages.",
            },
            {
              text: "I forward it to 33700, then I delete it",
              isSafe: true,
              result: "You take no risk, and you help to protect others. A real delivery company does not rush you like this.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "It can happen to anyone. Act quickly, without shame. Tap your situation.",
          cards: [
            {
              icon: "internet",
              title: "I only tapped the link",
              steps: [
                "Close the page. Write nothing and install nothing.",
                "Delete the text, after forwarding it to 33700.",
                "In the days that follow, be wary of calls from “your bank”.",
              ],
            },
            {
              icon: "card",
              title: "I gave my card number",
              isEmergency: true,
              steps: [
                "Call your bank right away to block the card. The number is on the back of the card or on a statement.",
                "Keep the text and take a photo of the screen: they are evidence.",
                "Look at your accounts every day. Tell the bank about any purchase you do not recognise.",
                "Someone calls “from the bank”? Hang up, and call back yourself.",
              ],
            },
            {
              icon: "lock",
              title: "I gave a password",
              isEmergency: true,
              steps: [
                "Change this password right away, on the real website.",
                "Change it everywhere else you use the same one.",
                "If it was the one for your bank, call them.",
              ],
            },
            {
              icon: "exclamation",
              title: "I installed an app",
              isEmergency: true,
              steps: [
                "Put the phone in flight mode.",
                "Do not open your bank on this phone any more.",
                "Have the app removed by someone close who is comfortable with phones, or by a repairer you know.",
                "Change your passwords from another device.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "If “your bank” calls you after a text", text: "I am hanging up, and I will call the number on my card myself." },
            { to: "To your bank, if you gave your card", text: "I gave my card number on a fake website. I want to block it." },
            { to: "To someone close, when you hesitate", text: "I received a strange message. Can you look at it with me?" },
          ],
        },
      ],
    },
  ],
};
