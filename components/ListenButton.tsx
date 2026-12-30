"use client";

import { useEffect, useSyncExternalStore } from "react";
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
  label: string;
  className?: string;
  getParts: () => SpeechPart[];
};

/** Reads a text aloud. Renders nothing if the browser has no voice for this language. */
export function ListenButton({ lang, id, label, className = "", getParts }: ListenButtonProps) {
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
      onClick={() => (isReading ? stopSpeech() : startSpeech(id, lang, getParts()))}
      data-speech-skip
    >
      <Icon name={isReading ? "stop" : "speaker"} />
      {isReading ? (lang === "fr" ? "Arrêter la lecture" : "Stop reading") : label}
    </button>
  );
}

/** Reads the main content of the current page, and stops when the page changes. */
export function ListenToPageButton({ lang, className }: { lang: Lang; className?: string }) {
  const pathname = usePathname();

  useEffect(() => stopSpeech, [pathname]);

  return (
    <ListenButton
      lang={lang}
      id="page"
      label={lang === "fr" ? "Écouter cette page" : "Listen to this page"}
      className={className}
      getParts={() => {
        const main = document.querySelector("main");
        return main ? readVisibleText(main) : [];
      }}
    />
  );
}
