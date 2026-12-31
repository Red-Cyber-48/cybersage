import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake prize draw on social networks, in full. Zélie is an invented celebrity.
 *
 * Where the facts come from:
 * - fake draws in the name of brands, on every network and messaging app, "delivery fees",
 *   the hidden monthly subscription: Cybermalveillance.gouv.fr, 2022 report and phishing pages
 * - nothing sensitive by private message, report to the platform: Ministry of the Economy
 * - getting rid of a hidden subscription: DGCCRF
 * - block the card, dispute the payment, refund: Service-Public F31324
 * - Pharos accepts reports about lottery scams: Service-Public F34800
 */
export const fakePrize: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Un cadeau ne se paie pas. Même 1 €, c’est non.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Brigitte",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Dimanche, 10 h",
              text: "Brigitte suit Zélie, une cuisinière célèbre sur internet. Zélie fait gagner un robot de cuisine. Brigitte participe.",
            },
            {
              when: "Dimanche, 10 h 20",
              text: "Déjà un message privé ! La photo est celle de Zélie.",
              message: {
                kind: "sms",
                app: "social",
                sender: "zelie_cuisine_cadeaux…",
                lines: [
                  "Bravo Brigitte ! Tu as gagné mon robot de cuisine !",
                  "Remplis vite ce formulaire pour le recevoir : cadeaux-de-zelie…",
                ],
              },
            },
            {
              when: "Dimanche, 10 h 25",
              text: "Le formulaire demande sa carte bancaire. Brigitte hésite.",
              message: {
                kind: "screen",
                look: "page",
                address: "cadeaux-de-zelie…",
                title: "Votre robot est réservé",
                lines: ["Livraison : 1,95 €", "Numéro de carte, date, trois chiffres au dos"],
              },
            },
            {
              when: "Dimanche, 10 h 30",
              text: "Elle va voir le vrai compte de Zélie. En haut, un avis : « De faux comptes vous écrivent. Je ne demande jamais d’argent. »",
            },
            {
              when: "Le lendemain",
              text: "Brigitte n’a rien payé. Son amie Danielle, si. Derrière les 1,95 € se cachait un abonnement de 49 € par mois.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Pourquoi cela marche si bien",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "people",
              title: "C’est quoi, un influenceur ?",
              text: "Une personne suivie par beaucoup de monde sur internet : cuisine, jardin, sport, voyages. Certains organisent de vrais concours.",
            },
            {
              icon: "camera",
              title: "Peut-on copier son compte ?",
              text: "Oui. L’escroc reprend sa photo, ses images et presque le même nom. Cela prend quelques minutes.",
            },
            {
              icon: "question",
              title: "Comment sait-il que j’ai joué ?",
              text: "Il lit les commentaires sous le vrai concours. Tout le monde peut les voir. Il écrit ensuite à chaque participant.",
            },
            {
              icon: "internet",
              title: "Est-ce seulement sur Instagram ?",
              text: "Non. C’est le même piège sur Facebook, TikTok, YouTube, Snapchat, X, WhatsApp ou Telegram. Et demain, sur une autre application.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "L’histoire change, le piège reste le même. Touchez pour voir.",
          cards: [
            {
              icon: "cart",
              title: "Le bon d’achat d’un magasin",
              message: {
                kind: "screen",
                look: "page",
                address: "anniversaire-magasin…",
                title: "200 € de courses offerts",
                lines: ["Répondez à trois questions, puis partagez avec dix amis."],
              },
              text: "Le magasin n’y est pour rien. Et en partageant, vous enverriez le piège à vos amis.",
            },
            {
              icon: "speaker",
              title: "Après votre commentaire",
              message: {
                kind: "sms",
                app: "social",
                sender: "Équipe du concours",
                lines: ["Vous êtes sélectionné ! Écrivez-nous sur une autre messagerie pour recevoir votre lot."],
              },
              text: "On vous fait changer d’application pour vous parler seul à seul, loin des autres.",
            },
            {
              icon: "heart",
              title: "L’ami qui a déjà gagné",
              message: {
                kind: "sms",
                app: "social",
                sender: "Karim (ami)",
                lines: ["J’ai reçu 300 € avec ce jeu ! Je t’inscris ? Donne-moi le code que tu vas recevoir."],
              },
              text: "Son compte est sans doute volé, et ce code ouvre le vôtre. Appelez Karim.",
            },
            {
              icon: "chart",
              title: "La célébrité qui double votre argent",
              message: {
                kind: "screen",
                look: "page",
                address: "en-direct-ce-soir…",
                title: "Envoyez 100 €, recevez 200 €",
                lines: ["Un chanteur connu remercie son public. Fin dans 15 minutes."],
              },
              text: "Personne ne double l’argent des autres. La vidéo peut être truquée, et l’argent ne revient pas.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Je lis le nom du compte, pas la photo.",
      screens: [
        {
          kind: "address",
          about: "account",
          title: "Vrai compte ou compte copié ?",
          intro: "La photo est la même partout. Seul le nom change, d’un tout petit détail.",
          examples: [
            {
              before: "",
              key: "zelie_cuisine",
              after: "…",
              isTrusted: true,
              comment: "C’est le nom que Zélie donne dans ses vidéos et sur son site.",
            },
            {
              before: "zelie_cuisine",
              key: "_cadeaux",
              after: "…",
              isTrusted: false,
              comment: "On a ajouté un mot à la fin.",
            },
            {
              before: "zel",
              key: "1",
              after: "e_cuisine…",
              isTrusted: false,
              comment: "Le chiffre 1 a remplacé la lettre i.",
            },
            {
              before: "zelie",
              key: ".",
              after: "cuisine…",
              isTrusted: false,
              comment: "Un point a remplacé le trait du bas.",
            },
          ],
          outro: "C’est difficile à voir, même avec de bons yeux. Le plus sûr : ne partez pas du message. Ouvrez vous-même le compte que vous suivez depuis longtemps.",
        },
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Zélie vous écrit. Touchez tout ce qui vous semble louche.",
          frame: "social",
          pieces: [
            {
              text: "Compte : zelie_cuisine_gagnants…",
              isTrap: true,
              why: "Un mot de plus que le vrai nom. C’est un compte copié.",
            },
            { text: "« Bonjour Brigitte ! »", isTrap: false, why: "Votre prénom est écrit sur votre profil. Il ne prouve rien, dans aucun sens." },
            {
              text: "« Paie 1,95 € pour la livraison. »",
              isTrap: true,
              why: "La petite somme sert à obtenir votre carte. C’est le signe le plus sûr.",
            },
            { text: "« Merci de suivre mes recettes. »", isTrap: false, why: "Une phrase banale. Le faux compte copie aussi le ton." },
            {
              text: "« Tu as 30 minutes, sinon je choisis quelqu’un d’autre. »",
              isTrap: true,
              why: "On vous presse pour que vous n’alliez pas voir le vrai compte.",
            },
            {
              text: "« N’en parle pas dans les commentaires. »",
              isTrap: true,
              why: "Les autres vous préviendraient. Un vrai gain n’a rien de secret.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou vrai concours ?",
          intro: "Quatre situations. Les vrais concours existent aussi.",
          items: [
            {
              context: "Vous avez joué chez votre boulangère. Vous suivez son compte depuis des années.",
              message: {
                kind: "sms",
                app: "social",
                sender: "Boulangerie du Marché",
                lines: ["Bravo, vous avez gagné la galette ! Elle vous attend à la boutique jusqu’à samedi."],
              },
              answer: false,
              why: "Vous avez joué, vous connaissez la boutique, et on ne vous demande ni argent, ni carte, ni code.",
            },
            {
              context: "Vous n’avez participé à aucun jeu.",
              message: {
                kind: "sms",
                app: "social",
                sender: "Service des gains",
                lines: ["Vous êtes notre 10 000e visiteur. Un téléphone vous attend : retirez-le ici, mon-lot…"],
              },
              answer: true,
              why: "On ne gagne pas à un jeu auquel on n’a pas joué.",
            },
            {
              context: "Vous regardez la vidéo d’un jardinier, sur le compte que vous suivez.",
              message: {
                kind: "screen",
                look: "page",
                title: "Résultat du concours",
                lines: ["Voici les trois gagnants. Je ne vous demanderai jamais d’argent ni de carte bancaire."],
              },
              answer: false,
              why: "Le résultat est public, sur le bon compte, et le jardinier prévient lui-même des faux messages.",
            },
            {
              message: {
                kind: "sms",
                app: "social",
                sender: "Carte carburant offerte",
                lines: ["Félicitations ! 500 € de carburant. Indiquez votre carte bancaire pour les frais d’envoi."],
              },
              answer: true,
              why: "Un gros cadeau contre une petite somme : c’est votre carte que l’on veut.",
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
              statement: "Payer 2 € de livraison, ce n’est pas un vrai risque.",
              answer: false,
              why: "Vous donnez votre numéro de carte. Derrière, il peut y avoir un abonnement cher, ou d’autres achats.",
            },
            {
              statement: "Un petit badge à côté du nom prouve que le compte est honnête.",
              answer: false,
              why: "Sur plusieurs réseaux, ce badge s’achète. Il aide un peu, mais il ne suffit pas.",
            },
            {
              statement: "Un compte suivi par des milliers de gens peut être un faux.",
              answer: true,
              why: "Les abonnés s’achètent, et un vrai compte peut être volé.",
            },
            {
              statement: "Je peux signaler un faux compte même si je n’ai rien perdu.",
              answer: true,
              why: "C’est même très utile : vous protégez les participants suivants.",
            },
            {
              statement: "Pour recevoir un lot, il est normal de donner un code reçu par SMS.",
              answer: false,
              why: "Un code sert à ouvrir un compte ou à payer. Il ne sert jamais à recevoir un cadeau.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je ne clique pas, je vais voir le vrai compte, et je signale le faux.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            {
              icon: "hand",
              title: "Je ne donne rien",
              text: "Ni carte, ni code, ni mot de passe, ni copie de mes papiers. Et je ne touche pas le lien.",
            },
            {
              icon: "search",
              title: "Je vais voir le vrai compte",
              text: "Je ferme le message, et j’ouvre moi-même le compte que je connais.",
              help: [
                {
                  icon: "people",
                  title: "Retrouver le vrai compte",
                  steps: [
                    "Ouvrez la liste des comptes que vous suivez déjà.",
                    "Vous ne le trouvez pas ? Passez par le site officiel de la personne ou de la marque.",
                    "Cherchez l’annonce du concours et la liste des gagnants. Rien n’en parle ? C’est un faux.",
                  ],
                },
                {
                  icon: "chart",
                  title: "Les signes d’un compte copié",
                  text: "Peu de publications, toutes très récentes. Des commentaires fermés. Un nom presque pareil. Mais un faux compte peut aussi être très soigné.",
                },
              ],
            },
            {
              icon: "exclamation",
              title: "Je signale, puis je bloque",
              text: "Le faux compte ne pourra plus m’écrire, et le réseau pourra le supprimer.",
              help: [
                {
                  icon: "hand",
                  title: "Le chemin pour signaler",
                  steps: [
                    "Ouvrez la page du faux compte, ou restez appuyé sur le message.",
                    "Touchez les trois petits points, le plus souvent en haut à droite.",
                    "Choisissez « Signaler », puis « Bloquer ».",
                    "Vous ne trouvez pas ? Demandez à un proche. Les menus changent selon les applications.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "« Zélie » insiste. Que faites-vous ?",
          message: {
            kind: "sms",
            app: "social",
            sender: "zelie_cuisine_cadeaux…",
            lines: ["Tu n’as pas encore payé la livraison ! Dans dix minutes, je donne ton robot à quelqu’un d’autre."],
          },
          choices: [
            {
              text: "Je paie vite, ce n’est que 1,95 €",
              isSafe: false,
              result: "Le vrai prix, c’est votre numéro de carte. L’abonnement caché commencerait aussitôt.",
            },
            {
              text: "Je lui demande une vidéo pour prouver que c’est elle",
              isSafe: false,
              result: "Bonne idée, mais une vidéo peut être truquée ou volée. Et l’escroc saurait que vous hésitez.",
            },
            {
              text: "Je ferme, et je vais voir le vrai compte de Zélie",
              isSafe: true,
              result: "Vous y lirez que Zélie n’a écrit à personne. Il ne reste qu’à signaler le faux compte.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Cela arrive à tout le monde, à tout âge. Touchez votre situation.",
          cards: [
            {
              icon: "card",
              title: "J’ai donné ma carte bancaire",
              isEmergency: true,
              steps: [
                "Appelez votre banque et faites bloquer la carte.",
                "Contestez les paiements que vous n’avez pas voulus.",
                "Regardez vos relevés pendant plusieurs mois : un abonnement peut se cacher derrière.",
                "Gardez les messages et des photos de l’écran, puis portez plainte.",
              ],
            },
            {
              icon: "lock",
              title: "J’ai donné un code ou un mot de passe",
              isEmergency: true,
              steps: [
                "Changez tout de suite le mot de passe du compte, et celui des comptes où vous utilisez le même.",
                "Prévenez vos contacts : l’escroc peut leur écrire sous votre nom.",
                "Vous ne pouvez plus entrer ? Utilisez l’aide « Compte piraté » de l’application.",
              ],
            },
            {
              icon: "home",
              title: "J’ai donné mon adresse et mon téléphone",
              steps: [
                "Votre argent n’est pas en danger pour l’instant.",
                "Attendez-vous à de faux appels et à de faux SMS. L’escroc connaîtra votre nom : cela ne prouve rien.",
              ],
            },
            {
              icon: "share",
              title: "J’ai partagé le faux concours",
              steps: [
                "Effacez la publication ou le message.",
                "Prévenez vos amis en une phrase : « C’était un faux, ne donnez pas votre carte. »",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À vous-même, avant de cliquer", text: "Est-ce que j’ai vraiment joué ? Et depuis quand un cadeau se paie-t-il ?" },
            { to: "À un ami qui partage un faux concours", text: "Attention, c’est un compte copié. Regarde bien son nom." },
            { to: "À votre banque", text: "J’ai donné ma carte pour un faux concours. Je veux la bloquer et contester le paiement." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "You never pay for a gift. Not even €1.",
      screens: [
        {
          kind: "story",
          title: "What happened to Brigitte",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Sunday, 10 am",
              text: "Brigitte follows Zélie, a famous cook on the internet. Zélie is giving away a food processor. Brigitte takes part.",
            },
            {
              when: "Sunday, 10:20 am",
              text: "A private message already! The photo is Zélie’s.",
              message: {
                kind: "sms",
                app: "social",
                sender: "zelie_cuisine_gifts…",
                lines: [
                  "Well done Brigitte! You have won my food processor!",
                  "Quickly fill in this form to receive it: gifts-from-zelie…",
                ],
              },
            },
            {
              when: "Sunday, 10:25 am",
              text: "The form asks for her bank card. Brigitte hesitates.",
              message: {
                kind: "screen",
                look: "page",
                address: "gifts-from-zelie…",
                title: "Your food processor is reserved",
                lines: ["Delivery: €1.95", "Card number, date, three digits on the back"],
              },
            },
            {
              when: "Sunday, 10:30 am",
              text: "She goes to Zélie’s real account. At the top, a notice: “Fake accounts are writing to you. I never ask for money.”",
            },
            {
              when: "The next day",
              text: "Brigitte paid nothing. Her friend Danielle did. Behind the €1.95 was a subscription of €49 a month.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Why it works so well",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "people",
              title: "What is an influencer?",
              text: "Someone many people follow on the internet: cooking, gardening, sport, travel. Some of them run real prize draws.",
            },
            {
              icon: "camera",
              title: "Can their account be copied?",
              text: "Yes. The scammer takes their photo, their pictures and almost the same name. It takes a few minutes.",
            },
            {
              icon: "question",
              title: "How do they know that I took part?",
              text: "They read the comments under the real draw. Everyone can see them. Then they write to each person.",
            },
            {
              icon: "internet",
              title: "Is it only on Instagram?",
              text: "No. It is the same trap on Facebook, TikTok, YouTube, Snapchat, X, WhatsApp or Telegram. And tomorrow, on another app.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, several costumes",
          intro: "The story changes, the trap stays the same. Tap to see.",
          cards: [
            {
              icon: "cart",
              title: "The voucher from a shop",
              message: {
                kind: "screen",
                look: "page",
                address: "shop-anniversary…",
                title: "€200 of free groceries",
                lines: ["Answer three questions, then share with ten friends."],
              },
              text: "The shop has nothing to do with it. And by sharing, you would send the trap to your friends.",
            },
            {
              icon: "speaker",
              title: "After your comment",
              message: {
                kind: "sms",
                app: "social",
                sender: "Prize draw team",
                lines: ["You have been selected! Write to us on another messaging app to receive your prize."],
              },
              text: "They make you change apps to talk to you alone, far from the others.",
            },
            {
              icon: "heart",
              title: "The friend who has already won",
              message: {
                kind: "sms",
                app: "social",
                sender: "Karim (friend)",
                lines: ["I got €300 with this game! Shall I sign you up? Give me the code you are about to receive."],
              },
              text: "His account is probably stolen, and this code opens yours. Call Karim.",
            },
            {
              icon: "chart",
              title: "The celebrity who doubles your money",
              message: {
                kind: "screen",
                look: "page",
                address: "live-tonight…",
                title: "Send €100, receive €200",
                lines: ["A famous singer thanks the audience. Ends in 15 minutes."],
              },
              text: "Nobody doubles other people’s money. The video may be fake, and the money does not come back.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "I read the name of the account, not the photo.",
      screens: [
        {
          kind: "address",
          about: "account",
          title: "Real account or copied account?",
          intro: "The photo is the same everywhere. Only the name changes, by one tiny detail.",
          examples: [
            {
              before: "",
              key: "zelie_cuisine",
              after: "…",
              isTrusted: true,
              comment: "This is the name Zélie gives in her videos and on her website.",
            },
            {
              before: "zelie_cuisine",
              key: "_gifts",
              after: "…",
              isTrusted: false,
              comment: "Someone added a word at the end.",
            },
            {
              before: "zel",
              key: "1",
              after: "e_cuisine…",
              isTrusted: false,
              comment: "The number 1 has replaced the letter i.",
            },
            {
              before: "zelie",
              key: ".",
              after: "cuisine…",
              isTrusted: false,
              comment: "A dot has replaced the underscore.",
            },
          ],
          outro: "It is hard to see, even with good eyes. The safest way: do not start from the message. Open for yourself the account you have followed for a long time.",
        },
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "Zélie writes to you. Tap everything that looks suspicious.",
          frame: "social",
          pieces: [
            { text: "Account: zelie_cuisine_winners…", isTrap: true, why: "One word more than the real name. It is a copied account." },
            { text: "“Hello Brigitte!”", isTrap: false, why: "Your first name is written on your profile. It proves nothing, one way or the other." },
            {
              text: "“Pay €1.95 for the delivery.”",
              isTrap: true,
              why: "The small sum is there to get your card. This is the surest sign.",
            },
            { text: "“Thank you for following my recipes.”", isTrap: false, why: "An ordinary sentence. The fake account copies the tone too." },
            {
              text: "“You have 30 minutes, or I will choose someone else.”",
              isTrap: true,
              why: "They rush you so that you do not go and see the real account.",
            },
            {
              text: "“Do not mention it in the comments.”",
              isTrap: true,
              why: "The others would warn you. A real prize is no secret.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or real prize draw?",
          intro: "Four situations. Real prize draws exist too.",
          items: [
            {
              context: "You took part at your bakery. You have followed its account for years.",
              message: {
                kind: "sms",
                app: "social",
                sender: "Market Bakery",
                lines: ["Well done, you have won the cake! It is waiting for you at the shop until Saturday."],
              },
              answer: false,
              why: "You took part, you know the shop, and nobody asks for money, a card or a code.",
            },
            {
              context: "You have not taken part in any game.",
              message: {
                kind: "sms",
                app: "social",
                sender: "Prize department",
                lines: ["You are our 10,000th visitor. A phone is waiting for you: collect it here, my-prize…"],
              },
              answer: true,
              why: "You cannot win a game you did not play.",
            },
            {
              context: "You are watching a gardener’s video, on the account you follow.",
              message: {
                kind: "screen",
                look: "page",
                title: "Result of the draw",
                lines: ["Here are the three winners. I will never ask you for money or a bank card."],
              },
              answer: false,
              why: "The result is public, on the right account, and the gardener warns people about fake messages.",
            },
            {
              message: {
                kind: "sms",
                app: "social",
                sender: "Free fuel card",
                lines: ["Congratulations! €500 of fuel. Enter your bank card for the postage."],
              },
              answer: true,
              why: "A large gift for a small sum: it is your card they want.",
            },
          ],
        },
        {
          kind: "series",
          question: "trueFalse",
          title: "True or false?",
          intro: "Five ideas we often hear.",
          items: [
            {
              statement: "Paying €2 for delivery is not a real risk.",
              answer: false,
              why: "You give your card number. Behind it, there may be an expensive subscription, or other purchases.",
            },
            {
              statement: "A small badge next to the name proves that the account is honest.",
              answer: false,
              why: "On several networks, this badge can be bought. It helps a little, but it is not enough.",
            },
            {
              statement: "An account followed by thousands of people can be a fake.",
              answer: true,
              why: "Followers can be bought, and a real account can be stolen.",
            },
            {
              statement: "I can report a fake account even if I have lost nothing.",
              answer: true,
              why: "It is very useful: you protect the next people who take part.",
            },
            {
              statement: "To receive a prize, it is normal to give a code received by text.",
              answer: false,
              why: "A code is used to open an account or to pay. It is never used to receive a gift.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I do not click, I go to the real account, and I report the fake one.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            {
              icon: "hand",
              title: "I give nothing",
              text: "No card, no code, no password, no copy of my papers. And I do not tap the link.",
            },
            {
              icon: "search",
              title: "I go to the real account",
              text: "I close the message, and I open for myself the account I know.",
              help: [
                {
                  icon: "people",
                  title: "Find the real account",
                  steps: [
                    "Open the list of accounts you already follow.",
                    "You cannot find it? Go through the official website of the person or the brand.",
                    "Look for the draw and the list of winners. Nothing about it? It is a fake.",
                  ],
                },
                {
                  icon: "chart",
                  title: "The signs of a copied account",
                  text: "Few posts, all very recent. Comments turned off. A name that is almost the same. But a fake account can also look very neat.",
                },
              ],
            },
            {
              icon: "exclamation",
              title: "I report, then I block",
              text: "The fake account can no longer write to me, and the network can delete it.",
              help: [
                {
                  icon: "hand",
                  title: "How to report it",
                  steps: [
                    "Open the page of the fake account, or press and hold the message.",
                    "Tap the three small dots, most often at the top right.",
                    "Choose “Report”, then “Block”.",
                    "You cannot find it? Ask someone close. The menus change from one app to another.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "“Zélie” insists. What do you do?",
          message: {
            kind: "sms",
            app: "social",
            sender: "zelie_cuisine_gifts…",
            lines: ["You have not paid for the delivery yet! In ten minutes, I will give your prize to someone else."],
          },
          choices: [
            {
              text: "I pay quickly, it is only €1.95",
              isSafe: false,
              result: "The real price is your card number. The hidden subscription would start at once.",
            },
            {
              text: "I ask her for a video to prove that it is her",
              isSafe: false,
              result: "A good idea, but a video can be faked or stolen. And the scammer would know that you are hesitating.",
            },
            {
              text: "I close, and I go to Zélie’s real account",
              isSafe: true,
              result: "You will read there that Zélie wrote to nobody. All that is left is to report the fake account.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it has already happened?",
          intro: "It happens to everyone, at any age. Tap your situation.",
          cards: [
            {
              icon: "card",
              title: "I gave my bank card",
              isEmergency: true,
              steps: [
                "Call your bank and have the card blocked.",
                "Dispute the payments you did not want.",
                "Check your statements for several months: a subscription may be hiding behind it.",
                "Keep the messages and photos of the screen, then report it to the police.",
              ],
            },
            {
              icon: "lock",
              title: "I gave a code or a password",
              isEmergency: true,
              steps: [
                "Change the password of the account right away, and of any account where you use the same one.",
                "Warn your contacts: the scammer may write to them in your name.",
                "You can no longer get in? Use the “Hacked account” help of the app.",
              ],
            },
            {
              icon: "home",
              title: "I gave my address and my phone number",
              steps: [
                "Your money is not in danger for now.",
                "Expect fake calls and fake texts. The scammer will know your name: it proves nothing.",
              ],
            },
            {
              icon: "share",
              title: "I shared the fake prize draw",
              steps: [
                "Delete the post or the message.",
                "Warn your friends in one sentence: “It was a fake, do not give your card.”",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them aloud. They will come naturally when you need them.",
          phrases: [
            { to: "To yourself, before you click", text: "Did I really take part? And since when do you pay for a gift?" },
            { to: "To a friend who shares a fake draw", text: "Careful, this is a copied account. Look closely at its name." },
            { to: "To your bank", text: "I gave my card for a fake prize draw. I want to block it and dispute the payment." },
          ],
        },
      ],
    },
  ],
};
