import type { Metadata } from "next";
import { LessonPath } from "@/components/LessonPath";
import { scams, scamSlugs } from "@/content/scams";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: {
    title: "Mon chemin",
    searchTitle: "Cours gratuits pour éviter les arnaques",
    description: `${scamSlugs.length} leçons gratuites pour reconnaître les arnaques du quotidien : une histoire, des pièges à trouver, les bons gestes et trois questions.`,
  },
  en: {
    title: "My path",
    searchTitle: "Free lessons to avoid scams",
    description: `${scamSlugs.length} free lessons to spot everyday scams: a story, traps to find, the right steps and three questions.`,
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/cours">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/cours", texts[lang]);
}

export default async function LessonsPage({ params }: PageProps<"/[lang]/cours">) {
  const lang = toLang((await params).lang);
  const titles = Object.fromEntries(scams[lang].map((scam) => [scam.slug, scam.title]));

  return (
    <div className="container page-main">
      <LessonPath lang={lang} titles={titles} />
    </div>
  );
}
