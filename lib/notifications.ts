import type { Lang } from "./i18n.ts";
import { getSupabase, unwrap } from "./supabase.ts";

/** Notifications on this device. public/sw.js displays them, app/api sends them. */
const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

export type NotificationStatus =
  | "unsupported"
  /** iPhones only allow notifications once the site is on the home screen. */
  | "needs-install"
  | "blocked"
  | "off"
  | "on";

async function getRegistration() {
  return navigator.serviceWorker.getRegistration();
}

export async function getNotificationStatus(): Promise<NotificationStatus> {
  // sw.js is not installed in development (see lib/offline.ts).
  const isReady = publicKey && process.env.NODE_ENV === "production";
  if (!isReady || !("serviceWorker" in navigator)) return "unsupported";
  if (!("PushManager" in window)) {
    const isApple = /iPhone|iPad|Macintosh/.test(navigator.userAgent);
    return isApple && navigator.maxTouchPoints > 1 ? "needs-install" : "unsupported";
  }
  if (Notification.permission === "denied") return "blocked";
  // On the very first visit, sw.js is still being installed: enableNotifications() waits for it.
  const registration = await getRegistration();
  return (await registration?.pushManager.getSubscription()) ? "on" : "off";
}

/** The browser wants the key as bytes. */
function decodeKey(key: string): Uint8Array<ArrayBuffer> {
  const base64 = key.replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(base64), (letter) => letter.charCodeAt(0));
}

/** The browser accepted the question, then could not reach its own notification service. */
export class BrowserRefusal extends Error {}

/** Must be called from a click: browsers refuse to ask the question otherwise. */
export async function enableNotifications(lang: Lang): Promise<NotificationStatus> {
  if ((await Notification.requestPermission()) !== "granted") return getNotificationStatus();
  const registration = await navigator.serviceWorker.ready;
  const subscription = await registration.pushManager
    .subscribe({ userVisibleOnly: true, applicationServerKey: decodeKey(publicKey!) })
    .catch((error: unknown) => {
      // Brave does this until a setting is changed. Without network, the cause is elsewhere.
      throw navigator.onLine ? new BrowserRefusal(String(error)) : error;
    });
  const { endpoint, keys } = subscription.toJSON();
  try {
    const supabase = await getSupabase();
    await unwrap(
      supabase.rpc("save_push_subscription", {
        new_endpoint: endpoint,
        new_p256dh: keys!.p256dh,
        new_auth: keys!.auth,
        new_lang: lang,
      }),
    );
  } catch (error) {
    // The server does not know this device: the browser must not believe the opposite.
    await subscription.unsubscribe();
    throw error;
  }
  return "on";
}

export async function disableNotifications(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;
  const registration = await getRegistration();
  const subscription = await registration?.pushManager?.getSubscription();
  if (!subscription) return;
  const supabase = await getSupabase();
  await supabase.from("push_subscriptions").delete().eq("endpoint", subscription.endpoint);
  await subscription.unsubscribe();
}
