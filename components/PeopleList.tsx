"use client";

import { useState } from "react";
import {
  accountStore,
  createAccessCode,
  formatCode,
  removeFollower,
  type Follower,
} from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { AccountsDisabled, SignInLinks } from "./AccountNotice";
import { CallRelative } from "./CallRelative";
import { ConfirmButton } from "./ConfirmButton";
import styles from "./PeopleList.module.css";
import { ShareButton } from "./ShareButton";

const texts = {
  fr: {
    title: "Mes proches",
    signedOut: "Avec un compte, un proche peut voir vos progrès et répondre quand vous avez un doute. C’est vous qui choisissez qui.",
    supervisor: "Cette page est pour les élèves. Vos élèves sont dans votre espace de suivi.",
    lead: "Ces personnes voient vos progrès et reçoivent vos questions.",
    nobody: "Personne ne suit vos progrès pour le moment.",
    roles: { family: "Proche", organisation: "Établissement", learner: "" },
    required: "C’est cet établissement qui gère votre inscription : lui seul peut arrêter le suivi.",
    remove: "Ne plus partager",
    removeQuestion: (name: string) => `${name} ne verra plus vos progrès ni vos questions. C’est bien ce que vous voulez ?`,
    inviteTitle: "Inviter quelqu’un",
    inviteText: "Créez un code et donnez-le à la personne. Elle pourra voir vos progrès, mais rien changer.",
    create: "Créer un code",
    another: "Créer un autre code",
    codeLabel: "Votre code d’invitation",
    codeHint: "Il marche une seule fois, pendant sept jours. Donnez-le seulement à quelqu’un que vous connaissez.",
    share: "Envoyer le code",
    shareText: (code: string) => `Je t’invite à suivre mes progrès sur Cyber-Sage. Crée un compte « Aider un proche », puis écris ce code : ${code}`,
    failed: "Le code n’a pas été créé. Vérifiez votre connexion, puis réessayez.",
  },
  en: {
    title: "My people",
    signedOut: "With an account, someone close can see your progress and answer when you have a doubt. You choose who.",
    supervisor: "This page is for students. Your students are in your follow-up space.",
    lead: "These people see your progress and receive your questions.",
    nobody: "Nobody follows your progress for now.",
    roles: { family: "Relative", organisation: "Organisation", learner: "" },
    required: "This organisation registered you. Only they can end the follow-up.",
    remove: "Stop sharing",
    removeQuestion: (name: string) => `${name} will no longer see your progress or your questions. Is that what you want?`,
    inviteTitle: "Invite someone",
    inviteText: "Create a code and give it to the person. They will be able to see your progress, but not change anything.",
    create: "Create a code",
    another: "Create another code",
    codeLabel: "Your invitation code",
    codeHint: "It works once, for seven days. Only give it to someone you know.",
    share: "Send the code",
    shareText: (code: string) => `I invite you to follow my progress on Cyber-Sage. Create a “To help someone close” account, then enter this code: ${code}`,
    failed: "The code was not created. Check your connection, then try again.",
  },
};

/** Who follows the student, how to call them, and how to invite someone else. */
export function PeopleList({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const account = accountStore.use();

  if (account.status === "disabled") return <AccountsDisabled lang={lang} />;

  return (
    <>
      <h1>{text.title}</h1>
      {account.status === "signed-out" && (
        <>
          <p className="lead prose">{text.signedOut}</p>
          <SignInLinks lang={lang} />
        </>
      )}
      {account.status === "supervisor" && <p className="lead prose">{text.supervisor}</p>}
      {account.status === "student" && (
        <>
          <p className="lead prose">{account.followers.length > 0 ? text.lead : text.nobody}</p>
          <ul className={styles.people}>
            {account.followers.map((follower) => (
              <Person key={follower.id} lang={lang} follower={follower} studentId={account.studentId} />
            ))}
          </ul>
          <Invitation lang={lang} studentId={account.studentId} />
        </>
      )}
    </>
  );
}

type PersonProps = { lang: Lang; follower: Follower; studentId: string };

function Person({ lang, follower, studentId }: PersonProps) {
  const text = texts[lang];
  return (
    <li>
      <h2>{follower.display_name}</h2>
      <p>{text.roles[follower.role]}</p>
      {follower.phone && (
        <CallRelative lang={lang} name={follower.display_name} phone={follower.phone} />
      )}
      {follower.isRequired ? (
        <p>{text.required}</p>
      ) : (
        <ConfirmButton
          lang={lang}
          label={text.remove}
          question={text.removeQuestion(follower.display_name)}
          onConfirm={() => removeFollower(studentId, follower.id)}
        />
      )}
    </li>
  );
}

function Invitation({ lang, studentId }: { lang: Lang; studentId: string }) {
  const text = texts[lang];
  const [code, setCode] = useState<string | null>(null);
  const [hasFailed, setHasFailed] = useState(false);

  async function create() {
    setHasFailed(false);
    try {
      setCode(formatCode(await createAccessCode(studentId, "supervision")));
    } catch {
      setHasFailed(true);
    }
  }

  return (
    <section className="prose">
      <h2>{text.inviteTitle}</h2>
      <p>{text.inviteText}</p>
      <div role="status">
        {code && (
          <>
            <p className="field-label">{text.codeLabel}</p>
            <p className={styles.code}>{code}</p>
            <p>{text.codeHint}</p>
          </>
        )}
        {hasFailed && <p className="form-message">{text.failed}</p>}
      </div>
      <div className="button-row">
        {code && <ShareButton lang={lang} label={text.share} text={text.shareText(code)} />}
        <button
          type="button"
          className={`button ${code ? "button-secondary" : ""}`}
          onClick={create}
        >
          {code ? text.another : text.create}
        </button>
      </div>
    </section>
  );
}
