/** Brings something new into view and tells screen readers about it, without a jump. */
export function moveTo(element: HTMLElement | null, block: ScrollLogicalPosition = "start") {
  if (!element) return;
  element.focus({ preventScroll: true });
  const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ block, behavior: isCalm ? "auto" : "smooth" });
}
