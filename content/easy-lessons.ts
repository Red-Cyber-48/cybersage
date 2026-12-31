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
        { icon: "exclamation", text: "Il parle d’un colis ou d’une carte." },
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
    "vol-de-compte-whatsapp": {
      story: [
        { icon: "sms", text: "Une amie vous écrit sur WhatsApp." },
        { icon: "lock", text: "Elle veut un code." },
        { icon: "close", text: "Ce n’est pas elle. C’est un voleur." },
      ],
      signs: [
        { icon: "lock", text: "On demande un code." },
        { icon: "internet", text: "Il y a un lien pour voter." },
        { icon: "clock", text: "On dit : « Vite ! »" },
      ],
      actions: [
        { icon: "hand", text: "Ne donnez pas le code." },
        { icon: "phone", text: "Appelez votre amie." },
        { icon: "people", text: "Regardez vos réglages avec un proche." },
      ],
    },
    "voix-et-videos-truquees": {
      story: [
        { icon: "camera", text: "Votre petite-fille vous appelle en vidéo." },
        { icon: "card", text: "Elle veut de l’argent." },
        { icon: "close", text: "Ce n’est pas elle. Un ordinateur a copié son visage." },
      ],
      signs: [
        { icon: "phone", text: "Le numéro est inconnu." },
        { icon: "card", text: "On demande de l’argent." },
        { icon: "clock", text: "On dit : « Vite ! »" },
      ],
      actions: [
        { icon: "hand", text: "Raccrochez." },
        { icon: "phone", text: "Appelez-la sur son vrai numéro." },
        { icon: "people", text: "On vous menace ? Ne payez pas. Parlez-en." },
      ],
    },
    "fausse-amende": {
      story: [
        { icon: "sms", text: "Vous recevez un message." },
        { icon: "exclamation", text: "Il dit : « Payez votre amende. »" },
        { icon: "close", text: "C’est faux." },
      ],
      signs: [
        { icon: "clock", text: "On dit : « Vite ! »" },
        { icon: "internet", text: "Il y a un lien, ou un code à photographier." },
        { icon: "card", text: "On demande votre carte." },
      ],
      actions: [
        { icon: "hand", text: "Ne touchez pas le lien." },
        { icon: "internet", text: "Écrivez vous-même : amendes.gouv.fr" },
        { icon: "sms", text: "Envoyez le SMS au 33700." },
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
    "faux-site-de-vente": {
      story: [
        { icon: "internet", text: "Vous voyez une belle boutique sur internet." },
        { icon: "card", text: "Vous payez." },
        { icon: "close", text: "Rien n’arrive. La boutique était fausse." },
      ],
      signs: [
        { icon: "exclamation", text: "Le prix est très bas." },
        { icon: "clock", text: "On dit : « Plus que cinq minutes ! »" },
        { icon: "question", text: "Il n’y a pas d’adresse, pas de téléphone." },
      ],
      actions: [
        { icon: "clock", text: "Attendez demain pour acheter." },
        { icon: "search", text: "Cherchez le nom du site avec le mot « arnaque »." },
        { icon: "people", text: "Demandez à un proche." },
      ],
    },
    "faux-concours": {
      story: [
        { icon: "gift", text: "On vous écrit : « Vous avez gagné ! »" },
        { icon: "card", text: "On demande 2 € de livraison." },
        { icon: "close", text: "Il n’y a pas de cadeau. On veut votre carte." },
      ],
      signs: [
        { icon: "card", text: "Il faut payer pour un cadeau." },
        { icon: "people", text: "Le nom du compte est un peu différent." },
        { icon: "clock", text: "On dit : « Vite ! »" },
      ],
      actions: [
        { icon: "hand", text: "Ne payez pas." },
        { icon: "search", text: "Allez voir le vrai compte." },
        { icon: "exclamation", text: "Signalez le faux compte." },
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
    "faux-placement": {
      story: [
        { icon: "people", text: "Une personne dit : « Vous allez gagner beaucoup d’argent. »" },
        { icon: "card", text: "Vous donnez un peu d’argent, puis beaucoup." },
        { icon: "close", text: "L’argent ne revient pas." },
      ],
      signs: [
        { icon: "exclamation", text: "On dit : « Aucun risque. » C’est faux." },
        { icon: "clock", text: "On dit : « Vite ! »" },
        { icon: "lock", text: "Il faut payer pour reprendre son argent." },
      ],
      actions: [
        { icon: "close", text: "Ne donnez pas d’argent." },
        { icon: "phone", text: "Appelez votre banque." },
        { icon: "people", text: "Parlez-en à un proche." },
      ],
    },
    "arnaque-cpf": {
      story: [
        { icon: "phone", text: "Une personne vous appelle." },
        { icon: "book", text: "Elle parle de votre compte formation, le CPF." },
        { icon: "close", text: "Elle veut voler l’argent de ce compte." },
      ],
      signs: [
        { icon: "clock", text: "Elle dit : « Vous allez tout perdre. » C’est faux." },
        { icon: "lock", text: "Elle demande votre numéro de sécurité sociale." },
      ],
      actions: [
        { icon: "hand", text: "Raccrochez." },
        { icon: "close", text: "Ne donnez aucun numéro." },
        { icon: "internet", text: "Pour voir votre compte, écrivez : moncompteformation.gouv.fr" },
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
        { icon: "exclamation", text: "It is about a parcel or a card." },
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
    "vol-de-compte-whatsapp": {
      story: [
        { icon: "sms", text: "A friend writes to you on WhatsApp." },
        { icon: "lock", text: "She wants a code." },
        { icon: "close", text: "It is not her. It is a thief." },
      ],
      signs: [
        { icon: "lock", text: "They ask for a code." },
        { icon: "internet", text: "There is a link to vote." },
        { icon: "clock", text: "They say: “Quick!”" },
      ],
      actions: [
        { icon: "hand", text: "Do not give the code." },
        { icon: "phone", text: "Call your friend." },
        { icon: "people", text: "Check your settings with someone close." },
      ],
    },
    "voix-et-videos-truquees": {
      story: [
        { icon: "camera", text: "Your granddaughter video calls you." },
        { icon: "card", text: "She wants money." },
        { icon: "close", text: "It is not her. A computer copied her face." },
      ],
      signs: [
        { icon: "phone", text: "The number is unknown." },
        { icon: "card", text: "They ask for money." },
        { icon: "clock", text: "They say: “Quick!”" },
      ],
      actions: [
        { icon: "hand", text: "Hang up." },
        { icon: "phone", text: "Call her on her real number." },
        { icon: "people", text: "Someone threatens you? Do not pay. Talk about it." },
      ],
    },
    "fausse-amende": {
      story: [
        { icon: "sms", text: "You receive a message." },
        { icon: "exclamation", text: "It says: “Pay your fine.”" },
        { icon: "close", text: "It is fake." },
      ],
      signs: [
        { icon: "clock", text: "They say: “Quick!”" },
        { icon: "internet", text: "There is a link, or a code to photograph." },
        { icon: "card", text: "They ask for your card." },
      ],
      actions: [
        { icon: "hand", text: "Do not touch the link." },
        { icon: "internet", text: "Type it yourself: amendes.gouv.fr" },
        { icon: "sms", text: "In France, send the text to 33700." },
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
    "faux-site-de-vente": {
      story: [
        { icon: "internet", text: "You see a beautiful shop on the internet." },
        { icon: "card", text: "You pay." },
        { icon: "close", text: "Nothing arrives. The shop was fake." },
      ],
      signs: [
        { icon: "exclamation", text: "The price is very low." },
        { icon: "clock", text: "They say: “Only five minutes left!”" },
        { icon: "question", text: "There is no address and no phone number." },
      ],
      actions: [
        { icon: "clock", text: "Wait until tomorrow to buy." },
        { icon: "search", text: "Look up the name of the website with the word “scam”." },
        { icon: "people", text: "Ask someone close." },
      ],
    },
    "faux-concours": {
      story: [
        { icon: "gift", text: "Someone writes: “You have won!”" },
        { icon: "card", text: "They ask for €2 of delivery." },
        { icon: "close", text: "There is no gift. They want your card." },
      ],
      signs: [
        { icon: "card", text: "You must pay for a gift." },
        { icon: "people", text: "The name of the account is a little different." },
        { icon: "clock", text: "They say: “Quick!”" },
      ],
      actions: [
        { icon: "hand", text: "Do not pay." },
        { icon: "search", text: "Go to the real account." },
        { icon: "exclamation", text: "Report the fake account." },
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
    "faux-placement": {
      story: [
        { icon: "people", text: "Someone says: “You are going to earn a lot of money.”" },
        { icon: "card", text: "You give a little money, then a lot." },
        { icon: "close", text: "The money does not come back." },
      ],
      signs: [
        { icon: "exclamation", text: "They say: “No risk.” It is not true." },
        { icon: "clock", text: "They say: “Quick!”" },
        { icon: "lock", text: "You have to pay to get your money back." },
      ],
      actions: [
        { icon: "close", text: "Do not give any money." },
        { icon: "phone", text: "Call your bank." },
        { icon: "people", text: "Talk to someone close." },
      ],
    },
    "arnaque-cpf": {
      story: [
        { icon: "phone", text: "Someone calls you." },
        { icon: "book", text: "They talk about your French training account, the CPF." },
        { icon: "close", text: "They want to steal the money in it." },
      ],
      signs: [
        { icon: "clock", text: "They say: “You will lose everything.” It is not true." },
        { icon: "lock", text: "They ask for your social security number." },
      ],
      actions: [
        { icon: "hand", text: "Hang up." },
        { icon: "close", text: "Do not give any number." },
        { icon: "internet", text: "To see your account, type: moncompteformation.gouv.fr" },
      ],
    },
  },
};
