import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake computer repair, in full.
 *
 * Where the facts come from:
 * - how the scam works, closing the page, restarting, removing the remote control software, passwords, antivirus, evidence: Cybermalveillance.gouv.fr
 * - 17Cyber gives a diagnosis and advice: Service-Public A18024
 * - block the card, refund: Service-Public F31324
 * - the first call for help must come from the person, never from the screen: Cybermalveillance.gouv.fr
 */
export const fakeRepair: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Votre ordinateur va bien. C’est une page internet qui joue la comédie.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Christian",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Dimanche, 16 h",
              text: "Christian cherche une recette. D’un coup, l’écran devient rouge et une sirène sonne.",
              message: {
                kind: "screen",
                look: "alarm",
                title: "ORDINATEUR BLOQUÉ",
                lines: ["Vos photos vont être effacées. N’éteignez pas.", "Assistance immédiate : 01 99 00 27 90"],
              },
            },
            {
              when: "Dimanche, 16 h 05",
              text: "Il appelle. Un technicien très patient lui répond.",
              message: {
                kind: "call",
                caller: "01 99 00 27 90",
                turns: [
                  { speaker: "caller", text: "Ne vous inquiétez pas. Installez ce petit programme, et je répare tout à distance." },
                  { speaker: "you", text: "Merci, heureusement que vous êtes là !" },
                ],
              },
            },
            {
              when: "Dimanche, 16 h 15",
              text: "La souris bouge toute seule. L’homme montre de « gros virus » : ce sont des fichiers tout à fait normaux.",
            },
            {
              when: "Dimanche, 16 h 40",
              text: "Il réclame 299 €. Puis il demande à Christian d’ouvrir sa banque « pour vérifier le paiement ». Il voit tout ce qui s’affiche.",
            },
            {
              when: "Dimanche, 16 h 45",
              text: "Christian comprend, et débranche tout. Il appelle sa banque, puis un ami supprime le programme. L’ordinateur, lui, n’avait jamais eu de virus.",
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
              title: "D’où vient cette page ?",
              text: "D’une publicité ou d’un site piégé. Vous n’avez rien fait de mal, et rien n’est cassé.",
            },
            {
              icon: "speaker",
              title: "Pourquoi une sirène ?",
              text: "Le bruit empêche de réfléchir. Coupez le son : la moitié du piège disparaît.",
            },
            {
              icon: "power",
              title: "Pourquoi dit-on de ne pas éteindre ?",
              text: "Parce qu’éteindre règle le problème. L’escroc n’a aucune envie que vous le découvriez.",
            },
            {
              icon: "search",
              title: "Que voit-il à distance ?",
              text: "Tout ce que vous voyez : vos e-mails, vos photos, votre banque. Et il peut cliquer à votre place.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "Il n’arrive pas toujours par une page rouge. Touchez pour voir.",
          cards: [
            {
              icon: "phone",
              title: "Le technicien qui appelle",
              message: {
                kind: "call",
                caller: "01 99 00 48 61",
                turns: [{ speaker: "caller", text: "Bonjour, service informatique. Votre ordinateur nous envoie des messages d’erreur." }],
              },
              text: "C’est impossible. Personne ne surveille votre ordinateur pour vous appeler.",
            },
            {
              icon: "email",
              title: "Le faux renouvellement",
              message: {
                kind: "email",
                senderName: "Antivirus",
                senderAddress: "facture@protection-renouvelee…",
                subject: "Votre abonnement : 389 € débités",
                lines: ["Pour annuler ce paiement, appelez le 01 99 00 74 12 dans les 24 heures."],
              },
              text: "Aucun paiement n’a eu lieu. On veut seulement que vous appeliez.",
            },
            {
              icon: "sms",
              title: "L’alerte sur le téléphone",
              message: {
                kind: "screen",
                look: "alarm",
                title: "7 virus trouvés sur votre téléphone",
                lines: ["Installez ce nettoyeur dans les 2 minutes."],
              },
              text: "Une page internet ne peut pas examiner votre téléphone. Fermez-la, et n’installez rien.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Un vrai problème n’affiche jamais un numéro à appeler.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Sur cet écran, touchez tout ce qui vous semble louche.",
          frame: "alarm",
          pieces: [
            { text: "Attention", isTrap: false, why: "Un vrai message peut aussi commencer ainsi. Regardez la suite." },
            {
              text: "Votre banque et vos photos sont en danger.",
              isTrap: true,
              why: "On vise ce qui compte le plus pour vous, afin de vous faire peur.",
            },
            { text: "N’éteignez surtout pas l’appareil.", isTrap: true, why: "C’est justement ce qu’il faut faire." },
            { text: "Il reste 04:59 avant l’effacement.", isTrap: true, why: "Un simple dessin. À zéro, il ne se passe rien." },
            { text: "Technicien gratuit : 01 99 00 82 05", isTrap: true, why: "Voilà le but de la page : que vous appeliez." },
            { text: "Code erreur 0x80", isTrap: false, why: "Un code au hasard, pour faire sérieux. Il ne veut rien dire." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou message normal ?",
          intro: "Quatre situations. Prenez votre temps.",
          items: [
            {
              context: "Vous éteignez votre ordinateur pour la nuit.",
              message: {
                kind: "screen",
                look: "page",
                address: "Réglages de l’ordinateur",
                title: "Mise à jour prête",
                lines: ["Elle sera installée au prochain démarrage. N’éteignez pas pendant l’installation."],
              },
              answer: false,
              why: "Une vraie mise à jour ne fait pas de bruit, ne demande pas d’argent et n’affiche aucun numéro.",
            },
            {
              message: {
                kind: "screen",
                look: "alarm",
                title: "ACCÈS SUSPENDU",
                lines: ["Activité interdite détectée. Payez 150 € d’amende pour débloquer."],
              },
              answer: true,
              why: "La police ne bloque pas un écran pour réclamer de l’argent. Éteignez.",
            },
            {
              context: "Hier, vous avez demandé de l’aide à votre réparateur habituel.",
              message: {
                kind: "call",
                caller: "Votre réparateur",
                turns: [
                  { speaker: "caller", text: "Bonjour, votre ordinateur est prêt. Vous pouvez passer au magasin." },
                  { speaker: "you", text: "Parfait, je viens demain." },
                ],
              },
              answer: false,
              why: "C’est vous qui l’avez choisi, et vous attendiez son appel.",
            },
            {
              message: {
                kind: "call",
                caller: "Numéro masqué",
                turns: [
                  { speaker: "caller", text: "Service technique de votre box internet. Je dois prendre la main sur votre ordinateur." },
                  { speaker: "you", text: "Mais tout fonctionne." },
                  { speaker: "caller", text: "Justement, plus pour longtemps." },
                ],
              },
              answer: true,
              why: "Vous n’avez rien demandé, et tout fonctionne. Raccrochez.",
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
              statement: "Éteindre l’ordinateur peut abîmer mes photos.",
              answer: false,
              why: "Vos photos sont rangées à l’abri de cette page. Éteindre ne les efface pas.",
            },
            {
              statement: "Une page internet peut faire du bruit et prendre tout l’écran.",
              answer: true,
              why: "C’est très facile à faire. Cela ne veut pas dire qu’elle a pris le contrôle.",
            },
            {
              statement: "S’il se dit d’une grande marque, je peux le laisser faire.",
              answer: false,
              why: "Aucune marque n’appelle les gens au hasard. Le nom sert à vous rassurer.",
            },
            {
              statement: "En France, il existe une aide officielle et gratuite.",
              answer: true,
              why: "Le service 17Cyber pose des questions simples, puis donne des conseils. Tapez vous-même 17cyber.gouv.fr.",
            },
            {
              statement: "Payer 50 € pour avoir la paix est une bonne idée.",
              answer: false,
              why: "L’escroc aurait votre carte, et il rappellerait. Celui qui paie une fois est rappelé.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je coupe le son, j’éteins, et je choisis moi-même qui m’aide.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "speaker", title: "Je coupe le son", text: "Et je respire. Rien n’est cassé, et rien ne presse." },
            {
              icon: "power",
              title: "Je ferme ou j’éteins",
              text: "Je ne touche à rien sur la page. Si elle ne se ferme pas, j’éteins l’appareil.",
              help: [
                {
                  icon: "power",
                  title: "Sur un ordinateur",
                  steps: [
                    "Appuyez sur la touche « Échap », en haut à gauche du clavier. Rien ne bouge ? Essayez la touche F11.",
                    "Fermez la page avec la croix.",
                    "Rien ne marche ? Appuyez dix secondes sur le bouton de démarrage.",
                    "Rallumez. Si l’on vous propose de rouvrir les pages, refusez.",
                  ],
                },
                {
                  icon: "phone",
                  title: "Sur un téléphone",
                  steps: [
                    "Revenez à l’écran d’accueil du téléphone.",
                    "Fermez l’application internet.",
                    "Rouvrez-la, puis fermez la page qui fait peur.",
                  ],
                },
              ],
            },
            {
              icon: "people",
              title: "Je demande à quelqu’un que je connais",
              text: "Un proche, ou un réparateur que j’ai choisi. Jamais le numéro affiché.",
            },
          ],
        },
        {
          kind: "choice",
          title: "L’alarme sonne. Que faites-vous ?",
          message: {
            kind: "screen",
            look: "alarm",
            title: "VIRUS TRÈS DANGEREUX",
            lines: ["Vos comptes sont en train d’être vidés.", "Appelez vite : 01 99 00 27 90"],
          },
          choices: [
            {
              text: "J’appelle, juste pour demander conseil",
              isSafe: false,
              result: "Au bout du fil, tout est prévu pour vous convaincre. Même un court appel est risqué.",
            },
            {
              text: "Je touche « Nettoyer mon ordinateur »",
              isSafe: false,
              result: "Ce bouton peut installer un mauvais programme. Ne touchez à rien sur la page.",
            },
            {
              text: "Je coupe le son et j’éteins l’ordinateur",
              isSafe: true,
              result: "L’alarme s’arrête, et vos comptes vont très bien. Vous venez de gagner.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Ces faux techniciens sont très convaincants. Agissez vite, sans honte. Touchez votre situation.",
          cards: [
            {
              icon: "phone",
              title: "J’ai appelé, puis raccroché",
              steps: ["Ne répondez plus à ce numéro, et bloquez-le.", "Ils rappelleront peut-être, sous un autre nom. Raccrochez."],
            },
            {
              icon: "internet",
              title: "Il a pris la main sur mon ordinateur",
              isEmergency: true,
              steps: [
                "Coupez internet tout de suite, ou éteignez l’ordinateur.",
                "Appelez votre banque depuis votre téléphone.",
                "Faites supprimer le programme installé, puis vérifier l’ordinateur avec un antivirus.",
                "Changez vos mots de passe depuis un autre appareil.",
              ],
            },
            {
              icon: "card",
              title: "J’ai payé le « dépannage »",
              isEmergency: true,
              steps: [
                "Appelez votre banque : bloquez la carte et contestez le paiement.",
                "Vous avez fait un virement ? Demandez tout de suite à l’annuler.",
                "Gardez le numéro, le nom du programme et la facture.",
                "Portez plainte.",
              ],
            },
            {
              icon: "question",
              title: "Je ne sais pas ce qu’il a fait",
              steps: [
                "Laissez l’ordinateur éteint.",
                "Notez ce dont vous vous souvenez, tant que c’est frais.",
                "Depuis un autre appareil, répondez aux questions de 17cyber.gouv.fr.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À un technicien qui vous appelle", text: "Je n’ai rien demandé. Je raccroche." },
            { to: "S’il veut prendre la main", text: "Personne ne touche à mon ordinateur à distance." },
            { to: "À un proche", text: "Une page fait du bruit et m’empêche de tout fermer. J’ai éteint. Tu peux venir voir ?" },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "Your computer is fine. A web page is putting on an act.",
      screens: [
        {
          kind: "story",
          title: "What happened to Christian",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Sunday, 4 pm",
              text: "Christian is looking for a recipe. Suddenly, the screen turns red and a siren sounds.",
              message: {
                kind: "screen",
                look: "alarm",
                title: "COMPUTER LOCKED",
                lines: ["Your photos will be deleted. Do not switch off.", "Immediate help: 01 99 00 27 90"],
              },
            },
            {
              when: "Sunday, 4:05 pm",
              text: "He calls. A very patient technician answers.",
              message: {
                kind: "call",
                caller: "01 99 00 27 90",
                turns: [
                  { speaker: "caller", text: "Do not worry. Install this small program, and I will fix everything from here." },
                  { speaker: "you", text: "Thank you, thank goodness you are there!" },
                ],
              },
            },
            {
              when: "Sunday, 4:15 pm",
              text: "The mouse moves on its own. The man shows some “big viruses”: they are perfectly normal files.",
            },
            {
              when: "Sunday, 4:40 pm",
              text: "He asks for €299. Then he asks Christian to open his bank “to check the payment”. He can see everything on the screen.",
            },
            {
              when: "Sunday, 4:45 pm",
              text: "Christian understands, and unplugs everything. He calls his bank, then a friend removes the program. The computer had never had a virus.",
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
              title: "Where does this page come from?",
              text: "From an advert or a booby-trapped website. You did nothing wrong, and nothing is broken.",
            },
            {
              icon: "speaker",
              title: "Why a siren?",
              text: "Noise stops us from thinking. Turn off the sound: half of the trap disappears.",
            },
            {
              icon: "power",
              title: "Why do they say not to switch off?",
              text: "Because switching off solves the problem. The scammer does not want you to find out.",
            },
            {
              icon: "search",
              title: "What can they see from a distance?",
              text: "Everything you see: your emails, your photos, your bank. And they can click for you.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, many costumes",
          intro: "It does not always come as a red page. Tap to see.",
          cards: [
            {
              icon: "phone",
              title: "The technician who calls",
              message: {
                kind: "call",
                caller: "01 99 00 48 61",
                turns: [{ speaker: "caller", text: "Hello, computer service. Your computer is sending us error messages." }],
              },
              text: "It is impossible. Nobody watches your computer in order to call you.",
            },
            {
              icon: "email",
              title: "The fake renewal",
              message: {
                kind: "email",
                senderName: "Antivirus",
                senderAddress: "invoice@renewed-protection…",
                subject: "Your subscription: €389 charged",
                lines: ["To cancel this payment, call 01 99 00 74 12 within 24 hours."],
              },
              text: "No payment has taken place. They only want you to call.",
            },
            {
              icon: "sms",
              title: "The alert on your phone",
              message: {
                kind: "screen",
                look: "alarm",
                title: "7 viruses found on your phone",
                lines: ["Install this cleaner within 2 minutes."],
              },
              text: "A web page cannot examine your phone. Close it, and install nothing.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "A real problem never displays a number to call.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "On this screen, tap everything that looks suspicious to you.",
          frame: "alarm",
          pieces: [
            { text: "Warning", isTrap: false, why: "A real message can start like this too. Look at what follows." },
            {
              text: "Your bank and your photos are in danger.",
              isTrap: true,
              why: "They aim at what matters most to you, to frighten you.",
            },
            { text: "Above all, do not switch off the device.", isTrap: true, why: "That is exactly what you should do." },
            { text: "04:59 left before everything is deleted.", isTrap: true, why: "Just a drawing. At zero, nothing happens." },
            { text: "Free technician: 01 99 00 82 05", isTrap: true, why: "This is the purpose of the page: to make you call." },
            { text: "Error code 0x80", isTrap: false, why: "A random code, to look serious. It means nothing." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal message?",
          intro: "Four situations. Take your time.",
          items: [
            {
              context: "You are switching off your computer for the night.",
              message: {
                kind: "screen",
                look: "page",
                address: "Computer settings",
                title: "Update ready",
                lines: ["It will be installed at the next start. Do not switch off during the installation."],
              },
              answer: false,
              why: "A real update makes no noise, asks for no money and shows no phone number.",
            },
            {
              message: {
                kind: "screen",
                look: "alarm",
                title: "ACCESS SUSPENDED",
                lines: ["Forbidden activity detected. Pay a €150 fine to unlock."],
              },
              answer: true,
              why: "The police do not lock a screen to ask for money. Switch off.",
            },
            {
              context: "Yesterday, you asked your usual repairer for help.",
              message: {
                kind: "call",
                caller: "Your repairer",
                turns: [
                  { speaker: "caller", text: "Hello, your computer is ready. You can come to the shop." },
                  { speaker: "you", text: "Perfect, I will come tomorrow." },
                ],
              },
              answer: false,
              why: "You chose him, and you were expecting his call.",
            },
            {
              message: {
                kind: "call",
                caller: "Hidden number",
                turns: [
                  { speaker: "caller", text: "Technical service for your internet box. I have to take control of your computer." },
                  { speaker: "you", text: "But everything works." },
                  { speaker: "caller", text: "Exactly, but not for long." },
                ],
              },
              answer: true,
              why: "You asked for nothing, and everything works. Hang up.",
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
              statement: "Switching off the computer can damage my photos.",
              answer: false,
              why: "Your photos are stored out of reach of this page. Switching off does not delete them.",
            },
            {
              statement: "A web page can make noise and fill the whole screen.",
              answer: true,
              why: "It is very easy to do. It does not mean that it has taken control.",
            },
            {
              statement: "If they say they are from a big brand, I can let them in.",
              answer: false,
              why: "No brand calls people at random. The name is there to reassure you.",
            },
            {
              statement: "In France, there is free official help.",
              answer: true,
              why: "The 17Cyber service asks simple questions, then gives advice. Type 17cyber.gouv.fr yourself.",
            },
            {
              statement: "Paying €50 to be left alone is a good idea.",
              answer: false,
              why: "The scammer would have your card, and would call again. Whoever pays once gets called back.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I turn off the sound, I switch off, and I choose who helps me.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "speaker", title: "I turn off the sound", text: "And I breathe. Nothing is broken, and there is no hurry." },
            {
              icon: "power",
              title: "I close or switch off",
              text: "I touch nothing on the page. If it does not close, I switch off the device.",
              help: [
                {
                  icon: "power",
                  title: "On a computer",
                  steps: [
                    "Press the “Esc” key, at the top left of the keyboard. Nothing moves? Try the F11 key.",
                    "Close the page with the cross.",
                    "Nothing works? Press the power button for ten seconds.",
                    "Switch on again. If it offers to reopen the pages, refuse.",
                  ],
                },
                {
                  icon: "phone",
                  title: "On a phone",
                  steps: [
                    "Go back to the home screen of the phone.",
                    "Close the internet app.",
                    "Open it again, then close the frightening page.",
                  ],
                },
              ],
            },
            {
              icon: "people",
              title: "I ask someone I know",
              text: "Someone close, or a repairer I have chosen. Never the number on the screen.",
            },
          ],
        },
        {
          kind: "choice",
          title: "The alarm is ringing. What do you do?",
          message: {
            kind: "screen",
            look: "alarm",
            title: "VERY DANGEROUS VIRUS",
            lines: ["Your accounts are being emptied.", "Call now: 01 99 00 27 90"],
          },
          choices: [
            {
              text: "I call, just to ask for advice",
              isSafe: false,
              result: "At the other end, everything is ready to persuade you. Even a short call is risky.",
            },
            {
              text: "I tap “Clean my computer”",
              isSafe: false,
              result: "This button can install a bad program. Touch nothing on the page.",
            },
            {
              text: "I turn off the sound and switch off the computer",
              isSafe: true,
              result: "The alarm stops, and your accounts are fine. You have just won.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "These fake technicians are very convincing. Act quickly, without shame. Tap your situation.",
          cards: [
            {
              icon: "phone",
              title: "I called, then hung up",
              steps: ["Do not answer this number again, and block it.", "They may call back, under another name. Hang up."],
            },
            {
              icon: "internet",
              title: "They took control of my computer",
              isEmergency: true,
              steps: [
                "Cut the internet right away, or switch off the computer.",
                "Call your bank from your phone.",
                "Have the installed program removed, then have the computer checked with an antivirus.",
                "Change your passwords from another device.",
              ],
            },
            {
              icon: "card",
              title: "I paid for the “repair”",
              isEmergency: true,
              steps: [
                "Call your bank: block the card and dispute the payment.",
                "Did you make a bank transfer? Ask to cancel it right away.",
                "Keep the number, the name of the program and the invoice.",
                "Make a police complaint.",
              ],
            },
            {
              icon: "question",
              title: "I do not know what they did",
              steps: [
                "Leave the computer switched off.",
                "Write down what you remember, while it is fresh.",
                "From another device, answer the questions on 17cyber.gouv.fr, the French help service.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To a technician who calls you", text: "I did not ask for anything. I am hanging up." },
            { to: "If they want to take control", text: "Nobody touches my computer from a distance." },
            { to: "To someone close", text: "A page is making noise and will not let me close it. I switched off. Can you come and see?" },
          ],
        },
      ],
    },
  ],
};
