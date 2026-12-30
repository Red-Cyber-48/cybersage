import type { Metadata } from "next";
import { BackLink } from "@/components/BackLink";
import { PeopleList } from "@/components/PeopleList";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: { title: "Mes proches", description: "Voir qui suit vos progrès, appeler un proche, ou inviter quelqu’un." },
  en: { title: "My people", description: "See who follows your progress, call someone, or invite them." },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/mes-proches">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/mes-proches", texts[lang]);
}

export default async function PeoplePage({ params }: PageProps<"/[lang]/mes-proches">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <BackLink lang={lang} />
      <PeopleList lang={lang} />
    </div>
  );
}
