import type { Lang, Translated } from "./i18n.ts";

/**
 * Small wrapper around the browser's speech synthesis.
 * Only one text is read at a time. Each button has its own id,
 * so a button knows if it is the one currently reading.
 */

export type SpeechPart = { text: string; pitch?: number };

const MAX_CHUNK_LENGTH = 180;
// Some browsers load their voices late without telling us, so we look again.
const VOICE_CHECK_DELAYS = [300, 1000, 3000];

let activeId: string | null = null;
const listeners = new Set<() => void>();

function setActiveId(id: string | null) {
  activeId = id;
  listeners.forEach((listener) => listener());
}

export function subscribeToSpeech(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getActiveSpeechId() {
  return activeId;
}

const preferredAccents: Translated<RegExp> = { fr: /^fr[-_]fr/i, en: /^en[-_]gb/i };

/** Prefers a voice installed on the device, with the accent of France or Great Britain. */
function findVoice(lang: Lang): SpeechSynthesisVoice | undefined {
  if (!("speechSynthesis" in window)) return undefined;
  const voices = window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().startsWith(lang));
  const hasAccent = (voice: SpeechSynthesisVoice) => preferredAccents[lang].test(voice.lang);

  return (
    voices.find((voice) => hasAccent(voice) && voice.localService) ??
    voices.find((voice) => voice.localService) ??
    voices.find(hasAccent) ??
    voices[0]
  );
}

export function canSpeak(lang: Lang): boolean {
  return findVoice(lang) !== undefined;
}

export function subscribeToVoices(listener: () => void) {
  if (!("speechSynthesis" in window)) return () => {};
  const timers = VOICE_CHECK_DELAYS.map((delay) => window.setTimeout(listener, delay));
  // Older Safari versions have no addEventListener on speechSynthesis.
  window.speechSynthesis.addEventListener?.("voiceschanged", listener);
  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    window.speechSynthesis.removeEventListener?.("voiceschanged", listener);
  };
}

/** Long texts are cut into sentences: some browsers stop after about 15 seconds. */
export function splitIntoChunks(text: string): string[] {
  const sentences = text.match(/[^.!?…]+[.!?…»\s]*/g) ?? [];
  const chunks: string[] = [];

  for (const sentence of sentences) {
    const last = chunks[chunks.length - 1];
    if (last !== undefined && last.length + sentence.length <= MAX_CHUNK_LENGTH) {
      chunks[chunks.length - 1] = last + sentence;
    } else {
      chunks.push(sentence);
    }
  }
  return chunks.map((chunk) => chunk.trim()).filter(Boolean);
}

export function startSpeech(id: string, lang: Lang, parts: SpeechPart[]) {
  const voice = findVoice(lang);
  if (!voice) return;

  window.speechSynthesis.cancel();
  setActiveId(id);

  const utterances = parts.flatMap((part) =>
    splitIntoChunks(part.text).map((chunk) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 0.9;
      utterance.pitch = part.pitch ?? 1;
      return utterance;
    }),
  );

  const last = utterances[utterances.length - 1];
  if (!last) {
    setActiveId(null);
    return;
  }
  // If another reading replaced this one, activeId has already changed.
  last.onend = () => {
    if (activeId === id) setActiveId(null);
  };
  utterances.forEach((utterance) => {
    utterance.onerror = (event) => {
      const wasReplaced = event.error === "canceled" || event.error === "interrupted";
      if (!wasReplaced && activeId === id) stopSpeech();
    };
    window.speechSynthesis.speak(utterance);
  });
}

export function stopSpeech() {
  if (activeId === null) return;
  setActiveId(null);
  window.speechSynthesis.cancel();
}

const BLOCK_SELECTOR = "h1, h2, h3, h4, p, li, dt, dd, legend, label, figcaption, button, a";
const SKIPPED_SELECTOR = "[data-speech-skip], [aria-hidden='true'], script, style, svg";

/** Collects the visible text of an element, one part per block (title, paragraph, list item). */
export function readVisibleText(root: HTMLElement): SpeechPart[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const parts: SpeechPart[] = [];
  let currentBlock: Element | null = null;

  while (walker.nextNode()) {
    const parent = walker.currentNode.parentElement;
    const text = walker.currentNode.textContent ?? "";
    const isHidden = !parent || parent.getClientRects().length === 0;
    if (isHidden || !text.trim() || parent.closest(SKIPPED_SELECTOR)) continue;

    const block = parent.closest(BLOCK_SELECTOR) ?? parent;
    if (block === currentBlock) {
      parts[parts.length - 1].text += text;
    } else {
      parts.push({ text });
      currentBlock = block;
    }
  }
  return parts;
}
