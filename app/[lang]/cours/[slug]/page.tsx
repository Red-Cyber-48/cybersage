import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Lesson } from "@/components/Lesson";
import { easyLessons } from "@/content/easy-lessons";
import { fullLessons } from "@/content/full-lessons";
import { lessonQuestions } from "@/content/lessons";
import { getScam, scams, scamSlugs } from "@/content/scams";
import { skills } from "@/content/skills";
import { toLang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return scamSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/cours/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const scam = getScam(toLang(lang), slug);
  const prefix = lang === "fr" ? "Leçon : " : "Lesson: ";
  return { title: prefix + scam?.title, description: scam?.summary };
}

export default async function LessonPage({ params }: PageProps<"/[lang]/cours/[slug]">) {
  const { lang: langParam, slug } = await params;
  const lang = toLang(langParam);
  const scam = getScam(lang, slug);
  if (!scam) notFound();

  return (
    <div className="container page-main">
      <Link href={toPath(lang, "/cours")} className="back-link">
        <Icon name="arrow" />
        {lang === "fr" ? "Toutes les leçons" : "All the lessons"}
      </Link>
      <Lesson
        lang={lang}
        scam={scam}
        easy={easyLessons[lang][slug]}
        full={fullLessons[slug]?.[lang]}
        questions={lessonQuestions[lang][slug]}
        skill={skills[lang][slug]}
        titles={Object.fromEntries(scams[lang].map((item) => [item.slug, item.title]))}
      />
    </div>
  );
}
