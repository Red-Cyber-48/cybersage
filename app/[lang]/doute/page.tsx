import type { Metadata } from "next";
import { DoubtTool } from "@/components/DoubtTool";
import { toLang } from "@/lib/i18n";

const texts = {
  fr: {
    title: "J’ai un doute",
    description:
      "Un message ou un appel bizarre ? Répondez à trois questions, voyez le risque, et demandez l’avis d’un proche.",
  },
  en: {
    title: "I have a doubt",
    description:
      "A strange message or call? Answer three questions, see the risk, and ask someone close for their opinion.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/doute">): Promise<Metadata> {
  return texts[toLang((await params).lang)];
}

export default async function DoubtPage({ params }: PageProps<"/[lang]/doute">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <DoubtTool lang={lang} />
    </div>
  );
}
