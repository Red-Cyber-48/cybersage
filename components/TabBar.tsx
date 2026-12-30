"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";
import { tabs, toPath } from "@/lib/navigation";
import { Icon } from "./icons";
import styles from "./TabBar.module.css";

/** On a phone, the main places stay at the bottom of the screen, and the current one is lit. */
export function TabBar({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  return (
    <nav className={`no-print ${styles.bar}`} aria-label={lang === "fr" ? "Accès rapide" : "Quick access"}>
      <ul className={styles.tabs}>
        {tabs.map((tab) => {
          const href = toPath(lang, tab.href);
          const isCurrent =
            pathname === href || (tab.href !== "/" && pathname.startsWith(`${href}/`));
          return (
            <li key={tab.href}>
              <Link href={href} className={styles.tab} aria-current={isCurrent ? "page" : undefined}>
                <Icon name={tab.icon} className={styles.icon} />
                {tab.label[lang]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
