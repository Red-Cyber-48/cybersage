"use client";

import Link from "next/link";
import { accountStore, deleteAccount, signOut } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { AccountsDisabled } from "./AccountNotice";
import { ConfirmButton } from "./ConfirmButton";
import { NotificationToggle } from "./NotificationToggle";

const texts = {
  fr: {
    title: "Mon compte",
    signedIn: (name: string) => `Vous utilisez le compte de ${name}.`,
    signedOut: "Un compte garde vos progrès, même si vous changez d’appareil. Un proche peut aussi vous aider.",
    number: "J’ai un numéro d’élève",
    signUp: "Créer un compte",
    signIn: "J’ai déjà un compte",
    profile: "Modifier mon nom et mon téléphone",
    alerts: "Les alertes",
    studentAlerts: "Recevoir un petit rappel quand une leçon est à revoir, et la réponse de vos proches.",
    supervisorAlerts: "Recevoir une alerte quand quelqu’un a un doute, bloque sur une leçon ou ne vient plus.",
    leave: "Quitter",
    signOut: "Me déconnecter",
    studentSignOut: "Vos progrès seront retirés de cet appareil, mais gardés dans votre compte. Vous déconnecter ?",
    supervisorSignOut: "Vous devrez écrire votre mot de passe pour revenir. Vous déconnecter ?",
    delete: "Supprimer mon compte",
    studentDelete: "Vos notes, vos questions et votre compte seront effacés pour toujours. Tout supprimer ?",
    supervisorDelete: "Votre compte et vos groupes seront effacés. Les élèves que personne d’autre ne suit et qui n’utilisent pas le site seront effacés aussi. Tout supprimer ?",
  },
  en: {
    title: "My account",
    signedIn: (name: string) => `You are signed in: ${name}.`,
    signedOut: "An account keeps your progress, even if you change device. Someone close can help you too.",
    number: "I have a student number",
    signUp: "Create an account",
    signIn: "I already have an account",
    profile: "Change my name and phone number",
    alerts: "Alerts",
    studentAlerts: "Get a gentle reminder when a lesson is due for review, and the answers of your relatives.",
    supervisorAlerts: "Be notified when someone has a doubt, is stuck on a lesson or stops coming.",
    leave: "Leave",
    signOut: "Sign out",
    studentSignOut: "Your progress will be removed from this device, but kept in your account. Sign out?",
    supervisorSignOut: "You will need your password to come back. Sign out?",
    delete: "Delete my account",
    studentDelete: "Your grades, your questions and your account will be erased for ever. Delete everything?",
    supervisorDelete: "Your account and your groups will be erased. Students that nobody else follows and who do not use the site will be erased too. Delete everything?",
  },
};

/** Sign in or out, alerts, and the end of the account: the same page for everyone. */
export function AccountSettings({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const account = accountStore.use();

  if (account.status === "disabled") return <AccountsDisabled lang={lang} />;

  if (account.status !== "student" && account.status !== "supervisor") {
    return (
      <>
        <h1>{text.title}</h1>
        {account.status === "signed-out" && (
          <>
            <p className="lead prose">{text.signedOut}</p>
            <div className="button-row">
              <Link href={toPath(lang, "/inscription")} className="button button-large">
                {text.signUp}
              </Link>
              <Link href={toPath(lang, "/connexion")} className="button button-secondary">
                {text.number}
              </Link>
              <Link href={toPath(lang, "/connexion")} className="button button-secondary">
                {text.signIn}
              </Link>
            </div>
          </>
        )}
      </>
    );
  }

  const isStudent = account.status === "student";
  // An organisation keeps the record of the students it registered (see /confidentialite).
  const canDelete = !isStudent || account.followers.every((follower) => !follower.isRequired);

  return (
    <>
      <h1>{text.title}</h1>
      <p className="lead prose">
        {text.signedIn(isStudent ? account.name : account.profile.display_name)}
      </p>
      {!isStudent && (
        <Link href={toPath(lang, "/suivi/reglages")} className="button button-secondary">
          {text.profile}
        </Link>
      )}
      <NotificationToggle
        lang={lang}
        title={text.alerts}
        reason={isStudent ? text.studentAlerts : text.supervisorAlerts}
      />
      <h2>{text.leave}</h2>
      <div className="button-row">
        <ConfirmButton
          lang={lang}
          label={text.signOut}
          question={isStudent ? text.studentSignOut : text.supervisorSignOut}
          onConfirm={signOut}
        />
        {canDelete && (
          <ConfirmButton
            lang={lang}
            label={text.delete}
            question={isStudent ? text.studentDelete : text.supervisorDelete}
            onConfirm={deleteAccount}
          />
        )}
      </div>
    </>
  );
}
