"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";
import { Icon } from "./icons";

const texts = {
  fr: { copied: "Le texte est copié. Vous pouvez le coller dans un message.", failed: "Le partage n'a pas marché." },
  en: { copied: "The text is copied. You can paste it into a message.", failed: "Sharing did not work." },
};

type ShareButtonProps = {
  lang: Lang;
  label: string;
  text: string;
  path?: string;
  /** For a personal message, which is not about the site. */
  withoutLink?: boolean;
};

/** Opens the sharing menu of the phone. On a computer without one, copies the text. */
export function ShareButton({ lang, label, text, path, withoutLink = false }: ShareButtonProps) {
  const [message, setMessage] = useState("");

  async function share() {
    const url = withoutLink ? undefined : `${location.origin}${path ?? `/${lang}`}`;
    try {
      if (navigator.share) {
        await navigator.share(url ? { title: SITE_NAME, text, url } : { text });
      } else {
        await navigator.clipboard.writeText(url ? `${text} ${url}` : text);
        setMessage(texts[lang].copied);
      }
    } catch (error) {
      // Closing the sharing menu is not a problem.
      if ((error as Error).name !== "AbortError") setMessage(texts[lang].failed);
    }
  }

  return (
    <>
      <button type="button" className="button button-secondary" onClick={share}>
        <Icon name="share" />
        {label}
      </button>
      <span role="status">{message}</span>
    </>
  );
}
