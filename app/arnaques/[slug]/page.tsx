import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddressLesson } from "@/components/AddressLesson";
import { Icon } from "@/components/icons";
import { MessageMock } from "@/components/MessageMock";
import { SignList } from "@/components/SignList";
import { SourceList } from "@/components/SourceList";
import { UrgentHelp } from "@/components/UrgentHelp";
import { getScam, scams } from "@/content/scams";
import styles from "./page.module.css";

type PageProps = { params: Promise<{ slug: string }> };

// All pages are created at build time. Any other address shows the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return scams.map((scam) => ({ slug: scam.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const scam = getScam(slug);
  return { title: scam?.title, description: scam?.summary };
}

export default async function ScamPage({ params }: PageProps) {
  const { slug } = await params;
  const scam = getScam(slug);
  if (!scam) notFound();

  const nextScam = scams[(scams.indexOf(scam) + 1) % scams.length];

  return (
    <div className="container page-main">
      <Link href="/arnaques" className="back-link">
        <Icon name="arrow" />
        Toutes les arnaques
      </Link>

      <article>
        <h1>{scam.title}</h1>
        <p className="lead prose">{scam.summary}</p>

        <div className={styles.scene}>
          <section className="prose">
            <h2>Ce qui se passe</h2>
            {scam.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2>À quoi cela ressemble</h2>
            <MessageMock message={scam.example} />
          </section>
        </div>

        {scam.addressLesson && <AddressLesson lesson={scam.addressLesson} />}

        <SignList kind="warning" title="Les signes d’alerte" items={scam.warningSigns} />
        <SignList kind="never" title="Ne faites jamais cela" items={scam.neverDo} />
        <SignList kind="do" title="Les bons réflexes" items={scam.doInstead} />

        <UrgentHelp />

        <section>
          <h2>Pour continuer</h2>
          <ul className="link-list">
            <li>
              <Link href={`/arnaques/${nextScam.slug}`}>Lire la fiche suivante : {nextScam.title}</Link>
            </li>
            <li>
              <Link href="/entrainement">M’entraîner avec dix situations</Link>
            </li>
          </ul>
        </section>

        <section data-speech-skip>
          <h2>Sources de cette fiche</h2>
          <SourceList ids={scam.sources} />
        </section>
      </article>
    </div>
  );
}
