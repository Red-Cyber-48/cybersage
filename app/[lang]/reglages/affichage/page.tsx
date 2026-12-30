import type { Metadata } from "next";
import { BackLink } from "@/components/BackLink";
import { DisplaySettings } from "@/components/DisplaySettings";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: { title: "Affichage", description: "Touchez ce qui vous convient. La page change tout de suite." },
  en: { title: "Display", description: "Tap what suits you. The page changes at once." },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/reglages/affichage">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/reglages/affichage", texts[lang]);
}

export default async function DisplayPage({ params }: PageProps<"/[lang]/reglages/affichage">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <BackLink lang={lang} />
      <h1>{texts[lang].title}</h1>
      <p className="lead prose">{texts[lang].description}</p>
      <DisplaySettings lang={lang} />
    </div>
  );
}
