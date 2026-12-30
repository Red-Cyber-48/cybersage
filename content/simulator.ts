import type { Lang, Translated } from "../lib/i18n.ts";
import { phoneEvents as en } from "./en/simulator.ts";
import { phoneEvents as fr } from "./fr/simulator.ts";
import type { PhoneEvent } from "./types.ts";

export const phoneEvents: Translated<PhoneEvent[]> = { fr, en };

/** A fake message in the name of a service the person really uses, such as their energy supplier. */
export function createServiceEvent(lang: Lang, service: string): PhoneEvent {
  if (lang === "fr") {
    return {
      id: `service-${service}`,
      time: "12 h 20",
      isScam: true,
      context: `Vous utilisez vraiment ce service : ${service}.`,
      message: {
        kind: "sms",
        sender: "06 39 98 77 34",
        lines: [`${service} : votre dernier paiement a été refusé. Mettez à jour votre carte aujourd’hui pour éviter la coupure : mise-a-jour-paiement…`],
      },
      choices: [
        { text: "Toucher le lien, puisque je suis client", isSafe: false, result: "Justement : l’escroc compte là-dessus. Il écrit à des milliers de gens, et certains sont clients." },
        { text: "Ouvrir mon espace client moi-même", isSafe: true, result: "Très bien. Si un paiement a vraiment été refusé, vous le verrez là." },
      ],
    };
  }
  return {
    id: `service-${service}`,
    time: "12:20",
    isScam: true,
    context: `You really use this service: ${service}.`,
    message: {
      kind: "sms",
      sender: "06 39 98 77 34",
      lines: [`${service}: your last payment was refused. Update your card today to avoid being cut off: update-my-payment…`],
    },
    choices: [
      { text: "Tap the link, since I am a customer", isSafe: false, result: "Exactly what the scammer is counting on. They write to thousands of people, and some are customers." },
      { text: "Open my customer account myself", isSafe: true, result: "Very good. If a payment really was refused, you will see it there." },
    ],
  };
}
