import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * Faked voices and videos, in full.
 *
 * Where the facts come from:
 * - what a deepfake is, the signs, protecting one's pictures, reporting, the law: CNIL, 3 February 2026
 * - voices copied from a short recording, the family password: Ministry of the Economy
 * - blackmail: do not pay, do not reply, keep the evidence, talk to someone: CNIL and Ministry of the Economy
 * - asking a website to remove a page, Pharos: Service-Public F31979
 *
 * The 3018 helpline is for young people: it is left out on purpose.
 */
export const fakedVideos: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Une voix ou un visage connu ne prouve plus rien.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Jacqueline",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Mercredi, 15 h",
              text: "Jacqueline reçoit un appel vidéo d’un numéro inconnu. À l’écran, elle voit sa petite-fille Emma.",
              message: {
                kind: "call",
                isVideo: true,
                caller: "06 39 98 27 64",
                turns: [
                  { speaker: "caller", text: "Mamie, on m’a volé mon sac. Il me faut 900 € pour rentrer !" },
                  { speaker: "you", text: "Emma ? L’image est bizarre..." },
                  { speaker: "caller", text: "C’est le réseau. Fais vite, je t’envoie le numéro du compte." },
                ],
              },
            },
            {
              when: "Mercredi, 15 h 02",
              text: "C’est bien son visage, et c’est bien sa voix. Mais la bouche ne suit pas tout à fait les mots.",
            },
            {
              when: "Mercredi, 15 h 03",
              text: "Jacqueline demande : « Quel est notre mot de passe ? » Un silence. Puis l’écran devient noir.",
            },
            {
              when: "Mercredi, 15 h 05",
              text: "Elle appelle Emma sur son numéro habituel. Emma est au travail, et son sac est à côté d’elle.",
            },
            {
              when: "Le soir",
              text: "Emma comprend : elle publie des vidéos sur internet. On a copié son visage et sa voix. Jacqueline n’a rien envoyé.",
            },
          ],
        },
        {
          kind: "cards",
          title: "L’IA, en quatre questions",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "question",
              title: "C’est quoi, l’IA ?",
              text: "L’intelligence artificielle : des programmes qui savent écrire, parler ou créer des images. Elle rend de vrais services. Les escrocs s’en servent aussi.",
            },
            {
              icon: "speaker",
              title: "Peut-on copier une voix ?",
              text: "Oui, avec un court enregistrement trouvé sur internet. Le programme peut ensuite dire d’autres phrases avec cette voix.",
            },
            {
              icon: "camera",
              title: "Et un visage ?",
              text: "Oui, avec des photos ou des vidéos que tout le monde peut voir. Le programme place ce visage dans une autre vidéo.",
            },
            {
              icon: "search",
              title: "Peut-on toujours voir le trucage ?",
              text: "Non, et c’est de plus en plus difficile. Alors on ne juge pas l’image : on vérifie auprès de la personne.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "L’histoire change, le piège reste le même. Touchez pour voir.",
          cards: [
            {
              icon: "speaker",
              title: "Le message vocal d’un enfant",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "06 39 98 50 19",
                lines: ["Message vocal : « Papa, c’est moi. J’ai un gros souci, envoie-moi 600 €. Je t’expliquerai. »"],
              },
              text: "La voix est la même, mais le numéro est nouveau. Appelez votre enfant sur le sien.",
            },
            {
              icon: "chart",
              title: "La célébrité qui vante un placement",
              message: {
                kind: "screen",
                look: "page",
                address: "le-secret-des-riches…",
                title: "Un présentateur connu dit tout",
                lines: ["Dans cette vidéo, il explique comment gagner 3 000 € par mois."],
              },
              text: "Il n’a jamais dit cela. On a volé son image et sa voix pour vous donner confiance.",
            },
            {
              icon: "heart",
              title: "L’amour en appel vidéo",
              message: {
                kind: "call",
                isVideo: true,
                caller: "Daniel",
                turns: [{ speaker: "caller", text: "Tu vois, c’est bien moi ! Il me manque juste 1 500 € pour venir te voir." }],
              },
              text: "Un appel vidéo ne suffit plus. N’envoyez jamais d’argent à quelqu’un que vous n’avez pas rencontré.",
            },
            {
              icon: "exclamation",
              title: "Le chantage",
              message: {
                kind: "email",
                senderName: "Inconnu",
                senderAddress: "message-prive@boite…",
                subject: "J’ai une vidéo de vous",
                lines: ["Payez 800 € avant demain, ou je l’envoie à toute votre famille."],
              },
              text: "Une photo de votre visage peut suffire à fabriquer une fausse image intime. Parfois, il n’y a même aucune image. Ne payez pas.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Je ne juge pas l’image. Je juge ce que l’on me demande.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "« Votre fils » vous appelle en vidéo. Touchez tout ce qui vous semble louche.",
          frame: "video",
          pieces: [
            { text: "Le numéro est inconnu.", isTrap: true, why: "Votre fils a un numéro habituel. Pourquoi ne l’utilise-t-il pas ?" },
            { text: "« Salut maman, tu vas bien ? »", isTrap: false, why: "Une phrase banale. Tout le monde peut la dire." },
            {
              text: "La bouche ne suit pas les mots.",
              isTrap: true,
              why: "C’est un signe possible de trucage. Mais attention : une belle image ne prouve rien non plus.",
            },
            {
              text: "« Il me faut 1 200 € ce soir. »",
              isTrap: true,
              why: "De l’argent, et tout de suite. C’est le signe le plus sûr.",
            },
            { text: "Il porte un pull bleu.", isTrap: false, why: "Un vêtement ne prouve rien, ni dans un sens, ni dans l’autre." },
            {
              text: "« Surtout, ne raccroche pas ! »",
              isTrap: true,
              why: "Il a peur que vous vérifiiez. C’est le moment de raccrocher.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou situation normale ?",
          intro: "Quatre situations. L’IA n’est pas toujours un piège.",
          items: [
            {
              context: "Votre fils appelle en vidéo tous les dimanches, depuis son numéro habituel.",
              message: {
                kind: "call",
                isVideo: true,
                caller: "Thomas (mon fils)",
                turns: [{ speaker: "caller", text: "Regarde, la petite marche toute seule !" }],
              },
              answer: false,
              why: "Son numéro, son habitude, et aucune demande. Profitez du moment.",
            },
            {
              message: {
                kind: "screen",
                look: "page",
                address: "sante-miracle…",
                title: "Un médecin célèbre témoigne",
                lines: ["En vidéo : « Vos douleurs disparaissent en trois jours. » Plus que 12 boîtes !"],
              },
              answer: true,
              why: "On vole aussi l’image des médecins. Pour votre santé, parlez à votre médecin ou à votre pharmacien.",
            },
            {
              context: "Vous préparez une visite sur la page d’un musée.",
              message: {
                kind: "screen",
                look: "page",
                address: "musee-de-la-ville…",
                title: "Écoutez la visite guidée",
                lines: ["Cette voix a été créée par ordinateur."],
              },
              answer: false,
              why: "On vous le dit clairement, et on ne vous demande rien. L’IA peut aussi être utile.",
            },
            {
              message: {
                kind: "call",
                caller: "06 39 98 12 83",
                turns: [{ speaker: "caller", text: "Mamie, c’est Léo. C’est grave, rappelle-moi vite sur ce numéro." }],
              },
              answer: true,
              why: "Rappelez Léo, mais sur le numéro que vous avez depuis longtemps. Jamais sur celui du message.",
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
              statement: "Si je vois le visage de mon proche, c’est forcément lui.",
              answer: false,
              why: "Un visage peut être copié, même en vidéo. Son numéro habituel, lui, vous mène à la vraie personne.",
            },
            {
              statement: "Un court enregistrement peut suffire pour copier une voix.",
              answer: true,
              why: "C’est pour cela que reconnaître une voix ne suffit plus.",
            },
            {
              statement: "Une vidéo sans aucun défaut est une vraie vidéo.",
              answer: false,
              why: "Les bons trucages n’ont pas de défaut visible. Cherchez qui a publié la vidéo, et ce que l’on vous demande.",
            },
            {
              statement: "Publier une fausse vidéo de quelqu’un sans son accord peut être puni par la loi.",
              answer: true,
              why: "La peine peut aller jusqu’à la prison. La personne que l’on voit dans la vidéo peut porter plainte.",
            },
            {
              statement: "En cas de chantage, payer règle le problème.",
              answer: false,
              why: "Celui qui paie une fois est souvent relancé, pour une somme plus grande.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je raccroche, je rappelle, et je ne paie jamais un chantage.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            {
              icon: "hand",
              title: "Je coupe",
              text: "Je raccroche, ou je ferme la vidéo. Même si j’ai reconnu la voix ou le visage.",
            },
            {
              icon: "phone",
              title: "Je vérifie autrement",
              text: "J’appelle la personne sur son numéro habituel, ou je demande le mot de passe familial.",
              help: [
                {
                  icon: "people",
                  title: "Le mot de passe familial",
                  steps: [
                    "Choisissez ensemble un mot simple et un peu drôle.",
                    "Évitez un prénom ou une date : on les trouve sur internet.",
                    "Dites-le de vive voix, et ne l’écrivez pas dans un message.",
                  ],
                },
                {
                  icon: "search",
                  title: "Les signes d’un trucage",
                  text: "Des yeux étranges, une bouche mal synchronisée, une image floue, des ombres anormales. Ces signes aident, mais leur absence ne prouve rien.",
                },
              ],
            },
            {
              icon: "lock",
              title: "Je protège mon image",
              text: "Moins il y a de photos et de vidéos publiques, moins on peut les copier.",
              help: [
                {
                  icon: "camera",
                  title: "Trois bonnes habitudes",
                  steps: [
                    "Envoyez vos photos de famille par message privé, plutôt que sur une page ouverte à tous.",
                    "Faites le tri dans vos anciennes photos et vidéos en ligne.",
                    "Pour votre photo de profil, préférez une photo prise de loin.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "On vous fait chanter. Que faites-vous ?",
          message: {
            kind: "email",
            senderName: "Inconnu",
            senderAddress: "dernier-avis@boite…",
            subject: "Dernier avis",
            lines: ["Il vous reste 24 heures pour payer 800 €. Sinon, tous vos amis verront la vidéo."],
          },
          choices: [
            {
              text: "Je paie, pour que cela s’arrête",
              isSafe: false,
              result: "L’escroc saurait que vous avez peur. Il demanderait sans doute encore plus.",
            },
            {
              text: "Je réponds que la vidéo est fausse",
              isSafe: false,
              result: "On comprend l’envie ! Mais il se moque de la vérité. Une réponse l’encourage à continuer.",
            },
            {
              text: "Je garde le message, et j’en parle à quelqu’un",
              isSafe: true,
              result: "À deux, la peur diminue. Le message est une preuve pour la police. Vous n’avez rien à vous reprocher.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Vous n’avez rien fait de mal. Touchez votre situation.",
          cards: [
            {
              icon: "card",
              title: "J’ai envoyé de l’argent",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite. Demandez si le paiement peut encore être arrêté.",
                "Gardez la vidéo, les messages et le numéro.",
                "Portez plainte.",
              ],
            },
            {
              icon: "exclamation",
              title: "On me menace avec une image de moi",
              isEmergency: true,
              steps: [
                "Ne payez pas, et ne répondez plus. Vraie ou fausse image, c’est la même règle.",
                "Prenez l’écran en photo : les messages, le nom du compte, l’adresse de la page.",
                "Parlez-en à une personne de confiance.",
                "Portez plainte à la police ou à la gendarmerie. Elles ont l’habitude, et ne vous jugeront pas.",
              ],
            },
            {
              icon: "internet",
              title: "Une fausse image de moi est en ligne",
              isEmergency: true,
              steps: [
                "Prenez l’écran en photo, et notez l’adresse de la page.",
                "Demandez son retrait avec le bouton « Signaler » du site.",
                "Signalez-la aussi à la police, sur le site Pharos : internet-signalement.gouv.fr.",
                "Rien n’a bougé après un mois ? Adressez une plainte à la CNIL, sur cnil.fr.",
              ],
            },
            {
              icon: "share",
              title: "J’ai partagé une fausse vidéo",
              steps: [
                "Effacez-la, et dites à vos contacts qu’elle est fausse.",
                "Signalez-la sur le site où vous l’avez vue.",
                "La prochaine fois, cherchez d’abord qui l’a publiée.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À une voix ou un visage connu", text: "Je raccroche, et je te rappelle sur ton numéro habituel." },
            { to: "À un proche, en cas de chantage", text: "On me menace avec une image. J’ai besoin de ton aide." },
            { to: "À votre famille, dès ce soir", text: "On choisit un mot de passe entre nous ? Même une voix peut être copiée." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "A familiar voice or face no longer proves anything.",
      screens: [
        {
          kind: "story",
          title: "What happened to Jacqueline",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Wednesday, 3 pm",
              text: "Jacqueline gets a video call from an unknown number. On the screen, she sees her granddaughter Emma.",
              message: {
                kind: "call",
                isVideo: true,
                caller: "06 39 98 27 64",
                turns: [
                  { speaker: "caller", text: "Grandma, my bag was stolen. I need €900 to come home!" },
                  { speaker: "you", text: "Emma? The picture looks strange…" },
                  { speaker: "caller", text: "It is the network. Be quick, I am sending you the account number." },
                ],
              },
            },
            {
              when: "Wednesday, 3:02 pm",
              text: "It is her face, and it is her voice. But the mouth does not quite follow the words.",
            },
            {
              when: "Wednesday, 3:03 pm",
              text: "Jacqueline asks: “What is our password?” Silence. Then the screen goes black.",
            },
            {
              when: "Wednesday, 3:05 pm",
              text: "She calls Emma on her usual number. Emma is at work, with her bag next to her.",
            },
            {
              when: "That evening",
              text: "Emma understands: she posts videos on the internet. Someone copied her face and her voice. Jacqueline sent nothing.",
            },
          ],
        },
        {
          kind: "cards",
          title: "AI, in four questions",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "question",
              title: "What is AI?",
              text: "Artificial intelligence: programs that can write, speak or create pictures. It is truly useful. Scammers use it too.",
            },
            {
              icon: "speaker",
              title: "Can a voice be copied?",
              text: "Yes, with a short recording found on the internet. The program can then say other sentences with this voice.",
            },
            {
              icon: "camera",
              title: "And a face?",
              text: "Yes, with photos or videos that anyone can see. The program puts this face into another video.",
            },
            {
              icon: "search",
              title: "Can you always see the trick?",
              text: "No, and it is getting harder. So we do not judge the picture: we check with the person.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, several costumes",
          intro: "The story changes, the trap stays the same. Tap to see.",
          cards: [
            {
              icon: "speaker",
              title: "The voice message from a child",
              message: {
                kind: "sms",
                app: "whatsapp",
                sender: "06 39 98 50 19",
                lines: ["Voice message: “Dad, it’s me. I am in big trouble, send me €600. I will explain.”"],
              },
              text: "The voice is the same, but the number is new. Call your child on their own number.",
            },
            {
              icon: "chart",
              title: "The celebrity who praises an investment",
              message: {
                kind: "screen",
                look: "page",
                address: "secret-of-the-rich…",
                title: "A famous presenter tells all",
                lines: ["In this video, he explains how to earn €3,000 a month."],
              },
              text: "He never said that. Someone stole his face and his voice to win your trust.",
            },
            {
              icon: "heart",
              title: "Love on a video call",
              message: {
                kind: "call",
                isVideo: true,
                caller: "Daniel",
                turns: [{ speaker: "caller", text: "You see, it really is me! I only need €1,500 to come and see you." }],
              },
              text: "A video call is no longer enough. Never send money to someone you have not met.",
            },
            {
              icon: "exclamation",
              title: "Blackmail",
              message: {
                kind: "email",
                senderName: "Unknown",
                senderAddress: "private-message@mailbox…",
                subject: "I have a video of you",
                lines: ["Pay €800 before tomorrow, or I will send it to your whole family."],
              },
              text: "A photo of your face can be enough to make a fake intimate picture. Sometimes there is no picture at all. Do not pay.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "I do not judge the picture. I judge what I am asked to do.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "“Your son” is video calling you. Tap everything that looks suspicious.",
          frame: "video",
          pieces: [
            { text: "The number is unknown.", isTrap: true, why: "Your son has a usual number. Why is he not using it?" },
            { text: "“Hi Mum, how are you?”", isTrap: false, why: "An ordinary sentence. Anyone can say it." },
            {
              text: "The mouth does not follow the words.",
              isTrap: true,
              why: "It may be a sign of a fake. But be careful: a perfect picture proves nothing either.",
            },
            { text: "“I need €1,200 tonight.”", isTrap: true, why: "Money, and right now. This is the surest sign." },
            { text: "He is wearing a blue jumper.", isTrap: false, why: "Clothes prove nothing, one way or the other." },
            {
              text: "“Whatever you do, do not hang up!”",
              isTrap: true,
              why: "He is afraid that you will check. This is the moment to hang up.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal situation?",
          intro: "Four situations. AI is not always a trap.",
          items: [
            {
              context: "Your son video calls every Sunday, from his usual number.",
              message: {
                kind: "call",
                isVideo: true,
                caller: "Thomas (my son)",
                turns: [{ speaker: "caller", text: "Look, the little one is walking on her own!" }],
              },
              answer: false,
              why: "His number, his habit, and no request. Enjoy the moment.",
            },
            {
              message: {
                kind: "screen",
                look: "page",
                address: "miracle-health…",
                title: "A famous doctor speaks",
                lines: ["On video: “Your pain disappears in three days.” Only 12 boxes left!"],
              },
              answer: true,
              why: "Doctors’ faces are stolen too. For your health, talk to your doctor or your pharmacist.",
            },
            {
              context: "You are planning a visit on a museum’s page.",
              message: {
                kind: "screen",
                look: "page",
                address: "city-museum…",
                title: "Listen to the guided tour",
                lines: ["This voice was created by a computer."],
              },
              answer: false,
              why: "They tell you clearly, and they ask for nothing. AI can be useful too.",
            },
            {
              message: {
                kind: "call",
                caller: "06 39 98 12 83",
                turns: [{ speaker: "caller", text: "Grandma, it’s Léo. It is serious, call me back quickly on this number." }],
              },
              answer: true,
              why: "Call Léo back, but on the number you have had for a long time. Never on the one in the message.",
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
              statement: "If I see my relative’s face, it must be them.",
              answer: false,
              why: "A face can be copied, even on video. Their usual number leads you to the real person.",
            },
            {
              statement: "A short recording can be enough to copy a voice.",
              answer: true,
              why: "That is why recognising a voice is no longer enough.",
            },
            {
              statement: "A video without any flaw is a real video.",
              answer: false,
              why: "Good fakes have no visible flaw. Look for who posted the video, and what they want from you.",
            },
            {
              statement: "In France, posting a fake video of someone without their agreement can be punished by law.",
              answer: true,
              why: "The sentence can go as far as prison. The person shown in the video can report it to the police.",
            },
            {
              statement: "If someone blackmails me, paying solves the problem.",
              answer: false,
              why: "People who pay once are often asked again, for a larger sum.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I hang up, I call back, and I never pay a blackmailer.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            {
              icon: "hand",
              title: "I cut it off",
              text: "I hang up, or I close the video. Even if I recognised the voice or the face.",
            },
            {
              icon: "phone",
              title: "I check another way",
              text: "I call the person on their usual number, or I ask for the family password.",
              help: [
                {
                  icon: "people",
                  title: "The family password",
                  steps: [
                    "Choose a simple and slightly funny word together.",
                    "Avoid a first name or a date: they can be found on the internet.",
                    "Say it face to face, and do not write it in a message.",
                  ],
                },
                {
                  icon: "search",
                  title: "The signs of a fake",
                  text: "Strange eyes, a mouth out of step, a blurred picture, odd shadows. These signs help, but their absence proves nothing.",
                },
              ],
            },
            {
              icon: "lock",
              title: "I protect my picture",
              text: "The fewer public photos and videos there are, the less there is to copy.",
              help: [
                {
                  icon: "camera",
                  title: "Three good habits",
                  steps: [
                    "Send your family photos by private message, rather than on a page open to everyone.",
                    "Sort through your old photos and videos online.",
                    "For your profile picture, choose a photo taken from a distance.",
                  ],
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          title: "Someone blackmails you. What do you do?",
          message: {
            kind: "email",
            senderName: "Unknown",
            senderAddress: "final-notice@mailbox…",
            subject: "Final notice",
            lines: ["You have 24 hours left to pay €800. If not, all your friends will see the video."],
          },
          choices: [
            {
              text: "I pay, to make it stop",
              isSafe: false,
              result: "The scammer would know that you are afraid. They would probably ask for even more.",
            },
            {
              text: "I reply that the video is fake",
              isSafe: false,
              result: "We understand! But they do not care about the truth. A reply encourages them to go on.",
            },
            {
              text: "I keep the message, and I talk to someone",
              isSafe: true,
              result: "Together, you are less afraid. The message is evidence for the police. You have done nothing wrong.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it has already happened?",
          intro: "You have done nothing wrong. Tap your situation.",
          cards: [
            {
              icon: "card",
              title: "I sent money",
              isEmergency: true,
              steps: [
                "Call your bank right away. Ask if the payment can still be stopped.",
                "Keep the video, the messages and the number.",
                "Report it to the police.",
              ],
            },
            {
              icon: "exclamation",
              title: "Someone threatens me with a picture of me",
              isEmergency: true,
              steps: [
                "Do not pay, and stop replying. Real or fake picture, the rule is the same.",
                "Take photos of the screen: the messages, the account name, the address of the page.",
                "Talk to someone you trust.",
                "Report it to the police. They are used to it, and will not judge you.",
              ],
            },
            {
              icon: "internet",
              title: "A fake picture of me is online",
              isEmergency: true,
              steps: [
                "Take a photo of the screen, and note the address of the page.",
                "Ask for its removal with the “Report” button of the website.",
                "In France, also report it to the police on the Pharos website: internet-signalement.gouv.fr.",
                "Nothing has changed after a month? Send a complaint to the CNIL, at cnil.fr.",
              ],
            },
            {
              icon: "share",
              title: "I shared a fake video",
              steps: [
                "Delete it, and tell your contacts that it is fake.",
                "Report it on the website where you saw it.",
                "Next time, first look for who posted it.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them aloud. They will come naturally when you need them.",
          phrases: [
            { to: "To a familiar voice or face", text: "I am hanging up, and I will call you on your usual number." },
            { to: "To someone close, if you are blackmailed", text: "Someone is threatening me with a picture. I need your help." },
            { to: "To your family, this evening", text: "Shall we choose a password between us? Even a voice can be copied." },
          ],
        },
      ],
    },
  ],
};
