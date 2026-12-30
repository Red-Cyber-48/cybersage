import type { DoubtAnswer } from "../doubts.ts";
import type { Lang } from "../i18n.ts";
import { toPath } from "../navigation.ts";
import type { Reminder } from "../reminders.ts";

/**
 * Texts of the notifications. They never contain a link to type or a number to call,
 * and never ask for anything: the site teaches people to distrust that.
 */
export type PushMessage = { title: string; body: string; url: string };

const texts = {
  fr: {
    question: (name: string) => ({
      title: `${name} a un doute`,
      body: "Regardez sa question et répondez : « C’est bon » ou « Stop, appelle-moi ».",
    }),
    ok: (name: string) => ({
      title: `${name} a répondu : c’est bon`,
      body: "Touchez pour revoir votre question.",
    }),
    stop: (name: string) => ({
      title: `${name} a répondu : stop`,
      body: "Ne faites rien pour l’instant. Appelez cette personne.",
    }),
    review: {
      title: "Cinq minutes pour garder la main ?",
      body: "Une leçon est prête à être revue. Quand vous voulez.",
    },
    nextLesson: {
      title: "Votre prochaine leçon vous attend",
      body: "Une petite partie suffit. Quand vous voulez.",
    },
    alertOne: (name: string) => ({
      title: `Un petit mot à ${name} ?`,
      body: "Une leçon bloque, ou cela fait longtemps. Un encouragement aide souvent.",
    }),
    alertMany: (count: number) => ({
      title: `${count} personnes à encourager`,
      body: "Elles bloquent sur une leçon, ou ne sont pas venues depuis longtemps.",
    }),
  },
  en: {
    question: (name: string) => ({
      title: `${name} has a doubt`,
      body: "Look at their question and answer: “It is fine” or “Stop, call me”.",
    }),
    ok: (name: string) => ({
      title: `${name} answered: it is fine`,
      body: "Tap to see your question again.",
    }),
    stop: (name: string) => ({
      title: `${name} answered: stop`,
      body: "Do nothing for now. Call this person.",
    }),
    review: {
      title: "Five minutes to stay sharp?",
      body: "A lesson is ready to be reviewed. Whenever you like.",
    },
    nextLesson: {
      title: "Your next lesson is waiting",
      body: "One short part is enough. Whenever you like.",
    },
    alertOne: (name: string) => ({
      title: `A kind word to ${name}?`,
      body: "A lesson is difficult, or it has been a while. Encouragement often helps.",
    }),
    alertMany: (count: number) => ({
      title: `${count} people to encourage`,
      body: "They are stuck on a lesson, or have not come for a while.",
    }),
  },
};

export function getQuestionMessage(lang: Lang, studentName: string): PushMessage {
  return { ...texts[lang].question(studentName), url: toPath(lang, "/suivi") };
}

export function getAnswerMessage(lang: Lang, answer: DoubtAnswer, name: string): PushMessage {
  return { ...texts[lang][answer](name), url: toPath(lang, "/doute") };
}

export function getReminderMessage(lang: Lang, reminder: Reminder): PushMessage {
  const text = texts[lang];
  if (reminder.kind === "alert") {
    const names = reminder.studentNames;
    const message = names.length === 1 ? text.alertOne(names[0]) : text.alertMany(names.length);
    return { ...message, url: toPath(lang, "/suivi") };
  }
  const message = reminder.kind === "review" ? text.review : text.nextLesson;
  return { ...message, url: toPath(lang, "/cours") };
}
