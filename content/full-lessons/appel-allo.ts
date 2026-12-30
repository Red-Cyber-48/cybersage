import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The "Hello?" call followed by silence, in full.
 *
 * Where the facts come from:
 * - why these calls exist, premium and foreign numbers, checking the phone bill, blocking a number: Service-Public F33267
 * - cold calls need an agreement since 11 August 2026, days and hours allowed: Service-Public F33267
 * - "hidden number" since January 2026, someone else can use your number: Service-Public A18719
 * - reporting to 33700: Arcep
 */
export const silentCall: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Un silence au téléphone ne vide pas un compte. Il suffit de raccrocher.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Nadia",
          intro: "Une histoire inventée, mais construite comme les vrais appels.",
          moments: [
            {
              when: "Lundi, 11 h",
              text: "Le téléphone sonne. Nadia ne connaît pas le numéro.",
              message: {
                kind: "call",
                caller: "01 99 00 63 08",
                turns: [
                  { speaker: "you", text: "Allô ?" },
                  { speaker: "caller", text: "(silence)" },
                  { speaker: "you", text: "Allô ? Qui est là ?" },
                  { speaker: "caller", text: "(on raccroche)" },
                ],
              },
            },
            {
              when: "Mardi, 15 h",
              text: "Le téléphone sonne une seule fois, puis s’arrête. Un numéro inconnu reste affiché. Nadia se demande si c’est important.",
            },
            {
              when: "Mardi, 15 h 05",
              text: "Elle a le doigt sur « Rappeler ». Puis elle se dit : « Si c’est important, on me laissera un message. »",
            },
            {
              when: "Mercredi, 10 h 30",
              text: "Cette fois, quelqu’un parle.",
              message: {
                kind: "call",
                caller: "01 99 00 63 11",
                turns: [
                  {
                    speaker: "caller",
                    text: "Bonjour, nous avons essayé de vous joindre. Vous habitez toujours seule à la même adresse ?",
                  },
                  { speaker: "you", text: "Qui êtes-vous ?" },
                  { speaker: "caller", text: "C’est pour mettre à jour votre dossier." },
                ],
              },
            },
            {
              when: "Mercredi, 10 h 31",
              text: "Nadia raccroche, puis bloque le numéro. Elle n’a rien donné et rien payé. C’était la bonne réaction du début à la fin.",
            },
          ],
        },
        {
          kind: "cards",
          title: "À quoi servent ces appels ?",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "phone",
              title: "Pourquoi ce silence ?",
              text: "Le plus souvent, une machine appelle beaucoup de numéros à la fois. Elle cherche ceux où quelqu’un décroche.",
            },
            {
              icon: "bell",
              title: "Pourquoi ne sonner qu’une fois ?",
              text: "Pour que vous rappeliez. Le numéro peut être très cher, ou se trouver à l’étranger.",
            },
            {
              icon: "speaker",
              title: "Peut-on copier ma voix ?",
              text: "On en parle, et c’est un risque signalé. Mais un simple « Allô » ne permet pas de prendre votre argent.",
            },
            {
              icon: "question",
              title: "Pourquoi « Numéro masqué » ?",
              text: "Parfois, la personne cache son numéro. Et depuis janvier 2026, en France, ces mots s’affichent aussi quand un appel de l’étranger utilise un 06 ou un 07 impossible à vérifier.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et quand quelqu’un parle ?",
          intro: "Après le silence, d’autres appels peuvent suivre. Touchez pour les reconnaître.",
          cards: [
            {
              icon: "checklist",
              title: "La fausse enquête",
              message: {
                kind: "call",
                caller: "01 99 00 18 54",
                turns: [{ speaker: "caller", text: "Deux minutes pour une enquête : vivez-vous seul ? Avez-vous une alarme ?" }],
              },
              text: "Ces réponses intéressent surtout un voleur. Ne les donnez à personne.",
            },
            {
              icon: "home",
              title: "La vente de travaux",
              message: {
                kind: "call",
                caller: "01 99 00 80 33",
                turns: [
                  { speaker: "caller", text: "Vous avez droit à une isolation presque gratuite. Je vous envoie un technicien demain ?" },
                ],
              },
              text: "En France, il est interdit d’appeler pour vendre une rénovation énergétique, sauf si vous avez demandé à être rappelé.",
            },
            {
              icon: "heart",
              title: "Le cadeau gagné",
              message: {
                kind: "call",
                caller: "06 39 98 12 77",
                turns: [{ speaker: "caller", text: "Félicitations, vous avez gagné un voyage ! Il reste 39 € de frais de dossier." }],
              },
              text: "On ne paie pas pour recevoir un cadeau.",
            },
            {
              icon: "people",
              title: "« Vous m’avez appelé ? »",
              message: {
                kind: "call",
                caller: "06 39 98 90 45",
                turns: [
                  { speaker: "caller", text: "Bonjour, j’ai un appel de votre numéro." },
                  { speaker: "you", text: "Mais je ne vous ai pas appelé !" },
                ],
              },
              text: "Un escroc a peut-être affiché votre numéro à la place du sien. Vous n’y êtes pour rien, et votre téléphone n’est pas piraté.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Un inconnu qui pose des questions sans dire qui il est : je raccroche.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 3 pièges",
          intro: "Voici ce que dit la personne au téléphone. Touchez tout ce qui vous semble louche.",
          frame: "call",
          pieces: [
            { text: "Bonjour !", isTrap: false, why: "Dire bonjour n’est pas un piège. Mais la personne n’a pas dit son nom." },
            {
              text: "C’est au sujet de votre dossier.",
              isTrap: true,
              why: "Quel dossier ? L’escroc reste vague, et attend que vous complétiez.",
            },
            { text: "Pouvez-vous me rappeler votre adresse ?", isTrap: true, why: "Si c’était vraiment votre dossier, il l’aurait déjà." },
            { text: "Vous m’entendez bien ?", isTrap: false, why: "Une question banale. Vous n’êtes pas obligé de répondre pour autant." },
            {
              text: "Sinon, rappelez vite ce numéro.",
              isTrap: true,
              why: "L’appel peut coûter cher. Ne rappelez jamais un numéro dicté par un inconnu.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Louche ou normal ?",
          intro: "Quatre appels. Touchez « C’est une arnaque » si vous devez vous méfier.",
          items: [
            {
              context: "Votre téléphone n’a sonné qu’une fois.",
              message: { kind: "sms", sender: "Appel manqué", lines: ["1 appel de 06 39 98 07 62. Aucun message laissé."] },
              answer: true,
              why: "On espère que vous rappellerez. Sans message, laissez tomber.",
            },
            {
              context: "Vous attendez le plombier cet après-midi.",
              message: {
                kind: "call",
                caller: "Numéro inconnu : 06 39 98 28 14",
                turns: [
                  { speaker: "caller", text: "Bonjour, c’est le plombier. J’aurai dix minutes de retard." },
                  { speaker: "you", text: "Pas de problème, merci." },
                ],
              },
              answer: false,
              why: "Il se présente, vous l’attendiez, et il ne demande rien.",
            },
            {
              message: {
                kind: "call",
                caller: "Numéro masqué",
                turns: [{ speaker: "caller", text: "Bonjour. Vous êtes bien chez vous toute la semaine prochaine ?" }],
              },
              answer: true,
              why: "La personne ne se présente pas, et veut savoir quand la maison est vide. Raccrochez sans répondre.",
            },
            {
              context: "Vous avez manqué un appel. La personne a laissé un message.",
              message: {
                kind: "call",
                caller: "Message vocal",
                turns: [
                  {
                    speaker: "caller",
                    text: "Bonjour, c’est le cabinet du dentiste. Votre rendez-vous de mardi est bien confirmé. Bonne journée.",
                  },
                ],
              },
              answer: false,
              why: "Une vraie personne laisse un message clair. Pour répondre, utilisez le numéro que vous avez déjà.",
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
              statement: "Si j’ai dit « Allô », je dois prévenir ma banque.",
              answer: false,
              why: "Vous n’avez rien donné. Il n’y a rien à bloquer.",
            },
            {
              statement: "Rappeler un numéro inconnu peut coûter cher.",
              answer: true,
              why: "Certains numéros sont surtaxés. Si vous avez rappelé, regardez votre facture.",
            },
            {
              statement: "En France, une entreprise peut m’appeler le dimanche pour vendre.",
              answer: false,
              why: "C’est interdit le samedi, le dimanche et les jours fériés, sauf si vous avez demandé ce rendez-vous.",
            },
            {
              statement: "En France, il faut mon accord pour m’appeler et me vendre quelque chose.",
              answer: true,
              why: "C’est la règle depuis le 11 août 2026, avec quelques exceptions, comme une entreprise dont vous êtes déjà client.",
            },
            {
              statement: "Il est impoli de raccrocher sans rien dire.",
              answer: false,
              why: "Vous êtes chez vous. Vous n’avez rien à expliquer à un inconnu.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je laisse sonner. Si c’est important, on me laissera un message.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "bell", title: "Je laisse sonner", text: "Je ne connais pas le numéro ? J’attends le message. Et je ne rappelle pas." },
            {
              icon: "hand",
              title: "Si j’ai décroché, je raccroche",
              text: "Personne ne parle, ou la personne ne dit pas qui elle est : je raccroche, sans donner mon nom.",
            },
            {
              icon: "share",
              title: "Je signale et je bloque",
              text: "Le 33700 est gratuit. Et je peux bloquer le numéro sur mon téléphone.",
              help: [
                {
                  icon: "sms",
                  title: "Comment signaler au 33700",
                  steps: [
                    "Ouvrez un nouveau SMS, et écrivez 33700 comme numéro.",
                    "Écrivez « spam vocal », puis le numéro qui vous a appelé.",
                    "Envoyez, et suivez la réponse que vous recevez.",
                  ],
                },
                {
                  icon: "phone",
                  title: "Comment bloquer un numéro",
                  text: "Les mots changent un peu selon le téléphone. Un proche peut vous montrer la première fois.",
                  steps: [
                    "Ouvrez la liste de vos derniers appels.",
                    "Touchez le petit « i », ou laissez votre doigt appuyé sur le numéro.",
                    "Choisissez « Bloquer ».",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "Le téléphone sonne encore. Que faites-vous ?",
          message: {
            kind: "call",
            caller: "01 99 00 63 15",
            turns: [{ speaker: "you", text: "Allô ?" }, { speaker: "caller", text: "(silence, puis un bruit de bureau)" }],
          },
          choices: [
            {
              text: "Je dis mon nom, pour que l’on me réponde",
              isSafe: false,
              result: "Vous donnez une information à un inconnu. C’est à la personne qui appelle de se présenter.",
            },
            {
              text: "Je raccroche, sans dire un mot",
              isSafe: true,
              result: "C’est tout. Vous n’avez rien d’autre à faire, et vous pouvez l’oublier.",
            },
            {
              text: "Je rappelle pour leur dire d’arrêter",
              isSafe: false,
              result: "L’appel peut coûter cher. Et vous montrez que votre numéro est bien utilisé.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Le plus souvent, ce n’est pas grave. Touchez votre situation.",
          cards: [
            {
              icon: "speaker",
              title: "J’ai dit « Allô », ou même mon nom",
              text: "Rien à faire. Votre nom ne suffit pas pour toucher à votre argent. Restez prudent si l’on vous rappelle.",
            },
            {
              icon: "phone",
              title: "J’ai rappelé le numéro",
              steps: [
                "Regardez votre prochaine facture de téléphone.",
                "Une somme vous étonne ? Appelez votre opérateur pour la contester.",
                "Signalez le numéro au 33700.",
              ],
            },
            {
              icon: "card",
              title: "J’ai donné ma carte ou un code",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite, avec le numéro au dos de votre carte.",
                "Faites bloquer la carte.",
                "Regardez vos comptes chaque jour.",
              ],
            },
            {
              icon: "bell",
              title: "On m’appelle sans arrêt",
              steps: [
                "Bloquez les numéros un par un.",
                "Demandez à votre opérateur s’il propose un filtre contre ces appels.",
                "Une vraie entreprise vous harcèle ? En France, signalez-la sur le site SignalConso.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À quelqu’un qui ne se présente pas", text: "Qui êtes-vous ? Sans réponse claire, je raccroche." },
            { to: "À un vendeur", text: "Je ne suis pas intéressé. Ne m’appelez plus." },
            { to: "À votre famille et vos amis", text: "Si je ne réponds pas, laissez-moi un message. Je rappelle toujours." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "A silence on the phone does not empty an account. Just hang up.",
      screens: [
        {
          kind: "story",
          title: "What happened to Nadia",
          intro: "An invented story, but built like the real calls.",
          moments: [
            {
              when: "Monday, 11 am",
              text: "The phone rings. Nadia does not know the number.",
              message: {
                kind: "call",
                caller: "01 99 00 63 08",
                turns: [
                  { speaker: "you", text: "Hello?" },
                  { speaker: "caller", text: "(silence)" },
                  { speaker: "you", text: "Hello? Who is there?" },
                  { speaker: "caller", text: "(they hang up)" },
                ],
              },
            },
            {
              when: "Tuesday, 3 pm",
              text: "The phone rings only once, then stops. An unknown number stays on the screen. Nadia wonders whether it is important.",
            },
            {
              when: "Tuesday, 3:05 pm",
              text: "Her finger is on “Call back”. Then she thinks: “If it is important, they will leave a message.”",
            },
            {
              when: "Wednesday, 10:30 am",
              text: "This time, someone speaks.",
              message: {
                kind: "call",
                caller: "01 99 00 63 11",
                turns: [
                  { speaker: "caller", text: "Hello, we have been trying to reach you. Do you still live alone at the same address?" },
                  { speaker: "you", text: "Who are you?" },
                  { speaker: "caller", text: "It is to update your file." },
                ],
              },
            },
            {
              when: "Wednesday, 10:31 am",
              text: "Nadia hangs up, then blocks the number. She gave nothing and paid nothing. She reacted well from start to finish.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What are these calls for?",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "phone",
              title: "Why the silence?",
              text: "Most often, a machine calls many numbers at once. It looks for the ones where someone answers.",
            },
            {
              icon: "bell",
              title: "Why ring only once?",
              text: "To make you call back. The number may be very expensive, or in another country.",
            },
            {
              icon: "speaker",
              title: "Can they copy my voice?",
              text: "People talk about it, and it is a reported risk. But a simple “Hello” does not let anyone take your money.",
            },
            {
              icon: "question",
              title: "Why “Hidden number”?",
              text: "Sometimes the person hides their number. And since January 2026, in France, these words also appear when a call from abroad uses a mobile number that cannot be checked.",
            },
          ],
        },
        {
          kind: "cards",
          title: "And when someone speaks?",
          intro: "After the silence, other calls may follow. Tap to recognise them.",
          cards: [
            {
              icon: "checklist",
              title: "The fake survey",
              message: {
                kind: "call",
                caller: "01 99 00 18 54",
                turns: [{ speaker: "caller", text: "Two minutes for a survey: do you live alone? Do you have an alarm?" }],
              },
              text: "These answers mostly interest a thief. Do not give them to anyone.",
            },
            {
              icon: "home",
              title: "The home improvement sale",
              message: {
                kind: "call",
                caller: "01 99 00 80 33",
                turns: [{ speaker: "caller", text: "You are entitled to almost free insulation. Shall I send a technician tomorrow?" }],
              },
              text: "In France, calling people to sell energy renovation work is forbidden, unless you asked to be called back.",
            },
            {
              icon: "heart",
              title: "The prize you won",
              message: {
                kind: "call",
                caller: "06 39 98 12 77",
                turns: [{ speaker: "caller", text: "Congratulations, you have won a trip! There is only a €39 handling fee." }],
              },
              text: "You do not pay to receive a present.",
            },
            {
              icon: "people",
              title: "“Did you call me?”",
              message: {
                kind: "call",
                caller: "06 39 98 90 45",
                turns: [
                  { speaker: "caller", text: "Hello, I have a call from your number." },
                  { speaker: "you", text: "But I did not call you!" },
                ],
              },
              text: "A scammer may have displayed your number instead of theirs. It is not your fault, and your phone has not been hacked.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "A stranger who asks questions without saying who they are: I hang up.",
      screens: [
        {
          kind: "traps",
          title: "Find the 3 traps",
          intro: "This is what the person says on the phone. Tap everything that looks suspicious to you.",
          frame: "call",
          pieces: [
            { text: "Hello!", isTrap: false, why: "Saying hello is not a trap. But the person has not given a name." },
            {
              text: "It is about your file.",
              isTrap: true,
              why: "Which file? The scammer stays vague, and waits for you to fill in the gaps.",
            },
            { text: "Can you remind me of your address?", isTrap: true, why: "If it really were your file, they would already have it." },
            { text: "Can you hear me well?", isTrap: false, why: "An ordinary question. You still do not have to answer." },
            {
              text: "Otherwise, call this number back quickly.",
              isTrap: true,
              why: "The call may be expensive. Never call back a number given by a stranger.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Suspicious or normal?",
          intro: "Four calls. Tap “It is a scam” if you should be careful.",
          items: [
            {
              context: "Your phone rang only once.",
              message: { kind: "sms", sender: "Missed call", lines: ["1 call from 06 39 98 07 62. No message left."] },
              answer: true,
              why: "They hope you will call back. Without a message, let it go.",
            },
            {
              context: "You are expecting the plumber this afternoon.",
              message: {
                kind: "call",
                caller: "Unknown number: 06 39 98 28 14",
                turns: [
                  { speaker: "caller", text: "Hello, this is the plumber. I will be ten minutes late." },
                  { speaker: "you", text: "No problem, thank you." },
                ],
              },
              answer: false,
              why: "He says who he is, you were expecting him, and he asks for nothing.",
            },
            {
              message: {
                kind: "call",
                caller: "Hidden number",
                turns: [{ speaker: "caller", text: "Hello. Will you be at home all next week?" }],
              },
              answer: true,
              why: "The person does not say who they are, and wants to know when the house is empty. Hang up without answering.",
            },
            {
              context: "You missed a call. The person left a message.",
              message: {
                kind: "call",
                caller: "Voicemail",
                turns: [
                  {
                    speaker: "caller",
                    text: "Hello, this is the dentist’s office. Your appointment on Tuesday is confirmed. Have a good day.",
                  },
                ],
              },
              answer: false,
              why: "A real person leaves a clear message. To reply, use the number you already have.",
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
              statement: "If I said “Hello”, I must warn my bank.",
              answer: false,
              why: "You gave nothing away. There is nothing to block.",
            },
            {
              statement: "Calling an unknown number back can be expensive.",
              answer: true,
              why: "Some numbers charge a high price. If you called back, look at your bill.",
            },
            {
              statement: "In France, a company can call me on a Sunday to sell something.",
              answer: false,
              why: "It is forbidden on Saturdays, Sundays and public holidays, unless you asked for this appointment.",
            },
            {
              statement: "In France, a company needs my agreement to call me and sell me something.",
              answer: true,
              why: "This has been the rule since 11 August 2026, with a few exceptions, such as a company you already have a contract with.",
            },
            {
              statement: "It is rude to hang up without a word.",
              answer: false,
              why: "You are at home. You owe a stranger no explanation.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I let it ring. If it is important, they will leave a message.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "bell", title: "I let it ring", text: "I do not know the number? I wait for the message. And I do not call back." },
            {
              icon: "hand",
              title: "If I answered, I hang up",
              text: "Nobody speaks, or the person does not say who they are: I hang up, without giving my name.",
            },
            {
              icon: "share",
              title: "I report and block",
              text: "In France, 33700 is free. And I can block the number on my phone.",
              help: [
                {
                  icon: "sms",
                  title: "How to report to 33700",
                  steps: [
                    "Open a new text, and enter 33700 as the number.",
                    "Write “spam vocal”, then the number that called you.",
                    "Send it, and follow the reply you receive.",
                  ],
                },
                {
                  icon: "phone",
                  title: "How to block a number",
                  text: "The words change a little from one phone to another. Someone close can show you the first time.",
                  steps: [
                    "Open the list of your latest calls.",
                    "Tap the small “i”, or keep your finger on the number.",
                    "Choose “Block”.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "The phone rings again. What do you do?",
          message: {
            kind: "call",
            caller: "01 99 00 63 15",
            turns: [{ speaker: "you", text: "Hello?" }, { speaker: "caller", text: "(silence, then the noise of an office)" }],
          },
          choices: [
            {
              text: "I say my name, so that someone answers",
              isSafe: false,
              result: "You are giving information to a stranger. The person calling should introduce themselves.",
            },
            {
              text: "I hang up, without a word",
              isSafe: true,
              result: "That is all. You have nothing else to do, and you can forget about it.",
            },
            {
              text: "I call back to tell them to stop",
              isSafe: false,
              result: "The call may be expensive. And you show that your number is in use.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "Most of the time, it is not serious. Tap your situation.",
          cards: [
            {
              icon: "speaker",
              title: "I said “Hello”, or even my name",
              text: "Nothing to do. Your name is not enough to reach your money. Stay careful if they call again.",
            },
            {
              icon: "phone",
              title: "I called the number back",
              steps: [
                "Look at your next phone bill.",
                "An amount surprises you? Call your phone company to dispute it.",
                "In France, report the number to 33700.",
              ],
            },
            {
              icon: "card",
              title: "I gave my card or a code",
              isEmergency: true,
              steps: [
                "Call your bank right away, with the number on the back of your card.",
                "Have the card blocked.",
                "Look at your accounts every day.",
              ],
            },
            {
              icon: "bell",
              title: "They keep calling me",
              steps: [
                "Block the numbers one by one.",
                "Ask your phone company whether it offers a filter against these calls.",
                "A real company is harassing you? In France, report it on the SignalConso website.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To someone who does not say who they are", text: "Who are you? Without a clear answer, I am hanging up." },
            { to: "To a salesperson", text: "I am not interested. Do not call me again." },
            { to: "To your family and friends", text: "If I do not answer, leave me a message. I always call back." },
          ],
        },
      ],
    },
  ],
};
