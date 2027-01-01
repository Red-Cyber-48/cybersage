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
  label: React.ReactNode;
  stopLabel?: string;
  className?: string;
  getParts: () => SpeechPart[];
};

/** Reads a text aloud. Renders nothing if the browser has no voice for this language. */
export function ListenButton({
  lang,
  id,
  label,
  stopLabel = lang === "fr" ? "Arrêter la lecture" : "Stop reading",
  className = "",
  getParts,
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
      onClick={() => (isReading ? stopSpeech() : startSpeech(id, lang, getParts()))}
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
  /** In the menu line, one word fits. The rest stays for people who hear the page. */
  isShort?: boolean;
};

/** Reads the main content of the current page, and stops when the page changes. */
export function ListenToPageButton({ lang, className, isShort = false }: ListenToPageProps) {
  const pathname = usePathname();
  const [listen, page] = lang === "fr" ? ["Écouter", " cette page"] : ["Listen", " to this page"];

  useEffect(() => stopSpeech, [pathname]);

  return (
    <ListenButton
      lang={lang}
      id="page"
      label={
        <span>
          {listen}
          <span className={isShort ? "visually-hidden" : undefined}>{page}</span>
        </span>
      }
      stopLabel={isShort ? (lang === "fr" ? "Arrêter" : "Stop") : undefined}
      className={className}
      getParts={() => {
        const main = document.querySelector("main");
        return main ? readVisibleText(main) : [];
      }}
    />
  );
}
