import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";

/**
 * The fake investment and cryptocurrency, in full.
 *
 * Where the facts come from:
 * - how the scam goes, small withdrawal then blocked, fake taxes, second scam, copied celebrities, no guaranteed return, 34 14: AMF, article on "crypto" scams
 * - the four warning signs, blacklists are never complete: AMF, blacklists page
 * - phone number and hours of the AMF: AMF Épargne Info Service
 */
export const fakeInvestment: Translated<FullLesson> = {
  fr: [
    {
      id: "understand",
      remember: "Le « gain » affiché à l’écran est un dessin. L’argent, lui, est déjà parti.",
      screens: [
        {
          kind: "story",
          title: "Ce qui est arrivé à Gérard",
          intro: "Une histoire inventée, mais construite comme les vraies arnaques.",
          moments: [
            {
              when: "En mars",
              text: "Gérard voit une vidéo. Un présentateur connu y vante un placement. Il laisse son numéro.",
              message: {
                kind: "screen",
                look: "page",
                address: "epargne-du-futur…",
                title: "Il gagne 2 800 € par mois sans rien faire",
                lines: ["Commencez avec 250 €. Places limitées."],
              },
            },
            {
              when: "Le lendemain",
              text: "Un « conseiller » très aimable l’appelle. Gérard verse 250 €.",
              message: {
                kind: "call",
                caller: "01 99 00 91 46",
                turns: [
                  {
                    speaker: "caller",
                    text: "Bonjour Gérard, je suis Victor, votre conseiller personnel. On commence doucement, d’accord ?",
                  },
                ],
              },
            },
            { when: "En avril", text: "Le site affiche 610 €. On le laisse même retirer 100 €. Rassuré, il verse 8 000 €." },
            {
              when: "En juin",
              text: "Son compte affiche 19 400 €. Il veut les reprendre.",
              message: {
                kind: "sms",
                sender: "Victor, conseiller",
                lines: ["Félicitations ! Pour débloquer vos gains, réglez d’abord l’impôt de 2 900 €."],
              },
            },
            {
              when: "Une heure plus tard",
              text: "Gérard appelle l’AMF, qui surveille les placements en France. La société n’a aucune autorisation. Il ne verse plus rien, et porte plainte.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Pourquoi cela marche si bien",
          intro: "Touchez une question pour lire la réponse.",
          cards: [
            {
              icon: "chart",
              title: "Pourquoi mon compte monte-t-il ?",
              text: "Parce que l’escroc écrit le chiffre qu’il veut. Rien n’a été placé.",
            },
            {
              icon: "card",
              title: "Pourquoi me rend-il un peu d’argent ?",
              text: "Pour vous donner confiance. Il vous rend 100 €, et vous en versez 8 000.",
            },
            {
              icon: "people",
              title: "Et la célébrité dans la vidéo ?",
              text: "Son image est volée. Un ordinateur peut aussi lui faire dire n’importe quoi, avec sa voix.",
            },
            {
              icon: "question",
              title: "C’est quoi, une cryptomonnaie ?",
              text: "Une monnaie qui n’existe que sur internet, comme le bitcoin. Son prix monte et descend très vite. On peut tout perdre, même sans escroc.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Un seul piège, plusieurs costumes",
          intro: "La cryptomonnaie n’est qu’un déguisement parmi d’autres. Touchez pour voir.",
          cards: [
            {
              icon: "lock",
              title: "Le livret miracle",
              message: {
                kind: "email",
                senderName: "Banque en ligne",
                senderAddress: "offre@livret-garanti…",
                subject: "Livret garanti à 9 %",
                lines: ["Votre épargne garantie par l’État, sans impôt. Offre valable jusqu’à vendredi."],
              },
              text: "Un taux bien plus haut que partout ailleurs est un appât. L’escroc copie parfois le nom d’une vraie banque.",
            },
            {
              icon: "heart",
              title: "Vin, or, diamants",
              message: {
                kind: "call",
                caller: "01 99 00 13 87",
                turns: [{ speaker: "caller", text: "Nos bouteilles prennent 12 % par an. Nous les gardons pour vous dans notre cave." }],
              },
              text: "Vous ne verrez jamais ces bouteilles. L’AMF tient aussi des listes noires pour le vin, l’or et les diamants.",
            },
            {
              icon: "sms",
              title: "Le groupe de conseils",
              message: {
                kind: "sms",
                sender: "Groupe « Gagnants »",
                lines: ["Merci Victor, 1 200 € de gains cette semaine !", "Moi aussi, j’ai pu changer ma voiture !"],
              },
              text: "Ces membres heureux sont souvent l’escroc lui-même, sous plusieurs noms.",
            },
            {
              icon: "book",
              title: "La formation payante",
              message: {
                kind: "screen",
                look: "page",
                address: "devenir-riche-vite…",
                title: "Devenez expert en 3 heures",
                lines: ["Formation : 490 €. Résultats garantis."],
              },
              text: "On ne devient pas expert en quelques heures. La formation mène souvent à un faux site de placement.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "Un gain élevé, garanti et sans risque : cela n’existe pas.",
      screens: [
        {
          kind: "traps",
          title: "Trouvez les 4 pièges",
          intro: "Voici ce que dit le « conseiller ». Touchez tout ce qui vous semble louche.",
          frame: "call",
          pieces: [
            {
              text: "Bonjour, je vous appelle au sujet de votre épargne.",
              isTrap: false,
              why: "Une phrase banale. Mais demandez-vous qui a donné votre numéro.",
            },
            {
              text: "Vous gagnez 8 % par mois, c’est garanti.",
              isTrap: true,
              why: "Personne ne peut garantir un tel gain. Aucun placement sérieux ne le promet.",
            },
            { text: "Il n’y a aucun risque.", isTrap: true, why: "Plus on peut gagner, plus on peut perdre. Toujours." },
            { text: "Avez-vous des questions ?", isTrap: false, why: "Une question normale. L’escroc a préparé toutes ses réponses." },
            {
              text: "Il faut signer avant ce soir.",
              isTrap: true,
              why: "L’argent de toute une vie mérite plus d’un après-midi de réflexion.",
            },
            {
              text: "Le virement part vers un compte à l’étranger.",
              isTrap: true,
              why: "C’est l’un des signes que l’AMF demande de surveiller.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Arnaque ou proposition normale ?",
          intro: "Quatre situations. Prenez votre temps.",
          items: [
            {
              context: "Vous avez demandé ce rendez-vous à votre agence.",
              message: {
                kind: "call",
                caller: "Votre agence",
                turns: [
                  {
                    speaker: "caller",
                    text: "Bonjour, nous nous voyons mardi pour parler de votre épargne. Prenez le temps d’y réfléchir.",
                  },
                ],
              },
              answer: false,
              why: "Vous avez pris ce rendez-vous, et personne ne vous presse.",
            },
            {
              message: {
                kind: "sms",
                sender: "Julie, analyste",
                lines: [
                  "Bonjour, c’est bien le numéro de Marc ? Oh, pardon ! Vous avez l’air sympathique. Vous vous intéressez à la Bourse ?",
                ],
              },
              answer: true,
              why: "La fausse erreur de numéro est un début très utilisé. Ne répondez pas.",
            },
            {
              message: {
                kind: "email",
                senderName: "Cabinet d’avocats",
                senderAddress: "recuperation@avoirs-bloques…",
                subject: "Nous avons retrouvé votre argent",
                lines: ["Vous avez été victime d’une arnaque ? Réglez 600 € de frais, et vous serez remboursé."],
              },
              answer: true,
              why: "C’est la deuxième arnaque : elle vise ceux qui ont déjà perdu de l’argent.",
            },
            {
              context: "Vous recevez cette lettre de votre banque chaque année.",
              message: {
                kind: "letter",
                sender: "{bank|Votre banque}",
                title: "Relevé annuel de votre livret",
                lines: ["Intérêts de l’année : 214 €. Vous n’avez aucune démarche à faire."],
              },
              answer: false,
              why: "Vous connaissez ce livret, et on ne vous demande rien.",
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
              statement: "Une société absente de la liste noire est forcément honnête.",
              answer: false,
              why: "De nouvelles arnaques naissent chaque semaine. Cherchez plutôt si la société est autorisée.",
            },
            {
              statement: "Pour reprendre mon argent, il est normal de payer une taxe avant.",
              answer: false,
              why: "C’est la dernière étape de l’arnaque. Après cette taxe, il y en aurait une autre.",
            },
            {
              statement: "En France, l’AMF répond aux questions des particuliers.",
              answer: true,
              why: "Au 01 53 45 62 00, du lundi au vendredi, de 9 h à 12 h 30. Appelez avant de verser.",
            },
            {
              statement: "Une autorité peut m’appeler pour me rendre l’argent perdu.",
              answer: false,
              why: "Ni l’AMF, ni votre banque ne vous appellera d’elle-même pour cela.",
            },
            {
              statement: "Je peux refuser sans donner de raison.",
              answer: true,
              why: "C’est votre argent. « Non merci » est une réponse complète.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Avant de verser un euro, j’appelle quelqu’un qui n’a rien à y gagner.",
      screens: [
        {
          kind: "gestures",
          title: "Trois gestes, toujours les mêmes",
          gestures: [
            { icon: "hand", title: "Je ne verse rien", text: "Pas même 250 € « pour essayer ». Et je ne laisse pas mon numéro." },
            {
              icon: "search",
              title: "Je vérifie la société",
              text: "Je regarde si elle est autorisée, sur le site de l’AMF : amf-france.org.",
              help: [
                {
                  icon: "phone",
                  title: "Le plus simple : téléphoner",
                  steps: [
                    "Appelez l’AMF au 01 53 45 62 00, du lundi au vendredi, de 9 h à 12 h 30.",
                    "Pour un livret, un crédit ou une assurance, appelez le 34 14.",
                    "Donnez le nom de la société et l’adresse de son site.",
                  ],
                },
                {
                  icon: "chart",
                  title: "Repérer un gain impossible",
                  text: "Comparez avec le taux de votre livret. On vous promet beaucoup plus, et sans risque ? C’est non.",
                },
              ],
            },
            {
              icon: "people",
              title: "J’en parle avant de décider",
              text: "À un proche, ou à ma banque. Une bonne idée supporte une nuit de réflexion.",
            },
          ],
        },
        {
          kind: "choice",
          title: "Votre « conseiller » vous relance. Que faites-vous ?",
          message: {
            kind: "call",
            caller: "01 99 00 91 46",
            turns: [
              { speaker: "caller", text: "Vous avez déjà gagné 360 € ! Avec 5 000 € de plus, vous doublez avant Noël." },
              { speaker: "you", text: "Je voudrais d’abord récupérer mon argent." },
              { speaker: "caller", text: "Ce serait dommage. Il faut attendre la fin du mois." },
            ],
          },
          choices: [
            {
              text: "Je verse un peu plus, pour ne pas perdre le reste",
              isSafe: false,
              result: "Ce que vous avez versé est sans doute perdu. Tout nouveau versement le sera aussi.",
            },
            {
              text: "J’attends la fin du mois, comme il dit",
              isSafe: false,
              result: "Il gagne du temps. Plus vous attendez, plus il sera difficile d’agir.",
            },
            {
              text: "Je raccroche, et j’appelle ma banque puis l’AMF",
              isSafe: true,
              result: "On vous refuse votre argent, et on vous en demande encore : c’est la preuve de l’arnaque.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Et si c’est déjà fait ?",
          intro: "Ces escrocs piègent aussi des gens habitués aux chiffres. Touchez votre situation.",
          cards: [
            {
              icon: "phone",
              title: "J’ai seulement laissé mon numéro",
              steps: ["Attendez-vous à des appels. Ne répondez pas aux numéros inconnus.", "Bloquez ceux qui reviennent."],
            },
            {
              icon: "share",
              title: "J’ai versé de l’argent",
              isEmergency: true,
              steps: [
                "Ne versez plus rien, quoi que l’on vous dise.",
                "Appelez votre banque tout de suite.",
                "Gardez tout : messages, reçus, adresse du site, noms.",
                "Portez plainte, et prévenez l’AMF.",
              ],
            },
            {
              icon: "lock",
              title: "J’ai donné mes papiers ou mes codes",
              isEmergency: true,
              steps: [
                "Prévenez votre banque, et changez vos codes.",
                "Portez plainte : vos papiers peuvent servir à ouvrir un compte à votre nom.",
              ],
            },
            {
              icon: "exclamation",
              title: "On me propose de récupérer mon argent",
              steps: [
                "Raccrochez. C’est souvent le même escroc, sous un autre nom.",
                "Ne payez aucun frais.",
                "Pour un vrai conseil, appelez Info Escroqueries au 0 805 805 817. C’est gratuit.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "Les mots à dire, le jour venu",
          intro: "Lisez-les à voix haute. Ils viendront tout seuls quand il faudra.",
          phrases: [
            { to: "À quelqu’un qui vous propose un placement", text: "Je ne place jamais d’argent par téléphone. Au revoir." },
            { to: "À votre banque", text: "On me propose ce placement. Que voyez-vous de bizarre ?" },
            { to: "À un ami qui veut vous en parler", text: "As-tu déjà récupéré tout ton argent ? Essaie, avant d’en remettre." },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "understand",
      remember: "The “gain” on the screen is just a drawing. The money is already gone.",
      screens: [
        {
          kind: "story",
          title: "What happened to Gérard",
          intro: "An invented story, but built like the real scams.",
          moments: [
            {
              when: "In March",
              text: "Gérard sees a video. A well-known presenter praises an investment. He leaves his number.",
              message: {
                kind: "screen",
                look: "page",
                address: "savings-of-the-future…",
                title: "He earns €2,800 a month without doing anything",
                lines: ["Start with €250. Limited places."],
              },
            },
            {
              when: "The next day",
              text: "A very friendly “adviser” calls him. Gérard pays €250.",
              message: {
                kind: "call",
                caller: "01 99 00 91 46",
                turns: [{ speaker: "caller", text: "Hello Gérard, I am Victor, your personal adviser. Let’s start slowly, all right?" }],
              },
            },
            { when: "In April", text: "The website shows €610. They even let him withdraw €100. Reassured, he pays €8,000." },
            {
              when: "In June",
              text: "His account shows €19,400. He wants to take the money out.",
              message: {
                kind: "sms",
                sender: "Victor, adviser",
                lines: ["Congratulations! To release your gains, first pay the €2,900 tax."],
              },
            },
            {
              when: "One hour later",
              text: "Gérard calls the AMF, which watches over investments in France. The company has no authorisation. He pays nothing more, and makes a complaint.",
            },
          ],
        },
        {
          kind: "cards",
          title: "Why it works so well",
          intro: "Tap a question to read the answer.",
          cards: [
            {
              icon: "chart",
              title: "Why is my account going up?",
              text: "Because the scammer writes any figure they like. Nothing has been invested.",
            },
            {
              icon: "card",
              title: "Why do they give me some money back?",
              text: "To gain your trust. They give you €100, and you pay in 8,000.",
            },
            {
              icon: "people",
              title: "What about the celebrity in the video?",
              text: "The picture is stolen. A computer can also make them say anything, in their own voice.",
            },
            {
              icon: "question",
              title: "What is a cryptocurrency?",
              text: "A currency that only exists on the internet, like bitcoin. Its price goes up and down very fast. You can lose everything, even without a scammer.",
            },
          ],
        },
        {
          kind: "cards",
          title: "One trap, many costumes",
          intro: "Cryptocurrency is only one disguise among others. Tap to see.",
          cards: [
            {
              icon: "lock",
              title: "The miracle savings account",
              message: {
                kind: "email",
                senderName: "Online bank",
                senderAddress: "offer@guaranteed-savings…",
                subject: "Savings account guaranteed at 9%",
                lines: ["Your savings guaranteed by the State, tax free. Offer valid until Friday."],
              },
              text: "A rate much higher than everywhere else is bait. Scammers sometimes copy the name of a real bank.",
            },
            {
              icon: "heart",
              title: "Wine, gold, diamonds",
              message: {
                kind: "call",
                caller: "01 99 00 13 87",
                turns: [{ speaker: "caller", text: "Our bottles gain 12% a year. We keep them for you in our cellar." }],
              },
              text: "You will never see these bottles. The AMF also keeps blacklists for wine, gold and diamonds.",
            },
            {
              icon: "sms",
              title: "The tips group",
              message: {
                kind: "sms",
                sender: "“Winners” group",
                lines: ["Thank you Victor, €1,200 earned this week!", "Me too, I was able to buy a new car!"],
              },
              text: "These happy members are often the scammer, under several names.",
            },
            {
              icon: "book",
              title: "The paid course",
              message: {
                kind: "screen",
                look: "page",
                address: "get-rich-fast…",
                title: "Become an expert in 3 hours",
                lines: ["Course: €490. Results guaranteed."],
              },
              text: "Nobody becomes an expert in a few hours. The course often leads to a fake investment website.",
            },
          ],
        },
      ],
    },
    {
      id: "spot",
      remember: "A high gain, guaranteed and without risk: it does not exist.",
      screens: [
        {
          kind: "traps",
          title: "Find the 4 traps",
          intro: "This is what the “adviser” says. Tap everything that looks suspicious to you.",
          frame: "call",
          pieces: [
            {
              text: "Hello, I am calling about your savings.",
              isTrap: false,
              why: "An ordinary sentence. But ask yourself who gave your number.",
            },
            {
              text: "You earn 8% a month, guaranteed.",
              isTrap: true,
              why: "Nobody can guarantee such a gain. No serious investment promises it.",
            },
            { text: "There is no risk at all.", isTrap: true, why: "The more you can gain, the more you can lose. Always." },
            { text: "Do you have any questions?", isTrap: false, why: "A normal question. The scammer has prepared all the answers." },
            {
              text: "You must sign before tonight.",
              isTrap: true,
              why: "A lifetime of savings deserves more than one afternoon of thought.",
            },
            {
              text: "The transfer goes to an account abroad.",
              isTrap: true,
              why: "This is one of the signs the AMF tells us to watch for.",
            },
          ],
        },
        {
          kind: "series",
          question: "judge",
          title: "Scam or normal offer?",
          intro: "Four situations. Take your time.",
          items: [
            {
              context: "You asked your branch for this appointment.",
              message: {
                kind: "call",
                caller: "Your branch",
                turns: [
                  {
                    speaker: "caller",
                    text: "Hello, we are meeting on Tuesday to talk about your savings. Take your time to think about it.",
                  },
                ],
              },
              answer: false,
              why: "You made this appointment, and nobody is rushing you.",
            },
            {
              message: {
                kind: "sms",
                sender: "Julie, analyst",
                lines: ["Hello, is this Marc’s number? Oh, sorry! You seem nice. Are you interested in the stock market?"],
              },
              answer: true,
              why: "The fake wrong number is a very common way to start. Do not reply.",
            },
            {
              message: {
                kind: "email",
                senderName: "Law firm",
                senderAddress: "recovery@frozen-funds…",
                subject: "We have found your money",
                lines: ["Have you been scammed? Pay €600 in fees, and you will be refunded."],
              },
              answer: true,
              why: "This is the second scam: it targets people who have already lost money.",
            },
            {
              context: "You receive this letter from your bank every year.",
              message: {
                kind: "letter",
                sender: "{bank|Your bank}",
                title: "Yearly statement of your savings account",
                lines: ["Interest for the year: €214. You have nothing to do."],
              },
              answer: false,
              why: "You know this savings account, and they ask you for nothing.",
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
              statement: "A company that is not on the blacklist must be honest.",
              answer: false,
              why: "New scams appear every week. Check instead whether the company is authorised.",
            },
            {
              statement: "To take my money back, it is normal to pay a tax first.",
              answer: false,
              why: "It is the last step of the scam. After this tax, there would be another one.",
            },
            {
              statement: "In France, the AMF answers questions from the public.",
              answer: true,
              why: "On 01 53 45 62 00, Monday to Friday, 9 am to 12:30 pm. Call before you pay.",
            },
            {
              statement: "An authority may call me to give me back the money I lost.",
              answer: false,
              why: "Neither the AMF nor your bank will ever call you for that.",
            },
            {
              statement: "I can refuse without giving a reason.",
              answer: true,
              why: "It is your money. “No, thank you” is a complete answer.",
            },
          ],
        },
      ],
    },
    {
      id: "react",
      remember: "Before I pay one euro, I call someone who has nothing to gain from it.",
      screens: [
        {
          kind: "gestures",
          title: "Three steps, always the same",
          gestures: [
            { icon: "hand", title: "I pay nothing", text: "Not even €250 “to try”. And I do not leave my number." },
            {
              icon: "search",
              title: "I check the company",
              text: "In France, I look on the AMF website to see if it is authorised: amf-france.org.",
              help: [
                {
                  icon: "phone",
                  title: "The easiest way: phone",
                  steps: [
                    "In France, call the AMF on 01 53 45 62 00, Monday to Friday, 9 am to 12:30 pm.",
                    "For a savings account, a loan or insurance, call 34 14.",
                    "Give the name of the company and the address of its website.",
                  ],
                },
                {
                  icon: "chart",
                  title: "Spot an impossible gain",
                  text: "Compare with the rate of your savings account. They promise much more, and without risk? The answer is no.",
                },
              ],
            },
            { icon: "people", title: "I talk before I decide", text: "To someone close, or to my bank. A good idea can wait one night." },
          ],
        },
        {
          kind: "choice",
          title: "Your “adviser” calls again. What do you do?",
          message: {
            kind: "call",
            caller: "01 99 00 91 46",
            turns: [
              { speaker: "caller", text: "You have already earned €360! With €5,000 more, you will double it before Christmas." },
              { speaker: "you", text: "I would like to take my money back first." },
              { speaker: "caller", text: "That would be a pity. You have to wait until the end of the month." },
            ],
          },
          choices: [
            {
              text: "I pay a little more, so as not to lose the rest",
              isSafe: false,
              result: "What you paid is probably lost. Any new payment will be too.",
            },
            {
              text: "I wait until the end of the month, as he says",
              isSafe: false,
              result: "He is gaining time. The longer you wait, the harder it will be to act.",
            },
            {
              text: "I hang up, and I call my bank, then the AMF",
              isSafe: true,
              result: "They refuse to give you your money, and they ask for more: it is the proof of the scam.",
            },
          ],
        },
        {
          kind: "cards",
          title: "What if it is already done?",
          intro: "These scammers also fool people who are good with numbers. Tap your situation.",
          cards: [
            {
              icon: "phone",
              title: "I only left my number",
              steps: ["Expect some calls. Do not answer unknown numbers.", "Block the ones that keep calling."],
            },
            {
              icon: "share",
              title: "I paid some money",
              isEmergency: true,
              steps: [
                "Pay nothing more, whatever they tell you.",
                "Call your bank right away.",
                "Keep everything: messages, receipts, website address, names.",
                "Make a police complaint, and in France, warn the AMF.",
              ],
            },
            {
              icon: "lock",
              title: "I gave my documents or my codes",
              isEmergency: true,
              steps: [
                "Warn your bank, and change your codes.",
                "Make a police complaint: your documents could be used to open an account in your name.",
              ],
            },
            {
              icon: "exclamation",
              title: "Someone offers to get my money back",
              steps: [
                "Hang up. It is often the same scammer, under another name.",
                "Pay no fees.",
                "For real advice in France, call Info Escroqueries on 0 805 805 817. It is free.",
              ],
            },
          ],
        },
        {
          kind: "phrases",
          title: "The words to say, when the day comes",
          intro: "Read them out loud. They will come naturally when you need them.",
          phrases: [
            { to: "To someone who offers you an investment", text: "I never invest money over the phone. Goodbye." },
            { to: "To your bank", text: "I have been offered this investment. What looks strange to you?" },
            { to: "To a friend who tells you about it", text: "Have you ever taken all your money out? Try, before you put more in." },
          ],
        },
      ],
    },
  ],
};
