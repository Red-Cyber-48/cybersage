import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The stolen WhatsApp account, in full.
 *
 * Where the facts come from:
 * - the fake vote, the code that adds a device, what the scammers do next: Cybermalveillance.gouv.fr
 * - unknown devices to disconnect, contacts to warn: Cybermalveillance.gouv.fr
 * - getting the account back with the text code, the seven days, the names of the menus: WhatsApp help centre
 * - two-step verification: a password now replaces the old six-digit PIN: WhatsApp help centre
 */
export const stolenAccount: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Un code est une clé. Je ne la donne à personne.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Odile",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Dimanche, 10 h",
              text: "Odile reçoit un message de Françoise, une amie de longue date.",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Françoise",
                lines: [
                  "Coucou ! La fille d’une amie participe à un concours de danse.",
                  "Tu peux voter pour elle ? Cela prend une minute : vote-concours-danse…",
                ],
              },
            },
            {
              when: "Dimanche, 10 h 05",
              text: "La page est jolie. Odile écrit son numéro.",
              message: {
                kind: "screen",
                look: "page",
                address: "vote-concours-danse…",
                title: "Votez pour Léa",
                lines: ["Écrivez votre numéro WhatsApp, puis recopiez dans WhatsApp le code affiché ici."],
              },
            },
            {
              when: "Dimanche, 10 h 06",
              text: "Odile recopie le code. Elle croit voter. En vérité, elle vient d’ouvrir son compte à un inconnu.",
            },
            { when: "Dimanche, 10 h 10", text: "Rien ne change sur son téléphone. WhatsApp marche comme d’habitude. Elle n’y pense plus." },
            {
              when: "Dimanche, 18 h",
              text: "Son fils l’appelle, inquiet.",
              message: {
                kind: "call",
                caller: "Thomas (mon fils)",
                turns: [
                  { speaker: "caller", text: "Maman, pourquoi me demandes-tu 500 € par message ?" },
                  { speaker: "you", text: "Mais je ne t’ai rien demandé !" },
                ],
              },
            },
            {
              when: "Dimanche, 18 h 10",
              text: "Ils regardent les réglages ensemble : un appareil inconnu est connecté. Ils le déconnectent, puis préviennent tout le monde. Personne n’a payé.",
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
              title: "Le message vient-il vraiment de mon amie ?",
              text: "Il vient souvent de son compte, mais pas d’elle. On le lui a volé de la même façon, et elle ne le sait peut-être pas.",
            },
            {
              icon: "lock",
              title: "À quoi sert ce code ?",
              text: "À ouvrir votre WhatsApp sur un autre appareil : celui de l’escroc. Il ne sert jamais à voter.",
            },
            {
              icon: "search",
              title: "Pourquoi ne voit-on rien ?",
              text: "Votre WhatsApp peut continuer à marcher. L’escroc lit et écrit en même temps que vous, sans bruit.",
            },
            {
              icon: "card",
              title: "Que gagne l’escroc ?",
              text: "Il demande de l’argent à vos contacts, sous votre nom. Parfois, il en réclame aussi pour vous rendre le compte.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "L’histoire change, le piège reste le même : un code. Touchez pour voir.",
          cards: [
            {
              icon: "sms",
              title: "Le code envoyé « par erreur »",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Monique",
                lines: ["Coucou, je t’ai envoyé un code à six chiffres par erreur. Tu peux me le redonner ?"],
              },
              text: "Il n’y a pas d’erreur : ce code ouvre votre compte à vous. Gardez-le.",
            },
            {
              icon: "exclamation",
              title: "La fausse assistance",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Assistance du compte",
                lines: ["Votre compte sera supprimé ce soir. Pour le garder, envoyez-nous le code reçu par SMS."],
              },
              text: "Le vrai service n’a pas besoin de votre code. Personne n’en a besoin, sauf vous.",
            },
            {
              icon: "heart",
              title: "La bourse pour un étudiant",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Bernard",
                lines: ["Mon neveu peut gagner une bourse d’études. Il lui manque dix votes ! C’est ici : vote-bourse-etudes…"],
              },
              text: "Une bonne cause, un ami, un petit service. C’est le même faux vote.",
            },
            {
              icon: "card",
              title: "L’ami qui a besoin d’argent",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Jean-Paul",
                lines: ["Je suis à la caisse et ma carte est bloquée. Tu peux m’envoyer 300 € ? Je te rends tout demain."],
              },
              text: "C’est la suite de l’arnaque : le compte de Jean-Paul est sans doute volé. Appelez-le.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Un ami + un lien + un code = je l’appelle.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Une amie vous écrit. Touchez tout ce qui vous semble louche.",
          frame: "chat",
          pieces: [
            { text: "Coucou, j’espère que tu vas bien !", isTrap: false, why: "Une phrase banale. Elle ne prouve ni le bien, ni le mal." },
            {
              text: "Vote vite, c’est fini dans une heure.",
              isTrap: true,
              why: "On vous presse pour que vous ne réfléchissiez pas.",
            },
            {
              text: "C’est ici : vote-concours-danse…",
              isTrap: true,
              why: "Un lien que vous n’attendiez pas, même s’il vient d’une amie.",
            },
            {
              text: "Il faut juste ton numéro et un code.",
              isTrap: true,
              why: "Aucun concours n’a besoin d’un code WhatsApp. C’est le signe le plus sûr.",
            },
            {
              text: "Ne m’appelle pas, je suis occupée.",
              isTrap: true,
              why: "Un appel ferait tomber le mensonge. C’est justement ce qu’il faut faire.",
            },
            { text: "Merci, bonne journée !", isTrap: false, why: "Les escrocs aussi savent être polis." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou message normal ?",
          intro: "Quatre situations. Lisez bien ce qui s’est passé avant.",
          items: [
            {
              context: "Vous avez passé la journée d’hier avec votre fils.",
              message: { kind: "sms", app: "whatsapp", sender: "Thomas", lines: ["Voici les photos d’hier. Les petits t’embrassent !"] },
              answer: false,
              why: "Vous savez de quoi il parle, et il ne demande rien.",
            },
            {
              context: "Vous n’avez rien demandé.",
              message: { kind: "sms", sender: "WhatsApp", lines: ["Votre code : 481-207. Ne le partagez avec personne."] },
              answer: true,
              why: "Quelqu’un essaie d’ouvrir votre compte. Gardez ce code pour vous, et il restera dehors.",
            },
            {
              context: "Vous installez WhatsApp sur votre nouveau téléphone. Vous venez d’écrire votre numéro.",
              message: { kind: "sms", sender: "WhatsApp", lines: ["Votre code : 350-916. Ne le partagez avec personne."] },
              answer: false,
              why: "C’est vous qui l’avez demandé. Écrivez-le dans l’application, et ne le donnez à personne.",
            },
            {
              context: "Ce message vient du compte d’une voisine.",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Nicole",
                lines: ["Je n’arrive plus à ouvrir mon compte. Je peux recevoir mon code chez toi ? Tu me le donnes dès qu’il arrive."],
              },
              answer: true,
              why: "Le code qui arrive chez vous est toujours le vôtre. Appelez Nicole pour la prévenir.",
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
              statement: "Un ami peut m’envoyer une arnaque sans le savoir.",
              answer: true,
              why: "Si son compte est volé, l’escroc écrit à sa place.",
            },
            {
              statement: "Si WhatsApp marche normalement, mon compte est en sécurité.",
              answer: false,
              why: "Un autre appareil peut être connecté sans bruit. Un coup d’œil dans les réglages suffit pour le savoir.",
            },
            {
              statement: "Je peux donner un code à un proche que je connais bien.",
              answer: false,
              why: "Un code ne se donne à personne. Et derrière le nom de ce proche, il y a peut-être un escroc.",
            },
            {
              statement: "On peut ajouter un mot de passe pour mieux protéger son compte.",
              answer: true,
              why: "Cela s’appelle la vérification en deux étapes. Vous seul connaissez ce mot de passe.",
            },
            {
              statement: "Un compte volé est perdu pour toujours.",
              answer: false,
              why: "Le plus souvent, on le reprend avec un code envoyé sur son propre téléphone.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je garde mes codes, et je regarde qui est connecté.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            {
              icon: "hand",
              title: "Je garde le code pour moi",
              text: "Je ne le donne à personne. Et je ne recopie jamais un code affiché par un site.",
            },
            {
              icon: "phone",
              title: "J’appelle mon ami",
              text: "De vive voix. S’il n’a rien envoyé, son compte est volé, et je viens de le lui apprendre.",
            },
            {
              icon: "lock",
              title: "Je protège mon compte",
              text: "Deux réglages, à faire une seule fois. Un proche peut vous aider.",
              help: [
                {
                  icon: "search",
                  title: "Voir qui est connecté",
                  steps: [
                    "Ouvrez WhatsApp. Sur Android, touchez les trois petits points, en haut. Sur iPhone, touchez « Paramètres » ou votre photo.",
                    "Touchez « Appareils connectés ».",
                    "Vous voyez un appareil que vous ne connaissez pas ? Touchez-le, puis « Déconnexion ».",
                  ],
                },
                {
                  icon: "lock",
                  title: "Ajouter un mot de passe",
                  steps: [
                    "Dans WhatsApp, ouvrez « Paramètres », puis « Compte ».",
                    "Touchez « Vérification en deux étapes », et activez-la.",
                    "Choisissez un mot de passe que vous n’utilisez nulle part ailleurs. Certains téléphones demandent encore six chiffres.",
                    "Ajoutez votre e-mail : il vous aidera si vous oubliez le mot de passe.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "« Françoise » insiste. Que faites-vous ?",
          message: {
            kind: "sms",
            app: "whatsapp",
            sender: "Françoise",
            lines: ["Tu as reçu le code ? Envoie-le-moi, le concours ferme dans dix minutes !"],
          },
          choices: [
            {
              text: "J’envoie le code, c’est mon amie",
              isSafe: false,
              result: "Ce n’est sans doute pas elle. Avec ce code, l’escroc prendrait votre compte, puis écrirait à vos enfants.",
            },
            {
              text: "Je lui demande par message si c’est bien elle",
              isSafe: false,
              result: "L’idée est bonne, mais c’est l’escroc qui répondra « oui ». Seul un appel permet de savoir.",
            },
            {
              text: "Je ne réponds pas, et je l’appelle",
              isSafe: true,
              result: "Vous protégez votre compte, et vous aidez votre amie à reprendre le sien.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Cela arrive à beaucoup de monde, et cela se répare. Touchez votre situation.",
          cards: [
            {
              icon: "sms",
              title: "J’ai donné ou recopié un code",
              isEmergency: true,
              steps: [
                "Ouvrez « Appareils connectés » dans WhatsApp.",
                "Prenez l’écran en photo, puis déconnectez tout appareil inconnu.",
                "Prévenez vos contacts : si « vous » demandez de l’argent, ce n’est pas vous.",
                "Activez la vérification en deux étapes.",
              ],
            },
            {
              icon: "lock",
              title: "Je ne peux plus ouvrir mon compte",
              isEmergency: true,
              steps: [
                "Ouvrez WhatsApp sur votre téléphone, et écrivez votre numéro.",
                "Écrivez le code reçu par SMS. Les autres appareils sont alors déconnectés.",
                "On demande aussi un mot de passe ou un code que vous ne connaissez pas ? L’escroc l’a peut-être créé. Attendez sept jours, puis recommencez.",
                "Pendant ce temps, prévenez vos contacts par téléphone.",
              ],
            },
            {
              icon: "card",
              title: "Un proche a envoyé de l’argent",
              isEmergency: true,
              steps: [
                "Il doit appeler sa banque tout de suite.",
                "Gardez tous les messages, sans rien effacer.",
                "Il peut porter plainte avec ces preuves.",
              ],
            },
            {
              icon: "exclamation",
              title: "On me réclame de l’argent pour rendre mon compte",
              isEmergency: true,
              steps: [
                "Ne payez pas. Rien ne prouve que l’on vous le rendra.",
                "Reprenez votre compte vous-même, avec le code reçu par SMS.",
                "Appelez Info Escroqueries au 0 805 805 817. C’est gratuit.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À l’ami qui demande un code", text: "Je ne donne jamais de code. Je t’appelle." },
            { to: "À l’ami dont le compte est volé", text: "On m’écrit avec ton compte. Regarde tes appareils connectés." },
            { to: "À vos contacts, si c’est le vôtre", text: "Mon WhatsApp a été volé. Si je demande de l’argent ou un code, ce n’est pas moi." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "A code is a key. I give it to nobody.",
      screens: [
        {
          kind: "story",
          title: "What happened to Odile",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Sunday, 10 am",
              text: "Odile gets a message from Françoise, a friend she has known for years.",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Françoise",
                lines: [
                  "Hello! A friend’s daughter is in a dance contest.",
                  "Can you vote for her? It takes one minute: vote-dance-contest…",
                ],
              },
            },
            {
              when: "Sunday, 10:05 am",
              text: "The page looks nice. Odile types her number.",
              message: {
                kind: "screen",
                look: "page",
                address: "vote-dance-contest…",
                title: "Vote for Léa",
                lines: ["Type your WhatsApp number, then copy the code shown here into WhatsApp."],
              },
            },
            {
              when: "Sunday, 10:06 am",
              text: "Odile copies the code. She thinks she is voting. In truth, she has just opened her account to a stranger.",
            },
            { when: "Sunday, 10:10 am", text: "Nothing changes on her phone. WhatsApp works as usual. She forgets about it." },
            {
              when: "Sunday, 6 pm",
              text: "Her son calls, worried.",
              message: {
                kind: "call",
                caller: "Thomas (my son)",
                turns: [
                  { speaker: "caller", text: "Mum, why are you asking me for €500 by message?" },
                  { speaker: "you", text: "But I have not asked you for anything!" },
                ],
              },
            },
            {
              when: "Sunday, 6:10 pm",
              text: "They look at the settings together: an unknown device is linked. They log it out, then warn everyone. Nobody has paid.",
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
              title: "Is the message really from my friend?",
              text: "It often comes from her account, but not from her. It was stolen in the same way, and she may not know it.",
            },
            {
              icon: "lock",
              title: "What is this code for?",
              text: "It opens your WhatsApp on another device: the scammer’s. It is never used to vote.",
            },
            {
              icon: "search",
              title: "Why does nobody notice?",
              text: "Your WhatsApp may keep working. The scammer reads and writes at the same time as you, silently.",
            },
            {
              icon: "card",
              title: "What does the scammer gain?",
              text: "They ask your contacts for money, in your name. Sometimes they also want money to give the account back.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, several costumes",
          intro: "The story changes, the trap stays the same: a code. Tap to see.",
          cards: [
            {
              icon: "sms",
              title: "The code sent “by mistake”",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Monique",
                lines: ["Hi, I sent you a six-digit code by mistake. Can you give it back to me?"],
              },
              text: "There is no mistake: this code opens your own account. Keep it.",
            },
            {
              icon: "exclamation",
              title: "The fake support team",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Account support",
                lines: ["Your account will be deleted tonight. To keep it, send us the code you received by text."],
              },
              text: "The real service does not need your code. Nobody needs it, except you.",
            },
            {
              icon: "heart",
              title: "The grant for a student",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Bernard",
                lines: ["My nephew could win a grant for his studies. He needs ten more votes! It is here: vote-student-grant…"],
              },
              text: "A good cause, a friend, a small favour. It is the same fake vote.",
            },
            {
              icon: "card",
              title: "The friend who needs money",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Jean-Paul",
                lines: ["I am at the till and my card is blocked. Can you send me €300? I will pay it all back tomorrow."],
              },
              text: "This is the next step of the scam: Jean-Paul’s account is probably stolen. Call him.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "A friend + a link + a code = I call them.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "A friend writes to you. Tap everything that looks suspicious.",
          frame: "chat",
          pieces: [
            { text: "Hello, I hope you are well!", isTrap: false, why: "An ordinary sentence. It proves nothing, good or bad." },
            { text: "Vote quickly, it ends in an hour.", isTrap: true, why: "They rush you so that you do not think." },
            {
              text: "It is here: vote-dance-contest…",
              isTrap: true,
              why: "A link you were not expecting, even if it comes from a friend.",
            },
            {
              text: "I just need your number and a code.",
              isTrap: true,
              why: "No contest needs a WhatsApp code. This is the surest sign.",
            },
            {
              text: "Do not call me, I am busy.",
              isTrap: true,
              why: "A call would expose the lie. That is exactly what you should do.",
            },
            { text: "Thank you, have a nice day!", isTrap: false, why: "Scammers can be polite too." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal message?",
          intro: "Four situations. Read carefully what happened before.",
          items: [
            {
              context: "You spent the day with your son yesterday.",
              message: { kind: "sms", app: "whatsapp", sender: "Thomas", lines: ["Here are yesterday’s photos. The little ones send you a kiss!"] },
              answer: false,
              why: "You know what he is talking about, and he asks for nothing.",
            },
            {
              context: "You have not asked for anything.",
              message: { kind: "sms", sender: "WhatsApp", lines: ["Your code: 481-207. Do not share it with anyone."] },
              answer: true,
              why: "Someone is trying to open your account. Keep this code to yourself, and they will stay out.",
            },
            {
              context: "You are installing WhatsApp on your new phone. You have just typed your number.",
              message: { kind: "sms", sender: "WhatsApp", lines: ["Your code: 350-916. Do not share it with anyone."] },
              answer: false,
              why: "You are the one who asked for it. Type it in the app, and give it to nobody.",
            },
            {
              context: "This message comes from a neighbour’s account.",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "Nicole",
                lines: ["I cannot open my account any more. Can my code be sent to you? Give it to me as soon as it arrives."],
              },
              answer: true,
              why: "A code that arrives on your phone is always yours. Call Nicole to warn her.",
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
              statement: "A friend can send me a scam without knowing it.",
              answer: true,
              why: "If their account is stolen, the scammer writes in their place.",
            },
            {
              statement: "If WhatsApp works normally, my account is safe.",
              answer: false,
              why: "Another device may be linked silently. A quick look at the settings is enough to know.",
            },
            {
              statement: "I can give a code to someone close whom I know well.",
              answer: false,
              why: "A code is given to nobody. And behind that familiar name, there may be a scammer.",
            },
            {
              statement: "You can add a password to protect your account better.",
              answer: true,
              why: "It is called two-step verification. Only you know this password.",
            },
            {
              statement: "A stolen account is lost for ever.",
              answer: false,
              why: "Most of the time, you get it back with a code sent to your own phone.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I keep my codes, and I check who is connected.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            {
              icon: "hand",
              title: "I keep the code to myself",
              text: "I give it to nobody. And I never copy a code shown by a website.",
            },
            {
              icon: "phone",
              title: "I call my friend",
              text: "I speak to them. If they sent nothing, their account is stolen, and I have just told them.",
            },
            {
              icon: "lock",
              title: "I protect my account",
              text: "Two settings, to do only once. Someone close can help you.",
              help: [
                {
                  icon: "search",
                  title: "See who is connected",
                  steps: [
                    "Open WhatsApp. On Android, tap the three small dots at the top. On iPhone, tap “Settings” or your photo.",
                    "Tap “Linked devices”.",
                    "Do you see a device you do not know? Tap it, then “Log out”.",
                  ],
                },
                {
                  icon: "lock",
                  title: "Add a password",
                  steps: [
                    "In WhatsApp, open “Settings”, then “Account”.",
                    "Tap “Two-step verification”, and turn it on.",
                    "Choose a password you use nowhere else. Some phones still ask for six digits.",
                    "Add your e-mail address: it will help you if you forget the password.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "“Françoise” insists. What do you do?",
          message: {
            kind: "sms",
            app: "whatsapp",
            sender: "Françoise",
            lines: ["Did you get the code? Send it to me, the contest closes in ten minutes!"],
          },
          choices: [
            {
              text: "I send the code, she is my friend",
              isSafe: false,
              result: "It is probably not her. With this code, the scammer would take your account, then write to your children.",
            },
            {
              text: "I ask her by message if it is really her",
              isSafe: false,
              result: "Good idea, but the scammer will answer “yes”. Only a call can tell you.",
            },
            {
              text: "I do not reply, and I call her",
              isSafe: true,
              result: "You protect your account, and you help your friend get hers back.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it has already happened?",
          intro: "It happens to many people, and it can be repaired. Tap your situation.",
          cards: [
            {
              icon: "sms",
              title: "I gave or copied a code",
              isEmergency: true,
              steps: [
                "Open “Linked devices” in WhatsApp.",
                "Take a photo of the screen, then log out any unknown device.",
                "Warn your contacts: if “you” ask for money, it is not you.",
                "Turn on two-step verification.",
              ],
            },
            {
              icon: "lock",
              title: "I cannot open my account any more",
              isEmergency: true,
              steps: [
                "Open WhatsApp on your phone, and type your number.",
                "Type the code you receive by text. The other devices are then logged out.",
                "Are you also asked for a password or a code that you do not know? The scammer may have created it. Wait seven days, then try again.",
                "In the meantime, warn your contacts by phone.",
              ],
            },
            {
              icon: "card",
              title: "Someone close has sent money",
              isEmergency: true,
              steps: [
                "They must call their bank right away.",
                "Keep all the messages, delete nothing.",
                "They can report it to the police with this evidence.",
              ],
            },
            {
              icon: "exclamation",
              title: "They want money to give my account back",
              isEmergency: true,
              steps: [
                "Do not pay. Nothing proves that they will give it back.",
                "Take your account back yourself, with the code received by text.",
                "In France, call Info Escroqueries on 0 805 805 817. It is free.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them aloud. They will come naturally when you need them.",
          phrases: [
            { to: "To the friend who asks for a code", text: "I never give a code. I am calling you." },
            { to: "To the friend whose account is stolen", text: "Someone is writing to me from your account. Check your linked devices." },
            { to: "To your contacts, if it is yours", text: "My WhatsApp was stolen. If I ask for money or a code, it is not me." },
          ],
        },
      ],
    },
  ],
};
