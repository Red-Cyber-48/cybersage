import type { SupabaseClient } from "@supabase/supabase-js";
import { sendNotification } from "web-push";
import type { Lang } from "../i18n.ts";
import { SITE_URL } from "../site.ts";
import { unwrap } from "../supabase.ts";
import type { PushMessage } from "./messages.ts";

type Subscription = {
  endpoint: string;
  user_id: string;
  p256dh: string;
  auth: string;
  lang: Lang;
};

/**
 * Addresses of the browsers' notification services. The address comes from the browser,
 * so without this list someone could make our server call any machine.
 */
const PUSH_HOSTS = [
  "fcm.googleapis.com",
  "updates.push.services.mozilla.com",
  "web.push.apple.com",
];
const PUSH_HOST_ENDINGS = [".push.apple.com", ".notify.windows.com", ".push.services.mozilla.com"];

export function isPushAddress(endpoint: string): boolean {
  if (!URL.canParse(endpoint)) return false;
  const { protocol, hostname, port } = new URL(endpoint);
  return (
    protocol === "https:" &&
    port === "" &&
    (PUSH_HOSTS.includes(hostname) || PUSH_HOST_ENDINGS.some((end) => hostname.endsWith(end)))
  );
}

/**
 * Sends one message to every device of these people, each in its own language.
 * Returns the people who received it on at least one device.
 */
export async function sendToUsers(
  supabase: SupabaseClient,
  userIds: string[],
  getMessage: (lang: Lang) => PushMessage,
): Promise<Set<string>> {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const reached = new Set<string>();
  if (!publicKey || !privateKey || userIds.length === 0) return reached;

  const subscriptions = (await unwrap(
    supabase
      .from("push_subscriptions")
      .select("endpoint, user_id, p256dh, auth, lang")
      .in("user_id", userIds),
  )) as Subscription[];

  await Promise.all(
    subscriptions
      .filter((subscription) => isPushAddress(subscription.endpoint))
      .map(async ({ endpoint, user_id, p256dh, auth, lang }) => {
        try {
          await sendNotification(
            { endpoint, keys: { p256dh, auth } },
            JSON.stringify(getMessage(lang)),
            {
              vapidDetails: { subject: SITE_URL, publicKey, privateKey },
              TTL: 24 * 60 * 60,
              urgency: "high",
              timeout: 8000,
            },
          );
          reached.add(user_id);
        } catch (error) {
          const status = (error as { statusCode?: number }).statusCode;
          // The device was reset, or the permission was removed: forget it.
          if (status === 404 || status === 410) {
            await supabase.from("push_subscriptions").delete().eq("endpoint", endpoint);
          } else {
            console.error("Notification not sent", status ?? "no answer");
          }
        }
      }),
  );
  return reached;
}
