import type { Metadata } from "next";
import { DoMark, NeverMark } from "@/components/marks";
import { PrintButton } from "@/components/PrintButton";
import { contacts } from "@/content/contacts";
import { bankNeverAsks, reflexes } from "@/content/reflexes";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "La fiche à garder près du téléphone",
    searchTitle: "Fiche anti-arnaque à imprimer",
    description:
      "Une feuille A4 à garder près du téléphone : les trois réflexes, ce qu’une banque ne demande jamais et les numéros utiles.",
    lead: "Une seule feuille, à imprimer. Complétez les lignes du bas à la main. Pas d’imprimante ? Demandez à un proche, ou recopiez les numéros.",
    print: "Imprimer la fiche",
    sheet: "Un appel ou un message bizarre ?",
    reflexes: "Mes trois réflexes",
    bank: "Ma banque ne me demande jamais",
    numbers: "Les numéros utiles",
    online: "Aide en ligne",
    danger: "En danger, maintenant",
    mine: "Mes numéros à moi",
    myBank: "Ma banque",
    myRelative: "Mon proche de confiance",
  },
  en: {
    title: "The sheet to keep by the phone",
    searchTitle: "Anti-scam sheet to print",
    description:
      "One A4 page to keep by the phone: the three habits, what a bank never asks for and the useful numbers in France.",
    lead: "A single page to print. Fill in the lines at the bottom by hand. No printer? Ask someone close, or copy the numbers.",
    print: "Print the sheet",
    sheet: "A strange call or message?",
    reflexes: "My three habits",
    bank: "My bank never asks for",
    numbers: "Useful numbers in France",
    online: "Online help",
    danger: "In danger, right now",
    mine: "My own numbers",
    myBank: "My bank",
    myRelative: "Someone I trust",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/fiche">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/fiche", texts[lang]);
}

export default async function PrintableSheetPage({ params }: PageProps<"/[lang]/fiche">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];
  const { infoScam, cardBlocking, victimSupport } = contacts[lang];

  return (
    <div className="container page-main">
      <div className="no-print">
        <h1>{text.title}</h1>
        <p className="lead prose">{text.lead}</p>
        <PrintButton label={text.print} />
      </div>

      <article className={styles.sheet} aria-label={text.title}>
        <h2 className={styles.title}>{text.sheet}</h2>

        <section className={styles.section}>
          <DoMark className={styles.mark} />
          <div>
            <h3>{text.reflexes}</h3>
            <ol className={styles.reflexes}>
              {reflexes[lang].map((reflex) => (
                <li key={reflex.id}>
                  <strong>{reflex.title}.</strong> {reflex.short}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section}>
          <NeverMark className={styles.mark} />
          <div>
            <h3>{text.bank}</h3>
            <ul>
              {bankNeverAsks[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h3>{text.numbers}</h3>
          <dl className={styles.numbers}>
            {[infoScam, cardBlocking, victimSupport].map((contact) => (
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
              <dt>{text.online}</dt>
              <dd>
                <strong>17Cyber.gouv.fr</strong>
              </dd>
            </div>
            <div>
              <dt>{text.danger}</dt>
              <dd>
                <strong>17</strong>
              </dd>
            </div>
          </dl>
        </section>

        <section className={styles.blanks}>
          <h3>{text.mine}</h3>
          <p>
            {text.myBank} <span aria-hidden="true" />
          </p>
          <p>
            {text.myRelative} <span aria-hidden="true" />
          </p>
        </section>
      </article>
    </div>
  );
}
