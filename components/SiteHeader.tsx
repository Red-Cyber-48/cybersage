"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_NAME } from "@/lib/site";
import { mainLinks } from "@/lib/navigation";
import { Icon } from "./icons";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsMenuOpen(false);
      }}
    >
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} onClick={() => setIsMenuOpen(false)}>
          <Logo className={styles.logo} />
          <span>
            {SITE_NAME}
            <span className="visually-hidden">, retour à l’accueil</span>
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
          {isMenuOpen ? "Fermer" : "Menu"}
        </button>

        <nav
          id="main-menu"
          className={`${styles.nav} ${isMenuOpen ? styles.open : ""}`}
          aria-label="Menu principal"
        >
          <ul className={styles.links}>
            {mainLinks.map((link) => {
              const isCurrent = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.link} ${link.isUrgent ? styles.urgent : ""}`}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
