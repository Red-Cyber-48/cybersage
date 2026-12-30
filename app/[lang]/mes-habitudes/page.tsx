import type { Metadata } from "next";
import { BackLink } from "@/components/BackLink";
import { HabitsForm } from "@/components/HabitsForm";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: {
    title: "Ce qui me concerne",
    lead: "Cochez ce qui fait partie de votre vie. Les leçons les plus utiles pour vous passeront en premier, et les autres resteront à découvrir ensuite.",
  },
  en: {
    title: "What concerns me",
    lead: "Tick what is part of your life. The most useful lessons for you will come first, and the others will still be there afterwards.",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/mes-habitudes">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/mes-habitudes", { ...texts[lang], description: texts[lang].lead });
}

export default async function HabitsPage({ params }: PageProps<"/[lang]/mes-habitudes">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <BackLink lang={lang} />
      <h1>{texts[lang].title}</h1>
      <p className="lead prose">{texts[lang].lead}</p>
      <HabitsForm lang={lang} />
    </div>
  );
}
