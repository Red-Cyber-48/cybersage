import type { Translated } from "../lib/i18n.ts";
import type { DailyMessage } from "./types.ts";

/**
 * Real scams, described by official websites. One is shown each day, in turn.
 * To add one: read the official page, write it in both languages, give its date and source.
 */
export const dailyMessages: Translated<DailyMessage[]> = {
  fr: [
    {
      title: "Le faux acheteur qui veut « confirmer la vente »",
      story: [
        "Une personne vend un objet en ligne.",
        "Un faux acheteur lui envoie un lien pour confirmer la vente.",
        "Le lien ouvre une copie du site de sa banque.",
        "Elle y tape ses identifiants, et environ 700 € disparaissent.",
      ],
      advice: "Pour recevoir de l’argent, vous n’avez jamais besoin de vous connecter à votre banque depuis un lien.",
      date: "2026-11-02",
      source: "fakeBuyer",
    },
    {
      title: "L’escroc connaît votre nom et votre adresse",
      story: [
        "Quand une entreprise se fait voler ses fichiers, vos coordonnées circulent.",
        "Les escrocs s’en servent pour paraître sérieux au téléphone ou par e-mail.",
      ],
      advice: "Connaître votre nom ne prouve rien. Ne donnez aucun code, et rappelez vous-même.",
      date: "2026-08-28",
      source: "dataLeaks",
    },
    {
      title: "Le téléphone sonne une fois, puis s’arrête",
      story: [
        "L’escroc espère que vous rappellerez.",
        "Le numéro peut être surtaxé ou à l’étranger, et l’appel coûte cher.",
      ],
      advice: "Ne rappelez pas un numéro inconnu. Si c’est important, on vous laissera un message.",
      date: "2026-08-12",
      source: "unwantedCalls",
    },
    {
      title: "Le placement qui « rend » un peu d’argent au début",
      story: [
        "Une fausse plateforme de cryptomonnaies laisse retirer une petite somme.",
        "En confiance, la personne verse beaucoup plus.",
        "Cet argent-là ne revient jamais, et on réclame même une fausse taxe pour le débloquer.",
      ],
      advice: "Un premier retrait ne prouve rien. Avant de placer, vérifiez la société sur le site de l’AMF.",
      date: "2026-07-27",
      source: "amfCrypto",
    },
    {
      title: "Le SMS alarmiste au nom d’un organisme connu",
      story: [
        "Banque, impôts, Caf, Ameli : les escrocs prennent le nom d’un organisme officiel et ajoutent un lien.",
        "Ils peuvent aussi écrire depuis le compte piraté d’un ami.",
      ],
      advice: "Ne touchez pas le lien. Allez sur le site par vous-même.",
      date: "2026-04-10",
      source: "phishingGuide",
    },
    {
      title: "La fausse carte Vitale à commander",
      story: [
        "Un e-mail vous presse de commander une nouvelle carte Vitale ou de remplir un formulaire.",
        "L’Assurance maladie le confirme : c’est frauduleux.",
      ],
      advice: "Ouvrez votre compte ameli vous-même pour vérifier.",
      date: "2026-03-20",
      source: "healthEmails",
    },
    {
      title: "« Numéro masqué » : prudence",
      story: [
        "Depuis janvier 2026, certains appels de l’étranger qui utilisent un numéro de mobile français non vérifié s’affichent en « numéro masqué ».",
        "Ce n’est pas toujours une arnaque, mais cela peut en être une.",
      ],
      advice: "Laissez sonner. Une vraie personne laissera un message.",
      date: "2026-01-06",
      source: "maskedNumbers",
    },
    {
      title: "La fausse amende arrive aussi par courrier",
      story: [
        "Des lettres imitent un avis d’amende et renvoient vers un faux site, parfois avec un QR code à scanner.",
      ],
      advice: "Tapez vous-même amendes.gouv.fr. Ne scannez pas le code.",
      date: "2024-10-18",
      source: "fines",
    },
  ],
  en: [
    {
      title: "The fake buyer who wants to “confirm the sale”",
      story: [
        "Someone sells an item online.",
        "A fake buyer sends them a link to confirm the sale.",
        "The link opens a copy of their bank’s website.",
        "They type their login, and about €700 disappears.",
      ],
      advice: "To receive money, you never need to log in to your bank from a link.",
      date: "2026-11-02",
      source: "fakeBuyer",
    },
    {
      title: "The scammer knows your name and address",
      story: [
        "When a company has its files stolen, your details go around.",
        "Scammers use them to sound serious on the phone or by e-mail.",
      ],
      advice: "Knowing your name proves nothing. Give no code, and call back yourself.",
      date: "2026-08-28",
      source: "dataLeaks",
    },
    {
      title: "The phone rings once, then stops",
      story: [
        "The scammer hopes you will call back.",
        "The number may be premium rate or abroad, and the call is expensive.",
      ],
      advice: "Do not call back an unknown number. If it matters, they will leave a message.",
      date: "2026-08-12",
      source: "unwantedCalls",
    },
    {
      title: "The investment that “pays back” a little at first",
      story: [
        "A fake cryptocurrency platform lets people take out a small sum.",
        "Now trusting it, they pay in much more.",
        "That money never comes back, and they are even asked for a fake tax to release it.",
      ],
      advice: "A first withdrawal proves nothing. Before you invest, check the company on the website of the AMF, the French authority.",
      date: "2026-07-27",
      source: "amfCrypto",
    },
    {
      title: "The alarming text in the name of a well-known service",
      story: [
        "Bank, taxes, benefits, health insurance: scammers borrow the name of an official service and add a link.",
        "They may also write from a friend’s hacked account.",
      ],
      advice: "Do not tap the link. Go to the website by yourself.",
      date: "2026-04-10",
      source: "phishingGuide",
    },
    {
      title: "The fake health card to order",
      story: [
        "An e-mail rushes you to order a new carte Vitale or to fill in a form.",
        "The French health insurance confirms it: this is fraud.",
      ],
      advice: "Open your ameli account yourself to check.",
      date: "2026-03-20",
      source: "healthEmails",
    },
    {
      title: "“Withheld number”: be careful",
      story: [
        "Since January 2026 in France, some calls from abroad that use an unverified French mobile number appear as “numéro masqué” (withheld number).",
        "It is not always a scam, but it can be one.",
      ],
      advice: "Let it ring. A real person will leave a message.",
      date: "2026-01-06",
      source: "maskedNumbers",
    },
    {
      title: "The fake fine also comes by post",
      story: [
        "Some letters imitate a fine and lead to a fake website, sometimes with a QR code to scan.",
      ],
      advice: "Type amendes.gouv.fr yourself. Do not scan the code.",
      date: "2024-10-18",
      source: "fines",
    },
  ],
};
