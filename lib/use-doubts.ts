import { useCallback, useEffect, useState } from "react";
import { listDoubts, type Doubt } from "./doubts.ts";

const REFRESH_DELAY = 15_000;

/** Reads the questions, and looks again regularly while the page is on screen. */
export function useDoubts(isEnabled: boolean) {
  const [doubts, setDoubts] = useState<Doubt[]>([]);

  const refresh = useCallback(async () => {
    try {
      setDoubts(await listDoubts());
    } catch {
      // No network: the last known list stays on screen.
    }
  }, []);

  useEffect(() => {
    if (!isEnabled) return;
    const refreshIfVisible = () => {
      if (!document.hidden) void refresh();
    };
    refreshIfVisible();
    const timer = window.setInterval(refreshIfVisible, REFRESH_DELAY);
    // Coming back from a notification or another app: look at once.
    document.addEventListener("visibilitychange", refreshIfVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshIfVisible);
    };
  }, [isEnabled, refresh]);

  return { doubts, refresh };
}
