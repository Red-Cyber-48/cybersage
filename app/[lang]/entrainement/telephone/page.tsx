import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { PhoneSimulator } from "@/components/PhoneSimulator";
import { phoneEvents } from "@/content/simulator";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: { title: "Le téléphone d’essai", description: "Un téléphone fictif qui reçoit de faux SMS, appels et e-mails, pour s’entraîner sans risque.", back: "Tous les exercices" },
  en: { title: "The practice phone", description: "A pretend phone that receives fake texts, calls and e-mails, to practise without any risk.", back: "All the exercises" },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/entrainement/telephone">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/entrainement/telephone", texts[lang]);
}

export default async function PracticePhonePage({ params }: PageProps<"/[lang]/entrainement/telephone">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <Link href={toPath(lang, "/entrainement")} className="back-link">
        <Icon name="arrow" />
        {text.back}
      </Link>
      <h1>{text.title}</h1>
      <PhoneSimulator lang={lang} events={phoneEvents[lang]} />
    </div>
  );
}
