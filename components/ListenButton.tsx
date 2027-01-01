"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  canSpeak,
  getActiveSpeechId,
  readVisibleText,
  startSpeech,
  stopSpeech,
  subscribeToSpeech,
  subscribeToVoices,
  type SpeechPart,
} from "@/lib/speech";
import type { Lang } from "@/lib/i18n";
import { Icon } from "./icons";

type ListenButtonProps = {
  lang: Lang;
  id: string;
  label: React.ReactNode;
  stopLabel?: React.ReactNode;
  className?: string;
  getParts: () => SpeechPart[];
  /** Called when the reading starts or stops from this button. */
  onToggle?: () => void;
};

/** Reads a text aloud. Renders nothing if the browser has no voice for this language. */
export function ListenButton({
  lang,
  id,
  label,
  stopLabel = lang === "fr" ? "Arrêter la lecture" : "Stop reading",
  className = "",
  getParts,
  onToggle,
}: ListenButtonProps) {
  const isSupported = useSyncExternalStore(
    subscribeToVoices,
    () => canSpeak(lang),
    () => false,
  );
  const activeId = useSyncExternalStore(subscribeToSpeech, getActiveSpeechId, () => null);
  const isReading = activeId === id;

  if (!isSupported) return null;

  return (
    <button
      type="button"
      className={`button button-secondary ${className}`}
      onClick={() => {
        if (isReading) stopSpeech();
        else startSpeech(id, lang, getParts());
        onToggle?.();
      }}
      data-speech-skip
    >
      <Icon name={isReading ? "stop" : "speaker"} />
      {isReading ? stopLabel : label}
    </button>
  );
}

type ListenToPageProps = {
  lang: Lang;
  className?: string;
  onToggle?: () => void;
};

const PAGE_ID = "page";

/**
 * Reads the main content of the current page, and stops when the page changes.
 * It lives in the menu: one word on a wide screen, only the symbol on a phone (see
 * SiteHeader.module.css). The full sentence stays for people who hear the page.
 */
export function ListenToPageButton({ lang, className, onToggle }: ListenToPageProps) {
  const pathname = usePathname();
  const [listen, page] = lang === "fr" ? ["Écouter", " cette page"] : ["Listen", " to this page"];

  useEffect(() => stopSpeech, [pathname]);

  return (
    <ListenButton
      lang={lang}
      id={PAGE_ID}
      onToggle={onToggle}
      label={
        <span>
          {listen}
          <span className="visually-hidden">{page}</span>
        </span>
      }
      stopLabel={<span>{lang === "fr" ? "Arrêter" : "Stop"}</span>}
      className={className}
      getParts={() => {
        const main = document.querySelector("main");
        return main ? readVisibleText(main) : [];
      }}
    />
  );
}

/** On a phone, the menu closes when the reading starts: this button stays in sight to stop it. */
export function StopReadingButton({ lang, className = "" }: { lang: Lang; className?: string }) {
  const activeId = useSyncExternalStore(subscribeToSpeech, getActiveSpeechId, () => null);
  const isReading = activeId === PAGE_ID;
  const buttonRef = useRef<HTMLButtonElement>(null);

  // The symbol that had the focus is now hidden with the menu.
  useEffect(() => {
    if (isReading) buttonRef.current?.focus();
  }, [isReading]);

  if (!isReading) return null;

  return (
    <button ref={buttonRef} type="button" className={`button ${className}`} onClick={stopSpeech}>
      <Icon name="stop" />
      {lang === "fr" ? "Arrêter" : "Stop"}
    </button>
  );
}
