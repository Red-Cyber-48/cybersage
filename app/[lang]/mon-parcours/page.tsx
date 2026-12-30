import type { Metadata } from "next";
import { MyProgress } from "@/components/MyProgress";
import { scams } from "@/content/scams";
import { skills } from "@/content/skills";
import { toLang } from "@/lib/i18n";

const texts = {
  fr: { title: "Mon parcours", description: "Vos leçons, vos badges et vos diplômes." },
  en: { title: "My progress", description: "Your lessons, your badges and your certificates." },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/mon-parcours">): Promise<Metadata> {
  return texts[toLang((await params).lang)];
}

export default async function ProgressPage({ params }: PageProps<"/[lang]/mon-parcours">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <MyProgress
        lang={lang}
        titles={Object.fromEntries(scams[lang].map((scam) => [scam.slug, scam.title]))}
        skills={skills[lang]}
      />
    </div>
  );
}
