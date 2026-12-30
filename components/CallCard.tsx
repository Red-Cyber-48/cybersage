import type { Contact } from "@/content/contacts";
import type { Lang } from "@/lib/i18n";
import { Icon } from "./icons";
import styles from "./CallCard.module.css";

/** A phone number as a very large button, with its price and opening hours. */
export function CallCard({ lang, contact }: { lang: Lang; contact: Contact }) {
  return (
    <div className={styles.card}>
      <p className={styles.name}>{contact.name}</p>
      <a href={`tel:${contact.dial}`} className={styles.number}>
        <Icon name="phone" className={styles.icon} />
        <span>
          <span className="visually-hidden">{lang === "fr" ? "Appeler le " : "Call "}</span>
          {contact.number}
        </span>
      </a>
      <p>
        {contact.price}. {contact.hours}.
      </p>
      <p>{contact.purpose}</p>
    </div>
  );
}
