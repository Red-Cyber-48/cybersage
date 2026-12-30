"use client";

import { useState } from "react";
import { updateProfile, type Profile } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { cleanPhone, formatPhone } from "@/lib/phone";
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

    </>
  );
}
