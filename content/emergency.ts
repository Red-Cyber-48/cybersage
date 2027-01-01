import type { Translated } from "../lib/i18n.ts";
import type { ContactId } from "./contacts.ts";
import type { SourceId } from "./sources.ts";

/** What the person has given to the scammer. It decides which steps are shown. */
export type LossId = "card" | "transfer" | "password" | "remote" | "handed" | "identity" | "account" | "image";

export const losses: { id: LossId; label: Translated<string> }[] = [
  {
    id: "card",
    label: { fr: "Mon numéro de carte, ou un code reçu par SMS", en: "My card number, or a code received by text" },
  },
  { id: "transfer", label: { fr: "J’ai fait un virement", en: "I made a bank transfer" } },
  {
    id: "handed",
    label: { fr: "J’ai remis ma carte ou de l’argent à quelqu’un", en: "I handed my card or money to someone" },
  },
  { id: "password", label: { fr: "Un mot de passe", en: "A password" } },
  {
    id: "remote",
    label: { fr: "Quelqu’un a pris la main sur mon ordinateur", en: "Someone took control of my computer" },
  },
  {
    id: "account",
    label: { fr: "Un code WhatsApp, ou mon compte WhatsApp", en: "A WhatsApp code, or my WhatsApp account" },
  },
  {
    id: "image",
    label: {
      fr: "Une photo ou une vidéo de moi, vraie ou fausse, et on me menace",
      en: "A photo or a video of me, real or fake, and I am being threatened",
    },
  },
  {
    id: "identity",
    label: { fr: "Une copie de ma carte d’identité", en: "A copy of my identity card" },
  },
];

export type EmergencyStep = {
  id: string;
  /** The step is only shown for these losses. Empty: always shown. */
  for: LossId[];
  title: Translated<string>;
  text: Translated<string[]>;
  contacts?: ContactId[];
  links?: SourceId[];
};

