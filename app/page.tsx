import { Signpost } from "@/components/Signpost";
import { DutySign } from "@/components/signs";
import type { IconName } from "@/components/icons";
import { reflexes, type ReflexId } from "@/content/reflexes";
import { sources } from "@/content/sources";
import styles from "./page.module.css";

const reflexIcons: Record<ReflexId, IconName> = {
  stop: "hand",
  check: "search",
  talk: "people",
};

export default function HomePage() {
  return (
    <>
      <div className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.intro}>
            <h1>Un message bizarre ? Un appel louche ? Apprenez à lire les panneaux.</h1>
            <p className="lead">
              Les arnaques ont leurs signaux d’alerte, comme la route. Suivez le panneau qui vous
              correspond.
            </p>
          </div>
          <Signpost />
        </div>
        <div className={styles.road} aria-hidden="true" />
      </div>

      <div className="container">
        <section className={styles.reflexes}>
          <h2>Trois réflexes pour vous protéger</h2>
          <ol>
            {reflexes.map((reflex) => (
              <li key={reflex.id}>
                <DutySign icon={reflexIcons[reflex.id]} className={styles.sign} />
                <div>
                  <h3>{reflex.title}</h3>
                  <p>{reflex.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={`prose ${styles.figure}`}>
          <h2>Cela peut arriver à tout le monde</h2>
          <p>
            Dans une fraude par manipulation, l’escroc vous pousse à agir vous-même. En 2025, ces
            fraudes ont atteint{" "}
            <strong>516 millions d’euros</strong> en France, soit 34 % de plus en un an. Elles
            touchent tous les âges. La plus fréquente est celle du faux conseiller bancaire.
          </p>
          <p>
            Source : <a href={sources.fraudReport.url}>rapport 2025 de la Banque de France</a>
          </p>
        </section>
      </div>
    </>
  );
}
