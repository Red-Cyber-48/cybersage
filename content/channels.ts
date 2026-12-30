import type { Translated } from "../lib/i18n.ts";
import type { Channel } from "./types.ts";

export const channels: Translated<{ id: Channel; title: string; question: string }[]> = {
  fr: [
    { id: "phone", title: "Par téléphone", question: "Un appel" },
    { id: "sms", title: "Par SMS", question: "Un SMS" },
    { id: "email", title: "Par e-mail", question: "Un e-mail" },
    { id: "internet", title: "Sur internet", question: "Un site ou une page internet" },
  ],
  en: [
    { id: "phone", title: "By phone", question: "A phone call" },
    { id: "sms", title: "By text message", question: "A text message" },
    { id: "email", title: "By e-mail", question: "An e-mail" },
    { id: "internet", title: "On the internet", question: "A website or a web page" },
  ],
};
