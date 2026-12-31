import type { IconName } from "../components/icons";
import type { SourceId } from "./sources";

/** How the scammer reaches the person. */
export type Channel = "phone" | "sms" | "email" | "internet";

/**
 * In message texts, a clue is written [[1:some words]].
 * The number points to the matching line in the list of clues.
 * See lib/marked-text.ts.
 *
 * {bank|your bank} shows the name of the person's own bank if they gave it,
 * otherwise the words after the bar. See lib/services.ts.
 */
export type MarkedText = string;

export type SmsMessage = {
  kind: "sms";
  /** Received in this app. Left out: an ordinary text message. */
  app?: "whatsapp" | "social";
  sender: string;
  lines: MarkedText[];
};

export type EmailMessage = {
  kind: "email";
  senderName: string;
  senderAddress: MarkedText;
  subject: MarkedText;
  lines: MarkedText[];
  /** Label of the fake button. It is never a real link. */
  button?: MarkedText;
};

export type CallMessage = {
  kind: "call";
  /** The caller also shows a face. Left out: an ordinary phone call. */
  isVideo?: boolean;
  caller: string;
  turns: { speaker: "caller" | "you"; text: MarkedText }[];
};

export type ScreenMessage = {
  kind: "screen";
  /** "alarm": a frightening window. "page": an ordinary web page, such as a shop. */
  look: "alarm" | "page";
  /** Shown at the top of an ordinary page, like in a browser. */
  address?: string;
  title: MarkedText;
  lines: MarkedText[];
};

/** A paper letter. "code" is the text next to the drawing of a QR code. */
export type LetterMessage = {
  kind: "letter";
  sender: string;
  title: MarkedText;
  lines: MarkedText[];
  code?: MarkedText;
};

export type Message = SmsMessage | EmailMessage | CallMessage | ScreenMessage | LetterMessage;

export type AddressExample = {
  before: string;
  /** The part of the address that really matters. */
  key: string;
  after: string;
  isTrusted: boolean;
  comment: string;
};

export type Scam = {
  slug: string;
  title: string;
  channel: Channel;
  summary: string;
  story: string[];
  example: Message;
  /** Extra lesson, only used by the fake e-mail page. */
  addressLesson?: { intro: string[]; examples: AddressExample[]; outro: string };
  warningSigns: string[];
  neverDo: string[];
  doInstead: string[];
  sources: SourceId[];
};

export type QuizSituation = {
  id: number;
  /** What the person already knows before the message arrives. */
  context?: string;
  message: Message;
  isScam: boolean;
  clues: string[];
  explanation: string;
  /** Page to read again after a wrong answer. */
  scamSlug?: string;
};

export type Choice = { text: string; isCorrect: boolean };

/** One question of a lesson. Three of them are drawn each time. */
export type LessonQuestion = {
  question: string;
  /** Some questions show a message to judge. */
  message?: Message;
  choices: Choice[];
  explanation: string;
};

export type DictionaryEntry = { term: string; definition: string; example?: string };

/** A real scam seen recently, with the official page that describes it. */
export type DailyMessage = {
  title: string;
  /** What happens, one short bubble at a time. */
  story: string[];
  advice: string;
  /** Date of the official page. */
  date: string;
  source: SourceId;
};

export type Story = { title: string; paragraphs: string[]; lesson: string };

/** Something that happens on the practice phone. */
export type PhoneEvent = {
  id: string;
  time: string;
  isScam: boolean;
  message: SmsMessage | EmailMessage | CallMessage;
  context?: string;
  choices: { text: string; isSafe: boolean; result: string }[];
};

/* ---------- Full lessons, in four parts ----------
 *
 * Understand, spot, react, check. Each part is a few short screens, and each
 * screen asks for one simple action. A lesson picks the kinds of screens it needs.
 * To write a new lesson, copy content/full-lessons/faux-sms.ts.
 */

/** A story told one moment at a time: the person asks for what happens next. */
export type StoryScreen = {
  kind: "story";
  moments: { when: string; text: string; message?: Message }[];
};

/** Closed cards. Each one opens to show a short answer, sometimes with a message or steps. */
export type LessonCard = {
  icon: IconName;
  title: string;
  message?: Message;
  text?: string;
  /** Things to do, in order. */
  steps?: string[];
  /** Leads to the emergency page, for people who gave something to the scammer. */
  isEmergency?: boolean;
};
export type CardsScreen = { kind: "cards"; cards: LessonCard[] };

/** A message cut into pieces. The person touches what looks suspicious. */
export type TrapsScreen = {
  kind: "traps";
  frame: "sms" | "chat" | "social" | "email" | "call" | "video" | "alarm" | "page" | "letter";
  pieces: { text: string; isTrap: boolean; why: string }[];
};

/** Good and bad web addresses, or account names: which part must be read. */
export type AddressScreen = { kind: "address"; about?: "account"; examples: AddressExample[]; outro: string };

/** Quick answers, one after the other. "judge": scam or normal. "trueFalse": true or false. */
export type SeriesScreen = {
  kind: "series";
  question: "judge" | "trueFalse";
  items: {
    context?: string;
    message?: Message;
    statement?: string;
    /** The right answer: it is a scam, or the sentence is true. */
    answer: boolean;
    why: string;
  }[];
};

/** One situation, several reactions. The person tries until they find the safe one. */
export type ChoiceScreen = {
  kind: "choice";
  message: Message;
  choices: { text: string; isSafe: boolean; result: string }[];
};

/** The few things to do, always in the same order. */
export type GesturesScreen = {
  kind: "gestures";
  gestures: { icon: IconName; title: string; text: string; help?: LessonCard[] }[];
};

/** Ready-made sentences, for the day the person has to speak. */
export type PhrasesScreen = { kind: "phrases"; phrases: { to: string; text: string }[] };

export type LessonScreen = { title: string; intro?: string } & (
  | StoryScreen
  | CardsScreen
  | TrapsScreen
  | AddressScreen
  | SeriesScreen
  | ChoiceScreen
  | GesturesScreen
  | PhrasesScreen
);

/** The fourth part, "check", is made of the usual three questions. */
export type PartId = "understand" | "spot" | "react";

export type LessonPart = {
  id: PartId;
  screens: LessonScreen[];
  /** The one sentence to remember, shown at the end of the part. */
  remember: string;
};

export type FullLesson = LessonPart[];
