import type { Translated } from "../lib/i18n.ts";
import type { Story } from "./types.ts";

/**
 * Invented stories, and the page says so. They must never be presented as real testimonials.
 * Real ones can replace them, with the written agreement of the people who tell them.
 */
export const stories: Translated<Story[]> = {
  fr: [
    {
      title: "Alain et le compte sécurisé",
      paragraphs: [
        "Alain, 58 ans, est au travail quand « sa banque » l'appelle. L'homme connaît son nom et sa ville. Il parle d'un achat de 900 € à bloquer.",
        "Alain allait faire un virement vers un « compte sécurisé ». Puis l'homme lui a dit de n'en parler à personne. Cette phrase l'a arrêté. Il a raccroché.",
        "Au numéro écrit au dos de sa carte, on lui a répondu qu'aucun achat n'était en cours.",
      ],
      lesson: "Quand on vous demande le secret, raccrochez.",
    },
    {
      title: "Sylvie et le nouveau numéro",
      paragraphs: [
        "Sylvie, 67 ans, reçoit un message de « sa fille » : téléphone cassé, nouveau numéro, facture urgente.",
        "Elle a commencé à préparer le virement. Avant de valider, elle a composé l'ancien numéro, par habitude. Sa fille a décroché, au supermarché.",
        "« J'ai eu honte deux minutes, raconte Sylvie. Après, on a choisi un mot de passe familial. »",
      ],
      lesson: "L'ancien numéro répond toujours à la question.",
    },
    {
      title: "Marc et l'écran rouge",
      paragraphs: [
        "Marc, 49 ans, cherche une recette quand l'écran se met à hurler. Il appelle le numéro affiché. Un « technicien » prend la main sur son ordinateur et demande 250 €.",
        "Marc a payé. Le soir, il l'a raconté à sa femme. Ils ont appelé la banque ensemble, bloqué la carte et porté plainte.",
      ],
      lesson: "Même après avoir payé, on peut agir. Plus on parle tôt, mieux c'est.",
    },
  ],
  en: [
    {
      title: "Alain and the safe account",
      paragraphs: [
        "Alain, 58, is at work when “his bank” calls. The man knows his name and his town. He mentions a €900 payment to block.",
        "Alain was about to transfer money to a “safe account”. Then the man told him not to tell anyone. That sentence stopped him. He hung up.",
        "On the number written on the back of his card, he was told that no payment was under way.",
      ],
      lesson: "When someone asks you to keep it secret, hang up.",
    },
    {
      title: "Sylvie and the new number",
      paragraphs: [
        "Sylvie, 67, receives a message from “her daughter”: broken phone, new number, urgent bill.",
        "She started to prepare the transfer. Before confirming, she dialled the old number, out of habit. Her daughter picked up, at the supermarket.",
        "“I was ashamed for two minutes,” says Sylvie. “Then we chose a family password.”",
      ],
      lesson: "The old number always answers the question.",
    },
    {
      title: "Marc and the red screen",
      paragraphs: [
        "Marc, 49, is looking for a recipe when the screen starts screaming. He calls the number displayed. A “technician” takes control of his computer and asks for €250.",
        "Marc paid. That evening, he told his wife. Together they called the bank, blocked the card and went to the police.",
      ],
      lesson: "Even after paying, you can act. The sooner you talk, the better.",
    },
  ],
};
