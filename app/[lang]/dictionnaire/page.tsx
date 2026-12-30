import type { Metadata } from "next";
import { dictionary } from "@/content/dictionary";
import { toLang } from "@/lib/i18n";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "Le dictionnaire",
    description: "Les mots d'internet et des arnaques expliqués simplement : phishing, lien, QR code, code de validation.",
    lead: "Les mots qu'on entend partout, expliqués simplement.",
    example: "Exemple :",
  },
  en: {
    title: "The dictionary",
    description: "Internet and scam words explained simply: phishing, link, QR code, verification code.",
    lead: "The words you hear everywhere, explained simply.",
    example: "Example:",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dictionnaire">): Promise<Metadata> {
  const text = texts[toLang((await params).lang)];
  return { title: text.title, description: text.description };
}

export default async function DictionaryPage({ params }: PageProps<"/[lang]/dictionnaire">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];
  const entries = [...dictionary[lang]].sort((a, b) => a.term.localeCompare(b.term, lang));

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">{text.lead}</p>
      <dl className={styles.entries}>
        {entries.map((entry) => (
          <div key={entry.term}>
            <dt>{entry.term}</dt>
            <dd>
              {entry.definition}
              {entry.example && (
                <>
                  <br />
                  {text.example} {entry.example}
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
