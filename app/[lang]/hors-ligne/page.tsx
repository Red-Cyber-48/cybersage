import type { Metadata } from "next";
import Link from "next/link";
import { toLang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: {
    title: "Pas de connexion",
    text: "Cette page a besoin d’internet. Vos leçons, l’entraînement et les gestes d’urgence marchent quand même.",
    lessons: "Continuer mes leçons",
    urgent: "Voir les gestes d’urgence",
  },
  en: {
    title: "No connection",
    text: "This page needs the internet. Your lessons, the exercises and the emergency steps still work.",
    lessons: "Continue my lessons",
    urgent: "See the emergency steps",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/hors-ligne">): Promise<Metadata> {
  return { title: texts[toLang((await params).lang)].title, robots: { index: false } };
}

/** Shown by public/sw.js when a page is neither online nor saved on the device. */
export default async function OfflinePage({ params }: PageProps<"/[lang]/hors-ligne">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];
  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">{text.text}</p>
      <div className="button-row">
        <Link href={toPath(lang, "/cours")} className="button">
          {text.lessons}
        </Link>
        <Link href={toPath(lang, "/urgence")} className="button button-danger">
          {text.urgent}
        </Link>
      </div>
    </div>
  );
}
