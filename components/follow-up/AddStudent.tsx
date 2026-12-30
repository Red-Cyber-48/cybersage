"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createAccessCode, previewCode, redeemCode, type Profile } from "@/lib/account";
import { addStudent, loadFollowUp, type Group } from "@/lib/follow-up";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { Icon } from "../icons";
import { FollowUpGate } from "./FollowUpGate";
import { StudentCard } from "./StudentCard";

const texts = {
  fr: {
    title: "Ajouter un élève",
    question: "La personne a-t-elle déjà un compte ?",
    create: "Non, je l’inscris",
    createDetail: "Vous recevez un numéro à lui donner. Pas besoin d’e-mail.",
    follow: "Oui, elle m’a donné un code",
    followDetail: "Un code à dix chiffres, créé dans « Mes proches ».",
    name: "Son prénom, ou un surnom",
    nameHint: "Le nom de famille n’est pas nécessaire.",
    group: "Groupe",
    noGroup: "Aucun groupe",
    submit: "Créer son numéro",
    back: "Revenir en arrière",
    done: (name: string) => `La carte de ${name} est prête`,
    another: "Ajouter quelqu’un d’autre",
    finish: "Voir mes élèves",
    code: "Le code reçu",
    check: "Vérifier le code",
    confirm: (name: string) => `Vous allez suivre ${name}`,
    confirmText: "Vous verrez ses progrès et ses questions. Cette personne peut arrêter le partage quand elle veut.",
    yes: "Suivre cette personne",
    errors: {
      "unknown-code": "Ce code n’existe pas, ou il est trop ancien. Demandez-en un nouveau.",
      "too-many-attempts": "Trop d’essais. Attendez une heure, puis réessayez.",
      "wrong-account": "Ce code ne marche pas avec votre compte.",
      "too-many-students": "Vous ne pouvez plus inscrire d’élève. Un compte famille en accepte dix, un établissement cinq cents.",
      failed: "Cela n’a pas marché. Vérifiez votre connexion, puis réessayez.",
    },
  },
  en: {
    title: "Add a student",
    question: "Does the person already have an account?",
    create: "No, I will register them",
    createDetail: "You get a number to give them. No e-mail address needed.",
    follow: "Yes, they gave me a code",
    followDetail: "A ten-digit code, created in “My people”.",
    name: "Their first name, or a nickname",
    nameHint: "The surname is not needed.",
    group: "Group",
    noGroup: "No group",
    submit: "Create their number",
    back: "Go back",
    done: (name: string) => `The card for ${name} is ready`,
    another: "Add someone else",
    finish: "See my students",
    code: "The code you received",
    check: "Check the code",
    confirm: (name: string) => `You are about to follow ${name}`,
    confirmText: "You will see their progress and their questions. They can stop sharing whenever they like.",
    yes: "Follow this person",
    errors: {
      "unknown-code": "This code does not exist, or it is too old. Ask for a new one.",
      "too-many-attempts": "Too many tries. Wait an hour, then try again.",
      "wrong-account": "This code does not work with your account.",
      "too-many-students": "You cannot register more students. A family account accepts ten, an organisation five hundred.",
      failed: "It did not work. Check your connection, then try again.",
    },
  },
};

type Screen =
  | { id: "choice" | "create" | "follow" }
  | { id: "created"; name: string; code: string }
  | { id: "confirm"; name: string; code: string };
type ErrorId = keyof (typeof texts)["fr"]["errors"];

export function AddStudent({ lang }: { lang: Lang }) {
  return (
    <FollowUpGate lang={lang}>
      {({ profile, data }) => <AddStudentForm lang={lang} profile={profile} groups={data.groups} />}
    </FollowUpGate>
  );
}

type AddStudentFormProps = { lang: Lang; profile: Profile; groups: Group[] };

