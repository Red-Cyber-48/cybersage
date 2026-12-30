import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddressLesson } from "@/components/AddressLesson";
import { AdviceList, AdvicePair } from "@/components/AdviceList";
import { Icon } from "@/components/icons";
import { PersonalMessage } from "@/components/PersonalMessage";
import { PrintButton } from "@/components/PrintButton";
import { Questions } from "@/components/Questions";
import { SendToRelative } from "@/components/SendToRelative";
import { SourceList } from "@/components/SourceList";
import { StructuredData } from "@/components/StructuredData";
import { UrgentHelp } from "@/components/UrgentHelp";
import { contacts } from "@/content/contacts";
import { getScam, scamSlugs } from "@/content/scams";
import { searchTexts } from "@/content/search";
import { formatDate, toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";
import { CONTENT_DATE, SITE_NAME } from "@/lib/site";
import { describeSheet } from "@/lib/structured-data";
import styles from "./page.module.css";

const texts = {
  fr: {
    back: "Toutes les fiches",
    story: "Ce qui se passe",
    look: "À quoi cela ressemble",
    signs: "Ce qui doit vous alerter",
    never: "Ne faites jamais cela",
    do: "Les bons réflexes",
    lesson: "Faire la leçon",
    print: "Imprimer cette fiche",
    printFooter: "Un doute ? Info Escroqueries :",
    questions: "Vos questions",
    updated: "Fiche mise à jour le",
    sources: "Sources de cette fiche",
  },
  en: {
    back: "All the sheets",
    story: "What happens",
    look: "What it looks like",
    signs: "What should alert you",
    never: "Never do this",
    do: "Good habits",
    lesson: "Take the lesson",
    print: "Print this sheet",
    printFooter: "A doubt? Info Escroqueries helpline:",
    questions: "Your questions",
    updated: "Sheet updated on",
    sources: "Sources of this sheet",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return scamSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/arnaques/[slug]">): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = toLang(langParam);
  return toMetadata(lang, `/arnaques/${slug}`, searchTexts[slug][lang]);
}

export default async function ScamPage({ params }: PageProps<"/[lang]/arnaques/[slug]">) {
  const { lang: langParam, slug } = await params;
  const lang = toLang(langParam);
  const text = texts[lang];
  const scam = getScam(lang, slug);
  if (!scam) notFound();
  const { infoScam } = contacts[lang];
  const search = searchTexts[slug][lang];

  return (
    <div className="container page-main">
      <StructuredData items={describeSheet(lang, scam, search)} />
      <Link href={toPath(lang, "/arnaques")} className="back-link no-print">
        <Icon name="arrow" />
        {text.back}
      </Link>

      <article className={styles.sheet}>
        <h1>{scam.title}</h1>
        <p className="lead prose">{scam.summary}</p>
        <div className="button-row no-print">
          <Link href={toPath(lang, `/cours/${slug}`)} className="button">
            {text.lesson}
          </Link>
          <PrintButton label={text.print} isSecondary />
          <SendToRelative lang={lang} scam={scam} />
        </div>

        <div className={styles.scene}>
          <section className="prose">
            <h2>{text.story}</h2>
            {scam.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2>{text.look}</h2>
            <PersonalMessage lang={lang} message={scam.example} />
          </section>
        </div>

        {scam.addressLesson && <AddressLesson lang={lang} lesson={scam.addressLesson} />}

        <AdviceList kind="warning" title={text.signs} items={scam.warningSigns} />
        <AdvicePair>
          <AdviceList kind="never" title={text.never} items={scam.neverDo} />
          <AdviceList kind="do" title={text.do} items={scam.doInstead} />
        </AdvicePair>

        {/* Only on paper: the number to call, since the buttons are gone. */}
        <p className={styles.printFooter}>
          {text.printFooter} <strong>{infoScam.number}</strong> ({infoScam.price}). {SITE_NAME}
        </p>
      </article>

      <div className="no-print">
        <Questions title={text.questions} questions={search.questions} />
        <UrgentHelp lang={lang} />
        <section data-speech-skip>
          <h2>{text.sources}</h2>
          <SourceList ids={scam.sources} />
          <p>
            {text.updated} <time dateTime={CONTENT_DATE}>{formatDate(CONTENT_DATE, lang)}</time>.
          </p>
        </section>
      </div>
    </div>
  );
}
