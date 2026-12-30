"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  accountStore,
  previewStudentNumber,
  redeemCode,
  signIn,
  type CodePreview,
} from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { isExpiredLink } from "@/lib/supabase";
import { useOnDevice } from "@/lib/use-on-device";
import { AccountsDisabled } from "./AccountNotice";
import { AlertMark } from "./marks";
import styles from "./SignInForm.module.css";

const texts = {
  fr: {
    title: "Se connecter",
    numberTitle: "J’ai un numéro d’élève",
    number: "Votre numéro à dix chiffres",
    numberHint: "Il est écrit sur la carte qu’on vous a donnée.",
    next: "Continuer",
    hello: (name: string) => `Bonjour ${name}`,
    followed: (names: string) => `${names} verra vos progrès et vos notes, pour vous aider.`,
    required: "C’est un établissement que nous avons vérifié. Il gère votre inscription : lui seul peut arrêter ce suivi.",
    notChecked: "Ce numéro ne vient pas d’un établissement vérifié. Il doit venir d’un proche.",
    beware: "Acceptez seulement si vous connaissez vraiment ces personnes et qu’elles vous ont donné ce numéro. Quelqu’un vous l’a dicté au téléphone sans que vous le connaissiez ? Raccrochez.",
    itsMe: "C’est bien moi",
    notMe: "Ce n’est pas moi",
    emailTitle: "J’ai un compte avec un e-mail",
    email: "Votre e-mail",
    password: "Votre mot de passe",
    signIn: "Me connecter",
    forgotten: "J’ai oublié mon mot de passe",
    create: "Je n’ai pas encore de compte",
    expired: "Ce lien est trop ancien, ou il a déjà servi. Essayez de vous connecter ici. Si cela ne marche pas, touchez « J’ai oublié mon mot de passe » pour recevoir un nouveau lien.",
    already: "Votre compte est déjà ouvert sur cet appareil.",
    continue: "Aller à mon espace",
    errors: {
      "unknown-code": "Ce numéro n’existe pas. Vérifiez les dix chiffres, tranquillement.",
      "too-many-attempts": "Trop d’essais. Attendez une heure, ou demandez un nouveau numéro.",
      "wrong-account": "Ce numéro ne marche pas avec le compte déjà connecté. Déconnectez-vous d’abord.",
      password: "L’e-mail ou le mot de passe ne correspond pas.",
      unconfirmed: "Ouvrez d’abord l’e-mail que nous vous avons envoyé, et touchez le lien.",
      network: "Pas de réponse. Vérifiez votre connexion, puis réessayez.",
    },
  },
  en: {
    title: "Sign in",
    numberTitle: "I have a student number",
    number: "Your ten-digit number",
    numberHint: "It is written on the card you were given.",
    next: "Continue",
    hello: (name: string) => `Hello ${name}`,
    followed: (names: string) => `${names} will see your progress and your grades, to help you.`,
    required: "This is an organisation that we have checked. It manages your registration: only they can end this follow-up.",
    notChecked: "This number does not come from a verified organisation. It must come from someone close to you.",
    beware: "Accept only if you really know these people and they gave you this number. Did a stranger read it to you over the phone? Hang up.",
    itsMe: "Yes, it is me",
    notMe: "It is not me",
    emailTitle: "I have an account with an e-mail address",
    email: "Your e-mail address",
    password: "Your password",
    signIn: "Sign in",
    forgotten: "I forgot my password",
    create: "I do not have an account yet",
    expired: "This link is too old, or has already been used. Try to sign in here. If it does not work, tap “I forgot my password” to get a new link.",
    already: "You are already signed in.",
    continue: "Go to my space",
    errors: {
      "unknown-code": "This number does not exist. Check the ten digits, take your time.",
      "too-many-attempts": "Too many tries. Wait an hour, or ask for a new number.",
      "wrong-account": "This number does not work with the account already signed in. Sign out first.",
      password: "The e-mail address or the password does not match.",
      unconfirmed: "First open the e-mail we sent you, and tap the link.",
      network: "No answer. Check your connection, then try again.",
    },
  },
};

type ErrorId = keyof (typeof texts)["fr"]["errors"];
type StudentPreview = Extract<CodePreview, { status: "ok" }>;

