"use client";

import { useEffect } from "react";
import { refreshAccount } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { watchInstallEvent } from "@/lib/install";
import { watchNewVersion } from "@/lib/new-version";
import { startOfflineMode } from "@/lib/offline";
import { syncProgress } from "@/lib/progress-store";

/** Runs once per visit: finds the account, sends waiting results, prepares the offline copy, watches for a new version. */
export function AppStart({ lang }: { lang: Lang }) {
  useEffect(() => watchInstallEvent(), []);
  useEffect(() => watchNewVersion(), []);

  useEffect(() => {
    void refreshAccount();
    void startOfflineMode(lang);

    const onOnline = () => void syncProgress();
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [lang]);

  return null;
}
