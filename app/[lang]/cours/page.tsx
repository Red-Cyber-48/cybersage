import type { Metadata } from "next";
import Link from "next/link";
import { LessonList } from "@/components/LessonList";
import { NextLesson } from "@/components/NextLesson";
import { scams, scamSlugs } from "@/content/scams";
import { toLang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: {
    title: "Apprendre",
    description: `${scamSlugs.length} leçons de cinq minutes pour reconnaître les arnaques du quotidien, avec trois questions à la fin.`,
    lead: `${scamSlugs.length} leçons de cinq minutes. Touchez le bouton, on s’occupe du reste.`,
    all: "Toutes les leçons",
    habits: "Choisir ce qui me concerne",
    habitsDetail: "Indiquez ce que vous utilisez : les leçons les plus utiles pour vous passeront en premier.",
  },
  en: {
    title: "Learn",
    description: `${scamSlugs.length} five-minute lessons to spot everyday scams, with three questions at the end.`,
    lead: `${scamSlugs.length} five-minute lessons. Tap the button, we take care of the rest.`,
    all: "All the lessons",
    habits: "Choose what concerns me",
    habitsDetail: "Tell us what you use: the most useful lessons for you will come first.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/cours">): Promise<Metadata> {
  const text = texts[toLang((await params).lang)];
  return { title: text.title, description: text.description };
}

export default async function LessonsPage({ params }: PageProps<"/[lang]/cours">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];
  const titles = Object.fromEntries(scams[lang].map((scam) => [scam.slug, scam.title]));

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">{text.lead}</p>
      <NextLesson lang={lang} titles={titles} />

      <h2>{text.all}</h2>
      <LessonList lang={lang} titles={titles} />

      <p className="prose">{text.habitsDetail}</p>
      <Link href={toPath(lang, "/mes-habitudes")} className="button button-secondary">
        {text.habits}
      </Link>
    </div>
  );
}
