import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { allPagesLink, footerLinks, toPath } from "@/lib/navigation";
import styles from "./SiteFooter.module.css";

const texts = {
  fr: {
    label: "Toutes les pages",
    student: "Projet étudiant. Ce site n’est pas un service officiel.",
    data: "Aucune publicité, aucun suivi publicitaire. Sans compte, rien ne quitte votre appareil.",
  },
  en: {
    label: "All pages",
    student: "Student project. This website is not an official service.",
    data: "No advertising, no ad tracking. Without an account, nothing leaves your device.",
  },
};

export function SiteFooter({ lang }: { lang: Lang }) {
  const text = texts[lang];
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <nav aria-label={text.label} className={styles.columns}>
          {footerLinks.map((group) => (
            <div key={group.title.en}>
              <p className={styles.title}>{group.title[lang]}</p>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={toPath(lang, link.href)}>{link.label[lang]}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <Link href={toPath(lang, allPagesLink.href)} className={styles.allPages}>
          {allPagesLink.label[lang]}
        </Link>
        <p>{text.student}</p>
        <p>{text.data}</p>
      </div>
    </footer>
  );
}
