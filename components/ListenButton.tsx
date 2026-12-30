"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  canSpeakFrench,
  getActiveSpeechId,
  readVisibleText,
  startSpeech,
  stopSpeech,
  subscribeToSpeech,
  subscribeToVoices,
  type SpeechPart,
} from "@/lib/speech";
import { Icon } from "./icons";

type ListenButtonProps = {
  id: string;
  label: string;
  className?: string;
  getParts: () => SpeechPart[];
};

/** Reads a text aloud. Renders nothing if the browser has no French voice. */
export function ListenButton({ id, label, className = "", getParts }: ListenButtonProps) {
  const isSupported = useSyncExternalStore(subscribeToVoices, canSpeakFrench, () => false);
  const activeId = useSyncExternalStore(subscribeToSpeech, getActiveSpeechId, () => null);
  const isReading = activeId === id;

  if (!isSupported) return null;

  return (
    <button
      type="button"
      className={`button button-secondary ${className}`}
      onClick={() => (isReading ? stopSpeech() : startSpeech(id, getParts()))}
      data-speech-skip
    >
      <Icon name={isReading ? "stop" : "speaker"} />
      {isReading ? "Arrêter la lecture" : label}
    </button>
  );
}

/** Reads the main content of the current page, and stops when the page changes. */
export function ListenToPageButton({ className }: { className?: string }) {
  const pathname = usePathname();

  useEffect(() => stopSpeech, [pathname]);

  return (
    <ListenButton
      id="page"
      label="Écouter cette page"
      className={className}
      getParts={() => {
        const main = document.querySelector("main");
        return main ? readVisibleText(main) : [];
      }}
    />
  );
}
