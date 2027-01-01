"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { accountStore, signIn, signUp, type Role } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { AccountsDisabled } from "./AccountNotice";
import { Icon, type IconName } from "./icons";

const texts = {
  fr: {
    title: "Créer un compte",
    question: "C’est pour quoi ?",
    roles: {
      learner: { title: "Apprendre moi-même", detail: "Retrouver mes progrès partout, et les partager si je veux." },
      family: { title: "Aider un proche", detail: "Suivre ses progrès et répondre à ses doutes." },
      organisation: { title: "Pour un établissement", detail: "Résidence, club, association, mairie : plusieurs élèves et plusieurs groupes." },
    },
    names: {
      learner: "Votre prénom",
      family: "Votre prénom, ou le nom que votre proche connaît",
      organisation: "Le nom de l’établissement",
    },
    email: "Votre e-mail",
    password: "Choisissez un mot de passe",
    passwordHint: "Au moins dix caractères. Trois mots sans rapport entre eux, c’est facile à retenir et difficile à deviner.",
    check: "Nous vérifions chaque établissement avant d’ouvrir son espace. Écrivez son nom officiel : il ne pourra plus changer ensuite.",
    data: "Nous gardons seulement ce qui est écrit ici et vos progrès.",
    dataLink: "Voir le détail",
    submit: "Créer mon compte",
    back: "Changer de choix",
    signIn: "J’ai déjà un compte",
    sentTitle: "Regardez vos e-mails",
    sent: (email: string) => `Nous avons envoyé un message à ${email}. Touchez le lien qu’il contient pour terminer. C’est bien vous qui l’avez demandé, vous pouvez donc l’ouvrir.`,
    confirmed: "J’ai confirmé, continuer",
    otherDevice: "Vous pouvez ouvrir l’e-mail sur un autre appareil, puis revenir ici.",
    notConfirmed: "Votre adresse n’est pas encore confirmée. Ouvrez l’e-mail, touchez « Confirmer mon compte », puis revenez ici.",
    wrongPassword: "Un compte existe déjà avec cet e-mail, avec un autre mot de passe. Touchez « J’ai déjà un compte ».",
    noAnswer: "Pas de réponse. Vérifiez votre connexion, puis réessayez.",
    spam: "Rien reçu après cinq minutes ? Regardez dans les courriers indésirables.",
    maybeExists: "Toujours rien ? Vous avez peut-être déjà un compte avec cet e-mail.",
    failed: "Le compte n’a pas été créé. Vérifiez votre connexion, puis réessayez.",
    weak: "Ce mot de passe est trop facile à deviner. Choisissez-en un plus long.",
    exists: "Un compte existe déjà avec cet e-mail.",
  },
  en: {
    title: "Create an account",
    question: "What is it for?",
    roles: {
      learner: { title: "To learn myself", detail: "Find my progress everywhere, and share it if I want." },
      family: { title: "To help someone close", detail: "Follow their progress and answer their doubts." },
      organisation: { title: "For an organisation", detail: "Care home, club, charity, town hall: several students and several groups." },
    },
    names: {
      learner: "Your first name",
      family: "Your first name, or the name your relative knows",
      organisation: "The name of the organisation",
    },
    email: "Your e-mail address",
    password: "Choose a password",
    passwordHint: "At least ten characters. Three unrelated words are easy to remember and hard to guess.",
    check: "We check every organisation before opening its space. Write its official name: it cannot change afterwards.",
    data: "We only keep what is written here and your progress.",
    dataLink: "See the details",
    submit: "Create my account",
    back: "Change my choice",
    signIn: "I already have an account",
    sentTitle: "Check your e-mail",
    sent: (email: string) => `We have sent a message to ${email}. Tap the link inside to finish. You asked for it yourself, so you can open it.`,
    confirmed: "I have confirmed, continue",
    otherDevice: "You can open the e-mail on another device, then come back here.",
    notConfirmed: "Your address is not confirmed yet. Open the e-mail, tap “Confirm my account”, then come back here.",
    wrongPassword: "An account already exists with this e-mail address, with another password. Tap “I already have an account”.",
    noAnswer: "No answer. Check your connection, then try again.",
    spam: "Nothing after five minutes? Look in your spam folder.",
    maybeExists: "Still nothing? You may already have an account with this e-mail address.",
    failed: "The account was not created. Check your connection, then try again.",
    weak: "This password is too easy to guess. Choose a longer one.",
    exists: "An account already exists with this e-mail address.",
  },
};

