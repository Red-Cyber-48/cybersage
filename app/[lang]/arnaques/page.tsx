import type { Metadata } from "next";
import Link from "next/link";
import { IconMark } from "@/components/marks";
import { Icon } from "@/components/icons";
import { channels } from "@/content/channels";
import { scams, scamSlugs } from "@/content/scams";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "Les fiches arnaques",
    searchTitle: `Arnaques : ${scamSlugs.length} fiches pour les reconnaître`,
    description:
      `${scamSlugs.length} arnaques expliquées simplement, à lire ou à imprimer : faux conseiller bancaire, faux SMS, fausse amende, faux site de vente, faux placement, arnaque au CPF, et d’autres.`,
    lead: "Comment vous a-t-on contacté ? Choisissez la situation qui ressemble à la vôtre.",
  },
  en: {
    title: "The scam sheets",
    searchTitle: `Scams: ${scamSlugs.length} sheets to recognise them`,
    description:
      `${scamSlugs.length} scams explained simply, to read or to print: fake bank adviser, fake texts, fake fine, fake online shop, fake investment, training account scam, and more.`,
    lead: "How were you contacted? Choose the situation that looks like yours.",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/arnaques">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/arnaques", texts[lang]);
}

export default async function ScamsPage({ params }: PageProps<"/[lang]/arnaques">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">{text.lead}</p>

      {channels[lang].map((channel) => (
        <section key={channel.id} className={styles.channel}>
          <h2>
            <IconMark icon={channel.id} className={styles.mark} />
            {channel.title}
          </h2>
          <ul>
            {scams[lang]
              .filter((scam) => scam.channel === channel.id)
              .map((scam) => (
                <li key={scam.slug}>
                  <Link href={toPath(lang, `/arnaques/${scam.slug}`)}>
                    <span className={styles.title}>{scam.title}</span>
                    <span className={styles.summary}>{scam.summary}</span>
                    <Icon name="arrow" className={styles.arrow} />
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
