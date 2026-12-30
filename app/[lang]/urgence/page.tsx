import type { Metadata } from "next";
import { EmergencyKit } from "@/components/EmergencyKit";
import { AlertMark } from "@/components/marks";
import { PrintButton } from "@/components/PrintButton";
import { SourceList } from "@/components/SourceList";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

const texts = {
  fr: {
    searchTitle: "Je me suis fait arnaquer : que faire ?",
    description:
      "Les premiers secours après une arnaque : dites ce que l’escroc a obtenu, et suivez les étapes dans l’ordre, avec les numéros à appeler.",
    title: "Ce n’est pas votre faute. Voici quoi faire.",
    danger: "Vous êtes en danger, ou quelqu’un est chez vous ? Appelez le",
    secondTitle: "Attention à la deuxième arnaque",
    second:
      "Dans les semaines qui suivent, quelqu’un peut promettre de récupérer votre argent, contre des frais. Il peut se présenter comme un avocat, un policier ou un service officiel.",
    secondStrong: "C’est une autre arnaque.",
    secondEnd: "Ne payez rien et raccrochez.",
    print: "Imprimer cette liste",
    sources: "Sources de cette page",
  },
  en: {
    searchTitle: "I’ve been scammed: what should I do?",
    description:
      "First aid after a scam: say what the scammer got, then follow the steps in order, with the numbers to call in France.",
    title: "It is not your fault. Here is what to do.",
    danger: "Are you in danger, or is someone at your home? In France, call",
    secondTitle: "Beware of the second scam",
    second:
      "In the following weeks, someone may promise to get your money back, for a fee. They may pretend to be a lawyer, a police officer or an official service.",
    secondStrong: "It is another scam.",
    secondEnd: "Pay nothing and hang up.",
    print: "Print this list",
    sources: "Sources of this page",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/urgence">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/urgence", texts[lang]);
}

export default async function EmergencyPage({ params }: PageProps<"/[lang]/urgence">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className={styles.danger}>
        {text.danger} <a href="tel:17">17</a>
      </p>

      <EmergencyKit lang={lang} />

      <aside className={styles.secondScam} aria-labelledby="second-scam">
        <AlertMark className={styles.mark} />
        <div>
          <h2 id="second-scam">{text.secondTitle}</h2>
          <p>{text.second}</p>
          <p>
            <strong>{text.secondStrong}</strong> {text.secondEnd}
          </p>
        </div>
      </aside>

      <div className="no-print">
        <PrintButton label={text.print} isSecondary />
        <section data-speech-skip>
          <h2>{text.sources}</h2>
          <SourceList
            ids={[
              "cardBlocking",
              "cardLost",
              "victimSupport",
              "cyber17",
              "perceval",
              "thesee",
              "identityTheft",
              "whatsappRecovery",
              "blackmail",
              "pharos",
              "recoveryScam",
            ]}
          />
        </section>
      </div>
    </div>
  );
}
