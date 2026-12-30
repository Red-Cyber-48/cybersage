import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

/**
 * A value that only the browser knows, such as the end of the address. It never changes.
 * The server answers false, so the first display is the same everywhere.
 */
export function useOnDevice(value: boolean): boolean {
  return useSyncExternalStore(
    noSubscription,
    () => value,
    () => false,
  );
}
