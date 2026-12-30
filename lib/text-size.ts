const STORAGE_KEY = "text-size";

export const sizes = [
  { id: "normal", label: "Texte normal" },
  { id: "large", label: "Grand texte" },
  { id: "extra-large", label: "Très grand texte" },
] as const;

export type TextSize = (typeof sizes)[number]["id"];

/**
 * Runs before the page is displayed, so the text does not change size
 * in front of the reader. Storage may be blocked: then we keep "normal".
 */
export const textSizeScript = `try{var s=localStorage.getItem("${STORAGE_KEY}");if(s==="large"||s==="extra-large")document.documentElement.dataset.textSize=s}catch(e){}`;

const listeners = new Set<() => void>();

export function subscribeToTextSize(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getTextSize(): TextSize {
  const current = document.documentElement.dataset.textSize;
  return sizes.find((size) => size.id === current)?.id ?? "normal";
}

export function setTextSize(size: TextSize) {
  document.documentElement.dataset.textSize = size;
  try {
    localStorage.setItem(STORAGE_KEY, size);
  } catch {
    // Storage is blocked: the size still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
}
