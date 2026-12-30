import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake bank adviser, in full.
 *
 * Where the facts come from:
 * - a bank never asks for a code, a password or an approval, and nobody collects a card: Service-Public A17437
 * - a displayed number can be copied: Service-Public A18719
 * - numbers and addresses found in data leaks: Service-Public A19052
 * - refunds, 13 months, bank mediator, a complaint cannot be required first: Service-Public F31324 and A17437
 * - the courier who collects the card: Ministry of the Economy
 */
export const fakeBankAdviser: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Votre banque ne vous demande jamais un code, une validation ou votre carte.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Philippe",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Mardi, 14 h",
              text: "Philippe jardine. Son téléphone sonne, et le nom de sa banque s’affiche.",
              message: {
                kind: "call",
                caller: "{bank|Votre banque}",
                turns: [
                  { speaker: "caller", text: "Bonjour, service anti-fraude. Vous êtes bien Philippe, rue des Acacias ?" },
                  { speaker: "you", text: "Oui, c’est moi." },
                  { speaker: "caller", text: "Un achat de 1 240 € est en cours avec votre carte. Je vais l’annuler avec vous." },
                ],
              },
            },
            {
              when: "Mardi, 14 h 04",
              text: "Un SMS arrive. C’est un vrai SMS de sa banque.",
              message: {
                kind: "sms",
                sender: "{bank|Votre banque}",
                lines: ["Votre code pour payer 1 240 € : 73 05 18. Ne le donnez à personne."],
              },
            },
            {
              when: "Mardi, 14 h 05",
              text: "L’homme demande le code « pour annuler ». Philippe le lit à voix haute. En réalité, l’achat vient de passer.",
            },
            {
              when: "Mardi, 14 h 10",
              text: "L’homme n’a pas fini. Il veut aussi la carte.",
              message: {
                kind: "call",
                caller: "{bank|Votre banque}",
                turns: [
                  { speaker: "caller", text: "Votre carte n’est plus sûre. Un coursier passe la prendre dans vingt minutes." },
                  { speaker: "you", text: "Chez moi ?" },
                  { speaker: "caller", text: "Oui. Surtout, restez en ligne avec moi." },
                ],
              },
            },
            {
              when: "Mardi, 14 h 20",
              text: "Sa voisine lui fait signe de raccrocher. Philippe appelle le numéro au dos de sa carte. Sa vraie banque ne l’avait jamais appelé. Elle bloque la carte, et l’aide à contester l’achat.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Pourquoi on le croit",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "phone",
              title: "Pourquoi le nom de ma banque s’affiche ?",
              text: "Un logiciel permet d’afficher le numéro de quelqu’un d’autre. L’écran de votre téléphone ne prouve donc rien.",
            },
            {
              icon: "home",
              title: "Comment connaît-il mon adresse ?",
              text: "Des fichiers de clients sont parfois volés. On y trouve des noms, des adresses, et même le nom de la banque.",
            },
            {
              icon: "lock",
              title: "À quoi sert le code reçu par SMS ?",
              text: "C’est votre signature. Il sert à accepter un paiement, jamais à l’annuler.",
            },
            {
              icon: "clock",
              title: "Pourquoi dit-il de rester en ligne ?",
              text: "Tant que vous l’écoutez, vous ne pouvez ni réfléchir, ni appeler votre vraie banque.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Ses quatre demandes",
          intro: "Il en veut toujours au moins une. Touchez pour l’entendre.",
          cards: [
            {
              icon: "lock",
              title: "« Lisez-moi le code »",
              message: {
                kind: "call",
                caller: "{bank|Votre banque}",
                turns: [{ speaker: "caller", text: "Vous venez de recevoir six chiffres. Dictez-les-moi, et je bloque la fraude." }],
              },
              text: "Celui qui a le code peut payer avec votre argent.",
            },
            {
              icon: "check",
              title: "« Validez dans l’application »",
              message: {
                kind: "call",
                caller: "{bank|Votre banque}",
                turns: [{ speaker: "caller", text: "Ouvrez votre application et touchez « Valider ». Cela annulera le paiement." }],
              },
              text: "Valider, c’est dire oui. Pour refuser une fraude, vous n’avez rien à valider.",
            },
            {
              icon: "share",
              title: "« Mettez votre argent à l’abri »",
              message: {
                kind: "call",
                caller: "{bank|Votre banque}",
                turns: [{ speaker: "caller", text: "Votre compte est attaqué. Faites un virement vers ce compte sécurisé." }],
              },
              text: "Ce « compte sécurisé » est celui de l’escroc. Votre application signale que le nom ne correspond pas au compte ? Arrêtez tout.",
            },
            {
              icon: "card",
              title: "« Donnez votre carte au coursier »",
              message: {
                kind: "call",
                caller: "{bank|Votre banque}",
                turns: [{ speaker: "caller", text: "Coupez votre carte en deux et mettez-la dans une enveloppe. Un coursier arrive." }],
              },
              text: "Une banque n’envoie personne chercher une carte. Même coupée, elle peut encore servir.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Le nom affiché ne prouve rien. C’est la demande qui trahit l’escroc.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Voici ce que dit la personne au téléphone. Touchez tout ce qui vous semble louche.",
          frame: "call",
          pieces: [
            {
              text: "Bonjour, service anti-fraude de votre banque.",
              isTrap: false,
              why: "Une phrase banale. Mais tout le monde peut la dire : elle ne prouve rien.",
            },
            {
              text: "Un virement de 2 300 € part dans dix minutes.",
              isTrap: true,
              why: "La peur et l’urgence, pour vous empêcher de réfléchir.",
            },
            {
              text: "Dictez-moi le code que vous venez de recevoir.",
              isTrap: true,
              why: "Aucune banque ne demande un code. C’est la preuve de l’arnaque.",
            },
            { text: "Surtout, ne raccrochez pas.", isTrap: true, why: "Un vrai conseiller vous laisse raccrocher et rappeler." },
            {
              text: "Je comprends que cela vous inquiète.",
              isTrap: false,
              why: "Une phrase gentille n’est pas un piège. Mais la gentillesse ne prouve rien non plus.",
            },
            {
              text: "N’en parlez pas à votre agence.",
              isTrap: true,
              why: "On veut vous garder seul. Un vrai conseiller n’a rien à cacher.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou message normal ?",
          intro: "Quatre situations. Prenez votre temps.",
          items: [
            {
              context: "Vous avez pris ce rendez-vous la semaine dernière.",
              message: {
                kind: "call",
                caller: "{bank|Votre banque}",
                turns: [
                  { speaker: "caller", text: "Bonjour, je vous rappelle votre rendez-vous de jeudi, à 10 h, à l’agence." },
                  { speaker: "you", text: "Merci, c’est noté." },
                ],
              },
              answer: false,
              why: "Vous connaissez ce rendez-vous. On ne vous demande ni code, ni argent.",
            },
            {
              message: {
                kind: "sms",
                sender: "{bank|Votre banque}",
                lines: ["Fraude sur votre compte. Un conseiller va vous appeler dans 5 minutes. Suivez ses instructions."],
              },
              answer: true,
              why: "Ce SMS prépare le faux appel. N’attendez pas : appelez vous-même votre banque.",
            },
            {
              context: "Vous recevez ce message chaque mois.",
              message: { kind: "sms", sender: "{bank|Votre banque}", lines: ["Votre relevé est disponible dans votre espace client."] },
              answer: false,
              why: "Il n’y a ni lien, ni urgence. Vous ouvrez votre application quand vous voulez.",
            },
            {
              message: {
                kind: "call",
                caller: "Numéro masqué",
                turns: [
                  {
                    speaker: "caller",
                    text: "Service de sécurité des banques. Vos économies sont en danger. Je vais vous aider à les déplacer.",
                  },
                  { speaker: "you", text: "Les déplacer où ?" },
                  { speaker: "caller", text: "Sur un compte protégé, à votre nom." },
                ],
              },
              answer: true,
              why: "Personne ne vous appelle pour déplacer votre argent. Raccrochez.",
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
              statement: "Si le numéro de ma banque s’affiche, c’est bien elle.",
              answer: false,
              why: "Ce numéro peut être copié. Pour être sûr, raccrochez et rappelez vous-même.",
            },
            {
              statement: "J’ai le droit de raccrocher au milieu d’une phrase.",
              answer: true,
              why: "Bien sûr. Si c’était vraiment votre banque, elle comprendra.",
            },
            {
              statement: "Un conseiller peut avoir besoin de mon code pour m’aider.",
              answer: false,
              why: "Jamais. Ni code, ni mot de passe, ni identifiant.",
            },
            {
              statement: "En France, ma banque peut exiger une plainte avant d’étudier mon remboursement.",
              answer: false,
              why: "Elle ne peut pas l’exiger. Porter plainte reste conseillé, mais demandez votre remboursement sans attendre.",
            },
            {
              statement: "Le bon numéro de ma banque est au dos de ma carte.",
              answer: true,
              why: "Il est aussi sur vos relevés. Notez-le dès maintenant à côté du téléphone.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je raccroche, puis je rappelle ma banque moi-même.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "phone", title: "Je raccroche", text: "Tout de suite, même si la personne est polie. Je n’ai pas à me justifier." },
            {
              icon: "card",
              title: "Je rappelle ma banque",
              text: "Avec le numéro au dos de ma carte. Jamais avec un numéro que l’on vient de me donner.",
              help: [
                {
                  icon: "search",
                  title: "Où trouver le bon numéro",
                  steps: [
                    "Regardez au dos de votre carte.",
                    "Sinon, prenez un relevé de compte en papier.",
                    "Recopiez le numéro en gros, et gardez-le près du téléphone.",
                  ],
                },
                {
                  icon: "clock",
                  title: "Faut-il attendre avant de rappeler ?",
                  text: "Attendez quelques minutes, ou prenez un autre téléphone. Vous serez sûr que le premier appel est bien coupé.",
                },
              ],
            },
            {
              icon: "checklist",
              title: "Je regarde mes comptes",
              text: "J’ouvre mon application comme d’habitude. Je signale à la banque tout ce que je ne reconnais pas.",
            },
          ],
        },
        {
          kind: "choice",
          title: "Le « conseiller » insiste. Que faites-vous ?",
          message: {
            kind: "call",
            caller: "{bank|Votre banque}",
            turns: [
              { speaker: "caller", text: "Le coursier est en bas de chez vous. Descendez avec votre carte." },
              { speaker: "you", text: "Je ne suis pas très à l’aise..." },
              { speaker: "caller", text: "Si vous attendez, je ne pourrai plus rien pour votre argent." },
            ],
          },
          choices: [
            {
              text: "Je donne la carte, mais pas le code secret",
              isSafe: false,
              result: "Sans le code, une carte permet encore de payer, par exemple sur internet.",
            },
            {
              text: "Je lui demande de prouver qui il est",
              isSafe: false,
              result: "Il a préparé ses réponses : votre nom, votre adresse, un faux matricule. Plus vous parlez, plus il vous tient.",
            },
            {
              text: "Je raccroche, je n’ouvre pas, j’appelle ma banque",
              isSafe: true,
              result: "Sans vous, il ne peut plus rien faire. Si quelqu’un insiste à votre porte, appelez le 17.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Ces escrocs sont des professionnels. Agissez vite, sans honte. Touchez votre situation.",
          cards: [
            {
              icon: "lock",
              title: "J’ai donné un code, ou validé",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite. Demandez de bloquer la carte et de contester le paiement.",
                "Notez l’heure de l’appel, le numéro affiché et la somme.",
                "Demandez comment être remboursé, et envoyez votre demande sans attendre.",
                "Portez plainte. Le reçu aidera votre dossier.",
              ],
            },
            {
              icon: "share",
              title: "J’ai fait un virement",
              isEmergency: true,
              steps: [
                "Appelez votre banque dans la minute. Demandez si le virement peut encore être arrêté.",
                "Gardez le numéro du compte où l’argent est parti.",
                "Portez plainte.",
              ],
            },
            {
              icon: "card",
              title: "J’ai remis ma carte à quelqu’un",
              isEmergency: true,
              steps: [
                "Faites bloquer la carte tout de suite.",
                "Notez à quoi ressemblait la personne, et l’heure.",
                "Portez plainte au commissariat ou à la gendarmerie.",
              ],
            },
            {
              icon: "question",
              title: "Ma banque refuse de me rembourser",
              steps: [
                "Demandez une réponse écrite, avec la raison du refus.",
                "Écrivez ensuite au médiateur de votre banque. Son adresse est sur le site de la banque ou sur vos relevés.",
                "Faites-vous aider : Info Escroqueries répond gratuitement au 0 805 805 817.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À la personne qui appelle", text: "Je raccroche, et je rappelle ma banque moi-même." },
            { to: "À quelqu’un qui vient chercher votre carte", text: "Je n’ouvre pas. J’appelle la police." },
            {
              to: "À votre banque, si vous avez donné un code",
              text: "Quelqu’un s’est fait passer pour vous. J’ai donné un code. Bloquez tout, s’il vous plaît.",
            },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "Your bank never asks you for a code, an approval or your card.",
      screens: [
        {
          kind: "story",
          title: "What happened to Philippe",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Tuesday, 2 pm",
              text: "Philippe is gardening. His phone rings, and the name of his bank appears.",
              message: {
                kind: "call",
                caller: "{bank|Your bank}",
                turns: [
                  { speaker: "caller", text: "Hello, fraud department. Is this Philippe, Acacia Street?" },
                  { speaker: "you", text: "Yes, it is." },
                  { speaker: "caller", text: "A purchase of €1,240 is in progress with your card. I will cancel it with you." },
                ],
              },
            },
            {
              when: "Tuesday, 2:04 pm",
              text: "A text arrives. It is a real text from his bank.",
              message: { kind: "sms", sender: "{bank|Your bank}", lines: ["Your code to pay €1,240: 73 05 18. Do not give it to anyone."] },
            },
            {
              when: "Tuesday, 2:05 pm",
              text: "The man asks for the code “to cancel”. Philippe reads it out loud. In fact, the purchase has just gone through.",
            },
            {
              when: "Tuesday, 2:10 pm",
              text: "The man has not finished. He wants the card too.",
              message: {
                kind: "call",
                caller: "{bank|Your bank}",
                turns: [
                  { speaker: "caller", text: "Your card is no longer safe. A courier will collect it in twenty minutes." },
                  { speaker: "you", text: "At my home?" },
                  { speaker: "caller", text: "Yes. Above all, stay on the line with me." },
                ],
              },
            },
            {
              when: "Tuesday, 2:20 pm",
              text: "His neighbour signals him to hang up. Philippe calls the number on the back of his card. His real bank had never called him. They block the card and help him dispute the purchase.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Why people believe him",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "phone",
              title: "Why does the name of my bank appear?",
              text: "Some software can display someone else’s number. So the screen of your phone proves nothing.",
            },
            {
              icon: "home",
              title: "How does he know my address?",
              text: "Customer files are sometimes stolen. They contain names, addresses and even the name of the bank.",
            },
            {
              icon: "lock",
              title: "What is the code in the text for?",
              text: "It is your signature. It is used to accept a payment, never to cancel one.",
            },
            {
              icon: "clock",
              title: "Why does he tell me to stay on the line?",
              text: "While you are listening to him, you cannot think, and you cannot call your real bank.",
            },
          ],
        },
        {
          kind: "cards",
          title: "His four requests",
          intro: "He always wants at least one of them. Tap to hear it.",
          cards: [
            {
              icon: "lock",
              title: "“Read me the code”",
              message: {
                kind: "call",
                caller: "{bank|Your bank}",
                turns: [{ speaker: "caller", text: "You have just received six digits. Read them to me, and I will block the fraud." }],
              },
              text: "Whoever has the code can pay with your money.",
            },
            {
              icon: "check",
              title: "“Approve in the app”",
              message: {
                kind: "call",
                caller: "{bank|Your bank}",
                turns: [{ speaker: "caller", text: "Open your app and tap “Approve”. It will cancel the payment." }],
              },
              text: "Approving means saying yes. To refuse a fraud, you have nothing to approve.",
            },
            {
              icon: "share",
              title: "“Move your money to safety”",
              message: {
                kind: "call",
                caller: "{bank|Your bank}",
                turns: [{ speaker: "caller", text: "Your account is under attack. Make a transfer to this safe account." }],
              },
              text: "This “safe account” belongs to the scammer. Does your app warn you that the name does not match the account? Stop everything.",
            },
            {
              icon: "card",
              title: "“Give your card to the courier”",
              message: {
                kind: "call",
                caller: "{bank|Your bank}",
                turns: [{ speaker: "caller", text: "Cut your card in two and put it in an envelope. A courier is on the way." }],
              },
              text: "A bank sends nobody to collect a card. Even cut in two, it can still be used.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "The name on the screen proves nothing. The request gives the scammer away.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "This is what the person says on the phone. Tap everything that looks suspicious to you.",
          frame: "call",
          pieces: [
            {
              text: "Hello, this is your bank’s fraud department.",
              isTrap: false,
              why: "An ordinary sentence. But anyone can say it: it proves nothing.",
            },
            { text: "A transfer of €2,300 leaves in ten minutes.", isTrap: true, why: "Fear and a rush, to stop you from thinking." },
            {
              text: "Read me the code you have just received.",
              isTrap: true,
              why: "No bank asks for a code. It is the proof of the scam.",
            },
            { text: "Above all, do not hang up.", isTrap: true, why: "A real adviser lets you hang up and call back." },
            {
              text: "I understand that this worries you.",
              isTrap: false,
              why: "A kind sentence is not a trap. But kindness proves nothing either.",
            },
            {
              text: "Do not tell your branch about it.",
              isTrap: true,
              why: "They want to keep you alone. A real adviser has nothing to hide.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal message?",
          intro: "Four situations. Take your time.",
          items: [
            {
              context: "You made this appointment last week.",
              message: {
                kind: "call",
                caller: "{bank|Your bank}",
                turns: [
                  { speaker: "caller", text: "Hello, this is a reminder of your appointment on Thursday, at 10 am, at the branch." },
                  { speaker: "you", text: "Thank you, I have noted it." },
                ],
              },
              answer: false,
              why: "You know about this appointment. They ask for no code and no money.",
            },
            {
              message: {
                kind: "sms",
                sender: "{bank|Your bank}",
                lines: ["Fraud on your account. An adviser will call you in 5 minutes. Follow their instructions."],
              },
              answer: true,
              why: "This text prepares the fake call. Do not wait: call your bank yourself.",
            },
            {
              context: "You receive this message every month.",
              message: { kind: "sms", sender: "{bank|Your bank}", lines: ["Your statement is available in your customer account."] },
              answer: false,
              why: "There is no link and no rush. You open your app whenever you like.",
            },
            {
              message: {
                kind: "call",
                caller: "Hidden number",
                turns: [
                  { speaker: "caller", text: "Bank security service. Your savings are in danger. I will help you move them." },
                  { speaker: "you", text: "Move them where?" },
                  { speaker: "caller", text: "To a protected account, in your name." },
                ],
              },
              answer: true,
              why: "Nobody calls you to move your money. Hang up.",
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
              statement: "If my bank’s number appears, it really is my bank.",
              answer: false,
              why: "This number can be copied. To be sure, hang up and call back yourself.",
            },
            {
              statement: "I am allowed to hang up in the middle of a sentence.",
              answer: true,
              why: "Of course. If it really was your bank, they will understand.",
            },
            { statement: "An adviser may need my code to help me.", answer: false, why: "Never. Not a code, not a password, not a login." },
            {
              statement: "In France, my bank can demand a police complaint before it looks at my refund.",
              answer: false,
              why: "It cannot demand one. Making a complaint is still a good idea, but ask for your refund without waiting.",
            },
            {
              statement: "The right number for my bank is on the back of my card.",
              answer: true,
              why: "It is also on your statements. Write it down now, next to the phone.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I hang up, then I call my bank back myself.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "phone", title: "I hang up", text: "Right away, even if the person is polite. I do not have to explain myself." },
            {
              icon: "card",
              title: "I call my bank back",
              text: "With the number on the back of my card. Never with a number I have just been given.",
              help: [
                {
                  icon: "search",
                  title: "Where to find the right number",
                  steps: [
                    "Look on the back of your card.",
                    "Otherwise, take a paper bank statement.",
                    "Copy the number in large figures, and keep it near the phone.",
                  ],
                },
                {
                  icon: "clock",
                  title: "Should I wait before calling back?",
                  text: "Wait a few minutes, or use another phone. You will be sure that the first call has really ended.",
                },
              ],
            },
            {
              icon: "checklist",
              title: "I look at my accounts",
              text: "I open my app as usual. I tell the bank about anything I do not recognise.",
            },
          ],
        },
        {
          kind: "choice",
          title: "The “adviser” insists. What do you do?",
          message: {
            kind: "call",
            caller: "{bank|Your bank}",
            turns: [
              { speaker: "caller", text: "The courier is outside your building. Come down with your card." },
              { speaker: "you", text: "I am not very comfortable..." },
              { speaker: "caller", text: "If you wait, I will not be able to do anything more for your money." },
            ],
          },
          choices: [
            {
              text: "I give the card, but not the secret code",
              isSafe: false,
              result: "Without the code, a card can still be used to pay, for example on the internet.",
            },
            {
              text: "I ask him to prove who he is",
              isSafe: false,
              result: "He has prepared his answers: your name, your address, a fake staff number. The longer you talk, the stronger his hold.",
            },
            {
              text: "I hang up, I do not open the door, I call my bank",
              isSafe: true,
              result: "Without you, he can do nothing more. If someone insists at your door, call 17, the French police.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "These scammers are professionals. Act quickly, without shame. Tap your situation.",
          cards: [
            {
              icon: "lock",
              title: "I gave a code, or approved",
              isEmergency: true,
              steps: [
                "Call your bank right away. Ask them to block the card and dispute the payment.",
                "Write down the time of the call, the number displayed and the amount.",
                "Ask how to be refunded, and send your request without waiting.",
                "Make a police complaint. The receipt will help your case.",
              ],
            },
            {
              icon: "share",
              title: "I made a transfer",
              isEmergency: true,
              steps: [
                "Call your bank within the minute. Ask whether the transfer can still be stopped.",
                "Keep the number of the account the money went to.",
                "Make a police complaint.",
              ],
            },
            {
              icon: "card",
              title: "I handed my card to someone",
              isEmergency: true,
              steps: [
                "Have the card blocked right away.",
                "Write down what the person looked like, and the time.",
                "Make a complaint at a police station.",
              ],
            },
            {
              icon: "question",
              title: "My bank refuses to refund me",
              steps: [
                "Ask for a written answer, with the reason for the refusal.",
                "Then write to your bank’s mediator. The address is on the bank’s website or on your statements.",
                "Get help: in France, Info Escroqueries answers for free on 0 805 805 817.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To the person calling", text: "I am hanging up, and I will call my bank myself." },
            { to: "To someone who comes for your card", text: "I am not opening the door. I am calling the police." },
            { to: "To your bank, if you gave a code", text: "Someone pretended to be you. I gave a code. Please block everything." },
          ],
        },
      ],
    },
  ],
};
