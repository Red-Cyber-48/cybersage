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
  fr: { title: "Jouer à deux", description: "Dix situations à résoudre à deux, chacun son tour, sur le même appareil.", back: "Tous les exercices" },
  en: { title: "Play together", description: "Ten situations to solve together, taking turns on the same device.", back: "All the exercises" },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/entrainement/a-deux">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/entrainement/a-deux", texts[lang]);
}

export default async function DuoPage({ params }: PageProps<"/[lang]/entrainement/a-deux">) {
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
        isDuo
      />
    </div>
  );
}
