import { doubtOptions, NONE_OPTION_ID, type ContextId } from "../content/doubt.ts";

/** The tool never says that a message is safe: at best, that no sign was reported. */
export type DoubtLevel = "stop" | "caution" | "no-sign";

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

/**
 * One serious request is enough to say stop.
 * A link, a hurry or an unexpected message asks for caution.
 */
export function getDoubtLevel(requests: string[], context: ContextId): DoubtLevel {
  const hasSeriousSign = doubtOptions.some(
    (option) => option.isSerious && requests.includes(option.id),
  );
  if (hasSeriousSign) return "stop";

  const hasSmallSign = doubtOptions.some((option) => requests.includes(option.id));
  return hasSmallSign || context !== "expected" ? "caution" : "no-sign";
}
