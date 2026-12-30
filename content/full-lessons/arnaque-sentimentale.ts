import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The romance scam, in full.
 *
 * Where the facts come from:
 * - what it is, urgent reasons, blackmail, always a reason not to meet, evidence, complaint online with THESEE: Service-Public F34124
 * - searching a photo, private messaging, prepaid coupons, identity documents: Ministry of the Economy and Cybermalveillance.gouv.fr
 * - receiving money for someone else is an offence: Ministry of the Economy and ABE Infoservice
 * - fake videos and voices: Ministry of the Economy
 */
export const romanceScam: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "L’escroc ne tombe pas amoureux. Il suit un plan, et l’argent est au bout.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Patrick",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Première semaine",
              text: "Patrick reçoit un message sur un réseau social. Elena est drôle, et elle lui écrit matin et soir.",
              message: {
                kind: "sms",
                sender: "Elena",
                lines: ["Bonjour Patrick ! J’ai vu tes photos de montagne. Moi aussi, j’adore marcher."],
              },
            },
            {
              when: "Troisième semaine",
              text: "Elle parle déjà de vivre ensemble. Mais sa caméra ne marche jamais.",
              message: {
                kind: "sms",
                sender: "Elena",
                lines: ["Je n’ai jamais ressenti cela. Parlons plutôt sur une messagerie privée, ce sera à nous deux."],
              },
            },
            {
              when: "Sixième semaine",
              text: "Elle doit venir le voir. La veille, catastrophe.",
              message: {
                kind: "sms",
                sender: "Elena",
                lines: ["Ma mère est à l’hôpital. Il me manque 800 € pour l’opération. J’ai honte de te demander."],
              },
            },
            { when: "Deux jours plus tard", text: "Patrick a envoyé l’argent. Elena demande maintenant 1 500 €. Il en parle à sa sœur." },
            {
              when: "Le soir même",
              text: "Ensemble, ils cherchent la photo d’Elena sur internet : c’est celle d’une autre femme. Patrick arrête d’écrire, garde tout, et porte plainte. Il est triste, mais il n’est plus seul.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Pourquoi cela marche si bien",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "heart",
              title: "Pourquoi tant d’attentions ?",
              text: "C’est un travail. L’escroc écrit à plusieurs personnes à la fois, parfois avec des messages préparés d’avance.",
            },
            {
              icon: "camera",
              title: "Pourquoi jamais d’appel vidéo ?",
              text: "Parce que ses photos sont celles de quelqu’un d’autre. Et si la vidéo marche enfin, elle peut être truquée.",
            },
            {
              icon: "sms",
              title: "Pourquoi changer de messagerie ?",
              text: "Pour quitter le site de rencontre, qui pourrait fermer son compte. Et pour vous avoir pour lui seul.",
            },
            {
              icon: "people",
              title: "Pourquoi faut-il garder le secret ?",
              text: "Vos proches verraient vite le piège. Le secret vous prive de leur aide.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Les histoires qu’il raconte",
          intro: "Elles finissent toutes par de l’argent. Touchez pour les reconnaître.",
          cards: [
            {
              icon: "car",
              title: "Le voyage empêché",
              message: {
                kind: "sms",
                sender: "Robert",
                lines: ["Je suis à la douane. Ils bloquent ma valise si je ne paie pas 950 €. Aide-moi, mon amour."],
              },
              text: "Il y aura toujours un nouvel obstacle, juste avant la rencontre.",
            },
            {
              icon: "card",
              title: "Le colis ou l’héritage",
              message: {
                kind: "sms",
                sender: "Robert",
                lines: ["Je t’ai envoyé un colis avec des bijoux. Il faut juste régler les frais, 420 €."],
              },
              text: "Le colis n’existe pas. On ne paie pas pour recevoir un cadeau.",
            },
            {
              icon: "share",
              title: "L’argent à faire passer",
              message: { kind: "sms", sender: "Robert", lines: ["Je t’envoie 3 000 €. Garde 200 € et envoie le reste à mon associé."] },
              text: "C’est souvent de l’argent volé. En France, faire passer cet argent est interdit, même sans le savoir au début. Refusez.",
            },
            {
              icon: "chart",
              title: "Le bon placement",
              message: {
                kind: "sms",
                sender: "Robert",
                lines: ["J’ai gagné beaucoup avec cette application. Commence avec 250 €, pour notre avenir."],
              },
              text: "Deux arnaques en une : l’amour, puis le faux placement.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Jamais rencontré + de l’argent = une arnaque, même si c’est difficile à croire.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Vous parlez avec cette personne depuis un mois. Touchez tout ce qui vous semble louche.",
          frame: "sms",
          pieces: [
            {
              text: "Bonjour toi, bien dormi ?",
              isTrap: false,
              why: "Une gentille attention. Seule, elle ne prouve rien, ni en bien, ni en mal.",
            },
            {
              text: "Ma caméra est encore cassée, désolée.",
              isTrap: true,
              why: "Une fois, c’est possible. Chaque fois, c’est une excuse.",
            },
            {
              text: "Tu es l’amour de ma vie, je le sais déjà.",
              isTrap: true,
              why: "Aller très vite sert à vous attacher avant que vous ne réfléchissiez.",
            },
            { text: "Il pleut beaucoup ici.", isTrap: false, why: "Une phrase banale. L’escroc parle aussi du temps." },
            {
              text: "Peux-tu m’envoyer deux cartes prépayées ?",
              isTrap: true,
              why: "Voilà la demande. Une fois les codes donnés, l’argent ne revient pas.",
            },
            { text: "Ne le dis pas à tes enfants.", isTrap: true, why: "Celui qui vous aime n’a pas peur de vos enfants." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Louche ou normal ?",
          intro: "Quatre messages d’une rencontre en ligne. Touchez « C’est une arnaque » si vous devez vous méfier.",
          items: [
            {
              context: "Vous parlez depuis deux semaines sur un site de rencontre.",
              message: {
                kind: "sms",
                sender: "Michel",
                lines: ["On se retrouve au café de la gare samedi, à 15 h ? Dites-en un mot à un ami, c’est plus prudent."],
              },
              answer: false,
              why: "Il propose de se voir, dans un lieu public, et ne cache rien.",
            },
            {
              context: "Vous ne l’avez jamais vue.",
              message: { kind: "sms", sender: "Laura", lines: ["Envoie-moi une photo de ta carte d’identité, pour mon visa."] },
              answer: true,
              why: "Avec vos papiers, un escroc peut se faire passer pour vous.",
            },
            {
              context: "Une amie du club de marche vous écrit. Vous la voyez chaque jeudi.",
              message: { kind: "sms", sender: "Danielle", lines: ["Contente de t’avoir revu hier. On remet ça jeudi prochain ?"] },
              answer: false,
              why: "Vous la connaissez en vrai, et elle ne demande rien.",
            },
            {
              context: "Un acteur célèbre vous écrit.",
              message: {
                kind: "sms",
                sender: "Compte officiel",
                lines: ["Vous m’avez toujours soutenu. Aidez-moi en secret, mon agent bloque mon argent."],
              },
              answer: true,
              why: "Une célébrité ne demande jamais d’argent à ses admirateurs. Même sa vidéo peut être fausse.",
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
              statement: "Cela n’arrive qu’aux personnes naïves.",
              answer: false,
              why: "Cela arrive à tous les âges et dans tous les métiers. L’escroc y travaille pendant des semaines.",
            },
            {
              statement: "On peut vérifier une photo sur internet.",
              answer: true,
              why: "Un moteur de recherche peut chercher à partir d’une image. Un proche peut vous aider à le faire.",
            },
            {
              statement: "S’il rembourse une fois, je peux lui faire confiance.",
              answer: false,
              why: "Rendre une petite somme sert à en obtenir une plus grosse.",
            },
            {
              statement: "En France, je peux porter plainte en ligne.",
              answer: true,
              why: "Oui, avec le service officiel THESEE, si vous n’avez jamais rencontré la personne. Même si vous n’avez rien versé.",
            },
            {
              statement: "S’il menace de publier mes photos, payer l’arrêtera.",
              answer: false,
              why: "Celui qui paie reçoit une nouvelle demande. Ne payez pas, et faites-vous aider.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je n’envoie jamais d’argent à quelqu’un que je n’ai pas rencontré.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "hand", title: "Je n’envoie rien", text: "Ni argent, ni carte cadeau, ni papiers, ni photo intime." },
            {
              icon: "search",
              title: "Je vérifie qui c’est",
              text: "Je demande à se voir, dans un lieu public. Je cherche sa photo sur internet.",
              help: [
                {
                  icon: "camera",
                  title: "Chercher une photo sur internet",
                  text: "C’est plus facile sur un ordinateur, et à deux.",
                  steps: [
                    "Enregistrez la photo de la personne.",
                    "Ouvrez Google Images, et touchez le petit appareil photo.",
                    "Choisissez la photo, puis regardez les résultats.",
                    "Elle apparaît sous un autre nom ? C’est une arnaque.",
                  ],
                },
              ],
            },
            {
              icon: "people",
              title: "J’en parle à quelqu’un",
              text: "Un ami, un enfant, un voisin. Un regard extérieur voit ce que le cœur ne voit pas.",
            },
          ],
        },
        {
          kind: "choice",
          title: "Il a besoin de 300 €. Que faites-vous ?",
          message: {
            kind: "sms",
            sender: "Robert",
            lines: ["Si tu m’aimais vraiment, tu m’aiderais. Je croyais que tu n’étais pas comme les autres."],
          },
          choices: [
            {
              text: "J’envoie seulement 50 €, pour lui montrer que je tiens à lui",
              isSafe: false,
              result: "Il saurait que vous pouvez payer. La demande suivante serait plus grosse.",
            },
            {
              text: "J’arrête d’écrire, et j’appelle une amie",
              isSafe: true,
              result: "C’est difficile, et c’est très courageux. Quelqu’un qui vous aime ne vous fait pas ce chantage.",
            },
            {
              text: "Je lui explique pourquoi je n’ai pas confiance",
              isSafe: false,
              result: "Il aura réponse à tout, avec des larmes ou de la colère. Le silence vous protège mieux.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Vos sentiments étaient vrais. C’est l’autre qui a menti. Touchez votre situation.",
          cards: [
            {
              icon: "share",
              title: "J’ai envoyé de l’argent",
              isEmergency: true,
              steps: [
                "Arrêtez tout versement, même s’il promet de rembourser.",
                "Appelez votre banque tout de suite.",
                "Gardez les messages, les photos et les reçus. N’effacez rien.",
                "Portez plainte. En France, c’est possible en ligne avec THESEE, sur service-public.gouv.fr.",
              ],
            },
            {
              icon: "camera",
              title: "Il menace de montrer mes photos",
              isEmergency: true,
              steps: [
                "Ne payez pas, et ne répondez plus.",
                "Gardez les menaces : prenez l’écran en photo.",
                "Portez plainte. Les policiers connaissent bien ce chantage, et ne vous jugeront pas.",
              ],
            },
            {
              icon: "card",
              title: "J’ai fait passer de l’argent",
              isEmergency: true,
              steps: [
                "Arrêtez tout de suite, et n’envoyez plus rien.",
                "Expliquez tout à votre banque.",
                "Allez à la police ou à la gendarmerie avec vos messages.",
              ],
            },
            {
              icon: "heart",
              title: "Je me sens très mal",
              steps: [
                "Ne restez pas seul avec cela. Parlez-en aujourd’hui à une personne de confiance.",
                "En France, appelez le 116 006, tous les jours. C’est gratuit, et on y aide les victimes.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À la personne rencontrée en ligne", text: "Je n’envoie jamais d’argent. Voyons-nous d’abord, dans un café." },
            { to: "À un proche", text: "Je parle avec quelqu’un en ligne. J’aimerais avoir ton avis, sans que tu te moques." },
            { to: "À quelqu’un qui vit cette histoire", text: "Tu n’as rien fait de mal. On regarde ensemble ?" },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "The scammer does not fall in love. They follow a plan, and money is at the end of it.",
      screens: [
        {
          kind: "story",
          title: "What happened to Patrick",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "First week",
              text: "Patrick receives a message on a social network. Elena is funny, and she writes to him morning and night.",
              message: { kind: "sms", sender: "Elena", lines: ["Hello Patrick! I saw your mountain photos. I love walking too."] },
            },
            {
              when: "Third week",
              text: "She already talks about living together. But her camera never works.",
              message: {
                kind: "sms",
                sender: "Elena",
                lines: ["I have never felt like this. Let’s talk on a private messaging app instead, just the two of us."],
              },
            },
            {
              when: "Sixth week",
              text: "She is about to come and see him. The day before, disaster strikes.",
              message: {
                kind: "sms",
                sender: "Elena",
                lines: ["My mother is in hospital. I need €800 more for the operation. I am ashamed to ask you."],
              },
            },
            { when: "Two days later", text: "Patrick has sent the money. Now Elena is asking for €1,500. He tells his sister about it." },
            {
              when: "That same evening",
              text: "Together, they search for Elena’s photo on the internet: it belongs to another woman. Patrick stops writing, keeps everything, and makes a complaint. He is sad, but no longer alone.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Why it works so well",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "heart",
              title: "Why so much attention?",
              text: "It is a job. The scammer writes to several people at once, sometimes with messages prepared in advance.",
            },
            {
              icon: "camera",
              title: "Why never a video call?",
              text: "Because the photos belong to someone else. And if the video finally works, it can be faked.",
            },
            {
              icon: "sms",
              title: "Why change to another app?",
              text: "To leave the dating website, which could close the account. And to have you all to themselves.",
            },
            {
              icon: "people",
              title: "Why must it stay secret?",
              text: "Those close to you would soon see the trap. Secrecy takes their help away from you.",
            },
          ],
        },
        {
          kind: "cards",
          title: "The stories they tell",
          intro: "They all end with money. Tap to recognise them.",
          cards: [
            {
              icon: "car",
              title: "The cancelled trip",
              message: {
                kind: "sms",
                sender: "Robert",
                lines: ["I am at customs. They will keep my suitcase if I do not pay €950. Help me, my love."],
              },
              text: "There will always be a new obstacle, just before you meet.",
            },
            {
              icon: "card",
              title: "The parcel or the inheritance",
              message: {
                kind: "sms",
                sender: "Robert",
                lines: ["I sent you a parcel with jewellery. You only have to pay the fees, €420."],
              },
              text: "The parcel does not exist. You do not pay to receive a present.",
            },
            {
              icon: "share",
              title: "The money to pass on",
              message: { kind: "sms", sender: "Robert", lines: ["I am sending you €3,000. Keep €200 and send the rest to my partner."] },
              text: "It is often stolen money. In France, passing this money on is against the law, even if you did not know at first. Refuse.",
            },
            {
              icon: "chart",
              title: "The good investment",
              message: { kind: "sms", sender: "Robert", lines: ["I have earned a lot with this app. Start with €250, for our future."] },
              text: "Two scams in one: love, then the fake investment.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Never met + money = a scam, even if it is hard to believe.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "You have been talking with this person for a month. Tap everything that looks suspicious to you.",
          frame: "sms",
          pieces: [
            {
              text: "Good morning, did you sleep well?",
              isTrap: false,
              why: "A kind thought. On its own, it proves nothing, good or bad.",
            },
            { text: "My camera is broken again, sorry.", isTrap: true, why: "Once is possible. Every time is an excuse." },
            {
              text: "You are the love of my life, I already know it.",
              isTrap: true,
              why: "Moving very fast is a way to bind you before you think.",
            },
            { text: "It is raining a lot here.", isTrap: false, why: "An ordinary sentence. Scammers talk about the weather too." },
            {
              text: "Can you send me two prepaid cards?",
              isTrap: true,
              why: "Here is the request. Once the codes are given, the money does not come back.",
            },
            { text: "Do not tell your children.", isTrap: true, why: "Someone who loves you is not afraid of your children." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Suspicious or normal?",
          intro: "Four messages from someone met online. Tap “It is a scam” if you should be careful.",
          items: [
            {
              context: "You have been talking for two weeks on a dating website.",
              message: {
                kind: "sms",
                sender: "Michel",
                lines: ["Shall we meet at the station café on Saturday, at 3 pm? Tell a friend about it, it is safer."],
              },
              answer: false,
              why: "He suggests meeting, in a public place, and hides nothing.",
            },
            {
              context: "You have never seen her.",
              message: { kind: "sms", sender: "Laura", lines: ["Send me a photo of your identity card, for my visa."] },
              answer: true,
              why: "With your documents, a scammer can pretend to be you.",
            },
            {
              context: "A friend from the walking club writes to you. You see her every Thursday.",
              message: { kind: "sms", sender: "Danielle", lines: ["It was nice to see you again yesterday. Same again next Thursday?"] },
              answer: false,
              why: "You know her in real life, and she asks for nothing.",
            },
            {
              context: "A famous actor writes to you.",
              message: {
                kind: "sms",
                sender: "Official account",
                lines: ["You have always supported me. Help me in secret, my agent is blocking my money."],
              },
              answer: true,
              why: "A celebrity never asks admirers for money. Even the video can be fake.",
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
              statement: "It only happens to naive people.",
              answer: false,
              why: "It happens at any age and in any job. The scammer works on it for weeks.",
            },
            {
              statement: "You can check a photo on the internet.",
              answer: true,
              why: "A search engine can search from a picture. Someone close can help you do it.",
            },
            {
              statement: "If they pay me back once, I can trust them.",
              answer: false,
              why: "Giving back a small sum helps to get a bigger one.",
            },
            {
              statement: "In France, I can make a complaint online.",
              answer: true,
              why: "Yes, with the official THESEE service, if you have never met the person. Even if you paid nothing.",
            },
            {
              statement: "If they threaten to publish my photos, paying will stop them.",
              answer: false,
              why: "Whoever pays receives a new demand. Do not pay, and get help.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I never send money to someone I have not met.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "hand", title: "I send nothing", text: "No money, no gift card, no documents, no intimate photo." },
            {
              icon: "search",
              title: "I check who it is",
              text: "I ask to meet, in a public place. I search for the photo on the internet.",
              help: [
                {
                  icon: "camera",
                  title: "Search for a photo on the internet",
                  text: "It is easier on a computer, and with someone.",
                  steps: [
                    "Save the person’s photo.",
                    "Open Google Images, and tap the small camera.",
                    "Choose the photo, then look at the results.",
                    "It appears under another name? It is a scam.",
                  ],
                },
              ],
            },
            {
              icon: "people",
              title: "I talk to someone",
              text: "A friend, a child, a neighbour. Someone outside sees what the heart does not.",
            },
          ],
        },
        {
          kind: "choice",
          title: "He needs €300. What do you do?",
          message: {
            kind: "sms",
            sender: "Robert",
            lines: ["If you really loved me, you would help me. I thought you were not like the others."],
          },
          choices: [
            {
              text: "I send only €50, to show that I care",
              isSafe: false,
              result: "He would know that you can pay. The next request would be bigger.",
            },
            {
              text: "I stop writing, and I call a friend",
              isSafe: true,
              result: "It is hard, and it is very brave. Someone who loves you does not put pressure on you like this.",
            },
            {
              text: "I explain why I do not trust him",
              isSafe: false,
              result: "He will have an answer to everything, with tears or anger. Silence protects you better.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "Your feelings were real. The other person lied. Tap your situation.",
          cards: [
            {
              icon: "share",
              title: "I sent money",
              isEmergency: true,
              steps: [
                "Stop all payments, even if they promise to pay you back.",
                "Call your bank right away.",
                "Keep the messages, the photos and the receipts. Delete nothing.",
                "Make a police complaint. In France, you can do it online with THESEE, on service-public.gouv.fr.",
              ],
            },
            {
              icon: "camera",
              title: "They threaten to show my photos",
              isEmergency: true,
              steps: [
                "Do not pay, and stop replying.",
                "Keep the threats: take a photo of the screen.",
                "Make a police complaint. The police know this blackmail well, and will not judge you.",
              ],
            },
            {
              icon: "card",
              title: "I passed money on",
              isEmergency: true,
              steps: [
                "Stop right away, and send nothing more.",
                "Explain everything to your bank.",
                "Go to the police with your messages.",
              ],
            },
            {
              icon: "heart",
              title: "I feel terrible",
              steps: [
                "Do not stay alone with this. Talk to someone you trust today.",
                "In France, call 116 006, every day. It is free, and they help victims.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To the person you met online", text: "I never send money. Let’s meet first, in a café." },
            { to: "To someone close", text: "I am talking with someone online. I would like your opinion, and please do not laugh." },
            { to: "To someone going through this", text: "You did nothing wrong. Shall we look at it together?" },
          ],
        },
      ],
    },
  ],
};
