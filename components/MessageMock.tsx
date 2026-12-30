import type { CallMessage, EmailMessage, MarkedText, Message, ScreenMessage, SmsMessage } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { parseMarkedText } from "@/lib/marked-text";
import { Icon } from "./icons";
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
      email: "E-mail reçu",
      call: "Appel téléphonique",
      screen: "Écran d'ordinateur",
    },
    clue: "indice",
    from: "De",
    subject: "Objet",
    you: "Vous",
    caller: "Au téléphone",
    invented: "Exemple inventé",
  },
  en: {
    kinds: {
      sms: "Text received",
      email: "E-mail received",
      call: "Phone call",
      screen: "Computer screen",
    },
    clue: "clue",
    from: "From",
    subject: "Subject",
    you: "You",
    caller: "On the phone",
    invented: "Invented example",
  },
};

export const kindIcons = { sms: "sms", email: "email", call: "phone", screen: "internet" } as const;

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

function Call({ lang, message, showClues }: PartProps<CallMessage>) {
  return (
    <div className={styles.body}>
      <p className={styles.sender}>{message.caller}</p>
      <ol className={styles.dialogue}>
        {message.turns.map((turn) => (
          <li key={turn.text} className={styles[turn.speaker]}>
            <span className={styles.speaker}>{turn.speaker === "you" ? texts[lang].you : texts[lang].caller}</span>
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
    <div className={`${styles.body} ${styles.alert}`}>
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

/** A staged message. Nothing inside can be clicked. */
export function MessageMock({ lang, message, showClues = false }: MessageMockProps) {
  return (
    <figure className={`${styles.mock} ${styles[message.kind] ?? ""}`}>
      <figcaption className={styles.caption}>
        <span className={styles.kind}>
          <Icon name={kindIcons[message.kind]} />
          {texts[lang].kinds[message.kind]}
        </span>
        <span className={styles.invented}>{texts[lang].invented}</span>
      </figcaption>
      {message.kind === "sms" && <Sms lang={lang} message={message} showClues={showClues} />}
      {message.kind === "email" && <Email lang={lang} message={message} showClues={showClues} />}
      {message.kind === "call" && <Call lang={lang} message={message} showClues={showClues} />}
      {message.kind === "screen" && <Screen lang={lang} message={message} showClues={showClues} />}
    </figure>
  );
}
