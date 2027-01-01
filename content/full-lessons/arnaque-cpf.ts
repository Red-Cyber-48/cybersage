import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The scam about the training account (CPF), in full.
 *
 * Where the facts come from:
 * - what the CPF is, no withdrawal, no gift, closed after retirement, phone number, when to report a scam: Service-Public F10705
 * - calling or writing to sell training with the CPF is forbidden: Service-Public F33267
 * - cancel the training, change the password, report from the account, complaint: Ministry of the Economy and Ministry of Labour
 * - who may still call you: law of 19 December 2022
 */
export const trainingAccount: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Vos droits à la formation ne disparaissent pas vendredi.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Fatima",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Mardi, 12 h 30",
              text: "Fatima, 52 ans, est en pause. Son téléphone sonne.",
              message: {
                kind: "call",
                caller: "01 99 00 45 20",
                turns: [
                  {
                    speaker: "caller",
                    text: "Bonjour, service formation. Il vous reste 2 400 € sur votre compte, mais ils expirent vendredi.",
                  },
                  { speaker: "you", text: "Ah, je ne savais pas !" },
                  { speaker: "caller", text: "On va les sauver ensemble. Vous avez votre carte Vitale ?" },
                ],
              },
            },
            {
              when: "Mardi, 12 h 35",
              text: "Fatima donne son numéro de sécurité sociale. Un code arrive par SMS.",
              message: { kind: "sms", sender: "Mon compte", lines: ["Votre code est 91 04 66. Ne le donnez à personne."] },
            },
            { when: "Mardi, 12 h 36", text: "Elle dicte aussi le code. L’homme la remercie : « Vos droits sont sauvés ! »" },
            {
              when: "Vendredi, 18 h",
              text: "Une collègue lui parle du vrai site. Fatima l’ouvre : une formation d’anglais à 2 400 € est à son nom. Elle n’a jamais rien demandé.",
            },
            {
              when: "Vendredi, 18 h 10",
              text: "Elle annule la formation, change son mot de passe et signale la fraude. Elle a réagi à temps.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Le CPF en quatre questions",
          intro: "Le CPF est le compte formation français. Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "book",
              title: "À quoi sert-il ?",
              text: "À payer des formations pendant la vie professionnelle. On peut l’utiliser en emploi ou au chômage.",
            },
            {
              icon: "card",
              title: "Peut-on retirer l’argent ?",
              text: "Non. On ne peut ni le retirer, ni le donner à quelqu’un. Celui qui vous le propose ment.",
            },
            {
              icon: "clock",
              title: "Mes droits peuvent-ils expirer ?",
              text: "Pas à une date fixée au téléphone. Ils vous suivent toute votre vie professionnelle, même si vous changez d’employeur.",
            },
            {
              icon: "home",
              title: "Et à la retraite ?",
              text: "Quand on a pris toute sa retraite, le compte est en principe fermé. Un appel à ce sujet est donc une arnaque.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "L’histoire change, le piège reste le même. Touchez pour voir.",
          cards: [
            {
              icon: "sms",
              title: "Le SMS qui presse",
              message: {
                kind: "sms",
                sender: "Info CPF",
                lines: ["Dernier jour ! 1 950 € vont être perdus. Gardez vos droits : sauver-mes-droits…"],
              },
              text: "L’urgence est inventée. Et en France, démarcher par SMS pour le CPF est interdit.",
            },
            {
              icon: "heart",
              title: "Le cadeau",
              message: {
                kind: "call",
                caller: "01 99 00 29 73",
                turns: [{ speaker: "caller", text: "Inscrivez-vous aujourd’hui, et vous recevez un ordinateur portable offert." }],
              },
              text: "Un centre de formation n’a pas le droit d’offrir un cadeau ou de l’argent pour vous inscrire. C’est le signe d’un piège.",
            },
            {
              icon: "share",
              title: "L’argent en liquide",
              message: {
                kind: "sms",
                sender: "Un ancien collègue",
                lines: ["Je connais quelqu’un qui te rend la moitié de ton CPF en argent. C’est facile !"],
              },
              text: "C’est une fraude, et vous pourriez devoir rembourser. Refusez, même si cela vient d’un ami.",
            },
            {
              icon: "people",
              title: "Le faux conseiller emploi",
              message: {
                kind: "email",
                senderName: "Conseil emploi",
                senderAddress: "bilan@mes-droits-formation…",
                subject: "Bilan gratuit obligatoire",
                lines: ["Votre bilan est obligatoire. Envoyez votre numéro de sécurité sociale pour garder vos droits."],
              },
              text: "Rien n’est obligatoire. C’est toujours à vous de décider d’utiliser votre CPF.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "On m’appelle pour mon CPF ? Je n’ai rien demandé, donc je raccroche.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Voici ce que dit la personne au téléphone. Touchez tout ce qui vous semble louche.",
          frame: "call",
          pieces: [
            { text: "Bonjour, vous allez bien ?", isTrap: false, why: "Une politesse. L’escroc est souvent très aimable." },
            { text: "Vos droits CPF expirent ce vendredi.", isTrap: true, why: "C’est faux. Cette date sert à vous presser." },
            {
              text: "Quel est votre numéro de sécurité sociale ?",
              isTrap: true,
              why: "Il ouvre la porte de votre compte. Ne le dictez jamais à quelqu’un qui vous appelle.",
            },
            {
              text: "Vous préférez l’anglais ou l’informatique ?",
              isTrap: false,
              why: "Une question sans danger. Elle sert à faire croire que tout est déjà décidé.",
            },
            {
              text: "Vous allez recevoir un code, lisez-le-moi.",
              isTrap: true,
              why: "Avec ce code, l’escroc entre chez vous. Un code ne se dicte jamais.",
            },
            { text: "Et je vous offre une tablette.", isTrap: true, why: "Un cadeau pour vous faire oublier le reste." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou message normal ?",
          intro: "Quatre situations. Prenez votre temps.",
          items: [
            {
              context: "Vous avez tapé vous-même cette adresse.",
              message: {
                kind: "screen",
                look: "page",
                address: "moncompteformation.gouv.fr",
                title: "Vos droits à la formation",
                lines: ["Consultez votre compte et cherchez une formation."],
              },
              answer: false,
              why: "C’est le seul site officiel, et vous avez pris le chemin vous-même.",
            },
            {
              message: {
                kind: "call",
                caller: "Numéro masqué",
                turns: [
                  { speaker: "caller", text: "Je suis envoyé par l’État. Je dois mettre à jour votre compte formation." },
                  { speaker: "you", text: "Que vous faut-il ?" },
                  { speaker: "caller", text: "Juste votre mot de passe." },
                ],
              },
              answer: true,
              why: "L’État n’appelle pas pour demander un mot de passe.",
            },
            {
              context: "Vous suivez une formation, choisie par vous, depuis un mois.",
              message: { kind: "sms", sender: "Centre de formation", lines: ["Le cours de jeudi commencera à 14 h au lieu de 13 h 30."] },
              answer: false,
              why: "Vous connaissez ce centre, et on ne vous demande rien.",
            },
            {
              context: "Vous êtes à la retraite depuis trois ans.",
              message: {
                kind: "call",
                caller: "01 99 00 58 09",
                turns: [{ speaker: "caller", text: "Vous pouvez encore récupérer 3 000 € de votre CPF. Je m’occupe de tout." }],
              },
              answer: true,
              why: "Le compte se ferme en principe avec la retraite, et cet argent ne se récupère pas.",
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
              statement: "En France, une société inconnue peut m’appeler pour me vendre une formation CPF.",
              answer: false,
              why: "C’est interdit, par téléphone, par SMS et par e-mail. Vous pouvez raccrocher tout de suite.",
            },
            {
              statement: "Mon numéro de sécurité sociale doit rester secret au téléphone.",
              answer: true,
              why: "Il sert à créer un compte formation. Ne le donnez pas à quelqu’un qui vous appelle.",
            },
            {
              statement: "Si je ne me sers pas de mon CPF cette année, je le perds.",
              answer: false,
              why: "Il reste disponible d’une année sur l’autre.",
            },
            {
              statement: "C’est à moi de choisir ma formation, sur le site officiel.",
              answer: true,
              why: "Prenez votre temps. Personne ne doit le faire à votre place.",
            },
            {
              statement: "Si une formation inconnue apparaît, il est trop tard.",
              answer: false,
              why: "On peut souvent l’annuler, à condition de réagir vite.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Mon compte formation, je l’ouvre moi-même, et moi seul.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "phone", title: "Je raccroche", text: "Je ne perds rien. Personne n’a le droit de m’appeler pour cela." },
            {
              icon: "search",
              title: "Je regarde mon compte moi-même",
              text: "Je tape moncompteformation.gouv.fr, ou j’ouvre l’application officielle.",
              help: [
                {
                  icon: "checklist",
                  title: "Ce qu’il faut regarder",
                  steps: [
                    "La somme affichée : est-elle toujours là ?",
                    "La liste des formations : les connaissez-vous toutes ?",
                    "L’adresse e-mail et le téléphone : sont-ils bien les vôtres ?",
                  ],
                },
                {
                  icon: "question",
                  title: "Et si je n’y arrive pas ?",
                  text: "Appelez Mon Compte Formation au 09 70 82 35 51, du lundi au vendredi, de 9 h à 17 h. L’appel n’est pas surtaxé.",
                },
              ],
            },
            {
              icon: "share",
              title: "Je signale",
              text: "Un SMS : je le transfère au 33700, puis je l’efface. Un appel d’une société : je le signale sur SignalConso.",
            },
          ],
        },
        {
          kind: "choice",
          title: "La personne insiste. Que faites-vous ?",
          message: {
            kind: "call",
            caller: "01 99 00 45 20",
            turns: [
              { speaker: "caller", text: "Sans votre accord aujourd’hui, l’État reprend vos 2 400 €." },
              { speaker: "you", text: "Vous êtes sûr ?" },
              { speaker: "caller", text: "Certain. Dites-moi juste oui, et je bloque la somme pour vous." },
            ],
          },
          choices: [
            {
              text: "Je dis oui, je pourrai toujours annuler",
              isSafe: false,
              result: "Vous auriez à courir après votre argent. Et l’escroc demandera aussitôt un code.",
            },
            {
              text: "Je raccroche, et je regarde mon compte ce soir",
              isSafe: true,
              result: "Vos droits seront toujours là. C’est vous qui choisissez quand les utiliser.",
            },
            {
              text: "Je demande un e-mail pour y réfléchir",
              isSafe: false,
              result: "Vous donneriez votre adresse, et l’e-mail serait un nouveau piège.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Agissez vite : une inscription récente s’annule plus facilement. Touchez votre situation.",
          cards: [
            {
              icon: "lock",
              title: "J’ai donné mon numéro ou un code",
              isEmergency: true,
              steps: [
                "Ouvrez moncompteformation.gouv.fr et changez votre mot de passe.",
                "Changez-le aussi partout où vous utilisez le même. Vous entrez avec FranceConnect ? Changez aussi ce mot de passe-là.",
                "Regardez si une formation a été ajoutée.",
              ],
            },
            {
              icon: "book",
              title: "Une formation inconnue est à mon nom",
              isEmergency: true,
              steps: [
                "Annulez-la tout de suite, depuis votre compte.",
                "Signalez la fraude : dans votre compte, touchez « Besoin d’aide », puis « Signalement de fraude ».",
                "Appelez le 09 70 82 35 51 si vous êtes bloqué.",
                "Portez plainte. La copie servira à demander vos droits.",
              ],
            },
            {
              icon: "exclamation",
              title: "Je n’arrive plus à entrer",
              isEmergency: true,
              steps: [
                "L’escroc a peut-être changé le mot de passe.",
                "Appelez Mon Compte Formation au 09 70 82 35 51.",
                "Gardez les SMS et les numéros : ce sont des preuves.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À la personne qui appelle", text: "Ce démarchage est interdit. Je raccroche." },
            { to: "Si l’on demande votre numéro de sécurité sociale", text: "Je ne le donne jamais à quelqu’un qui m’appelle." },
            { to: "À un collègue ou à un enfant", text: "Si on t’appelle pour ton CPF, raccroche et regarde toi-même sur le site." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "Your training credit does not disappear on Friday.",
      screens: [
        {
          kind: "story",
          title: "What happened to Fatima",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Tuesday, 12:30 pm",
              text: "Fatima, 52, is on her break. Her phone rings.",
              message: {
                kind: "call",
                caller: "01 99 00 45 20",
                turns: [
                  { speaker: "caller", text: "Hello, training service. You have €2,400 left in your account, but it expires on Friday." },
                  { speaker: "you", text: "Oh, I did not know!" },
                  { speaker: "caller", text: "We will save it together. Do you have your carte Vitale?" },
                ],
              },
            },
            {
              when: "Tuesday, 12:35 pm",
              text: "Fatima gives her social security number. A code arrives by text.",
              message: { kind: "sms", sender: "My account", lines: ["Your code is 91 04 66. Do not give it to anyone."] },
            },
            { when: "Tuesday, 12:36 pm", text: "She reads out the code too. The man thanks her: “Your credit is saved!”" },
            {
              when: "Friday, 6 pm",
              text: "A colleague tells her about the real website. Fatima opens it: a €2,400 English course is in her name. She never asked for anything.",
            },
            { when: "Friday, 6:10 pm", text: "She cancels the course, changes her password and reports the fraud. She reacted in time." },
          ],
        },
        {
          kind: "cards",
          title: "The CPF in four questions",
          intro: "The CPF is the French training account. Tap a question to read the answer.",
          cards: [
            {
              icon: "book",
              title: "What is it for?",
              text: "To pay for training during your working life. You can use it with or without a job.",
            },
            {
              icon: "card",
              title: "Can you take the money out?",
              text: "No. You cannot take it out, or give it to someone. Whoever offers this is lying.",
            },
            {
              icon: "clock",
              title: "Can my credit expire?",
              text: "Not on a date given over the phone. It follows you all your working life, even if you change employers.",
            },
            {
              icon: "home",
              title: "And in retirement?",
              text: "Once you are fully retired, the account is normally closed. So a call about it is a scam.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, many costumes",
          intro: "The story changes, the trap stays the same. Tap to see.",
          cards: [
            {
              icon: "sms",
              title: "The text that rushes you",
              message: { kind: "sms", sender: "CPF info", lines: ["Last day! €1,950 will be lost. Keep your credit: save-my-credit…"] },
              text: "The rush is made up. And in France, selling CPF training by text is forbidden.",
            },
            {
              icon: "heart",
              title: "The present",
              message: {
                kind: "call",
                caller: "01 99 00 29 73",
                turns: [{ speaker: "caller", text: "Sign up today, and you will receive a free laptop." }],
              },
              text: "A training centre is not allowed to offer a gift or money to make you sign up. It is the sign of a trap.",
            },
            {
              icon: "share",
              title: "The money in cash",
              message: {
                kind: "sms",
                sender: "A former colleague",
                lines: ["I know someone who gives you half of your CPF in cash. It’s easy!"],
              },
              text: "It is fraud, and you could have to pay it back. Refuse, even if it comes from a friend.",
            },
            {
              icon: "people",
              title: "The fake job adviser",
              message: {
                kind: "email",
                senderName: "Job advice",
                senderAddress: "review@my-training-credit…",
                subject: "Compulsory free review",
                lines: ["Your review is compulsory. Send your social security number to keep your credit."],
              },
              text: "Nothing is compulsory. It is always up to you to decide to use your CPF.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Someone calls about my CPF? I did not ask for anything, so I hang up.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "This is what the person says on the phone. Tap everything that looks suspicious to you.",
          frame: "call",
          pieces: [
            { text: "Hello, how are you?", isTrap: false, why: "Just manners. Scammers are often very friendly." },
            { text: "Your CPF credit expires this Friday.", isTrap: true, why: "This is false. The date is there to rush you." },
            {
              text: "What is your social security number?",
              isTrap: true,
              why: "It opens the door to your account. Never read it out to someone who calls you.",
            },
            {
              text: "Do you prefer English or computers?",
              isTrap: false,
              why: "A harmless question. It makes you believe that everything is already decided.",
            },
            {
              text: "You will receive a code, read it to me.",
              isTrap: true,
              why: "With this code, the scammer gets in. Never read a code out to anyone.",
            },
            { text: "And I will give you a free tablet.", isTrap: true, why: "A present, to make you forget the rest." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal message?",
          intro: "Four situations. Take your time.",
          items: [
            {
              context: "You typed this address yourself.",
              message: {
                kind: "screen",
                look: "page",
                address: "moncompteformation.gouv.fr",
                title: "Your training credit",
                lines: ["See your account and look for a course."],
              },
              answer: false,
              why: "It is the only official website, and you went there your own way.",
            },
            {
              message: {
                kind: "call",
                caller: "Hidden number",
                turns: [
                  { speaker: "caller", text: "The State has sent me. I have to update your training account." },
                  { speaker: "you", text: "What do you need?" },
                  { speaker: "caller", text: "Just your password." },
                ],
              },
              answer: true,
              why: "The State does not call to ask for a password.",
            },
            {
              context: "You have been taking a course, chosen by you, for a month.",
              message: { kind: "sms", sender: "Training centre", lines: ["Thursday’s class will start at 2 pm instead of 1:30 pm."] },
              answer: false,
              why: "You know this centre, and they ask you for nothing.",
            },
            {
              context: "You have been retired for three years.",
              message: {
                kind: "call",
                caller: "01 99 00 58 09",
                turns: [{ speaker: "caller", text: "You can still get €3,000 from your CPF. I will take care of everything." }],
              },
              answer: true,
              why: "The account normally closes when you retire, and this money cannot be taken out.",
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
              statement: "In France, an unknown company can call me to sell me CPF training.",
              answer: false,
              why: "It is forbidden, by phone, by text and by email. You can hang up right away.",
            },
            {
              statement: "I should keep my social security number to myself on the phone.",
              answer: true,
              why: "It is used to create a training account. Do not give it to someone who calls you.",
            },
            {
              statement: "If I do not use my CPF this year, I lose it.",
              answer: false,
              why: "It stays available from one year to the next.",
            },
            {
              statement: "It is up to me to choose my course, on the official website.",
              answer: true,
              why: "Take your time. Nobody should do it for you.",
            },
            {
              statement: "If an unknown course appears, it is too late.",
              answer: false,
              why: "It can often be cancelled, as long as you react quickly.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I open my training account myself, and nobody else does.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "phone", title: "I hang up", text: "I lose nothing. Nobody is allowed to call me for this." },
            {
              icon: "search",
              title: "I look at my account myself",
              text: "I type moncompteformation.gouv.fr, or I open the official app.",
              help: [
                {
                  icon: "checklist",
                  title: "What to look at",
                  steps: [
                    "The amount displayed: is it still there?",
                    "The list of courses: do you know them all?",
                    "The email address and the phone number: are they really yours?",
                  ],
                },
                {
                  icon: "question",
                  title: "What if I cannot do it?",
                  text: "In France, call Mon Compte Formation on 09 70 82 35 51, Monday to Friday, 9 am to 5 pm, at the price of a normal call.",
                },
              ],
            },
            {
              icon: "share",
              title: "I report it",
              text: "In France: I forward a text to 33700, then I delete it. I report a call from a company on SignalConso.",
            },
          ],
        },
        {
          kind: "choice",
          title: "The person insists. What do you do?",
          message: {
            kind: "call",
            caller: "01 99 00 45 20",
            turns: [
              { speaker: "caller", text: "Without your agreement today, the State takes back your €2,400." },
              { speaker: "you", text: "Are you sure?" },
              { speaker: "caller", text: "Certain. Just say yes, and I will hold the amount for you." },
            ],
          },
          choices: [
            {
              text: "I say yes, I can always cancel",
              isSafe: false,
              result: "You would have to run after your money. And the scammer will ask for a code right after.",
            },
            {
              text: "I hang up, and I look at my account tonight",
              isSafe: true,
              result: "Your credit will still be there. You choose when to use it.",
            },
            {
              text: "I ask for an email so I can think about it",
              isSafe: false,
              result: "You would give your address, and the email would be another trap.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "Act quickly: a recent registration is easier to cancel. Tap your situation.",
          cards: [
            {
              icon: "lock",
              title: "I gave my number or a code",
              isEmergency: true,
              steps: [
                "Open moncompteformation.gouv.fr and change your password.",
                "Change it everywhere else you use the same one. Do you sign in with FranceConnect? Change that password too.",
                "See whether a course has been added.",
              ],
            },
            {
              icon: "book",
              title: "An unknown course is in my name",
              isEmergency: true,
              steps: [
                "Cancel it right away, from your account.",
                "Report the fraud: in your account, tap “Besoin d’aide” (help), then “Signalement de fraude” (report a fraud).",
                "Call 09 70 82 35 51 if you are stuck.",
                "Make a police complaint. The copy will help you claim your credit back.",
              ],
            },
            {
              icon: "exclamation",
              title: "I cannot get in any more",
              isEmergency: true,
              steps: [
                "The scammer may have changed the password.",
                "Call Mon Compte Formation on 09 70 82 35 51.",
                "Keep the texts and the numbers: they are evidence.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To the person calling", text: "This kind of sales call is forbidden. I am hanging up." },
            { to: "If someone asks for your social security number", text: "I never give it to someone who calls me." },
            { to: "To a colleague or a child", text: "If someone calls about your CPF, hang up and look on the website yourself." },
          ],
        },
      ],
    },
  ],
};
