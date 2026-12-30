import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Quiz } from "@/components/Quiz";
import { quizSituations } from "@/content/quiz";
import { scams } from "@/content/scams";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: { title: "Arnaque ou normal ?", searchTitle: "Quiz : arnaque ou message normal ?", description: "Dix situations du quotidien, sans limite de temps. Chaque réponse est expliquée.", back: "Tous les exercices" },
  en: { title: "Scam or normal?", searchTitle: "Quiz: scam or normal message?", description: "Ten everyday situations, without a time limit. Every answer is explained.", back: "All the exercises" },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/entrainement/situations">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/entrainement/situations", texts[lang]);
}

export default async function SituationsPage({ params }: PageProps<"/[lang]/entrainement/situations">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <Link href={toPath(lang, "/entrainement")} className="back-link">
        <Icon name="arrow" />
        {text.back}
      </Link>
      <h1>{text.title}</h1>
      <Quiz
        lang={lang}
        situations={quizSituations[lang]}
        titles={Object.fromEntries(scams[lang].map((scam) => [scam.slug, scam.title]))}
      />
    </div>
  );
}
