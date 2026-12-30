import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { channels, scams } from "@/content/scams";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Reconnaître les arnaques",
  description:
    "Sept arnaques expliquées simplement : faux conseiller bancaire, appel « Allô », faux proche, faux SMS, phishing, faux dépannage, arnaque sentimentale.",
};

export default function ScamsPage() {
  return (
    <div className="container page-main">
      <h1>Reconnaître les arnaques</h1>
      <p className="lead prose">
        Comment vous a-t-on contacté ? Choisissez la situation qui ressemble à la vôtre.
      </p>

      {channels.map((channel) => (
        <section key={channel.id} className={styles.channel}>
          <h2>
            <span className={styles.channelIcon}>
              <Icon name={channel.id} />
            </span>
            {channel.title}
          </h2>
          <ul>
            {scams
              .filter((scam) => scam.channel === channel.id)
              .map((scam) => (
                <li key={scam.slug}>
                  <Link href={`/arnaques/${scam.slug}`}>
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
