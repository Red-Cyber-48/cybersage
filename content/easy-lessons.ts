import type { Translated } from "../lib/i18n.ts";
import type { IconName } from "../components/icons.tsx";

/**
 * "Easy reading" version of the lessons: one idea per line, very short sentences,
 * a pictogram for each line. It follows the spirit of the European easy-to-read rules,
 * but it has not been checked by the people concerned, so the site does not claim the label.
 */
export type EasyLine = { icon: IconName; text: string };

/** Three screens: what happens, how to see it, what to do. */
export type EasyLesson = { story: EasyLine[]; signs: EasyLine[]; actions: EasyLine[] };

export const easyLessons: Translated<Record<string, EasyLesson>> = {
  fr: {
    "faux-conseiller-bancaire": {
      story: [
        { icon: "phone", text: "Le téléphone sonne." },
        { icon: "people", text: "Une personne dit : « Je suis votre banque. »" },
        { icon: "close", text: "C’est faux. C’est un voleur." },
      ],
      signs: [
        { icon: "lock", text: "Il demande un code." },
        { icon: "clock", text: "Il dit : « Vite ! »" },
        { icon: "card", text: "Il veut votre carte." },
      ],
      actions: [
        { icon: "hand", text: "Raccrochez." },
        { icon: "close", text: "Ne donnez pas le code." },
        { icon: "phone", text: "Appelez votre banque. Le numéro est au dos de la carte." },
      ],
    },
    "appel-allo": {
      story: [
        { icon: "phone", text: "Le téléphone sonne." },
        { icon: "speaker", text: "Vous dites : « Allô ? »" },
        { icon: "stop", text: "Personne ne parle." },
      ],
      signs: [
        { icon: "question", text: "Vous ne connaissez pas le numéro." },
        { icon: "clock", text: "Le silence dure." },
      ],
      actions: [
        { icon: "hand", text: "Raccrochez." },
        { icon: "close", text: "Ne rappelez pas. Cela peut coûter cher." },
        { icon: "check", text: "Votre argent n’est pas en danger." },
      ],
    },
    "faux-proche": {
      story: [
        { icon: "phone", text: "Une personne appelle ou écrit." },
        { icon: "people", text: "Elle dit : « Maman, c’est moi. »" },
        { icon: "close", text: "Ce n’est pas votre enfant. C’est un voleur." },
      ],
      signs: [
        { icon: "question", text: "Le numéro est nouveau." },
        { icon: "card", text: "La personne veut de l’argent." },
        { icon: "lock", text: "Elle dit : « C’est un secret. »" },
      ],
      actions: [
        { icon: "hand", text: "Raccrochez." },
        { icon: "phone", text: "Appelez votre enfant sur son vrai numéro." },
        { icon: "close", text: "N’envoyez pas d’argent." },
      ],
    },
    "faux-sms": {
      story: [
        { icon: "sms", text: "Vous recevez un SMS." },
        { icon: "exclamation", text: "Il parle d’un colis ou d’une amende." },
        { icon: "close", text: "C’est faux." },
      ],
      signs: [
        { icon: "internet", text: "Il y a un lien." },
        { icon: "card", text: "On demande de payer." },
        { icon: "clock", text: "On dit : « Vite ! »" },
      ],
      actions: [
        { icon: "hand", text: "Ne touchez pas le lien." },
        { icon: "sms", text: "Envoyez le SMS au 33700." },
        { icon: "close", text: "Effacez le SMS." },
      ],
    },
    "faux-mail": {
      story: [
        { icon: "email", text: "Vous recevez un e-mail." },
        { icon: "people", text: "Il imite une banque ou un service." },
        { icon: "close", text: "C’est faux." },
      ],
      signs: [
        { icon: "exclamation", text: "Il fait peur, ou il promet de l’argent." },
        { icon: "hand", text: "Il y a un bouton." },
        { icon: "lock", text: "On demande un mot de passe." },
      ],
      actions: [
        { icon: "close", text: "Ne touchez pas le bouton." },
        { icon: "internet", text: "Allez sur le vrai site. Écrivez l’adresse vous-même." },
        { icon: "people", text: "Demandez à un proche." },
      ],
    },
    "faux-depannage": {
      story: [
        { icon: "internet", text: "L’écran devient rouge." },
        { icon: "speaker", text: "Une alarme sonne." },
        { icon: "check", text: "L’ordinateur n’est pas cassé." },
      ],
      signs: [
        { icon: "exclamation", text: "Le message fait peur." },
        { icon: "phone", text: "Il y a un numéro à appeler." },
      ],
      actions: [
        { icon: "close", text: "N’appelez pas le numéro." },
        { icon: "power", text: "Éteignez l’ordinateur." },
        { icon: "people", text: "Demandez à un proche." },
      ],
    },
    "arnaque-sentimentale": {
      story: [
        { icon: "sms", text: "Vous parlez avec une personne sur internet." },
        { icon: "people", text: "Elle dit : « Je vous aime. »" },
        { icon: "question", text: "Vous ne l’avez jamais vue." },
      ],
      signs: [
        { icon: "close", text: "Elle ne veut pas se montrer." },
        { icon: "card", text: "Elle demande de l’argent." },
        { icon: "lock", text: "Elle dit : « N’en parlez pas. »" },
      ],
      actions: [
        { icon: "close", text: "N’envoyez jamais d’argent." },
        { icon: "people", text: "Parlez-en à un proche." },
        { icon: "check", text: "Ce n’est pas votre faute." },
      ],
    },
  },
  en: {
    "faux-conseiller-bancaire": {
      story: [
        { icon: "phone", text: "The phone rings." },
        { icon: "people", text: "Someone says: “I am your bank.”" },
        { icon: "close", text: "It is not true. It is a thief." },
      ],
      signs: [
        { icon: "lock", text: "They ask for a code." },
        { icon: "clock", text: "They say: “Quick!”" },
        { icon: "card", text: "They want your card." },
      ],
      actions: [
        { icon: "hand", text: "Hang up." },
        { icon: "close", text: "Do not give the code." },
        { icon: "phone", text: "Call your bank. The number is on the back of the card." },
      ],
    },
    "appel-allo": {
      story: [
        { icon: "phone", text: "The phone rings." },
        { icon: "speaker", text: "You say: “Hello?”" },
        { icon: "stop", text: "Nobody speaks." },
      ],
      signs: [
        { icon: "question", text: "You do not know the number." },
        { icon: "clock", text: "The silence lasts." },
      ],
      actions: [
        { icon: "hand", text: "Hang up." },
        { icon: "close", text: "Do not call back. It can be expensive." },
        { icon: "check", text: "Your money is not in danger." },
      ],
    },
    "faux-proche": {
      story: [
        { icon: "phone", text: "Someone calls or writes." },
        { icon: "people", text: "They say: “Mum, it’s me.”" },
        { icon: "close", text: "It is not your child. It is a thief." },
      ],
      signs: [
        { icon: "question", text: "The number is new." },
        { icon: "card", text: "They want money." },
        { icon: "lock", text: "They say: “It is a secret.”" },
      ],
      actions: [
        { icon: "hand", text: "Hang up." },
        { icon: "phone", text: "Call your child on their real number." },
        { icon: "close", text: "Do not send money." },
      ],
    },
    "faux-sms": {
      story: [
        { icon: "sms", text: "You receive a text." },
        { icon: "exclamation", text: "It is about a parcel or a fine." },
        { icon: "close", text: "It is fake." },
      ],
      signs: [
        { icon: "internet", text: "There is a link." },
        { icon: "card", text: "They ask you to pay." },
        { icon: "clock", text: "They say: “Quick!”" },
      ],
      actions: [
        { icon: "hand", text: "Do not touch the link." },
        { icon: "sms", text: "In France, send the text to 33700." },
        { icon: "close", text: "Delete the text." },
      ],
    },
    "faux-mail": {
      story: [
        { icon: "email", text: "You receive an e-mail." },
        { icon: "people", text: "It imitates a bank or a service." },
        { icon: "close", text: "It is fake." },
      ],
      signs: [
        { icon: "exclamation", text: "It is frightening, or it promises money." },
        { icon: "hand", text: "There is a button." },
        { icon: "lock", text: "They ask for a password." },
      ],
      actions: [
        { icon: "close", text: "Do not touch the button." },
        { icon: "internet", text: "Go to the real website. Type the address yourself." },
        { icon: "people", text: "Ask someone close." },
      ],
    },
    "faux-depannage": {
      story: [
        { icon: "internet", text: "The screen turns red." },
        { icon: "speaker", text: "An alarm sounds." },
        { icon: "check", text: "The computer is not broken." },
      ],
      signs: [
        { icon: "exclamation", text: "The message is frightening." },
        { icon: "phone", text: "There is a number to call." },
      ],
      actions: [
        { icon: "close", text: "Do not call the number." },
        { icon: "power", text: "Turn off the computer." },
        { icon: "people", text: "Ask someone close." },
      ],
    },
    "arnaque-sentimentale": {
      story: [
        { icon: "sms", text: "You talk to someone on the internet." },
        { icon: "people", text: "They say: “I love you.”" },
        { icon: "question", text: "You have never seen them." },
      ],
      signs: [
        { icon: "close", text: "They do not want to show themselves." },
        { icon: "card", text: "They ask for money." },
        { icon: "lock", text: "They say: “Tell nobody.”" },
      ],
      actions: [
        { icon: "close", text: "Never send money." },
        { icon: "people", text: "Talk to someone close." },
        { icon: "check", text: "It is not your fault." },
      ],
    },
  },
};
