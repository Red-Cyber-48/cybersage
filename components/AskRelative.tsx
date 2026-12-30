"use client";

import { useState } from "react";
import Link from "next/link";
import type { Channel } from "@/content/types";
import { accountStore } from "@/lib/account";
import type { DoubtLevel } from "@/lib/doubt";
import { askAdvice, shrinkScreenshot } from "@/lib/doubts";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { Icon } from "./icons";
import { ShareButton } from "./ShareButton";
import styles from "./AskRelative.module.css";

const texts = {
  fr: {
    title: "Demander l'avis d'un proche",
    to: (names: string) => `Votre question part chez ${names}. La réponse arrivera ici.`,
    note: "Que s'est-il passé ?",
    noteHint: "Quelques mots suffisent. N'écrivez ni code, ni mot de passe.",
    photo: "Ajouter une photo de l'écran",
    changePhoto: "Changer la photo",
    removePhoto: "Retirer la photo",
    photoAlt: "La photo que vous allez envoyer",
    photoHint: "Une capture d'écran, ou une photo du message prise avec un autre téléphone.",
    photoFailed: "Cette image ne marche pas. Essayez avec une autre.",
    reuse: "J'accepte que ce cas serve d'exercice, réécrit sans aucun nom.",
    send: "Envoyer",
    sending: "Envoi en cours…",
    empty: "Écrivez quelques mots, ou ajoutez une photo.",
    failed: "La question n'est pas partie. Vérifiez votre connexion, ou appelez directement votre proche.",
    aloneText: "Envoyez-lui un message avec votre téléphone. Voici ce que nous vous proposons :",
    message: "J'ai reçu quelque chose de bizarre et j'ai un doute. Tu peux m'appeler avant que je réponde ?",
    share: "Choisir un proche et envoyer",
    linkTitle: "Recevoir la réponse ici",
    linkText: "Reliez un proche à votre compte : il verra votre question et répondra d'un geste.",
    link: "Relier un proche",
  },
  en: {
    title: "Ask someone close for their opinion",
    to: (names: string) => `Your question goes to ${names}. The answer will appear here.`,
    note: "What happened?",
    noteHint: "A few words are enough. Do not write any code or password.",
    photo: "Add a photo of the screen",
    changePhoto: "Change the photo",
    removePhoto: "Remove the photo",
    photoAlt: "The photo you are about to send",
    photoHint: "A screenshot, or a photo of the message taken with another phone.",
    photoFailed: "This picture does not work. Try another one.",
    reuse: "I agree that this case may become an exercise, rewritten without any name.",
    send: "Send",
    sending: "Sending…",
    empty: "Write a few words, or add a photo.",
    failed: "The question was not sent. Check your connection, or call your relative directly.",
    aloneText: "Send them a message with your phone. Here is what we suggest:",
    message: "I have received something strange and I have a doubt. Can you call me before I answer?",
    share: "Choose someone and send",
    linkTitle: "Get the answer here",
    linkText: "Link someone close to your account: they will see your question and answer with one tap.",
    link: "Link someone",
  },
};

type AskRelativeProps = {
  lang: Lang;
  channel: Channel | null;
  level: DoubtLevel | null;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onSent: () => void;
};

/** Sends the question in the app when someone follows this person, or by message otherwise. */
export function AskRelative(props: AskRelativeProps) {
  const { lang, headingRef } = props;
  const text = texts[lang];
  const account = accountStore.use();
  const followers = account.status === "student" ? account.followers : [];

  return (
    <>
      <h1 ref={headingRef} tabIndex={-1}>
        {text.title}
      </h1>
      {followers.length > 0 ? (
        <QuestionForm {...props} names={followers.map((follower) => follower.display_name)} />
      ) : (
        <>
          <p className="prose">{text.aloneText}</p>
          <blockquote className={styles.message}>{text.message}</blockquote>
          <div className="button-row">
            <ShareButton lang={lang} label={text.share} text={text.message} withoutLink />
          </div>
          {account.status !== "disabled" && (
            <section className="prose">
              <h2>{text.linkTitle}</h2>
              <p>{text.linkText}</p>
              <p>
                <Link href={toPath(lang, "/mes-proches")}>{text.link}</Link>
              </p>
            </section>
          )}
        </>
      )}
    </>
  );
}

function QuestionForm({ lang, channel, level, onSent, names }: AskRelativeProps & { names: string[] }) {
  const text = texts[lang];
  const [note, setNote] = useState("");
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [canReuse, setCanReuse] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  async function choosePhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // The same file can then be chosen again after being removed.
    event.target.value = "";
    if (!file) return;
    setError("");
    try {
      setScreenshot(await shrinkScreenshot(file));
    } catch {
      setError(text.photoFailed);
    }
  }

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (!note.trim() && !screenshot) {
      setError(text.empty);
      return;
    }
    setError("");
    setIsSending(true);
    try {
      await askAdvice({ note, channel, level, screenshot, canReuse });
      onSent();
    } catch {
      setError(text.failed);
      setIsSending(false);
    }
  }

  return (
    <form onSubmit={send} className={styles.form}>
      <p className="lead">{text.to(new Intl.ListFormat(lang).format(names))}</p>
      <div className="field">
        <label htmlFor="doubt-note">{text.note}</label>
        <span id="doubt-note-hint">{text.noteHint}</span>
        <textarea
          id="doubt-note"
          aria-describedby="doubt-note-hint"
          value={note}
          maxLength={500}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>

      {screenshot && (
        <div className={styles.preview}>
          {/* A picture chosen on this device: next/image has nothing to optimise. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={screenshot} alt={text.photoAlt} />
          <button type="button" className="button button-secondary" onClick={() => setScreenshot(null)}>
            {text.removePhoto}
          </button>
        </div>
      )}
      <label className="choice">
        <Icon name="camera" />
        <span>
          <strong>{screenshot ? text.changePhoto : text.photo}</strong>
          <br />
          {text.photoHint}
        </span>
        <input type="file" accept="image/*" className="visually-hidden" onChange={choosePhoto} />
      </label>

      <label className={styles.consent}>
        <input
          type="checkbox"
          checked={canReuse}
          onChange={(event) => setCanReuse(event.target.checked)}
        />
        {text.reuse}
      </label>

      <p role="alert" className={error ? "form-message" : undefined}>
        {error}
      </p>
      <div className="button-row">
        <button type="submit" className="button button-large" disabled={isSending}>
          {isSending ? text.sending : text.send}
        </button>
      </div>
    </form>
  );
}
