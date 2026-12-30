import type { Metadata } from "next";
import { DoubtTool } from "@/components/DoubtTool";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: {
    title: "J’ai un doute",
    searchTitle: "J’ai un doute : est-ce une arnaque ?",
    description:
      "Un message ou un appel bizarre ? Répondez à trois questions, voyez le risque, et demandez l’avis d’un proche.",
  },
  en: {
    title: "I have a doubt",
    searchTitle: "Is it a scam? Check a message or a call",
    description:
      "A strange message or call? Answer three questions, see the risk, and ask someone close for their opinion.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/doute">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/doute", texts[lang]);
}

export default async function DoubtPage({ params }: PageProps<"/[lang]/doute">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <DoubtTool lang={lang} />
    </div>
  );
}
