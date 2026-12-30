"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { accountStore, isWaitingForCheck, type Profile } from "@/lib/account";
import { loadFollowUp, useFollowUp, type FollowUp } from "@/lib/follow-up";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { AccountsDisabled, SignInLinks } from "../AccountNotice";
import { Icon } from "../icons";
import { OrganisationPending } from "./OrganisationPending";

const texts = {
  fr: {
    title: "Mon espace de suivi",
    signedOut: "Connectez-vous pour voir les progrès des personnes que vous accompagnez.",
    how: "Comment ça marche ?",
    student: "Cet espace est pour les proches et les établissements. Vos progrès à vous sont dans « Mon parcours ».",
    myProgress: "Ouvrir mon parcours",
    loading: "Chargement…",
    failed: "Pas de réponse. Vérifiez votre connexion, puis réessayez.",
    retry: "Réessayer",
    back: "Mon espace de suivi",
  },
  en: {
    title: "My follow-up space",
    signedOut: "Sign in to see the progress of the people you help.",
    how: "How does it work?",
    student: "This space is for relatives and organisations. Your own progress is in “My progress”.",
    myProgress: "Open my progress",
    loading: "Loading…",
    failed: "No answer. Check your connection, then try again.",
    retry: "Try again",
    back: "My follow-up space",
  },
};

type FollowUpGateProps = {
  lang: Lang;
  /** The first page of the space has no "back" link. */
  isHome?: boolean;
  /** Also open to an organisation that has not been checked yet. */
  isOpenToAll?: boolean;
  children: (space: { profile: Profile; data: FollowUp }) => ReactNode;
};

/** Opens the space to supervisors only, once their data has arrived. */
export function FollowUpGate({ lang, isHome = false, isOpenToAll = false, children }: FollowUpGateProps) {
  const text = texts[lang];
  const account = accountStore.use();
  const { status, data } = useFollowUp();
  const isSupervisor = account.status === "supervisor";

  useEffect(() => {
    if (!isSupervisor) return;
    const reload = () => {
      if (!document.hidden) void loadFollowUp();
    };
    reload();
    document.addEventListener("visibilitychange", reload);
    return () => document.removeEventListener("visibilitychange", reload);
  }, [isSupervisor]);

  if (account.status === "disabled") return <AccountsDisabled lang={lang} />;

  if (account.status === "signed-out" || account.status === "student") {
    const isStudent = account.status === "student";
    return (
      <>
        <h1>{text.title}</h1>
        <p className="lead prose">{isStudent ? text.student : text.signedOut}</p>
        {isStudent ? (
          <Link href={toPath(lang, "/mon-parcours")} className="button">
            {text.myProgress}
          </Link>
        ) : (
          <>
            <SignInLinks lang={lang} />
            <p>
              <Link href={toPath(lang, "/accompagner")}>{text.how}</Link>
            </p>
          </>
        )}
      </>
    );
  }

  if (account.status === "supervisor" && isWaitingForCheck(account.profile) && !isOpenToAll) {
    return <OrganisationPending lang={lang} name={account.profile.display_name} />;
  }

  if (account.status !== "supervisor" || status !== "ready") {
    return (
      <>
        <h1>{text.title}</h1>
        <p role="status">{status === "failed" ? text.failed : text.loading}</p>
        {status === "failed" && (
          <button type="button" className="button" onClick={() => void loadFollowUp()}>
            {text.retry}
          </button>
        )}
      </>
    );
  }

  return (
    <>
      {!isHome && (
        <Link href={toPath(lang, "/suivi")} className="back-link no-print">
          <Icon name="arrow" />
          {text.back}
        </Link>
      )}
      {children({ profile: account.profile, data })}
    </>
  );
}
