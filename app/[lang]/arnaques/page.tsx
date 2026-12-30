import type { Metadata } from "next";
import Link from "next/link";
import { IconMark } from "@/components/marks";
import { Icon } from "@/components/icons";
import { channels } from "@/content/channels";
import { scams } from "@/content/scams";
import { toLang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "Les fiches arnaques",
    description:
      "Sept arnaques expliquées simplement, à lire ou à imprimer : faux conseiller bancaire, appel « Allô », faux proche, faux SMS, phishing, faux dépannage, arnaque sentimentale.",
    lead: "Comment vous a-t-on contacté ? Choisissez la situation qui ressemble à la vôtre.",
  },
  en: {
    title: "The scam sheets",
    description:
      "Seven scams explained simply, to read or to print: fake bank adviser, “Hello?” calls, fake relative, fake texts, phishing, fake repair, romance scam.",
    lead: "How were you contacted? Choose the situation that looks like yours.",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/arnaques">): Promise<Metadata> {
  const text = texts[toLang((await params).lang)];
  return { title: text.title, description: text.description };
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
