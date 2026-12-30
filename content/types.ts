import type { SourceId } from "./sources";

/** How the scammer reaches the person. */
export type Channel = "phone" | "sms" | "email" | "internet";

/**
 * In message texts, a clue is written [[1:some words]].
 * The number points to the matching line in the list of clues.
 * See lib/marked-text.ts.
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
  title: MarkedText;
  lines: MarkedText[];
};

export type Message = SmsMessage | EmailMessage | CallMessage | ScreenMessage;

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
  channel: Channel;
  /** What the person already knows before the message arrives. */
  context?: string;
  message: Message;
  isScam: boolean;
  clues: string[];
  explanation: string;
  /** Page to read again after a wrong answer. */
  scamSlug?: string;
};
