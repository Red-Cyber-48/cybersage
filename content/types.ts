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
