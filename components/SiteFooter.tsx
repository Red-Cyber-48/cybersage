import Link from "next/link";
import { mainLinks } from "@/lib/navigation";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <nav aria-label="Toutes les pages">
          <ul className={styles.links}>
            <li>
              <Link href="/">Accueil</Link>
            </li>
            {mainLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/a-propos">À propos et sources</Link>
            </li>
          </ul>
        </nav>
        <p>Projet étudiant. Ce site n’est pas un service officiel.</p>
        <p>Aucun compte, aucun cookie, aucune donnée envoyée.</p>
      </div>
    </footer>
  );
}
