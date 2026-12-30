import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake relative in trouble, in full.
 *
 * Where the facts come from:
 * - "Hello mum, I have a new number", what the scammers want: Cybermalveillance.gouv.fr
 * - voices imitated from a short recording, the family password, calling back on the usual number: Ministry of the Economy
 * - hacked accounts of friends: Service-Public F34800
 * - fake police officers and fake lawyers: Service-Public F1520
 * - a bank transfer or a card given to the scammers: Service-Public F31324 and A17437
 */
export const fakeRelative: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "L’escroc ne copie pas un proche. Il copie votre peur pour ce proche.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Josiane",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Samedi, 9 h",
              text: "Josiane boit son café. Un message arrive.",
              message: {
                kind: "sms",
                sender: "06 39 98 15 70",
                lines: ["Coucou maman, mon téléphone est tombé dans l’eau. Voici mon nouveau numéro, tu peux l’enregistrer."],
              },
            },
            {
              when: "Samedi, 9 h 10",
              text: "Josiane répond : « Ma pauvre Claire ! » Sans le vouloir, elle vient de donner le prénom de sa fille.",
            },
            {
              when: "Samedi, 11 h",
              text: "« Claire » a un service à demander.",
              message: {
                kind: "sms",
                sender: "Claire (nouveau numéro)",
                lines: [
                  "Maman, je dois payer une facture de 980 € aujourd’hui, et je n’ai plus accès à ma banque.",
                  "Tu peux faire le virement ? Je te rembourse lundi. C’est Claire.",
                ],
              },
            },
            { when: "Samedi, 11 h 05", text: "Josiane veut appeler. On lui répond : « Mon micro est cassé, écris-moi. » Elle a un doute." },
            {
              when: "Samedi, 11 h 10",
              text: "Elle appelle l’ancien numéro de sa fille. Claire décroche, très surprise : son téléphone va très bien. Josiane n’a rien envoyé.",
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
              title: "Comment sait-il que j’ai des enfants ?",
              text: "Il ne le sait pas. Il envoie « Coucou maman » à des milliers de personnes, et attend qu’une maman réponde.",
            },
            {
              icon: "speaker",
              title: "Peut-on imiter la voix de ma fille ?",
              text: "Oui. Un ordinateur peut imiter une voix, à partir d’un court enregistrement trouvé sur internet.",
            },
            {
              icon: "lock",
              title: "Pourquoi demande-t-il le secret ?",
              text: "Une seule question à la famille suffit pour découvrir le mensonge. L’escroc le sait très bien.",
            },
            {
              icon: "heart",
              title: "Suis-je naïf si j’y crois ?",
              text: "Non. Vous voulez aider quelqu’un que vous aimez. C’est une qualité, et l’escroc s’en sert.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "L’histoire change, le piège reste le même. Touchez pour voir.",
          cards: [
            {
              icon: "phone",
              title: "Le petit-fils au téléphone",
              message: {
                kind: "call",
                caller: "06 39 98 38 26",
                turns: [
                  { speaker: "caller", text: "Mamie ? Devine qui c’est !" },
                  { speaker: "you", text: "C’est toi, Hugo ?" },
                  { speaker: "caller", text: "Oui, c’est Hugo. J’ai un gros problème..." },
                ],
              },
              text: "C’est vous qui avez donné le prénom. Laissez toujours la personne se nommer.",
            },
            {
              icon: "exclamation",
              title: "Le faux policier ou le faux avocat",
              message: {
                kind: "call",
                caller: "01 99 00 55 31",
                turns: [
                  {
                    speaker: "caller",
                    text: "Je suis l’avocat de votre fils. Il a blessé quelqu’un. Il faut 6 000 € pour le faire sortir.",
                  },
                ],
              },
              text: "Aucun policier, aucun avocat ne réclame de l’argent ainsi par téléphone.",
            },
            {
              icon: "cart",
              title: "L’ami qui veut des cartes cadeaux",
              message: {
                kind: "email",
                senderName: "Bernard",
                senderAddress: "bernard.vacances@messagerie…",
                subject: "Un petit service",
                lines: [
                  "Bonjour, es-tu disponible ? Peux-tu acheter trois cartes cadeaux de 100 € et m’envoyer les codes ? Je t’expliquerai.",
                ],
              },
              text: "La messagerie de votre ami a peut-être été piratée. Appelez-le : il ne le sait peut-être pas.",
            },
            {
              icon: "car",
              title: "L’ami bloqué à l’étranger",
              message: {
                kind: "sms",
                sender: "Monique",
                lines: ["On m’a tout volé à l’aéroport. Peux-tu m’envoyer 400 € ? Ne m’appelle pas, je n’ai presque plus de batterie."],
              },
              text: "« Ne m’appelle pas » : c’est justement le moment d’appeler.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Un proche + de l’argent + de l’urgence = j’appelle son numéro habituel.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Dans ce message, touchez tout ce qui vous semble louche.",
          frame: "sms",
          pieces: [
            { text: "06 39 98 47 93", isTrap: true, why: "Un numéro que vous ne connaissez pas, pour quelqu’un que vous connaissez." },
            {
              text: "Coucou papa, c’est moi !",
              isTrap: true,
              why: "« C’est moi », mais qui ? Le prénom manque : l’escroc attend que vous le donniez.",
            },
            { text: "J’espère que tu vas bien.", isTrap: false, why: "Une phrase gentille et banale. Elle ne prouve rien." },
            {
              text: "Il me faut 750 € avant midi.",
              isTrap: true,
              why: "De l’argent, et tout de suite : les deux signes les plus importants.",
            },
            {
              text: "Ne dis rien à maman, elle va s’inquiéter.",
              isTrap: true,
              why: "Le secret sert à vous isoler. Parlez-en justement à quelqu’un.",
            },
            { text: "Bisous", isTrap: false, why: "Rien de louche. Mais tout le monde peut écrire « bisous »." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou message normal ?",
          intro: "Quatre situations. Prenez votre temps.",
          items: [
            {
              context: "Le message vient du numéro habituel de votre fils.",
              message: { kind: "sms", sender: "Thomas", lines: ["On arrive dimanche vers midi. On apporte le dessert !"] },
              answer: false,
              why: "Son numéro habituel, aucune demande d’argent, et vous l’attendiez.",
            },
            {
              message: {
                kind: "call",
                caller: "Numéro masqué",
                turns: [
                  { speaker: "caller", text: "Papy ? J’ai eu un accident... Je pleure trop pour parler, je te passe le policier." },
                  { speaker: "caller", text: "Bonjour monsieur. Votre petite-fille doit payer une caution tout de suite." },
                ],
              },
              answer: true,
              why: "Les pleurs cachent la voix, et l’urgence vous empêche de réfléchir. Raccrochez, puis appelez votre famille.",
            },
            {
              context: "Votre fille vous a parlé hier, de vive voix, de son changement de numéro.",
              message: {
                kind: "sms",
                sender: "06 39 98 71 08",
                lines: ["C’est Sophie, voici mon nouveau numéro, comme prévu. À demain !"],
              },
              answer: false,
              why: "Elle vous avait prévenu de vive voix, et elle ne demande rien. En cas de doute, un appel suffit.",
            },
            {
              context: "Ce message vient du compte d’une amie.",
              message: {
                kind: "sms",
                sender: "Françoise",
                lines: ["Coucou, je t’ai envoyé un code par erreur. Tu peux me le donner vite ?"],
              },
              answer: true,
              why: "Ce code permet de voler votre compte à vous. Le compte de votre amie a sans doute déjà été volé.",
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
              statement: "Je reconnaîtrais toujours la voix de mes enfants.",
              answer: false,
              why: "Une voix peut être imitée. Et quand on a peur, on se trompe facilement.",
            },
            {
              statement: "Un mot de passe familial aide à démasquer l’escroc.",
              answer: true,
              why: "L’escroc ne peut pas le deviner. Choisissez-le en famille, de vive voix.",
            },
            {
              statement: "Si je raccroche, je risque d’abandonner mon proche.",
              answer: false,
              why: "Vous raccrochez pour l’appeler, lui. En une minute, vous saurez.",
            },
            {
              statement: "Une carte cadeau est une façon sûre d’aider quelqu’un.",
              answer: false,
              why: "Une fois le code donné, l’argent est perdu. C’est pour cela que les escrocs en demandent.",
            },
            {
              statement: "Un vrai policier ne demande pas d’argent par téléphone.",
              answer: true,
              why: "Jamais. Si l’on vous le demande, raccrochez et appelez le 17.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je raccroche, et j’appelle mon proche sur son numéro habituel.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            {
              icon: "hand",
              title: "Je n’envoie rien",
              text: "Ni argent, ni code, ni prénom. Je raccroche, ou je ne réponds pas.",
              help: [
                {
                  icon: "card",
                  title: "Ma banque affiche une alerte sur le nom",
                  text: "Avant un virement, votre banque compare le nom que vous écrivez et le nom du compte. S’ils ne correspondent pas, elle vous prévient. N’envoyez rien. Et sans alerte, appelez quand même votre proche.",
                },
              ],
            },
            {
              icon: "phone",
              title: "J’appelle le numéro habituel",
              text: "Celui que j’ai depuis longtemps. Si personne ne répond, j’appelle quelqu’un d’autre de la famille.",
            },
            {
              icon: "lock",
              title: "Je demande le mot de passe familial",
              text: "Un mot choisi ensemble, que nous sommes les seuls à connaître.",
              help: [
                {
                  icon: "people",
                  title: "Comment choisir ce mot",
                  steps: [
                    "Choisissez un mot simple et un peu drôle, comme « confiture ».",
                    "Évitez un prénom, une date ou le nom du chien : on les trouve sur internet.",
                    "Dites-le de vive voix. Ne l’écrivez pas dans un message.",
                  ],
                },
                {
                  icon: "question",
                  title: "Et si mon proche l’a oublié ?",
                  text: "Posez une question dont vous seuls connaissez la réponse. Puis rappelez, dans tous les cas, sur son numéro habituel.",
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "« Hugo » insiste. Que faites-vous ?",
          message: {
            kind: "call",
            caller: "06 39 98 38 26",
            turns: [
              { speaker: "caller", text: "Mamie, je t’en supplie. Un ami passe prendre l’argent dans une heure." },
              { speaker: "you", text: "Mais où es-tu ?" },
              { speaker: "caller", text: "Je ne peux pas t’expliquer. Tu m’aimes, non ?" },
            ],
          },
          choices: [
            {
              text: "Je prépare l’argent, au cas où ce serait vrai",
              isSafe: false,
              result: "L’argent remis en main propre ne revient jamais. Vérifier prend une minute.",
            },
            {
              text: "Je lui pose des questions pour vérifier",
              isSafe: false,
              result: "C’est une bonne idée, mais l’escroc a réponse à tout, ou il pleure. Un appel au vrai numéro est plus sûr.",
            },
            {
              text: "Je raccroche, et j’appelle Hugo sur son numéro",
              isSafe: true,
              result: "Le vrai Hugo vous répondra, ou un autre membre de la famille. Il sera fier de vous.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Vous avez voulu aider. Il n’y a aucune honte. Touchez votre situation.",
          cards: [
            {
              icon: "sms",
              title: "J’ai seulement répondu",
              steps: [
                "Arrêtez de répondre, et bloquez le numéro.",
                "Transférez le SMS au 33700. C’est gratuit.",
                "Prévenez votre proche que l’on utilise son nom.",
              ],
            },
            {
              icon: "share",
              title: "J’ai fait un virement",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite. Demandez si le virement peut encore être arrêté.",
                "Gardez les messages et le numéro du compte.",
                "Portez plainte.",
              ],
            },
            {
              icon: "cart",
              title: "J’ai envoyé des codes de cartes cadeaux",
              isEmergency: true,
              steps: [
                "Appelez le magasin ou la marque de la carte : le code n’est peut-être pas encore utilisé.",
                "Gardez les cartes et les tickets de caisse.",
                "Portez plainte.",
              ],
            },
            {
              icon: "people",
              title: "J’ai donné de l’argent à quelqu’un chez moi",
              isEmergency: true,
              steps: [
                "Appelez le 17 tout de suite.",
                "Notez ce dont vous vous souvenez : visage, voiture, heure.",
                "Ne restez pas seul. Appelez un proche ou un voisin.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À la personne qui dit « c’est moi »", text: "Quel est notre mot de passe ?" },
            { to: "Pour raccrocher sans hésiter", text: "Je raccroche, et je te rappelle sur ton numéro habituel." },
            { to: "À votre famille, dès ce soir", text: "On choisit un mot de passe entre nous ? C’est contre les arnaques." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "The scammer does not copy someone you love. They play on your fear for them.",
      screens: [
        {
          kind: "story",
          title: "What happened to Josiane",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Saturday, 9 am",
              text: "Josiane is having her coffee. A message arrives.",
              message: {
                kind: "sms",
                sender: "06 39 98 15 70",
                lines: ["Hi mum, my phone fell in the water. This is my new number, you can save it."],
              },
            },
            {
              when: "Saturday, 9:10 am",
              text: "Josiane answers: “Poor you, Claire!” Without meaning to, she has just given her daughter’s name.",
            },
            {
              when: "Saturday, 11 am",
              text: "“Claire” has a favour to ask.",
              message: {
                kind: "sms",
                sender: "Claire (new number)",
                lines: [
                  "Mum, I have to pay a €980 bill today, and I cannot get into my bank any more.",
                  "Can you make the transfer? I will pay you back on Monday. It’s Claire.",
                ],
              },
            },
            {
              when: "Saturday, 11:05 am",
              text: "Josiane wants to call. The answer comes: “My microphone is broken, write to me.” She has a doubt.",
            },
            {
              when: "Saturday, 11:10 am",
              text: "She calls her daughter’s old number. Claire answers, very surprised: her phone is fine. Josiane sent nothing.",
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
              title: "How do they know I have children?",
              text: "They do not know. They send “Hi mum” to thousands of people, and wait for a mother to answer.",
            },
            {
              icon: "speaker",
              title: "Can they imitate my daughter’s voice?",
              text: "Yes. A computer can imitate a voice, from a short recording found on the internet.",
            },
            {
              icon: "lock",
              title: "Why do they ask for secrecy?",
              text: "One question to the family is enough to uncover the lie. The scammer knows this very well.",
            },
            {
              icon: "heart",
              title: "Am I naive if I believe it?",
              text: "No. You want to help someone you love. It is a quality, and the scammer uses it.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, many costumes",
          intro: "The story changes, the trap stays the same. Tap to see.",
          cards: [
            {
              icon: "phone",
              title: "The grandson on the phone",
              message: {
                kind: "call",
                caller: "06 39 98 38 26",
                turns: [
                  { speaker: "caller", text: "Grandma? Guess who it is!" },
                  { speaker: "you", text: "Is that you, Hugo?" },
                  { speaker: "caller", text: "Yes, it’s Hugo. I have a big problem..." },
                ],
              },
              text: "You are the one who gave the name. Always let the person say who they are.",
            },
            {
              icon: "exclamation",
              title: "The fake police officer or lawyer",
              message: {
                kind: "call",
                caller: "01 99 00 55 31",
                turns: [{ speaker: "caller", text: "I am your son’s lawyer. He has injured someone. It takes €6,000 to get him out." }],
              },
              text: "No police officer and no lawyer asks for money over the phone like this.",
            },
            {
              icon: "cart",
              title: "The friend who wants gift cards",
              message: {
                kind: "email",
                senderName: "Bernard",
                senderAddress: "bernard.holidays@mailbox…",
                subject: "A small favour",
                lines: ["Hello, are you available? Can you buy three €100 gift cards and send me the codes? I will explain."],
              },
              text: "Your friend’s mailbox may have been hacked. Call him: he may not know.",
            },
            {
              icon: "car",
              title: "The friend stranded abroad",
              message: {
                kind: "sms",
                sender: "Monique",
                lines: ["Everything was stolen from me at the airport. Can you send me €400? Do not call me, my battery is almost dead."],
              },
              text: "“Do not call me”: this is exactly the moment to call.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "A loved one + money + a rush = I call their usual number.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "In this message, tap everything that looks suspicious to you.",
          frame: "sms",
          pieces: [
            { text: "06 39 98 47 93", isTrap: true, why: "A number you do not know, for someone you know." },
            {
              text: "Hi dad, it’s me!",
              isTrap: true,
              why: "“It’s me”, but who? The name is missing: the scammer is waiting for you to give it.",
            },
            { text: "I hope you are well.", isTrap: false, why: "A kind and ordinary sentence. It proves nothing." },
            { text: "I need €750 before noon.", isTrap: true, why: "Money, and right now: the two most important signs." },
            { text: "Do not tell mum, she will worry.", isTrap: true, why: "Secrecy is there to keep you alone. So do talk to someone." },
            { text: "Lots of love", isTrap: false, why: "Nothing suspicious. But anyone can write “lots of love”." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal message?",
          intro: "Four situations. Take your time.",
          items: [
            {
              context: "The message comes from your son’s usual number.",
              message: { kind: "sms", sender: "Thomas", lines: ["We will arrive on Sunday around noon. We are bringing dessert!"] },
              answer: false,
              why: "His usual number, no request for money, and you were expecting him.",
            },
            {
              message: {
                kind: "call",
                caller: "Hidden number",
                turns: [
                  { speaker: "caller", text: "Grandpa? I had an accident... I am crying too much to talk, here is the police officer." },
                  { speaker: "caller", text: "Hello sir. Your granddaughter has to pay bail right now." },
                ],
              },
              answer: true,
              why: "The crying hides the voice, and the rush stops you from thinking. Hang up, then call your family.",
            },
            {
              context: "Yesterday, your daughter told you in person that she was changing her number.",
              message: {
                kind: "sms",
                sender: "06 39 98 71 08",
                lines: ["It’s Sophie, here is my new number, as planned. See you tomorrow!"],
              },
              answer: false,
              why: "She had told you in person, and she asks for nothing. If in doubt, one call is enough.",
            },
            {
              context: "This message comes from a friend’s account.",
              message: { kind: "sms", sender: "Françoise", lines: ["Hi, I sent you a code by mistake. Can you give it to me quickly?"] },
              answer: true,
              why: "This code lets them steal your own account. Your friend’s account has probably been stolen already.",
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
              statement: "I would always recognise my children’s voices.",
              answer: false,
              why: "A voice can be imitated. And when we are afraid, we easily make mistakes.",
            },
            {
              statement: "A family password helps to unmask the scammer.",
              answer: true,
              why: "The scammer cannot guess it. Choose it with your family, face to face.",
            },
            {
              statement: "If I hang up, I may be abandoning someone I love.",
              answer: false,
              why: "You hang up in order to call them. In one minute, you will know.",
            },
            {
              statement: "A gift card is a safe way to help someone.",
              answer: false,
              why: "Once the code is given, the money is gone. That is why scammers ask for them.",
            },
            {
              statement: "A real police officer does not ask for money over the phone.",
              answer: true,
              why: "Never. If someone asks you, hang up and call 17, the French police.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I hang up, and I call my loved one on their usual number.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            {
              icon: "hand",
              title: "I send nothing",
              text: "No money, no code, no name. I hang up, or I do not answer.",
              help: [
                {
                  icon: "card",
                  title: "My bank shows a warning about the name",
                  text: "In France, before a transfer, your bank compares the name you type with the name on the account. If they do not match, it warns you. Send nothing. And even without a warning, call your relative.",
                },
              ],
            },
            {
              icon: "phone",
              title: "I call the usual number",
              text: "The one I have had for a long time. If nobody answers, I call someone else in the family.",
            },
            {
              icon: "lock",
              title: "I ask for the family password",
              text: "A word chosen together, that only we know.",
              help: [
                {
                  icon: "people",
                  title: "How to choose this word",
                  steps: [
                    "Choose a simple and slightly funny word, like “marmalade”.",
                    "Avoid a first name, a date or the dog’s name: they can be found on the internet.",
                    "Say it face to face. Do not write it in a message.",
                  ],
                },
                {
                  icon: "question",
                  title: "What if my loved one has forgotten it?",
                  text: "Ask a question that only the two of you can answer. Then, in any case, call back on their usual number.",
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "“Hugo” insists. What do you do?",
          message: {
            kind: "call",
            caller: "06 39 98 38 26",
            turns: [
              { speaker: "caller", text: "Grandma, I am begging you. A friend will collect the money in an hour." },
              { speaker: "you", text: "But where are you?" },
              { speaker: "caller", text: "I cannot explain. You love me, don’t you?" },
            ],
          },
          choices: [
            {
              text: "I get the money ready, in case it is true",
              isSafe: false,
              result: "Money handed over in person never comes back. Checking takes one minute.",
            },
            {
              text: "I ask him questions to check",
              isSafe: false,
              result: "It is a good idea, but the scammer has an answer for everything, or cries. Calling the real number is safer.",
            },
            {
              text: "I hang up, and I call Hugo on his own number",
              isSafe: true,
              result: "The real Hugo will answer, or someone else in the family. He will be proud of you.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "You wanted to help. There is no shame in that. Tap your situation.",
          cards: [
            {
              icon: "sms",
              title: "I only replied",
              steps: [
                "Stop replying, and block the number.",
                "In France, forward the text to 33700. It is free.",
                "Tell your loved one that someone is using their name.",
              ],
            },
            {
              icon: "share",
              title: "I made a transfer",
              isEmergency: true,
              steps: [
                "Call your bank right away. Ask whether the transfer can still be stopped.",
                "Keep the messages and the account number.",
                "Make a police complaint.",
              ],
            },
            {
              icon: "cart",
              title: "I sent gift card codes",
              isEmergency: true,
              steps: [
                "Call the shop or the card’s brand: the code may not have been used yet.",
                "Keep the cards and the receipts.",
                "Make a police complaint.",
              ],
            },
            {
              icon: "people",
              title: "I gave money to someone at my home",
              isEmergency: true,
              steps: [
                "Call 17, the French police, right away.",
                "Write down what you remember: face, car, time.",
                "Do not stay alone. Call someone close or a neighbour.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To the person who says “it’s me”", text: "What is our password?" },
            { to: "To hang up without hesitating", text: "I am hanging up, and I will call you back on your usual number." },
            { to: "To your family, this very evening", text: "Shall we choose a password between us? It is against scams." },
          ],
        },
      ],
    },
  ],
};
