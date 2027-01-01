"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { accountStore } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { allPagesLink, mainLinks, settingsLink, toPath, type NavigationLink } from "@/lib/navigation";
import { SITE_NAME } from "@/lib/site";
import { Icon } from "./icons";
import { LanguageLink } from "./LanguageLink";
import { ListenToPageButton } from "./ListenButton";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

const texts = {
  fr: { home: ", retour à l’accueil", close: "Fermer", menu: "Menu", label: "Menu principal" },
  en: { home: ", back to the home page", close: "Close", menu: "Menu", label: "Main menu" },
};

/** People who follow students see their own space instead of "My progress". */
const followUpLink: NavigationLink = {
  href: "/suivi",
  label: { fr: "Mon suivi", en: "My follow-up" },
  icon: "people",
};

export function SiteHeader({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const pathname = usePathname();
  const account = accountStore.use();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = mainLinks.map((link) =>
    link.href === "/mon-parcours" && account.status === "supervisor" ? followUpLink : link,
  );

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsMenuOpen(false);
      }}
    >
      <div className={`container ${styles.inner}`}>
        <Link href={toPath(lang, "/")} className={styles.brand} onClick={() => setIsMenuOpen(false)}>
          <Logo className={styles.logo} />
          <span className={styles.brandName}>
            {SITE_NAME}
            <span className="visually-hidden">{text.home}</span>
          </span>
        </Link>

        <button
          type="button"
          className={`button button-secondary ${styles.menuButton}`}
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Icon name={isMenuOpen ? "close" : "menu"} />
          {isMenuOpen ? text.close : text.menu}
        </button>

        <nav
          id="main-menu"
          className={`${styles.nav} ${isMenuOpen ? styles.open : ""}`}
          aria-label={text.label}
        >
          <ul className={styles.links}>
            {links.map((link) => {
              const href = toPath(lang, link.href);
              const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={href}
                    className={`${styles.link} ${link.isUrgent ? styles.urgent : ""}`}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon name={link.icon} className={styles.linkIcon} />
                    {link.label[lang]}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className={styles.settings}>
            <ListenToPageButton lang={lang} className={styles.listen} isShort />
            {[settingsLink, allPagesLink].map((link) => (
              <Link
                key={link.href}
                href={toPath(lang, link.href)}
                className={`${styles.link} ${link === allPagesLink ? styles.menuOnly : ""}`}
                aria-current={pathname === toPath(lang, link.href) ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                <Icon name={link.icon} className={styles.linkIcon} />
                {link.label[lang]}
              </Link>
            ))}
            <LanguageLink lang={lang} className={styles.link} />
          </div>
        </nav>
      </div>
    </header>
  );
}