/** In the order to follow: money first, because every minute counts. */
export const emergencySteps: EmergencyStep[] = [
  {
    id: "stop",
    for: [],
    title: { fr: "Coupez le contact", en: "Cut off contact" },
    text: {
      fr: ["Raccrochez. Ne répondez plus, même si on insiste ou si on vous menace."],
      en: ["Hang up. Do not reply any more, even if they insist or threaten you."],
    },
  },
  {
    id: "image",
    for: ["image"],
    title: { fr: "Ne payez pas le chantage", en: "Do not pay the blackmailer" },
    text: {
      fr: [
        "Payer n’arrête pas les menaces. Vous n’avez rien à vous reprocher, que l’image soit vraie ou fausse.",
        "Prenez l’écran en photo : les messages, le nom du compte, l’adresse de la page.",
        "L’image est en ligne ? Demandez son retrait avec le bouton « Signaler » du site. Signalez-la aussi à la police, sur Pharos.",
      ],
      en: [
        "Paying does not stop the threats. You have done nothing wrong, whether the picture is real or fake.",
        "Take photos of the screen: the messages, the account name, the address of the page.",
        "Is the picture online? Ask for its removal with the “Report” button of the website. In France, also report it to the police on Pharos.",
      ],
    },
    links: ["pharos"],
  },
  {
    id: "unplug",
    for: ["remote"],
    title: { fr: "Éteignez l’ordinateur", en: "Turn off the computer" },
    text: {
      fr: [
        "Appuyez longtemps sur le bouton de démarrage. L’escroc ne peut plus rien voir.",
        "Avant de vous en resservir, faites-le regarder par un proche ou un réparateur que vous connaissez.",
      ],
      en: [
        "Hold down the power button. The scammer can no longer see anything.",
        "Before you use it again, have it checked by someone close or a repairer you know.",
      ],
    },
  },
  {
    id: "card",
    for: ["card", "handed", "remote"],
    title: { fr: "Faites bloquer votre carte", en: "Have your card blocked" },
    text: {
      fr: [
        "Appelez votre banque. Son numéro est au dos de votre carte, sur un relevé ou dans son application. Dites : « Je veux bloquer ma carte et contester une opération. »",
        "Beaucoup de banques permettent aussi de bloquer la carte soi-même, dans leur application.",
      ],
      en: [
        "Call your bank. Its number is on the back of your card, on a statement or in its app. Say: “I want to block my card and dispute a payment.”",
        "Many banks also let you block the card yourself, in their app.",
      ],
    },
  },
  {
    id: "transfer",
    for: ["transfer"],
    title: { fr: "Demandez à annuler le virement", en: "Ask to cancel the transfer" },
    text: {
      fr: ["Appelez votre banque maintenant. Dites : « J’ai été victime d’une arnaque. Pouvez-vous rappeler ce virement ? » Plus vous appelez tôt, plus il y a de chances."],
      en: ["Call your bank now. Say: “I have been scammed. Can you recall this transfer?” The sooner you call, the better the chances."],
    },
  },
  {
    id: "password",
    for: ["password", "remote"],
    title: { fr: "Changez vos mots de passe", en: "Change your passwords" },
    text: {
      fr: ["Commencez par votre boîte e-mail, puis votre banque, puis le compte concerné. Utilisez un autre appareil si quelqu’un a pris la main sur votre ordinateur.", "Vous utilisiez le même mot de passe ailleurs ? Changez-le partout.", "Dans les réglages du compte, regardez le téléphone et l’e-mail de secours : sont-ils bien les vôtres ? Déconnectez les appareils que vous ne connaissez pas."],
      en: ["Start with your e-mail account, then your bank, then the account concerned. Use another device if someone took control of your computer.", "Did you use the same password elsewhere? Change it everywhere.", "In the account settings, look at the recovery phone and e-mail: are they really yours? Sign out the devices you do not know."],
    },
  },
  {
    id: "account",
    for: ["account"],
    title: { fr: "Reprenez votre compte WhatsApp", en: "Take your WhatsApp account back" },
    text: {
      fr: [
        "WhatsApp s’ouvre encore ? Dans ses réglages, touchez « Appareils connectés », et déconnectez ceux que vous ne connaissez pas.",
        "Il ne s’ouvre plus ? Écrivez votre numéro, puis le code reçu par SMS. Les autres appareils sont alors déconnectés.",
        "Prévenez vos contacts par téléphone : l’escroc peut leur demander de l’argent sous votre nom.",
      ],
      en: [
        "Does WhatsApp still open? In its settings, tap “Linked devices”, and log out those you do not know.",
        "Does it no longer open? Type your number, then the code received by text. The other devices are then logged out.",
        "Warn your contacts by phone: the scammer may ask them for money in your name.",
      ],
    },
    links: ["whatsappRecovery"],
  },
  {
    id: "identity",
    for: ["identity"],
    title: { fr: "Protégez votre nom", en: "Protect your name" },
    text: {
      fr: [
        "Dites au commissariat ou à la gendarmerie que quelqu’un a une copie de vos papiers. Même sans plainte, une « main courante » garde la date. Elle vous aidera si l’on utilise votre nom plus tard.",
        "Regardez vos relevés et votre courrier. Un crédit ou un compte que vous n’avez pas demandé ? Prévenez l’organisme, et portez plainte.",
      ],
      en: [
        "Tell the police that someone has a copy of your papers. In France, even without a formal complaint, a “main courante” keeps a record of the date. It will help you if your name is used later.",
        "Check your statements and your post. A loan or an account you did not ask for? Tell the company, and report it to the police.",
      ],
    },
    links: ["identityTheft"],
  },
  {
    id: "proof",
    for: [],
    title: { fr: "Gardez les preuves", en: "Keep the evidence" },
    text: {
      fr: ["N’effacez rien : messages, numéros, relevés de compte. Prenez l’écran en photo si c’est plus simple."],
      en: ["Delete nothing: messages, numbers, bank statements. Take a photo of the screen if that is easier."],
    },
  },
  {
    id: "help",
    for: [],
    title: { fr: "Parlez à quelqu’un dont c’est le métier", en: "Talk to someone whose job it is" },
    text: {
      fr: ["On vous écoute, on ne vous juge pas, et on vous dit quoi faire ensuite."],
      en: ["They listen, they do not judge you, and they tell you what to do next."],
    },
    contacts: ["infoScam", "victimSupport"],
  },
  {
    id: "bankReport",
    for: ["card"],
    title: { fr: "Signalez la fraude à la carte", en: "Report the card fraud" },
    text: {
      fr: ["Si vous avez toujours votre carte et que vous l’avez fait bloquer, vous pouvez signaler la fraude en ligne."],
      en: ["If you still have your card and have had it blocked, you can report the fraud online in France."],
    },
    links: ["perceval"],
  },
  {
    id: "complaint",
    for: [],
    title: { fr: "Portez plainte", en: "Report it to the police" },
    text: {
      fr: ["Allez au commissariat ou à la gendarmerie avec vos preuves, accompagné si vous le souhaitez. Certaines plaintes se font en ligne."],
      en: ["Go to a police station (commissariat or gendarmerie) with your evidence, with someone if you like. Some complaints can be made online."],
    },
    links: ["thesee"],
  },
];

export function getStepsFor(selected: LossId[]): EmergencyStep[] {
  return emergencySteps.filter(
    (step) => step.for.length === 0 || step.for.some((loss) => selected.includes(loss)),
  );
}
