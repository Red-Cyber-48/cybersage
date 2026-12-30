import Link from "next/link";
import styles from "./CardLinks.module.css";
import { Icon, type IconName } from "./icons";
import { IconMark } from "./marks";

export type CardLink = { href: string; icon: IconName; title: string; detail?: string };

/** Large cards to choose where to go: a drawing, a few words, an arrow. */
export function CardLinks({ links }: { links: CardLink[] }) {
  return (
    <ul className={styles.cards}>
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={styles.card}>
            <IconMark icon={link.icon} className={styles.mark} />
            <span className={styles.text}>
              <span className={styles.title}>{link.title}</span>
              {link.detail && <span>{link.detail}</span>}
            </span>
            <Icon name="arrow" className={styles.arrow} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
