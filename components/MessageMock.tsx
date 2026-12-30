import type { CallMessage, EmailMessage, MarkedText, Message, ScreenMessage, SmsMessage } from "@/content/types";
import { parseMarkedText } from "@/lib/marked-text";
import { Icon } from "./icons";
import styles from "./MessageMock.module.css";

type MessageMockProps = {
  message: Message;
  /** Highlights the clues and shows their numbers. */
  showClues?: boolean;
};

const kindLabels: Record<Message["kind"], string> = {
  sms: "SMS reçu",
  email: "E-mail reçu",
  call: "Appel téléphonique",
  screen: "Écran d’ordinateur",
};

export const kindIcons = { sms: "sms", email: "email", call: "phone", screen: "internet" } as const;

function Marked({ text, showClues }: { text: MarkedText; showClues: boolean }) {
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
          <span className="visually-hidden"> (indice </span>
          {part.clue}
          <span className="visually-hidden">)</span>
        </span>
      </mark>
    );
  });
}

function Sms({ message, showClues }: { message: SmsMessage; showClues: boolean }) {
  return (
    <div className={styles.body}>
      <p className={styles.sender}>{message.sender}</p>
      {message.lines.map((line) => (
        <p key={line} className={styles.bubble}>
          <Marked text={line} showClues={showClues} />
        </p>
      ))}
    </div>
  );
}

function Email({ message, showClues }: { message: EmailMessage; showClues: boolean }) {
  return (
    <div className={styles.body}>
      <dl className={styles.emailHeader}>
        <div>
          <dt>De</dt>
          <dd>
            {message.senderName}
            <br />
            <Marked text={message.senderAddress} showClues={showClues} />
          </dd>
        </div>
        <div>
          <dt>Objet</dt>
          <dd className={styles.subject}>
            <Marked text={message.subject} showClues={showClues} />
          </dd>
        </div>
      </dl>
      {message.lines.map((line) => (
        <p key={line}>
          <Marked text={line} showClues={showClues} />
        </p>
      ))}
      {message.button && (
        <p className={styles.fakeButton}>
          <Marked text={message.button} showClues={showClues} />
        </p>
      )}
    </div>
  );
}

function Call({ message, showClues }: { message: CallMessage; showClues: boolean }) {
  return (
    <div className={styles.body}>
      <p className={styles.sender}>{message.caller}</p>
      <ol className={styles.dialogue}>
        {message.turns.map((turn) => (
          <li key={turn.text} className={styles[turn.speaker]}>
            <span className={styles.speaker}>{turn.speaker === "you" ? "Vous" : "Au téléphone"}</span>
            <span>
              <Marked text={turn.text} showClues={showClues} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Screen({ message, showClues }: { message: ScreenMessage; showClues: boolean }) {
  return (
    <div className={`${styles.body} ${styles.alert}`}>
      <p className={styles.screenTitle}>
        <Marked text={message.title} showClues={showClues} />
      </p>
      {message.lines.map((line) => (
        <p key={line}>
          <Marked text={line} showClues={showClues} />
        </p>
      ))}
    </div>
  );
}

/** A staged message. Nothing inside can be clicked. */
export function MessageMock({ message, showClues = false }: MessageMockProps) {
  return (
    <figure className={`${styles.mock} ${styles[message.kind] ?? ""}`}>
      <figcaption className={styles.caption}>
        <span className={styles.kind}>
          <Icon name={kindIcons[message.kind]} />
          {kindLabels[message.kind]}
        </span>
        <span className={styles.invented}>Exemple inventé</span>
      </figcaption>
      {message.kind === "sms" && <Sms message={message} showClues={showClues} />}
      {message.kind === "email" && <Email message={message} showClues={showClues} />}
      {message.kind === "call" && <Call message={message} showClues={showClues} />}
      {message.kind === "screen" && <Screen message={message} showClues={showClues} />}
    </figure>
  );
}
