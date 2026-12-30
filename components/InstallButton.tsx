"use client";

import { useSyncExternalStore } from "react";
import { canInstall, install, subscribeToInstall } from "@/lib/install";
import { Icon } from "./icons";

/** Only shown when the browser can add the site to the screen by itself. */
export function InstallButton({ label }: { label: string }) {
  const isPossible = useSyncExternalStore(subscribeToInstall, canInstall, () => false);
  if (!isPossible) return null;
  return (
    <p>
      <button type="button" className="button button-large" onClick={() => void install()}>
        <Icon name="home" />
        {label}
      </button>
    </p>
  );
}
