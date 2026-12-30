import Link from "next/link";
import styles from "./UrgentHelp.module.css";

/** Reminder shown at the end of a page: what to do if it is already too late. */
export function UrgentHelp() {
  return (
    <aside className={styles.block} aria-label="En cas d’arnaque">
      <p>
        <strong>Vous avez déjà donné un code, une carte ou de l’argent ?</strong> Ce n’est pas
        votre faute, et vous pouvez agir.
      </p>
      <Link href="/urgence" className="button button-danger">
        Voir les gestes d’urgence
      </Link>
    </aside>
  );
}
