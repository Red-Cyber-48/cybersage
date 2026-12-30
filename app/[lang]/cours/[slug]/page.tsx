import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Lesson } from "@/components/Lesson";
import { StructuredData } from "@/components/StructuredData";
import { easyLessons } from "@/content/easy-lessons";
import { fullLessons } from "@/content/full-lessons";
import { lessonQuestions } from "@/content/lessons";
import { getScam, scams, scamSlugs } from "@/content/scams";
import { skills } from "@/content/skills";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";
import { describeLesson } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return scamSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/cours/[slug]">): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = toLang(langParam);
  const scam = getScam(lang, slug);
  return toMetadata(lang, `/cours/${slug}`, {
    title: (lang === "fr" ? "Leçon : " : "Lesson: ") + scam?.title,
    description:
      lang === "fr"
        ? `Leçon gratuite pour ${skills.fr[slug]} : une histoire, des pièges à trouver, les bons gestes et trois questions.`
        : `Free lesson to learn how to ${skills.en[slug]}: a story, traps to find, the right steps and three questions.`,
  });
}

export default async function LessonPage({ params }: PageProps<"/[lang]/cours/[slug]">) {
  const { lang: langParam, slug } = await params;
  const lang = toLang(langParam);
  const scam = getScam(lang, slug);
  if (!scam) notFound();

  return (
    <div className="container page-main">
      <StructuredData items={describeLesson(lang, scam, skills[lang][slug])} />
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
