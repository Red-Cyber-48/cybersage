"use client";

import { useState } from "react";
import Link from "next/link";
import { refreshAccount } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: {
    lead: "Votre demande est bien arrivée. Il reste une étape : la vérification.",
    why: "Nous vérifions chaque établissement à la main. Ainsi, personne ne peut prendre son nom pour tromper des élèves.",
    next: "Dès que c’est fait, votre espace s’ouvre ici, sur cette page. Vous pourrez alors inscrire vos élèves.",
    check: "Voir si c’est fait",
    checking: "Un instant…",
    notYet: "Pas encore. Revenez un peu plus tard.",
    lessons: "Découvrir les leçons en attendant",
    settings: "Mon profil et mon compte",
  },
  en: {
    lead: "Your request has arrived. One step is left: the check.",
    why: "We check every organisation by hand. That way, nobody can use its name to deceive students.",
    next: "As soon as it is done, your space opens here, on this page. You will then be able to register your students.",
    check: "See if it is done",
    checking: "One moment…",
    notYet: "Not yet. Come back a little later.",
    lessons: "Look at the lessons in the meantime",
    settings: "My profile and my account",
  },
};

/** What an organisation sees until someone has checked it (see docs/HANDOFF.md). */
export function OrganisationPending({ lang, name }: { lang: Lang; name: string }) {
  const text = texts[lang];
  const [state, setState] = useState<"idle" | "checking" | "not-yet">("idle");

  // Once the account is verified, FollowUpGate replaces this screen by the space.
  async function check() {
    setState("checking");
    await refreshAccount();
    setState("not-yet");
  }

  return (
    <>
      <h1>{name}</h1>
      <p className="lead prose">{text.lead}</p>
      <div className="prose">
        <p>{text.why}</p>
        <p>{text.next}</p>
      </div>
      <button
        type="button"
        className="button button-large"
        disabled={state === "checking"}
        onClick={() => void check()}
      >
        {text.check}
      </button>
      <p role="status">
        {state === "checking" && text.checking}
        {state === "not-yet" && text.notYet}
      </p>
      <ul className="link-list">
        <li>
          <Link href={toPath(lang, "/cours")}>{text.lessons}</Link>
        </li>
        <li>
          <Link href={toPath(lang, "/suivi/reglages")}>{text.settings}</Link>
        </li>
      </ul>
    </>
  );
}
