"use client";

import { useState } from "react";
import { deleteAccount, signOut, updateProfile, type Profile } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { cleanPhone, formatPhone } from "@/lib/phone";
import { ConfirmButton } from "../ConfirmButton";
import { NotificationToggle } from "../NotificationToggle";
import { FollowUpGate } from "./FollowUpGate";

const texts = {
  fr: {
    title: "Mon profil",
    name: "Le nom que voient vos élèves",
    verified: "Ce nom a été vérifié : il ne peut plus changer.",
    phone: "Votre téléphone",
    phoneHint: "Vos élèves auront un bouton pour vous appeler en cas de doute. Laissez vide si vous ne voulez pas.",
    save: "Enregistrer",
    saved: "C’est enregistré.",
    badPhone: "Ce numéro n’est pas complet. Écrivez seulement des chiffres.",
    failed: "Cela n’a pas marché. Réessayez dans un moment.",
    notify: "Recevoir une alerte quand quelqu’un a un doute, bloque sur une leçon ou ne vient plus.",
    account: "Mon compte",
    signOut: "Me déconnecter",
    signOutQuestion: "Vous devrez écrire votre mot de passe pour revenir. Vous déconnecter ?",
    delete: "Supprimer mon compte",
    deleteQuestion: "Votre compte et vos groupes seront effacés. Les élèves que personne d’autre ne suit et qui n’utilisent pas le site seront effacés aussi. Tout supprimer ?",
  },
  en: {
    title: "My profile",
    name: "The name your students see",
    verified: "This name has been checked: it can no longer change.",
    phone: "Your phone number",
    phoneHint: "Your students will have a button to call you when in doubt. Leave it empty if you prefer.",
    save: "Save",
    saved: "Saved.",
    badPhone: "This number is not complete. Write digits only.",
    failed: "It did not work. Try again in a moment.",
    notify: "Be notified when someone has a doubt, is stuck on a lesson or stops coming.",
    account: "My account",
    signOut: "Sign out",
    signOutQuestion: "You will need your password to come back. Sign out?",
    delete: "Delete my account",
    deleteQuestion: "Your account and your groups will be erased. Students that nobody else follows and who do not use the site will be erased too. Delete everything?",
  },
};

export function FollowUpSettings({ lang }: { lang: Lang }) {
  return (
    <FollowUpGate lang={lang} isOpenToAll>
      {({ profile }) => <Settings key={profile.id} lang={lang} profile={profile} />}
    </FollowUpGate>
  );
}

function Settings({ lang, profile }: { lang: Lang; profile: Profile }) {
  const text = texts[lang];
  const [name, setName] = useState(profile.display_name);
  const [phone, setPhone] = useState(formatPhone(profile.phone ?? ""));
  const [message, setMessage] = useState<"saved" | "badPhone" | "failed" | null>(null);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const cleaned = phone.trim() ? cleanPhone(phone) : null;
    if (cleaned === undefined) {
      setMessage("badPhone");
      return;
    }
    try {
      await updateProfile(profile.id, name.trim(), cleaned);
      setMessage("saved");
    } catch {
      setMessage("failed");
    }
  }

  return (
    <>
      <h1>{text.title}</h1>
      <form onSubmit={save}>
        <div className="field">
          <label htmlFor="profile-name">{text.name}</label>
          {profile.verified_at && <span id="profile-name-hint">{text.verified}</span>}
          <input
            id="profile-name"
            required
            readOnly={Boolean(profile.verified_at)}
            aria-describedby={profile.verified_at ? "profile-name-hint" : undefined}
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="profile-phone">{text.phone}</label>
          <span id="profile-phone-hint">{text.phoneHint}</span>
          <input
            id="profile-phone"
            aria-describedby="profile-phone-hint"
            type="tel"
            autoComplete="tel"
            maxLength={24}
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </div>
        <p
          role="status"
          className={message ? `form-message ${message === "saved" ? "is-good" : ""}` : undefined}
        >
          {message && text[message]}
        </p>
        <button type="submit" className="button">
          {text.save}
        </button>
      </form>

      <section>
        <h2>{text.account}</h2>
        <NotificationToggle lang={lang} reason={text.notify} />
        <div className="button-row">
          <ConfirmButton
            lang={lang}
            label={text.signOut}
            question={text.signOutQuestion}
            onConfirm={signOut}
          />
          <ConfirmButton
            lang={lang}
            label={text.delete}
            question={text.deleteQuestion}
            onConfirm={deleteAccount}
          />
        </div>
      </section>
    </>
  );
}
