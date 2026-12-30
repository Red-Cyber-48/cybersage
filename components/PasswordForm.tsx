"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { accountStore, askNewPassword, changePassword } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { isExpiredLink, isPasswordRecovery } from "@/lib/supabase";
import { useOnDevice } from "@/lib/use-on-device";
import { AccountsDisabled } from "./AccountNotice";

const texts = {
  fr: {
    title: "Mot de passe oublié",
    lead: "Écrivez votre e-mail. Nous vous envoyons un lien pour en choisir un nouveau.",
    expired: "Ce lien est trop ancien, ou il a déjà servi. Demandez-en un nouveau ici.",
    email: "Votre e-mail",
    send: "Recevoir le lien",
    sent: "Si un compte existe avec cet e-mail, le message est parti. Touchez le lien qu’il contient.",
    newTitle: "Choisissez un nouveau mot de passe",
    password: "Nouveau mot de passe",
    hint: "Au moins dix caractères. Trois mots sans rapport entre eux, c’est une bonne idée.",
    save: "Enregistrer",
    failed: "Cela n’a pas marché. Réessayez dans quelques minutes.",
  },
  en: {
    title: "Forgotten password",
    lead: "Write your e-mail address. We will send you a link to choose a new one.",
    expired: "This link is too old, or has already been used. Ask for a new one here.",
    email: "Your e-mail address",
    send: "Get the link",
    sent: "If an account exists with this address, the message has been sent. Tap the link inside.",
    newTitle: "Choose a new password",
    password: "New password",
    hint: "At least ten characters. Three unrelated words are a good idea.",
    save: "Save",
    failed: "It did not work. Try again in a few minutes.",
  },
};

/** Asks for the e-mail address, or for the new password when the link was opened. */
export function PasswordForm({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const router = useRouter();
  const account = accountStore.use();
  const isRecovery = useOnDevice(isPasswordRecovery);
  const isExpired = useOnDevice(isExpiredLink);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "working" | "sent" | "failed">("idle");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("working");
    try {
      if (isRecovery) {
        await changePassword(value);
        const isSupervisor = accountStore.get().status === "supervisor";
        router.push(toPath(lang, isSupervisor ? "/suivi" : "/mon-parcours"));
      } else {
        await askNewPassword(value.trim(), lang);
        setStatus("sent");
      }
    } catch {
      setStatus("failed");
    }
  }

  if (account.status === "disabled") return <AccountsDisabled lang={lang} />;

  return (
    <form onSubmit={submit}>
      <h1>{isRecovery ? text.newTitle : text.title}</h1>
      {isExpired && <p className="form-message">{text.expired}</p>}
      {!isRecovery && <p className="lead prose">{text.lead}</p>}
      <div className="field">
        <label htmlFor="value">{isRecovery ? text.password : text.email}</label>
        {isRecovery && <span id="value-hint">{text.hint}</span>}
        <input
          id="value"
          aria-describedby={isRecovery ? "value-hint" : undefined}
          type={isRecovery ? "password" : "email"}
          autoComplete={isRecovery ? "new-password" : "email"}
          minLength={isRecovery ? 10 : undefined}
          required
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </div>
      <p
        role="status"
        className={
          status === "sent" ? "form-message is-good" : status === "failed" ? "form-message" : undefined
        }
      >
        {status === "sent" && text.sent}
        {status === "failed" && text.failed}
      </p>
      <button type="submit" className="button" disabled={status === "working"}>
        {isRecovery ? text.save : text.send}
      </button>
    </form>
  );
}
