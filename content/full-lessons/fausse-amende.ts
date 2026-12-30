import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake fine, in full.
 *
 * Where the facts come from:
 * - no text message ever, fake emails and fake letters, official websites and email address, stolen personal data: ANTAI
 * - no text about an unpaid fine: Service-Public A17437
 * - report to 33700 without adding anything: Service-Public F33267
 * - block the card, refund, Perceval: Service-Public F31324 and A17437
 */
export const fakeFine: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "L’État n’envoie jamais de SMS pour une amende.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Alain",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "Vendredi, 8 h",
              text: "Alain a pris l’autoroute hier. Ce matin, un SMS l’attend.",
              message: {
                kind: "sms",
                sender: "06 39 98 52 64",
                lines: ["Infraction du 14 : amende de 35 € non réglée. Majoration à 135 € ce soir : dossier-infraction…"],
              },
            },
            {
              when: "Vendredi, 8 h 02",
              text: "Il se dit : « J’ai peut-être été flashé. » Il touche le lien.",
              message: {
                kind: "screen",
                look: "page",
                address: "dossier-infraction…",
                title: "Régler mon amende",
                lines: [
                  "Montant : 35 €. Temps restant : 14 min.",
                  "Indiquez votre permis de conduire, votre adresse et votre carte bancaire.",
                ],
              },
            },
            { when: "Vendredi, 8 h 06", text: "La page est bleue, blanche et rouge. Alain paie, soulagé." },
            {
              when: "Vendredi, 19 h",
              text: "Sa carte vient de payer deux achats dans un magasin où il n’est jamais allé. L’escroc a aussi son permis et son adresse.",
            },
            {
              when: "Vendredi, 19 h 05",
              text: "Alain appelle sa banque, qui bloque la carte. Puis il tape lui-même antai.gouv.fr : il n’avait aucune amende.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Pourquoi cela marche si bien",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "car",
              title: "Comment sait-il que j’ai conduit ?",
              text: "Il ne le sait pas. Il envoie le même message à énormément de personnes. Beaucoup ont conduit cette semaine.",
            },
            {
              icon: "clock",
              title: "Pourquoi parler de majoration ?",
              text: "Pour que vous payiez vite, avant d’avoir vérifié. On croit économiser 100 €, et on perd bien plus.",
            },
            {
              icon: "internet",
              title: "Pourquoi le site a-t-il l’air vrai ?",
              text: "Tout se copie : les couleurs, le drapeau, les logos. Seule l’adresse du site ne ment pas, si on la lit jusqu’au bout.",
            },
            {
              icon: "book",
              title: "Pourquoi veut-il mon permis ?",
              text: "Avec vos papiers, il peut se faire passer pour vous. Certains faux sites cherchent surtout cela.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "Le message change, le faux site reste le même. Touchez pour voir.",
          cards: [
            {
              icon: "sms",
              title: "Par SMS",
              message: {
                kind: "sms",
                sender: "Info amende",
                lines: ["Dernier rappel. Stationnement impayé : 17 €. Réglez ici : stationnement-a-regler…"],
              },
              text: "Toujours faux : l’agence des amendes, l’ANTAI, n’envoie aucun SMS.",
            },
            {
              icon: "email",
              title: "Par e-mail",
              message: {
                kind: "email",
                senderName: "Service des amendes",
                senderAddress: "contact@amende-gouv-fr…",
                subject: "Avis de contravention",
                lines: ["Une amende de 90 € est à votre nom. Payez avant demain pour garder le tarif réduit."],
                button: "Payer mon amende",
              },
              text: "Les vrais e-mails de l’ANTAI viennent d’une adresse qui finit par antai.gouv.fr. Même dans ce cas, tapez vous-même l’adresse du site.",
            },
            {
              icon: "book",
              title: "Par courrier",
              message: {
                kind: "letter",
                sender: "Centre de traitement des infractions",
                title: "Lettre de rappel",
                lines: ["Vous devez 135 €. Photographiez ce code pour payer aujourd’hui."],
                code: "Payer maintenant",
              },
              text: "Oui, même le papier peut être faux. Ne photographiez pas le code : vérifiez sur le site officiel.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Une vraie adresse officielle finit par .gouv.fr, et rien après.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Dans ce SMS, touchez tout ce qui vous semble louche.",
          frame: "sms",
          pieces: [
            { text: "Amendes : bonjour.", isTrap: true, why: "Un SMS pour une amende est toujours faux. On pourrait s’arrêter ici." },
            {
              text: "Votre véhicule a été contrôlé le 8.",
              isTrap: false,
              why: "Cette phrase est vague : ni lieu, ni plaque. Seule, elle ne prouve rien.",
            },
            { text: "Dernier jour avant 180 € de majoration.", isTrap: true, why: "On vous presse pour que vous payiez sans vérifier." },
            { text: "payer.amendes-gouv-fr…", isTrap: true, why: "Des tirets à la place des points : ce n’est pas un site de l’État." },
            {
              text: "Munissez-vous de votre carte et de votre permis.",
              isTrap: true,
              why: "C’est ce que l’escroc veut : votre argent et vos papiers.",
            },
            { text: "Cordialement.", isTrap: false, why: "Une formule polie, rien de plus." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou message normal ?",
          intro: "Quatre situations. Prenez votre temps.",
          items: [
            {
              message: {
                kind: "sms",
                sender: "Amendes",
                lines: ["Votre amende est annulée. Donnez votre carte pour recevoir 35 € : remboursement-amende…"],
              },
              answer: true,
              why: "Une bonne nouvelle peut aussi être un piège. Votre carte sert à payer, pas à recevoir.",
            },
            {
              context: "Vous avez tapé vous-même amendes.gouv.fr.",
              message: {
                kind: "screen",
                look: "page",
                address: "amendes.gouv.fr",
                title: "Paiement des amendes",
                lines: ["Saisissez le numéro qui figure sur votre avis."],
              },
              answer: false,
              why: "Vous avez choisi le chemin, et l’adresse finit bien par .gouv.fr.",
            },
            {
              context: "Vous avez payé une place de parking avec une application, il y a une heure.",
              message: { kind: "sms", sender: "Parking", lines: ["Votre stationnement se termine dans 15 minutes."] },
              answer: false,
              why: "Vous utilisez ce service, et on ne vous demande rien. Pour prolonger, ouvrez votre application.",
            },
            {
              context: "Cette lettre est dans votre boîte aux lettres.",
              message: {
                kind: "letter",
                sender: "Service national des contraventions",
                title: "Dernier avis avant poursuites",
                lines: ["Réglez 90 € sous 48 h avec ce code."],
                code: "Régler en un geste",
              },
              answer: true,
              why: "La menace et le code poussent à payer sans vérifier. Tapez vous-même antai.gouv.fr.",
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
              statement: "Si le message arrive par la poste, il est vrai.",
              answer: false,
              why: "L’ANTAI signale de faux courriers. Vérifiez aussi le papier.",
            },
            {
              statement: "amendes.gouv.fr est le site officiel pour payer.",
              answer: true,
              why: "Tapez-le vous-même. Pour le stationnement, c’est stationnement.gouv.fr.",
            },
            {
              statement: "Attendre un jour pour vérifier me coûtera cher.",
              answer: false,
              why: "Une vraie amende laisse le temps de vérifier. Seul l’escroc compte en heures.",
            },
            {
              statement: "Un QR code peut cacher un faux site.",
              answer: true,
              why: "Un QR code est un lien dessiné. On ne voit pas où il mène avant de l’ouvrir.",
            },
            {
              statement: "Je peux vérifier mon dossier sans toucher au message.",
              answer: true,
              why: "Oui, sur antai.gouv.fr. On vous demandera le numéro écrit sur votre avis papier.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Je ne paie jamais depuis un message. Je tape l’adresse moi-même.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "hand", title: "Je ne touche à rien", text: "Ni le lien, ni le QR code. Même si j’ai peut-être été flashé." },
            {
              icon: "search",
              title: "Je vérifie sur le site officiel",
              text: "Je tape l’adresse moi-même, lettre par lettre.",
              help: [
                {
                  icon: "car",
                  title: "Quelle adresse taper ?",
                  steps: [
                    "Pour payer une amende : amendes.gouv.fr",
                    "Pour payer un stationnement : stationnement.gouv.fr",
                    "Pour suivre ou contester un dossier : antai.gouv.fr",
                  ],
                },
                {
                  icon: "people",
                  title: "Et si je n’ai pas internet ?",
                  text: "Montrez le courrier à un proche. Ou appelez l’ANTAI au 0 806 606 606, un numéro non surtaxé. Ne payez rien avant.",
                },
              ],
            },
            { icon: "share", title: "Je signale, puis j’efface", text: "Je transfère le SMS au 33700, sans rien ajouter. C’est gratuit." },
          ],
        },
        {
          kind: "choice",
          title: "Vous avez vraiment roulé trop vite hier. Que faites-vous ?",
          message: {
            kind: "sms",
            sender: "06 39 98 19 40",
            lines: ["Excès de vitesse constaté hier. 45 € à régler avant minuit : mon-exces-de-vitesse…"],
          },
          choices: [
            {
              text: "Je paie, puisque je suis en tort",
              isSafe: false,
              result: "L’escroc compte sur ce sentiment. Une vraie amende n’arrive jamais par SMS.",
            },
            {
              text: "J’efface, et j’attends un éventuel courrier",
              isSafe: true,
              result: "Si l’amende existe, vous recevrez un avis officiel. Vous le vérifierez alors sur antai.gouv.fr.",
            },
            {
              text: "J’ouvre le lien pour voir la photo",
              isSafe: false,
              result: "Il n’y a pas de photo. Il y a un faux site, très bien imité.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Beaucoup de conducteurs s’y sont trompés. Agissez vite, sans honte. Touchez votre situation.",
          cards: [
            {
              icon: "internet",
              title: "J’ai seulement ouvert le site",
              steps: ["Fermez la page, sans rien écrire.", "Transférez le SMS au 33700, puis effacez-le."],
            },
            {
              icon: "card",
              title: "J’ai donné ma carte",
              isEmergency: true,
              steps: [
                "Appelez votre banque tout de suite pour bloquer la carte.",
                "Gardez le message et l’adresse du site : ce sont des preuves.",
                "Regardez vos comptes, et contestez chaque achat inconnu.",
                "Méfiez-vous des appels de « votre banque » dans les jours qui suivent.",
              ],
            },
            {
              icon: "book",
              title: "J’ai donné mon permis ou mes papiers",
              steps: [
                "Gardez une preuve de ce que vous avez envoyé.",
                "Portez plainte. Ce document vous protégera si quelqu’un utilise votre nom.",
                "Lisez avec attention tout courrier étrange à votre nom.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À vous-même, devant le message", text: "Une amende par SMS, cela n’existe pas." },
            { to: "À votre banque, si vous avez payé", text: "J’ai payé une fausse amende sur un faux site. Je veux bloquer ma carte." },
            { to: "À un proche qui conduit", text: "Si tu reçois une amende par SMS, ne paie pas. Appelle-moi." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "The French State never sends a text about a fine.",
      screens: [
        {
          kind: "story",
          title: "What happened to Alain",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "Friday, 8 am",
              text: "Alain drove on the motorway yesterday. This morning, a text is waiting for him.",
              message: {
                kind: "sms",
                sender: "06 39 98 52 64",
                lines: ["Offence of the 14th: €35 fine not paid. Rises to €135 tonight: offence-file…"],
              },
            },
            {
              when: "Friday, 8:02 am",
              text: "He thinks: “Maybe a speed camera caught me.” He taps the link.",
              message: {
                kind: "screen",
                look: "page",
                address: "offence-file…",
                title: "Pay my fine",
                lines: ["Amount: €35. Time left: 14 min.", "Enter your driving licence, your address and your bank card."],
              },
            },
            { when: "Friday, 8:06 am", text: "The page is blue, white and red. Alain pays, relieved." },
            {
              when: "Friday, 7 pm",
              text: "His card has just paid for two purchases in a shop he has never been to. The scammer also has his licence and his address.",
            },
            {
              when: "Friday, 7:05 pm",
              text: "Alain calls his bank, which blocks the card. Then he types antai.gouv.fr himself: he had no fine at all.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Why it works so well",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "car",
              title: "How do they know I was driving?",
              text: "They do not know. They send the same message to a huge number of people. Many of them drove this week.",
            },
            {
              icon: "clock",
              title: "Why mention a higher price?",
              text: "So that you pay quickly, before checking. You think you are saving €100, and you lose much more.",
            },
            {
              icon: "internet",
              title: "Why does the website look real?",
              text: "Everything can be copied: colours, flag, logos. Only the address of the website does not lie, if you read it to the end.",
            },
            {
              icon: "book",
              title: "Why do they want my licence?",
              text: "With your documents, they can pretend to be you. That is what some fake websites mainly want.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, many costumes",
          intro: "The message changes, the fake website stays the same. Tap to see.",
          cards: [
            {
              icon: "sms",
              title: "By text",
              message: { kind: "sms", sender: "Fine info", lines: ["Final reminder. Unpaid parking: €17. Pay here: parking-to-pay…"] },
              text: "Always fake: the French fines agency, the ANTAI, sends no text messages.",
            },
            {
              icon: "email",
              title: "By email",
              message: {
                kind: "email",
                senderName: "Fines service",
                senderAddress: "contact@fine-gouv-fr…",
                subject: "Notice of offence",
                lines: ["A €90 fine is in your name. Pay before tomorrow to keep the lower price."],
                button: "Pay my fine",
              },
              text: "Real emails from the ANTAI come from an address that ends with antai.gouv.fr. Even then, type the address of the website yourself.",
            },
            {
              icon: "book",
              title: "By post",
              message: {
                kind: "letter",
                sender: "Offence processing centre",
                title: "Reminder letter",
                lines: ["You owe €135. Scan this code to pay today."],
                code: "Pay now",
              },
              text: "Yes, even paper can be fake. Do not scan the code: check on the official website.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "A real official French address ends with .gouv.fr, with nothing after it.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "In this text, tap everything that looks suspicious to you.",
          frame: "sms",
          pieces: [
            { text: "Fines: hello.", isTrap: true, why: "A text about a fine is always fake. You could stop right here." },
            {
              text: "Your vehicle was checked on the 8th.",
              isTrap: false,
              why: "This sentence is vague: no place, no number plate. On its own, it proves nothing.",
            },
            { text: "Last day before a €180 increase.", isTrap: true, why: "They rush you so that you pay without checking." },
            { text: "pay.fines-gouv-fr…", isTrap: true, why: "Hyphens instead of dots: this is not a website of the French State." },
            {
              text: "Have your card and your licence ready.",
              isTrap: true,
              why: "This is what the scammer wants: your money and your documents.",
            },
            { text: "Kind regards.", isTrap: false, why: "A polite phrase, nothing more." },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal message?",
          intro: "Four situations. Take your time.",
          items: [
            {
              message: { kind: "sms", sender: "Fines", lines: ["Your fine is cancelled. Give your card to receive €35: fine-refund…"] },
              answer: true,
              why: "Good news can be a trap too. Your card is for paying, not for receiving.",
            },
            {
              context: "You typed amendes.gouv.fr yourself.",
              message: {
                kind: "screen",
                look: "page",
                address: "amendes.gouv.fr",
                title: "Payment of fines",
                lines: ["Enter the number printed on your notice."],
              },
              answer: false,
              why: "You chose the way in, and the address does end with .gouv.fr.",
            },
            {
              context: "You paid for a parking space with an app, one hour ago.",
              message: { kind: "sms", sender: "Parking", lines: ["Your parking ends in 15 minutes."] },
              answer: false,
              why: "You use this service, and they ask you for nothing. To extend, open your app.",
            },
            {
              context: "This letter is in your letterbox.",
              message: {
                kind: "letter",
                sender: "National offence service",
                title: "Final notice before prosecution",
                lines: ["Pay €90 within 48 hours with this code."],
                code: "Pay in one tap",
              },
              answer: true,
              why: "The threat and the code push you to pay without checking. Type antai.gouv.fr yourself.",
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
              statement: "If the message comes by post, it is real.",
              answer: false,
              why: "The ANTAI reports fake letters. Check paper too.",
            },
            {
              statement: "amendes.gouv.fr is the official French website to pay.",
              answer: true,
              why: "Type it yourself. For parking, it is stationnement.gouv.fr.",
            },
            {
              statement: "Waiting one day to check will cost me a lot.",
              answer: false,
              why: "A real fine leaves you time to check. Only the scammer counts in hours.",
            },
            {
              statement: "A QR code can hide a fake website.",
              answer: true,
              why: "A QR code is a link in the form of a drawing. You cannot see where it leads before you open it.",
            },
            {
              statement: "I can check my file without touching the message.",
              answer: true,
              why: "Yes, on antai.gouv.fr. You will be asked for the number on your paper notice.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "I never pay from a message. I type the address myself.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "hand", title: "I touch nothing", text: "Not the link, not the QR code. Even if a speed camera may have caught me." },
            {
              icon: "search",
              title: "I check on the official website",
              text: "I type the address myself, letter by letter.",
              help: [
                {
                  icon: "car",
                  title: "Which address should I type?",
                  steps: [
                    "To pay a fine: amendes.gouv.fr",
                    "To pay for parking: stationnement.gouv.fr",
                    "To follow or dispute a file: antai.gouv.fr",
                  ],
                },
                {
                  icon: "people",
                  title: "What if I do not have internet?",
                  text: "Show the letter to someone close. Or call the ANTAI on 0 806 606 606, at the price of a normal call. Pay nothing before that.",
                },
              ],
            },
            {
              icon: "share",
              title: "I report it, then delete it",
              text: "In France, I forward the text to 33700 without adding anything. It is free.",
            },
          ],
        },
        {
          kind: "choice",
          title: "You really did drive too fast yesterday. What do you do?",
          message: {
            kind: "sms",
            sender: "06 39 98 19 40",
            lines: ["Speeding recorded yesterday. €45 to pay before midnight: my-speeding-ticket…"],
          },
          choices: [
            {
              text: "I pay, since I am in the wrong",
              isSafe: false,
              result: "The scammer counts on this feeling. A real fine never comes by text.",
            },
            {
              text: "I delete it, and wait for a possible letter",
              isSafe: true,
              result: "If the fine exists, you will receive an official notice. You can then check it on antai.gouv.fr.",
            },
            {
              text: "I open the link to see the photo",
              isSafe: false,
              result: "There is no photo. There is a fake website, a very good copy.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "Many drivers have been caught. Act quickly, without shame. Tap your situation.",
          cards: [
            {
              icon: "internet",
              title: "I only opened the website",
              steps: ["Close the page, without writing anything.", "In France, forward the text to 33700, then delete it."],
            },
            {
              icon: "card",
              title: "I gave my card",
              isEmergency: true,
              steps: [
                "Call your bank right away to block the card.",
                "Keep the message and the address of the website: they are evidence.",
                "Look at your accounts, and dispute every unknown purchase.",
                "Be wary of calls from “your bank” in the days that follow.",
              ],
            },
            {
              icon: "book",
              title: "I gave my licence or documents",
              steps: [
                "Keep proof of what you sent.",
                "Make a police complaint. This document will protect you if someone uses your name.",
                "Read any strange letter in your name carefully.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To yourself, in front of the message", text: "A fine by text does not exist." },
            { to: "To your bank, if you paid", text: "I paid a fake fine on a fake website. I want to block my card." },
            { to: "To someone close who drives", text: "If you get a fine by text, do not pay. Call me." },
          ],
        },
      ],
    },
  ],
};
