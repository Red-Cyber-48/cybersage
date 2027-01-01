import { scamSlugs } from "../content/scams.ts";
import type { Lang } from "./i18n.ts";

/**
 * Pages that work without network. The spaces that need the database are not in the list.
 * They are saved one by one, in this order: the page that explains the problem and the
 * emergency page come first, in case the network stops after a few seconds.
 */
export const offlinePages = [
  "/hors-ligne",
  "/urgence",
  "",
  "/cours",
  ...scamSlugs.map((slug) => `/cours/${slug}`),
  "/entrainement",
  "/entrainement/situations",
  "/entrainement/telephone",
  "/entrainement/a-deux",
  "/doute",
  "/mon-parcours",
  "/mes-habitudes",
  "/reglages",
  "/reglages/affichage",
  "/plan",
  "/arnaques",
  ...scamSlugs.map((slug) => `/arnaques/${slug}`),
  "/fiche",
  "/numeros",
  "/dictionnaire",
];

/** Installs public/sw.js, then asks it to keep a copy of the pages in the current language. */
export async function startOfflineMode(lang: Lang) {
  // In development, a saved copy would hide the latest changes.
  if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
  try {
    // The version changes with each deployment, so the old copy is replaced.
    const version = process.env.NEXT_PUBLIC_BUILD_ID;
    await navigator.serviceWorker.register(`/sw.js?v=${version}`, { updateViaCache: "none" });
    const registration = await navigator.serviceWorker.ready;
    registration.active?.postMessage({
      type: "save-pages",
      pages: offlinePages.map((page) => `/${lang}${page}`),
    });
  } catch {
    // Private browsing, or storage full: the site simply needs the network.
  }
}