export function SignInForm({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const router = useRouter();
  const account = accountStore.use();
  const isExpired = useOnDevice(isExpiredLink);
  const [number, setNumber] = useState("");
  const [preview, setPreview] = useState<StudentPreview | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<{ form: "number" | "email"; id: ErrorId } | null>(null);
  const [isWorking, setIsWorking] = useState(false);
  const previewRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (preview) previewRef.current?.focus();
  }, [preview]);

  /** Runs an action with the buttons blocked, and shows a clear message if it fails. */
  async function run(form: "number" | "email", action: () => Promise<ErrorId | null>) {
    setError(null);
    setIsWorking(true);
    let id: ErrorId | null;
    try {
      id = await action();
    } catch {
      id = "network";
    }
    setIsWorking(false);
    if (id) setError({ form, id });
  }

  const checkNumber = () =>
    run("number", async () => {
      const result = await previewStudentNumber(number);
      if (result.status !== "ok") return result.status;
      // An invitation code is not a student number: it is used in the follow-up space.
      if (result.kind !== "login") return "unknown-code";
      setPreview(result);
      return null;
    });

  const confirmNumber = () =>
    run("number", async () => {
      const { status } = await redeemCode(number);
      if (status !== "ok") return status as ErrorId;
      router.push(toPath(lang, "/mon-parcours"));
      return null;
    });

  const submitEmail = () =>
    run("email", async () => {
      try {
        await signIn(email.trim(), password);
      } catch (problem) {
        const code = (problem as { code?: string }).code;
        if (code === "email_not_confirmed") return "unconfirmed";
        if (code === "invalid_credentials") return "password";
        throw problem;
      }
      const isSupervisor = accountStore.get().status === "supervisor";
      router.push(toPath(lang, isSupervisor ? "/suivi" : "/mon-parcours"));
      return null;
    });

  if (account.status === "disabled") return <AccountsDisabled lang={lang} />;

  if (preview) {
    return (
      <>
        <h1 ref={previewRef} tabIndex={-1}>
          {text.hello(preview.studentName)}
        </h1>
        {preview.supervisors.length > 0 && (
          <p className="lead prose">
            {text.followed(new Intl.ListFormat(lang).format(preview.supervisors))}
          </p>
        )}
        <p className="prose">{preview.isRequired ? text.required : text.notChecked}</p>
        {/* Anyone can open a family account under any name: the person must check. */}
        <div className={styles.beware}>
          <AlertMark />
          <p>{text.beware}</p>
        </div>
        <p role="alert" className={error ? "form-message" : undefined}>
          {error && text.errors[error.id]}
        </p>
        <div className="button-row">
          <button
            type="button"
            className="button button-large"
            disabled={isWorking}
            onClick={confirmNumber}
          >
            {text.itsMe}
          </button>
          <button type="button" className="button button-secondary" onClick={() => setPreview(null)}>
            {text.notMe}
          </button>
        </div>
      </>
    );
  }

  const isSignedIn = account.status === "supervisor" || account.status === "student";

  return (
    <>
      <h1>{text.title}</h1>
      {isExpired && !isSignedIn && <p className="form-message">{text.expired}</p>}
      {isSignedIn && (
        <p className="lead">
          {text.already}{" "}
          <Link href={toPath(lang, account.status === "student" ? "/mon-parcours" : "/suivi")}>
            {text.continue}
          </Link>
        </p>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void checkNumber();
        }}
      >
        <h2>{text.numberTitle}</h2>
        <div className="field">
          <label htmlFor="student-number">{text.number}</label>
          <span id="student-number-hint">{text.numberHint}</span>
          <input
            id="student-number"
            aria-describedby="student-number-hint"
            inputMode="numeric"
            autoComplete="off"
            required
            maxLength={20}
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            style={{ fontSize: "1.4rem", letterSpacing: "0.08em" }}
          />
        </div>
        <p role="alert" className={error?.form === "number" ? "form-message" : undefined}>
          {error?.form === "number" && text.errors[error.id]}
        </p>
        <button type="submit" className="button" disabled={isWorking}>
          {text.next}
        </button>
      </form>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submitEmail();
        }}
      >
        <h2>{text.emailTitle}</h2>
        <div className="field">
          <label htmlFor="email">{text.email}</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="password">{text.password}</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <p role="alert" className={error?.form === "email" ? "form-message" : undefined}>
          {error?.form === "email" && text.errors[error.id]}
        </p>
        <button type="submit" className="button" disabled={isWorking}>
          {text.signIn}
        </button>
      </form>

      <ul className="link-list" style={{ marginTop: "1.5rem" }}>
        <li>
          <Link href={toPath(lang, "/mot-de-passe")}>{text.forgotten}</Link>
        </li>
        <li>
          <Link href={toPath(lang, "/inscription")}>{text.create}</Link>
        </li>
      </ul>
    </>
  );
}