function AddStudentForm({ lang, profile, groups }: AddStudentFormProps) {
  const text = texts[lang];
  const router = useRouter();
  const [screen, setScreen] = useState<Screen>({ id: "choice" });
  const [name, setName] = useState("");
  const [groupId, setGroupId] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<ErrorId | null>(null);
  const [isWorking, setIsWorking] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (screen.id !== "choice") headingRef.current?.focus();
  }, [screen]);

  function goTo(newScreen: Screen) {
    setError(null);
    setScreen(newScreen);
  }

  async function run(event: React.FormEvent | null, action: () => Promise<ErrorId | null>) {
    event?.preventDefault();
    setError(null);
    setIsWorking(true);
    try {
      setError(await action());
    } catch (problem) {
      const isFull = (problem as { message?: string }).message === "Too many students";
      setError(isFull ? "too-many-students" : "failed");
    }
    setIsWorking(false);
  }

  const register = async () => {
    const id = await addStudent(name.trim(), groupId || null);
    goTo({ id: "created", name: name.trim(), code: await createAccessCode(id, "login") });
    setName("");
    return null;
  };

  const check = async () => {
    const preview = await previewCode(code);
    if (preview.status !== "ok") return preview.status;
    if (preview.kind !== "supervision") return "unknown-code";
    goTo({ id: "confirm", name: preview.studentName, code });
    return null;
  };

  const follow = async () => {
    const { status } = await redeemCode(code);
    if (status !== "ok") return status as ErrorId;
    await loadFollowUp();
    router.push(toPath(lang, "/suivi"));
    return null;
  };

  const errorMessage = (
    <p role="alert" className={error ? "form-message" : undefined}>
      {error && text.errors[error]}
    </p>
  );
  const backButton = (
    <button
      type="button"
      className="button button-secondary"
      onClick={() => goTo({ id: "choice" })}
    >
      {text.back}
    </button>
  );

  if (screen.id === "create") {
    return (
      <form onSubmit={(event) => void run(event, register)}>
        <h1 ref={headingRef} tabIndex={-1}>
          {text.title}
        </h1>
        <div className="field">
          <label htmlFor="student-name">{text.name}</label>
          <span id="student-name-hint">{text.nameHint}</span>
          <input
            id="student-name"
            aria-describedby="student-name-hint"
            required
            maxLength={60}
            autoComplete="off"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        {profile.role === "organisation" && groups.length > 0 && (
          <div className="field">
            <label htmlFor="student-group">{text.group}</label>
            <select
              id="student-group"
              value={groupId}
              onChange={(event) => setGroupId(event.target.value)}
            >
              <option value="">{text.noGroup}</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </div>
        )}
        {errorMessage}
        <div className="button-row">
          <button type="submit" className="button button-large" disabled={isWorking}>
            {text.submit}
          </button>
          {backButton}
        </div>
      </form>
    );
  }

  if (screen.id === "created") {
    return (
      <>
        <h1 ref={headingRef} tabIndex={-1} className="no-print">
          {text.done(screen.name)}
        </h1>
        <StudentCard lang={lang} name={screen.name} code={screen.code} />
        <div className="button-row no-print">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => goTo({ id: "create" })}
          >
            {text.another}
          </button>
          <Link href={toPath(lang, "/suivi")} className="button button-secondary">
            {text.finish}
          </Link>
        </div>
      </>
    );
  }

  if (screen.id === "follow") {
    return (
      <form onSubmit={(event) => void run(event, check)}>
        <h1 ref={headingRef} tabIndex={-1}>
          {text.follow}
        </h1>
        <div className="field">
          <label htmlFor="invitation">{text.code}</label>
          <input
            id="invitation"
            inputMode="numeric"
            autoComplete="off"
            required
            maxLength={20}
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
        </div>
        {errorMessage}
        <div className="button-row">
          <button type="submit" className="button button-large" disabled={isWorking}>
            {text.check}
          </button>
          {backButton}
        </div>
      </form>
    );
  }

  if (screen.id === "confirm") {
    return (
      <>
        <h1 ref={headingRef} tabIndex={-1}>
          {text.confirm(screen.name)}
        </h1>
        <p className="lead prose">{text.confirmText}</p>
        {errorMessage}
        <div className="button-row">
          <button
            type="button"
            className="button button-large"
            disabled={isWorking}
            onClick={() => void run(null, follow)}
          >
            {text.yes}
          </button>
          {backButton}
        </div>
      </>
    );
  }

  return (
    <>
      <h1>{text.title}</h1>
      <h2 style={{ marginTop: 0 }}>{text.question}</h2>
      <button type="button" className="choice" onClick={() => goTo({ id: "create" })}>
        <Icon name="people" />
        <span>
          <strong>{text.create}</strong>
          <br />
          {text.createDetail}
        </span>
      </button>
      <button type="button" className="choice" onClick={() => goTo({ id: "follow" })}>
        <Icon name="share" />
        <span>
          <strong>{text.follow}</strong>
          <br />
          {text.followDetail}
        </span>
      </button>
    </>
  );
}
