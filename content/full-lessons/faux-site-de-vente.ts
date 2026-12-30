import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake online shop, in full.
 *
 * Where the facts come from:
 * - what a fake shop is, THESEE for a report or a complaint, fake adverts between private persons: Service-Public F34000
 * - 14 days to change your mind: Service-Public F10485
 * - the fake buyer who sends a link: Service-Public A19102
 * - checks before buying, the padlock proves nothing about the seller: Ministry of the Economy
 * - block the card, refund: Service-Public F31324
 */
export const fakeShop: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Un beau site se fabrique en une journée. Un bon vendeur se vérifie.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Monique",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Jeudi, 21 h",
              text: "Monique lit les nouvelles. Une publicité montre la cafetière dont elle rêve.",
              message: {
                kind: "screen",
                look: "page",
                address: "cafetieres-destockage…",
                title: "FERMETURE DU MAGASIN : -75 %",
                lines: ["Machine à café : 89 € au lieu de 359 €", "Plus que 2 en stock. Fin dans 07:21."],
              },
            },
            { when: "Jeudi, 21 h 05", text: "Les avis sont tous à cinq étoiles, et il y a un petit cadenas. Monique paie avec sa carte." },
            {
              when: "Une semaine plus tard",
              text: "Rien n’arrive. Elle écrit au service client.",
              message: {
                kind: "email",
                senderName: "Service client",
                senderAddress: "aide@cafetieres-destockage…",
                subject: "Votre commande",
                lines: ["Votre colis est retardé. Merci de patienter encore 30 jours."],
              },
            },
            { when: "Trois semaines plus tard", text: "Le site a disparu. On lui demandait de patienter pour gagner du temps." },
            {
              when: "Le même jour",
              text: "Monique appelle sa banque, conteste le paiement et porte plainte en ligne. Elle avait gardé tous ses e-mails : cela aide beaucoup.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Pourquoi cela marche si bien",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "internet",
              title: "Pourquoi le site est-il si beau ?",
              text: "Les photos et les textes sont copiés sur une vraie boutique. Les avis sont écrits par l’escroc.",
            },
            {
              icon: "clock",
              title: "À quoi sert le compte à rebours ?",
              text: "À vous empêcher de comparer. Revenez demain : le plus souvent, il aura recommencé.",
            },
            {
              icon: "lock",
              title: "Et le petit cadenas ?",
              text: "Il dit que personne d’autre ne peut lire ce que vous envoyez. Il ne dit pas à qui vous l’envoyez.",
            },
            {
              icon: "search",
              title: "Pourquoi cette publicité sur un site sérieux ?",
              text: "Un site d’information ne choisit pas une par une les publicités affichées. Une publicité n’est jamais une garantie.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "On peut être piégé en achetant, mais aussi en vendant. Touchez pour voir.",
          cards: [
            {
              icon: "car",
              title: "L’annonce trop belle",
              message: {
                kind: "sms",
                sender: "Vendeur de la voiture",
                lines: ["Beaucoup de gens la veulent. Versez 500 € par virement et je vous la réserve."],
              },
              text: "On ne verse rien pour une voiture que l’on n’a pas vue. Elle n’existe peut-être pas.",
            },
            {
              icon: "cart",
              title: "Le faux acheteur",
              message: {
                kind: "sms",
                sender: "Acheteur du buffet",
                lines: ["Je prends votre buffet ! Cliquez ici pour recevoir mon argent : recevoir-mon-paiement…"],
              },
              text: "Le lien ouvre une fausse page de banque. Pour être payé, vous n’avez jamais à donner vos codes.",
            },
            {
              icon: "heart",
              title: "Le faux jeu-concours",
              message: {
                kind: "screen",
                look: "page",
                address: "gagnez-un-telephone…",
                title: "Vous avez gagné un téléphone !",
                lines: ["Payez seulement 2 € de livraison."],
              },
              text: "La petite somme sert à obtenir votre carte. Elle peut cacher un abonnement cher.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Un prix trop bas, un vendeur invisible : je n’achète pas.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Sur cette boutique, touchez tout ce qui vous semble louche.",
          frame: "page",
          pieces: [
            { text: "Aspirateur robot, garantie 2 ans", isTrap: false, why: "La garantie de 2 ans est normale. Reste à savoir qui vend." },
            { text: "39 € au lieu de 379 €", isTrap: true, why: "Personne ne vend dix fois moins cher sans raison." },
            { text: "Encore 3 minutes pour en profiter", isTrap: true, why: "On vous presse pour que vous ne compariez pas." },
            {
              text: "Paiement par virement uniquement",
              isTrap: true,
              why: "Un virement est très difficile à récupérer. C’est un signe très fort.",
            },
            { text: "Livraison à domicile", isTrap: false, why: "C’est banal pour une boutique en ligne." },
            {
              text: "Contact : formulaire seulement",
              isTrap: true,
              why: "Ni nom, ni adresse, ni téléphone. En cas de problème, il n’y aura personne.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou boutique normale ?",
          intro: "Quatre situations. Prenez votre temps.",
          items: [
            {
              context: "Vous avez tapé vous-même l’adresse d’un magasin où vous allez souvent.",
              message: {
                kind: "screen",
                look: "page",
                address: "Site de votre magasin",
                title: "Soldes : -20 % sur les draps",
                lines: ["Retrait gratuit en magasin. Retour possible."],
              },
              answer: false,
              why: "Vous connaissez ce magasin, et vous avez pris le chemin vous-même. La remise est raisonnable.",
            },
            {
              context: "Vous voyez cette publicité sur un réseau social.",
              message: {
                kind: "screen",
                look: "page",
                address: "chaussures-cuir-atelier…",
                title: "Notre atelier familial ferme...",
                lines: ["Dernières paires à 19 €. Merci pour ces 40 ans !"],
              },
              answer: true,
              why: "L’histoire touche le cœur, et le prix fait le reste. Cherchez le nom du site avec le mot « arnaque ».",
            },
            {
              context: "Vous vendez une table sur un site d’annonces.",
              message: {
                kind: "sms",
                sender: "Acheteur",
                lines: ["Bonjour, je peux venir la voir samedi matin et vous payer sur place ?"],
              },
              answer: false,
              why: "L’acheteur veut voir la table et vient sur place. Faites-vous accompagner si vous préférez.",
            },
            {
              message: {
                kind: "sms",
                sender: "Acheteur",
                lines: ["Je vous ai payé 80 € de trop. Renvoyez-moi la différence tout de suite, s’il vous plaît."],
              },
              answer: true,
              why: "Regardez votre compte : l’argent n’est sans doute jamais arrivé. Ne renvoyez rien.",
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
              statement: "Un site avec un cadenas est un site honnête.",
              answer: false,
              why: "Les faux sites ont aussi leur cadenas. Il protège la liaison, pas l’acheteur.",
            },
            {
              statement: "En France, on a en général 14 jours pour changer d’avis après un achat en ligne.",
              answer: true,
              why: "C’est la loi, sauf pour certains produits. Un vrai vendeur l’explique sur son site.",
            },
            {
              statement: "Pour recevoir de l’argent, je dois donner mes codes bancaires.",
              answer: false,
              why: "Jamais. Vos codes servent à faire sortir l’argent, pas à le faire entrer.",
            },
            {
              statement: "Les avis écrits sur le site suffisent pour me décider.",
              answer: false,
              why: "Le vendeur peut les inventer. Cherchez des avis ailleurs.",
            },
            {
              statement: "Un vrai vendeur donne son nom et son adresse.",
              answer: true,
              why: "Ils sont tout en bas du site, dans les « mentions légales ». S’ils manquent, partez.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "J’attends demain, et je cherche qui vend.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            {
              icon: "clock",
              title: "J’attends une nuit",
              text: "Une vraie bonne affaire sera encore là demain. Et je peux en parler autour de moi.",
            },
            {
              icon: "search",
              title: "Je cherche le vendeur",
              text: "Son nom, son adresse, et ce que l’on dit de lui ailleurs.",
              help: [
                {
                  icon: "search",
                  title: "Vérifier un site en trois minutes",
                  steps: [
                    "Allez tout en bas de la page. Ouvrez « mentions légales ».",
                    "Notez le nom et l’adresse de la société. Rien ? N’achetez pas.",
                    "Dans un moteur de recherche, tapez le nom du site, puis le mot « arnaque ».",
                    "Comparez le prix sur deux boutiques que vous connaissez.",
                  ],
                },
              ],
            },
            {
              icon: "card",
              title: "Je paie prudemment",
              text: "Par carte, sur un site que j’ai vérifié. Jamais par virement ou carte cadeau à un inconnu.",
            },
          ],
        },
        {
          kind: "choice",
          title: "L’offre se termine dans 4 minutes. Que faites-vous ?",
          message: {
            kind: "screen",
            look: "page",
            address: "matelas-prix-usine…",
            title: "Matelas de luxe : 99 € au lieu de 890 €",
            lines: ["12 personnes regardent cet article. Fin dans 04:00."],
          },
          choices: [
            {
              text: "J’achète vite, je me renseignerai après",
              isSafe: false,
              result: "Après, votre carte est déjà chez l’escroc. On vérifie toujours avant.",
            },
            {
              text: "Je ferme la page, et je compare demain",
              isSafe: true,
              result: "Rien ne presse pour un matelas. Si le site est honnête, il sera encore là.",
            },
            {
              text: "J’achète un petit article pour tester",
              isSafe: false,
              result: "Même pour 5 €, vous donnez le numéro de votre carte.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Ces sites trompent des gens très prudents. Agissez vite, sans honte. Touchez votre situation.",
          cards: [
            {
              icon: "card",
              title: "J’ai payé par carte",
              isEmergency: true,
              steps: [
                "Appelez votre banque : bloquez la carte, et contestez le paiement.",
                "Gardez la commande, les e-mails et l’adresse du site.",
                "Portez plainte en ligne, avec le service officiel THESEE. Il se trouve sur service-public.gouv.fr.",
              ],
            },
            {
              icon: "share",
              title: "J’ai payé par virement",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite. Demandez si le virement peut encore être arrêté.",
                "Gardez le numéro du compte où l’argent est parti.",
                "Portez plainte.",
              ],
            },
            {
              icon: "cart",
              title: "J’ai reçu autre chose",
              steps: [
                "Gardez l’objet et l’emballage, et prenez-les en photo.",
                "Écrivez au vendeur pour demander le remboursement.",
                "Sans réponse en France, signalez-le sur SignalConso, et parlez-en à votre banque.",
              ],
            },
            {
              icon: "lock",
              title: "Un faux acheteur a eu mes codes",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite.",
                "Changez votre code et votre mot de passe.",
                "Demandez le remboursement de tout paiement que vous n’avez pas accepté.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À un vendeur pressé", text: "Je ne paie pas avant d’avoir vu. Si c’est trop tard, tant pis." },
            { to: "À un acheteur qui envoie un lien", text: "Je n’ouvre pas de lien. Vous me payez sur place, ou par le site d’annonces." },
            { to: "À votre banque", text: "J’ai commandé sur un faux site. Je veux contester ce paiement." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "A nice website can be made in a day. A good seller can be checked.",
      screens: [
        {
          kind: "story",
          title: "What happened to Monique",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Thursday, 9 pm",
              text: "Monique is reading the news. An advert shows the coffee machine she dreams of.",
              message: {
                kind: "screen",
                look: "page",
                address: "coffee-clearance…",
                title: "SHOP CLOSING DOWN: -75%",
                lines: ["Coffee machine: €89 instead of €359", "Only 2 left in stock. Ends in 07:21."],
              },
            },
            {
              when: "Thursday, 9:05 pm",
              text: "All the reviews have five stars, and there is a little padlock. Monique pays with her card.",
            },
            {
              when: "One week later",
              text: "Nothing arrives. She writes to customer service.",
              message: {
                kind: "email",
                senderName: "Customer service",
                senderAddress: "help@coffee-clearance…",
                subject: "Your order",
                lines: ["Your parcel is delayed. Please wait another 30 days."],
              },
            },
            { when: "Three weeks later", text: "The website is gone. They asked her to wait in order to gain time." },
            {
              when: "The same day",
              text: "Monique calls her bank, disputes the payment and makes a complaint online. She had kept all her emails: it helps a lot.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Why it works so well",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "internet",
              title: "Why does the website look so good?",
              text: "The photos and texts are copied from a real shop. The reviews are written by the scammer.",
            },
            {
              icon: "clock",
              title: "What is the countdown for?",
              text: "To stop you from comparing. Come back tomorrow: most of the time, it will have started again.",
            },
            {
              icon: "lock",
              title: "What about the little padlock?",
              text: "It says that nobody else can read what you send. It does not say who you are sending it to.",
            },
            {
              icon: "search",
              title: "Why this advert on a serious website?",
              text: "A news website does not choose its adverts one by one. An advert is never a guarantee.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, many costumes",
          intro: "You can be caught when buying, but also when selling. Tap to see.",
          cards: [
            {
              icon: "car",
              title: "The advert that is too good",
              message: { kind: "sms", sender: "Car seller", lines: ["Many people want it. Transfer €500 and I will keep it for you."] },
              text: "You pay nothing for a car you have not seen. It may not exist.",
            },
            {
              icon: "cart",
              title: "The fake buyer",
              message: {
                kind: "sms",
                sender: "Sideboard buyer",
                lines: ["I will take your sideboard! Click here to receive my money: receive-my-payment…"],
              },
              text: "The link opens a fake bank page. To be paid, you never have to give your codes.",
            },
            {
              icon: "heart",
              title: "The fake competition",
              message: {
                kind: "screen",
                look: "page",
                address: "win-a-phone…",
                title: "You have won a phone!",
                lines: ["Pay only €2 for delivery."],
              },
              text: "The small sum is there to get your card. It may hide an expensive subscription.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "A price too low, an invisible seller: I do not buy.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "In this shop, tap everything that looks suspicious to you.",
          frame: "page",
          pieces: [
            {
              text: "Robot vacuum cleaner, 2-year guarantee",
              isTrap: false,
              why: "A 2-year guarantee is normal. The question is who is selling.",
            },
            { text: "€39 instead of €379", isTrap: true, why: "Nobody sells at a tenth of the price for no reason." },
            { text: "Only 3 minutes left", isTrap: true, why: "They rush you so that you do not compare." },
            {
              text: "Payment by bank transfer only",
              isTrap: true,
              why: "A transfer is very hard to get back. This is a very strong sign.",
            },
            { text: "Home delivery", isTrap: false, why: "This is ordinary for an online shop." },
            {
              text: "Contact: form only",
              isTrap: true,
              why: "No name, no address, no phone. If there is a problem, nobody will be there.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal shop?",
          intro: "Four situations. Take your time.",
          items: [
            {
              context: "You typed the address of a shop you often visit yourself.",
              message: {
                kind: "screen",
                look: "page",
                address: "Your shop’s website",
                title: "Sale: -20% on bed sheets",
                lines: ["Free collection in the shop. Returns possible."],
              },
              answer: false,
              why: "You know this shop, and you went there your own way. The discount is reasonable.",
            },
            {
              context: "You see this advert on a social network.",
              message: {
                kind: "screen",
                look: "page",
                address: "leather-shoes-workshop…",
                title: "Our family workshop is closing...",
                lines: ["Last pairs at €19. Thank you for these 40 years!"],
              },
              answer: true,
              why: "The story touches the heart, and the price does the rest. Search for the name of the website with the word “scam”.",
            },
            {
              context: "You are selling a table on a classified ads website.",
              message: { kind: "sms", sender: "Buyer", lines: ["Hello, can I come and see it on Saturday morning, and pay you there?"] },
              answer: false,
              why: "The buyer wants to see the table and comes in person. Have someone with you if you prefer.",
            },
            {
              message: { kind: "sms", sender: "Buyer", lines: ["I paid you €80 too much. Please send me the difference right away."] },
              answer: true,
              why: "Look at your account: the money probably never arrived. Send nothing back.",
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
              statement: "A website with a padlock is an honest website.",
              answer: false,
              why: "Fake websites have a padlock too. It protects the connection, not the buyer.",
            },
            {
              statement: "In France, you usually have 14 days to change your mind after buying online.",
              answer: true,
              why: "It is the law, except for some products. A real seller explains it on the website.",
            },
            {
              statement: "To receive money, I must give my bank codes.",
              answer: false,
              why: "Never. Your codes are for sending money out, not for bringing it in.",
            },
            {
              statement: "The reviews on the website are enough to decide.",
              answer: false,
              why: "The seller can make them up. Look for reviews elsewhere.",
            },
            {
              statement: "A real seller gives a name and an address.",
              answer: true,
              why: "They are at the very bottom of the website, under “mentions légales” in France. If they are missing, leave.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I wait until tomorrow, and I find out who is selling.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            {
              icon: "clock",
              title: "I wait one night",
              text: "A real bargain will still be there tomorrow. And I can talk about it with others.",
            },
            {
              icon: "search",
              title: "I look for the seller",
              text: "The name, the address, and what people say elsewhere.",
              help: [
                {
                  icon: "search",
                  title: "Check a website in three minutes",
                  steps: [
                    "Go to the very bottom of the page. In France, open “mentions légales”.",
                    "Note the name and address of the company. Nothing? Do not buy.",
                    "In a search engine, type the name of the website, then the word “scam”.",
                    "Compare the price in two shops you know.",
                  ],
                },
              ],
            },
            {
              icon: "card",
              title: "I pay carefully",
              text: "By card, on a website I have checked. Never by transfer or gift card to a stranger.",
            },
          ],
        },
        {
          kind: "choice",
          title: "The offer ends in 4 minutes. What do you do?",
          message: {
            kind: "screen",
            look: "page",
            address: "mattress-factory-price…",
            title: "Luxury mattress: €99 instead of €890",
            lines: ["12 people are looking at this item. Ends in 04:00."],
          },
          choices: [
            {
              text: "I buy quickly, I will find out more later",
              isSafe: false,
              result: "By then, the scammer already has your card. Always check first.",
            },
            {
              text: "I close the page, and I compare tomorrow",
              isSafe: true,
              result: "There is no hurry for a mattress. If the website is honest, it will still be there.",
            },
            { text: "I buy a small item as a test", isSafe: false, result: "Even for €5, you give your card number." },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "These websites fool very careful people. Act quickly, without shame. Tap your situation.",
          cards: [
            {
              icon: "card",
              title: "I paid by card",
              isEmergency: true,
              steps: [
                "Call your bank: block the card, and dispute the payment.",
                "Keep the order, the emails and the address of the website.",
                "In France, make a complaint online with the official THESEE service, on service-public.gouv.fr.",
              ],
            },
            {
              icon: "share",
              title: "I paid by bank transfer",
              isEmergency: true,
              steps: [
                "Call your bank right away. Ask whether the transfer can still be stopped.",
                "Keep the number of the account the money went to.",
                "Make a police complaint.",
              ],
            },
            {
              icon: "cart",
              title: "I received something else",
              steps: [
                "Keep the item and the packaging, and take a photo of them.",
                "Write to the seller to ask for a refund.",
                "In France, if there is no answer, report it on SignalConso, and talk to your bank.",
              ],
            },
            {
              icon: "lock",
              title: "A fake buyer got my codes",
              isEmergency: true,
              steps: [
                "Call your bank right away.",
                "Change your code and your password.",
                "Ask for a refund of any payment you did not accept.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To a seller in a hurry", text: "I do not pay before I have seen it. If it is too late, never mind." },
            { to: "To a buyer who sends a link", text: "I do not open links. You pay me in person, or through the ads website." },
            { to: "To your bank", text: "I ordered from a fake website. I want to dispute this payment." },
          ],
        },
      ],
    },
  ],
};
