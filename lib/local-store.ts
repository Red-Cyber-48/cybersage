import { useSyncExternalStore } from "react";

/**
 * A value kept on the device (localStorage) and shared by all the components that read it.
 * The server always uses the default value, so the first display is the same everywhere.
 */
export type LocalStore<T> = {
  get: () => T;
  set: (value: T) => void;
  use: () => T;
};

export function createLocalStore<T>(key: string, defaultValue: T): LocalStore<T> {
  const listeners = new Set<() => void>();
  let value = defaultValue;
  let isLoaded = false;

  function read(): T {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? defaultValue : (JSON.parse(saved) as T);
    } catch {
      // Storage is blocked or damaged: the site still works, without memory.
      return defaultValue;
    }
  }

  function get(): T {
    if (!isLoaded && typeof window !== "undefined") {
      value = read();
      isLoaded = true;
    }
    return value;
  }

  function set(newValue: T) {
    value = newValue;
    isLoaded = true;
    try {
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch {
      // Kept in memory until the page is closed.
    }
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    // The value also changes when another tab of the same browser saves it.
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key && event.key !== null) return;
      isLoaded = false;
      listener();
    };
    listeners.add(listener);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return {
    get,
    set,
    use: () => useSyncExternalStore(subscribe, get, () => defaultValue),
  };
}
