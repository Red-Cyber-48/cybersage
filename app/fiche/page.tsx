import type { Metadata } from "next";
import { PrintButton } from "@/components/PrintButton";
import { DutySign, StopSign } from "@/components/signs";
import { contacts } from "@/content/contacts";
import { bankNeverAsks, reflexes } from "@/content/reflexes";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Fiche à imprimer",
  description:
    "Une feuille A4 à garder près du téléphone : les trois réflexes, ce qu’une banque ne demande jamais et les numéros utiles.",
};

const usefulNumbers = [contacts.infoScam, contacts.cardBlocking, contacts.victimSupport];

export default function PrintableSheetPage() {
  return (
    <div className="container page-main">
      <div className="no-print">
        <h1>La fiche à garder près du téléphone</h1>
        <p className="lead prose">
          Une seule feuille, à imprimer. Complétez les lignes du bas à la main. Pas d’imprimante ?
          Demandez à un proche, ou recopiez les numéros.
        </p>
        <PrintButton />
      </div>

      <article className={styles.sheet} aria-label="Fiche à imprimer">
        <h2 className={styles.title}>Un appel ou un message bizarre ?</h2>

        <section className={styles.section}>
          <DutySign className={styles.sign} />
          <div>
            <h3>Mes trois réflexes</h3>
            <ol className={styles.reflexes}>
              {reflexes.map((reflex) => (
                <li key={reflex.id}>
                  <strong>{reflex.title}.</strong> {reflex.short}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section}>
          <StopSign className={styles.sign} />
          <div>
            <h3>Ma banque ne me demande jamais</h3>
            <ul>
              {bankNeverAsks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h3>Les numéros utiles</h3>
          <dl className={styles.numbers}>
            {usefulNumbers.map((contact) => (
              <div key={contact.dial}>
                <dt>{contact.name}</dt>
                <dd>
                  <strong>{contact.number}</strong>
                  <span>
                    {contact.price}. {contact.hours}.
                  </span>
                </dd>
              </div>
            ))}
            <div>
              <dt>Aide en ligne</dt>
              <dd>
                <strong>17Cyber.gouv.fr</strong>
              </dd>
            </div>
            <div>
              <dt>En danger, maintenant</dt>
              <dd>
                <strong>17</strong>
              </dd>
            </div>
          </dl>
        </section>

        <section className={styles.blanks}>
          <h3>Mes numéros à moi</h3>
          <p>
            Ma banque <span aria-hidden="true" />
          </p>
          <p>
            Mon proche de confiance <span aria-hidden="true" />
          </p>
        </section>
      </article>
    </div>
  );
}
