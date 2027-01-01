"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { accountStore } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { allPagesLink, mainLinks, settingsLink, toPath, type NavigationLink } from "@/lib/navigation";
import { SITE_NAME } from "@/lib/site";
import { Icon } from "./icons";
import { LanguageLink } from "./LanguageLink";
import { ListenToPageButton, StopReadingButton } from "./ListenButton";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

const texts = {
  fr: { home: ", retour à l’accueil", close: "Fermer", menu: "Menu", label: "Menu principal" },
  en: { home: ", back to the home page", close: "Close", menu: "Menu", label: "Main menu" },
};

const accountTexts = {
  fr: { button: "Mon compte", manage: "Gérer mon compte", signIn: "Me connecter" },
  en: { button: "My account", manage: "Manage my account", signIn: "Sign in" },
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

        <StopReadingButton lang={lang} className={styles.stop} />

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
          <div className={styles.tools}>
            <ListenToPageButton
              lang={lang}
              className={styles.listen}
              onToggle={() => setIsMenuOpen(false)}
            />
            <Link
              href={toPath(lang, allPagesLink.href)}
              className={`${styles.link} ${styles.menuOnly}`}
              aria-current={pathname === toPath(lang, allPagesLink.href) ? "page" : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              <Icon name={allPagesLink.icon} className={styles.linkIcon} />
              {allPagesLink.label[lang]}
            </Link>
            <AccountMenu lang={lang} onChoose={() => setIsMenuOpen(false)} />
          </div>
        </nav>
      </div>
    </header>
  );
}

/**
 * Account, settings and language, under one button. On a wide screen, they open in a small
 * panel. On a phone, the button is the last line of the menu, and they unfold below it.
 */
function AccountMenu({ lang, onChoose }: { lang: Lang; onChoose: () => void }) {
  const text = accountTexts[lang];
  const pathname = usePathname();
  const { status } = accountStore.use();
  const [isOpen, setIsOpen] = useState(false);
  const areaRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  // A click anywhere else closes it, like any menu.
  useEffect(() => {
    if (!isOpen) return;
    // On a small phone, the new lines may open behind the bar at the bottom.
    linksRef.current?.scrollIntoView({ block: "nearest" });
    const close = (event: PointerEvent) => {
      if (!areaRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [isOpen]);

  const choose = () => {
    setIsOpen(false);
    onChoose();
  };
  const isSignedOut = status === "signed-out";
  const accountHref = toPath(lang, isSignedOut ? "/connexion" : "/reglages/compte");

  return (
    <div
      ref={areaRef}
      className={styles.account}
      onBlur={(event) => {
        // The Tab key went past the last link.
        if (event.relatedTarget && !areaRef.current?.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !isOpen) return;
        // The menu of the phone stays open: one step back at a time.
        event.stopPropagation();
        setIsOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={`button button-secondary ${styles.accountButton}`}
        aria-expanded={isOpen}
        aria-controls="account-menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        {text.button}
        <Icon name="arrow" className={styles.chevron} />
      </button>
      <div
        ref={linksRef}
        id="account-menu"
        className={`${styles.accountLinks} ${isOpen ? styles.accountOpen : ""}`}
      >
        {status !== "disabled" && (
          <Link
            href={accountHref}
            className={styles.link}
            aria-current={pathname === accountHref ? "page" : undefined}
            onClick={choose}
          >
            <Icon name="lock" className={styles.linkIcon} />
            {isSignedOut ? text.signIn : text.manage}
          </Link>
        )}
        <Link
          href={toPath(lang, settingsLink.href)}
          className={styles.link}
          aria-current={pathname === toPath(lang, settingsLink.href) ? "page" : undefined}
          onClick={choose}
        >
          <Icon name={settingsLink.icon} className={styles.linkIcon} />
          {settingsLink.label[lang]}
        </Link>
        <LanguageLink
          lang={lang}
          className={styles.link}
          icon={<Icon name="globe" className={styles.linkIcon} />}
        />
      </div>
    </div>
  );
}
