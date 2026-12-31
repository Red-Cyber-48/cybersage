import type {
  CallMessage,
  EmailMessage,
  LetterMessage,
  MarkedText,
  Message,
  ScreenMessage,
  SmsMessage,
} from "@/content/types";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { parseMarkedText } from "@/lib/marked-text";
import { Icon, type IconName } from "./icons";
import styles from "./MessageMock.module.css";

type MessageMockProps = {
  lang: Lang;
  message: Message;
  /** Highlights the clues and shows their numbers. */
  showClues?: boolean;
};

const texts = {
  fr: {
    kinds: {
      sms: "SMS reçu",
      chat: "Message WhatsApp",
      social: "Message privé",
      email: "E-mail reçu",
      call: "Appel téléphonique",
      video: "Appel vidéo",
      alarm: "Message à l’écran",
      page: "Page internet",
      letter: "Courrier reçu",
    },
    address: "Adresse du site :",
    code: "QR code",
    clue: "indice",
    from: "De",
    subject: "Objet",
    you: "Vous",
    caller: "Au téléphone",
    onScreen: "À l’écran",
    invented: "Exemple inventé",
  },
  en: {
    kinds: {
      sms: "Text received",
      chat: "WhatsApp message",
      social: "Private message",
      email: "E-mail received",
      call: "Phone call",
      video: "Video call",
      alarm: "Message on the screen",
      page: "Web page",
      letter: "Letter received",
    },
    address: "Website address:",
    code: "QR code",
    clue: "clue",
    from: "From",
    subject: "Subject",
    you: "You",
    caller: "On the phone",
    onScreen: "On the screen",
    invented: "Invented example",
  },
};

export type MessageKind = keyof typeof texts.fr.kinds;

const kindIcons: Record<MessageKind, IconName> = {
  sms: "sms",
  chat: "sms",
  social: "sms",
  email: "email",
  call: "phone",
  video: "camera",
  alarm: "internet",
  page: "internet",
  letter: "email",
};

type MarkedProps = { lang: Lang; text: MarkedText; showClues: boolean };

function Marked({ lang, text, showClues }: MarkedProps) {
  return parseMarkedText(text).map((part, index) => {
    if (part.clue === undefined || !showClues) {
      return <span key={index}>{part.text}</span>;
    }
    return (
      <mark key={index} className={styles.clue}>
        {part.text}
        {/* This space cannot break: the number stays with its last word. */}
        {"\u00a0"}
        <span className={styles.clueNumber}>
          <span className="visually-hidden"> ({texts[lang].clue} </span>
          {part.clue}
          <span className="visually-hidden">)</span>
        </span>
      </mark>
    );
  });
}

type PartProps<T> = { lang: Lang; message: T; showClues: boolean };

function Sms({ lang, message, showClues }: PartProps<SmsMessage>) {
  return (
    <div className={styles.body}>
      <p className={styles.sender}>{message.sender}</p>
      {message.lines.map((line) => (
        <p key={line} className={styles.bubble}>
          <Marked lang={lang} text={line} showClues={showClues} />
        </p>
      ))}
    </div>
  );
}

function Email({ lang, message, showClues }: PartProps<EmailMessage>) {
  return (
    <div className={styles.body}>
      <dl className={styles.emailHeader}>
        <div>
          <dt>{texts[lang].from}</dt>
          <dd>
            {message.senderName}
            <br />
            <Marked lang={lang} text={message.senderAddress} showClues={showClues} />
          </dd>
        </div>
        <div>
          <dt>{texts[lang].subject}</dt>
          <dd className={styles.subject}>
            <Marked lang={lang} text={message.subject} showClues={showClues} />
          </dd>
        </div>
      </dl>
      {message.lines.map((line) => (
        <p key={line}>
          <Marked lang={lang} text={line} showClues={showClues} />
        </p>
      ))}
      {message.button && (
        <p className={styles.fakeButton}>
          <Marked lang={lang} text={message.button} showClues={showClues} />
        </p>
      )}
    </div>
  );
}

/** The picture of a video call: a plain outline, never the face of a real person. */
export function FakeVideo() {
  return (
    <svg viewBox="0 0 160 90" className={styles.video} aria-hidden="true" focusable="false">
      <circle cx="80" cy="36" r="17" fill="currentColor" />
      <path d="M44 90c0-20 16-31 36-31s36 11 36 31z" fill="currentColor" />
    </svg>
  );
}

