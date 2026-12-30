import type { Metadata } from "next";
import Link from "next/link";
import { Diploma } from "@/components/Diploma";
import { Icon } from "@/components/icons";
import { scamSlugs } from "@/content/scams";
import { skills } from "@/content/skills";
import { toLang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: { title: "Mon diplôme", back: "Mon parcours" },
  en: { title: "My certificate", back: "My progress" },
};

export const dynamicParams = false;

export function generateStaticParams() {
  // "complet" is the certificate of the whole course.
  return [...scamSlugs, "complet"].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/diplome/[slug]">): Promise<Metadata> {
  return { title: texts[toLang((await params).lang)].title, robots: { index: false } };
}

export default async function DiplomaPage({ params }: PageProps<"/[lang]/diplome/[slug]">) {
  const { lang: langParam, slug } = await params;
  const lang = toLang(langParam);
  return (
    <div className="container page-main">
      <Link href={toPath(lang, "/mon-parcours")} className="back-link no-print">
        <Icon name="arrow" />
        {texts[lang].back}
      </Link>
      <Diploma lang={lang} slug={slug} skill={skills[lang][slug]} />
    </div>
  );
}
