import type { Metadata } from "next";
import { CardLinks } from "@/components/CardLinks";
import { LessonList } from "@/components/LessonList";
import { NextLesson } from "@/components/NextLesson";
import { scams, scamSlugs } from "@/content/scams";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: {
    title: "Cours",
    searchTitle: "Cours gratuits pour éviter les arnaques",
    description: `${scamSlugs.length} leçons gratuites pour reconnaître les arnaques du quotidien : une histoire, des pièges à trouver, les bons gestes et trois questions.`,
    all: "Toutes les leçons",
    habits: "Choisir ce qui me concerne",
    habitsDetail: "Les leçons utiles pour vous passeront en premier.",
  },
  en: {
    title: "Lessons",
    searchTitle: "Free lessons to avoid scams",
    description: `${scamSlugs.length} free lessons to spot everyday scams: a story, traps to find, the right steps and three questions.`,
    all: "All the lessons",
    habits: "Choose what concerns me",
    habitsDetail: "The lessons that are useful for you will come first.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/cours">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/cours", texts[lang]);
}

export default async function LessonsPage({ params }: PageProps<"/[lang]/cours">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];
  const titles = Object.fromEntries(scams[lang].map((scam) => [scam.slug, scam.title]));

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <NextLesson lang={lang} titles={titles} />

      <h2>{text.all}</h2>
      <LessonList lang={lang} titles={titles} />

      <CardLinks
        links={[
          {
            href: toPath(lang, "/mes-habitudes"),
            icon: "checklist",
            title: text.habits,
            detail: text.habitsDetail,
          },
        ]}
      />
    </div>
  );
}
