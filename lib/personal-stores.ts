import type { LossId } from "../content/emergency.ts";
import { createLocalStore } from "./local-store.ts";
import { NO_SERVICES } from "./services.ts";
import { servicesStore } from "./services-store.ts";

/** Name written on the certificates. */
export const diplomaNameStore = createLocalStore("diploma-name", "");

/** What was ticked on the emergency page. */
export type Kit = { selected: LossId[]; done: string[] };
export const EMPTY_KIT: Kit = { selected: [], done: [] };
export const kitStore = createLocalStore<Kit>("emergency-kit", EMPTY_KIT);

/**
 * Used when someone signs out: their bank, their name and what a scammer took from them
 * must not stay for the next person. The text size and the colours are kept.
 */
export function clearPersonalStores() {
  servicesStore.set(NO_SERVICES);
  diplomaNameStore.set("");
  kitStore.set(EMPTY_KIT);
}
