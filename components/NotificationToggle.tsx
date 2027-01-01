"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import {
  BrowserRefusal,
  disableNotifications,
  enableNotifications,
  getNotificationStatus,
  type NotificationStatus,
} from "@/lib/notifications";
import { Icon } from "./icons";

const texts = {
  fr: {
    enable: "Me prévenir sur cet appareil",
    disable: "Ne plus me prévenir",
    on: "Les notifications sont activées sur cet appareil.",
    blocked: "Les notifications sont bloquées dans les réglages de votre appareil. Demandez à un proche de les autoriser pour ce site.",
    install: "Sur iPhone et iPad, les notifications marchent quand le site est sur votre écran d’accueil.",
    installLink: "Voir comment faire",
    refused: "Votre navigateur n’a pas réussi à activer les notifications. Essayez avec un autre navigateur, comme Chrome, Edge ou Firefox. Avec Brave, il faut d’abord autoriser « Services Google pour la messagerie push » dans ses réglages de confidentialité.",
    failed: "Cela n’a pas marché. Vérifiez votre connexion, puis réessayez.",
  },
  en: {
    enable: "Notify me on this device",
    disable: "Stop notifying me",
    on: "Notifications are on for this device.",
    blocked: "Notifications are blocked in your device settings. Ask someone close to allow them for this site.",
    install: "On an iPhone or iPad, notifications work once the site is on your home screen.",
    installLink: "See how to do it",
    refused: "Your browser could not turn notifications on. Try another browser, such as Chrome, Edge or Firefox. With Brave, first allow “Use Google services for push messaging” in its privacy settings.",
    failed: "It did not work. Check your connection, then try again.",
  },
};

type NotificationToggleProps = { lang: Lang; title?: string; reason: string };

/** One button to turn notifications on or off. Shows nothing if the device cannot do it. */
export function NotificationToggle({ lang, title, reason }: NotificationToggleProps) {
  const text = texts[lang];
  const [status, setStatus] = useState<NotificationStatus>("unsupported");
  const [problem, setProblem] = useState<"refused" | "failed" | null>(null);

  useEffect(() => {
    void getNotificationStatus().then(setStatus);
  }, []);

  async function toggle() {
    setProblem(null);
    try {
      if (status === "on") {
        await disableNotifications();
        setStatus("off");
      } else {
        setStatus(await enableNotifications(lang));
      }
    } catch (error) {
      setProblem(error instanceof BrowserRefusal ? "refused" : "failed");
    }
  }

  if (status === "unsupported") return null;

  return (
    <section className="prose">
      {title && <h2>{title}</h2>}
      {status === "needs-install" && (
        <p>
          {text.install} <Link href={toPath(lang, "/installer")}>{text.installLink}</Link>
        </p>
      )}
      {status === "blocked" && <p>{text.blocked}</p>}
      {(status === "on" || status === "off") && (
        <>
          <p>{status === "on" ? text.on : reason}</p>
          <button type="button" className="button button-secondary" onClick={toggle}>
            <Icon name="bell" />
            {status === "on" ? text.disable : text.enable}
          </button>
        </>
      )}
      <p role="alert">{problem && text[problem]}</p>
    </section>
  );
}