const roleIcons: Record<Role, IconName> = {
  learner: "book",
  family: "heart",
  organisation: "people",
};

export function SignUpForm({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const router = useRouter();
  const account = accountStore.use();
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isWorking, setIsWorking] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (role || isSent) headingRef.current?.focus();
  }, [role, isSent]);

  const openSpace = () =>
    router.push(toPath(lang, role === "learner" ? "/mon-parcours" : "/suivi"));

  /**
   * The e-mail is often opened on a phone while this page waits on a computer.
   * The password is still here, so nobody has to type it again.
   */
  async function continueAfterEmail() {
    setError("");
    setIsWorking(true);
    try {
      await signIn(email.trim(), password);
      openSpace();
    } catch (problem) {
      const code = (problem as { code?: string }).code;
      if (code === "email_not_confirmed") setError(text.notConfirmed);
      else if (code === "invalid_credentials") setError(text.wrongPassword);
      else setError(text.noAnswer);
    }
    setIsWorking(false);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!role) return;
    setError("");
    setIsWorking(true);
    try {
      const values = { role, name: name.trim(), email: email.trim(), password };
      const mustConfirm = await signUp(values, lang);
      if (mustConfirm) setIsSent(true);
      else openSpace();
    } catch (problem) {
      const code = (problem as { code?: string }).code;
      if (code === "weak_password") setError(text.weak);
      else if (code === "user_already_exists") setError(text.exists);
      else setError(text.failed);
    }
    setIsWorking(false);
  }

  if (account.status === "disabled") return <AccountsDisabled lang={lang} />;

  if (isSent) {
    return (
      <>
        <h1 ref={headingRef} tabIndex={-1}>
          {text.sentTitle}
        </h1>
        <p className="lead prose">{text.sent(email)}</p>
        <p className="prose">{text.otherDevice}</p>
        <p role="alert" className={error ? "form-message" : undefined}>
          {error}
        </p>
        <div className="button-row">
          <button
            type="button"
            className="button button-large"
            disabled={isWorking}
            onClick={continueAfterEmail}
          >
            {text.confirmed}
          </button>
        </div>
        <p className="prose">{text.spam}</p>
        <p className="prose">
          {text.maybeExists} <Link href={toPath(lang, "/connexion")}>{text.signIn}</Link>
        </p>
      </>
    );
  }

  if (!role) {
    return (
      <>
        <h1>{text.title}</h1>
        <h2 style={{ marginTop: 0 }}>{text.question}</h2>
        {(Object.keys(text.roles) as Role[]).map((id) => (
          <button key={id} type="button" className="choice" onClick={() => setRole(id)}>
            <Icon name={roleIcons[id]} />
            <span>
              <strong>{text.roles[id].title}</strong>
              <br />
              {text.roles[id].detail}
            </span>
          </button>
        ))}
        <p>
          <Link href={toPath(lang, "/connexion")}>{text.signIn}</Link>
        </p>
      </>
    );
  }

  return (
    <form onSubmit={submit}>
      <h1 ref={headingRef} tabIndex={-1}>
        {text.roles[role].title}
      </h1>
      <div className="field">
        <label htmlFor="name">{text.names[role]}</label>
        {role === "organisation" && <span id="name-hint">{text.check}</span>}
        <input
          id="name"
          aria-describedby={role === "organisation" ? "name-hint" : undefined}
          required
          maxLength={role === "learner" ? 60 : 80}
          autoComplete={role === "organisation" ? "organization" : "given-name"}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="email">{text.email}</label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="password">{text.password}</label>
        <span id="password-hint">{text.passwordHint}</span>
        <input
          id="password"
          aria-describedby="password-hint"
          type="password"
          required
          minLength={10}
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <p className="prose">
        {text.data} <Link href={toPath(lang, "/confidentialite")}>{text.dataLink}</Link>
      </p>
      <p role="alert" className={error ? "form-message" : undefined}>
        {error}
      </p>
      <div className="button-row">
        <button type="submit" className="button button-large" disabled={isWorking}>
          {text.submit}
        </button>
        <button type="button" className="button button-secondary" onClick={() => setRole(null)}>
          {text.back}
        </button>
      </div>
    </form>
  );
}
