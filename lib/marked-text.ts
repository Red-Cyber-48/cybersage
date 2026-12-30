export type TextPart = { text: string; clue?: number };

const CLUE_PATTERN = /\[\[(\d+):(.+?)\]\]/g;

/** Splits "Payez [[1:tout de suite]]" into plain parts and numbered clues. */
export function parseMarkedText(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let position = 0;

  for (const match of text.matchAll(CLUE_PATTERN)) {
    if (match.index > position) {
      parts.push({ text: text.slice(position, match.index) });
    }
    parts.push({ text: match[2], clue: Number(match[1]) });
    position = match.index + match[0].length;
  }

  if (position < text.length) {
    parts.push({ text: text.slice(position) });
  }
  return parts;
}

/** The same text without the clue markers. */
export function toPlainText(text: string): string {
  return text.replace(CLUE_PATTERN, "$2");
}
