import { useEffect } from "react";
import { addStudySeconds } from "./progress-store.ts";

const TICK_SECONDS = 15;
/** After this time without touching anything, the person has probably left. */
const PAUSE_AFTER = 3 * 60 * 1000;

/** Counts the time spent on an exercise, only while the page is on screen and in use. */
export function useStudyTime(isActive: boolean) {
  useEffect(() => {
    if (!isActive) return;
    let lastAction = Date.now();
    const onAction = () => {
      lastAction = Date.now();
    };
    const events = ["pointerdown", "keydown", "scroll"] as const;
    events.forEach((name) => window.addEventListener(name, onAction, { passive: true }));

    const timer = window.setInterval(() => {
      const isPresent = !document.hidden && Date.now() - lastAction < PAUSE_AFTER;
      if (isPresent) addStudySeconds(TICK_SECONDS);
    }, TICK_SECONDS * 1000);

    return () => {
      window.clearInterval(timer);
      events.forEach((name) => window.removeEventListener(name, onAction));
    };
  }, [isActive]);
}
