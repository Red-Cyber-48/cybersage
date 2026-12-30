/**
 * Android and computers can offer to install the site. The browser announces it once,
 * with an event that must be kept until the person touches the button.
 * iPhones have no such event: the page explains the steps instead.
 */
type InstallEvent = Event & { prompt: () => Promise<unknown> };

let savedEvent: InstallEvent | null = null;
const listeners = new Set<() => void>();

function saveEvent(event: InstallEvent | null) {
  savedEvent = event;
  listeners.forEach((listener) => listener());
}

/** Called once by AppStart. Returns the function that stops listening. */
export function watchInstallEvent() {
  const onPrompt = (event: Event) => {
    event.preventDefault();
    saveEvent(event as InstallEvent);
  };
  const onInstalled = () => saveEvent(null);
  window.addEventListener("beforeinstallprompt", onPrompt);
  window.addEventListener("appinstalled", onInstalled);
  return () => {
    window.removeEventListener("beforeinstallprompt", onPrompt);
    window.removeEventListener("appinstalled", onInstalled);
  };
}

export function subscribeToInstall(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function canInstall() {
  return savedEvent !== null;
}

export async function install() {
  await savedEvent?.prompt();
  // The browser only accepts the event once.
  saveEvent(null);
}