function Call({ lang, message, showClues }: PartProps<CallMessage>) {
  const callerLabel = message.isVideo ? texts[lang].onScreen : texts[lang].caller;
  return (
    <div className={styles.body}>
      <p className={styles.sender}>{message.caller}</p>
      {message.isVideo && <FakeVideo />}
      <ol className={styles.dialogue}>
        {message.turns.map((turn) => (
          <li key={turn.text} className={styles[turn.speaker]}>
            <span className={styles.speaker}>{turn.speaker === "you" ? texts[lang].you : callerLabel}</span>
            <span>
              <Marked lang={lang} text={turn.text} showClues={showClues} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Screen({ lang, message, showClues }: PartProps<ScreenMessage>) {
  return (
    <div className={`${styles.body} ${message.look === "alarm" ? styles.alert : ""}`}>
      {message.address && (
        <p className={styles.addressBar}>
          <span className="visually-hidden">{texts[lang].address} </span>
          {message.address}
        </p>
      )}
      <p className={styles.screenTitle}>
        <Marked lang={lang} text={message.title} showClues={showClues} />
      </p>
      {message.lines.map((line) => (
        <p key={line}>
          <Marked lang={lang} text={line} showClues={showClues} />
        </p>
      ))}
    </div>
  );
}

/** The shape of a QR code. It is only a drawing: a phone cannot read it. */
function FakeCode() {
  const corners = [
    [0, 0],
    [14, 0],
    [0, 14],
  ];
  const dots = [
    [9, 1], [11, 3], [9, 5], [8, 8], [12, 8], [16, 9],
    [19, 8], [2, 9], [5, 10], [10, 11], [14, 12], [18, 12],
    [8, 14], [11, 16], [15, 15], [19, 16], [9, 19], [13, 19],
    [17, 19],
  ];
  return (
    <svg viewBox="-1 -1 23 23" className={styles.code} aria-hidden="true" focusable="false">
      {corners.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width="6" height="6" fill="none" stroke="currentColor" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="currentColor" />
        </g>
      ))}
      {dots.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="2" height="1.6" fill="currentColor" />
      ))}
    </svg>
  );
}

function Letter({ lang, message, showClues }: PartProps<LetterMessage>) {
  return (
    <div className={`${styles.body} ${styles.letter}`}>
      <p>{message.sender}</p>
      <p className={styles.screenTitle}>
        <Marked lang={lang} text={message.title} showClues={showClues} />
      </p>
      {message.lines.map((line) => (
        <p key={line}>
          <Marked lang={lang} text={line} showClues={showClues} />
        </p>
      ))}
      {message.code && (
        <div className={styles.codeRow}>
          <FakeCode />
          <p>
            {texts[lang].code}
            <br />
            <Marked lang={lang} text={message.code} showClues={showClues} />
          </p>
        </div>
      )}
    </div>
  );
}

type MessageFrameProps = { lang: Lang; kind: MessageKind; children: ReactNode };

/** The frame of a staged message: what it is, and "Invented example". */
export function MessageFrame({ lang, kind, children }: MessageFrameProps) {
  return (
    <figure className={styles.mock}>
      <figcaption className={styles.caption}>
        <span className={styles.kind}>
          <Icon name={kindIcons[kind]} />
          {texts[lang].kinds[kind]}
        </span>
        <span className={styles.invented}>{texts[lang].invented}</span>
      </figcaption>
      {children}
    </figure>
  );
}

function getKind(message: Message): MessageKind {
  if (message.kind === "screen") return message.look;
  if (message.kind === "sms" && message.app) return message.app === "social" ? "social" : "chat";
  if (message.kind === "call" && message.isVideo) return "video";
  return message.kind;
}

/** A staged message. Nothing inside can be clicked. */
export function MessageMock({ lang, message, showClues = false }: MessageMockProps) {
  return (
    <MessageFrame lang={lang} kind={getKind(message)}>
      {message.kind === "sms" && <Sms lang={lang} message={message} showClues={showClues} />}
      {message.kind === "email" && <Email lang={lang} message={message} showClues={showClues} />}
      {message.kind === "call" && <Call lang={lang} message={message} showClues={showClues} />}
      {message.kind === "screen" && <Screen lang={lang} message={message} showClues={showClues} />}
      {message.kind === "letter" && <Letter lang={lang} message={message} showClues={showClues} />}
    </MessageFrame>
  );
}
