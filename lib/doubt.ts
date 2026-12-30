import { doubtOptions, NONE_OPTION_ID } from "../content/doubt.ts";

export type DoubtResult = "stop" | "caution" | "no-sign";

/** Checks or unchecks an option. "None of these" and the other options exclude each other. */
export function toggleOption(selected: string[], id: string): string[] {
  if (selected.includes(id)) {
    return selected.filter((item) => item !== id);
  }
  if (id === NONE_OPTION_ID) {
    return [NONE_OPTION_ID];
  }
  return [...selected.filter((item) => item !== NONE_OPTION_ID), id];
}

/** Returns null when nothing is checked yet. */
export function getDoubtResult(selected: string[]): DoubtResult | null {
  if (selected.length === 0) return null;
  if (selected.includes(NONE_OPTION_ID)) return "no-sign";

  const hasSeriousSign = doubtOptions.some(
    (option) => option.isSerious && selected.includes(option.id),
  );
  return hasSeriousSign ? "stop" : "caution";
}
