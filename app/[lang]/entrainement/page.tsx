import type { Metadata } from "next";
import { CardLinks, type CardLink } from "@/components/CardLinks";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: {
    title: "Exercices",
    searchTitle: "Exercices pour repérer les arnaques",
    description: "Trois exercices sans limite de temps : dix situations, un téléphone d’essai, et une partie à deux.",
    lead: "Choisissez un exercice. Prenez tout votre temps.",
    exercises: [
      { href: "/entrainement/situations", icon: "checklist", title: "Arnaque ou normal ?", detail: "Dix situations, et une explication après chaque réponse." },
      { href: "/entrainement/telephone", icon: "phone", title: "Le téléphone d’essai", detail: "Il sonne, il reçoit des messages. Vous décidez." },
      { href: "/entrainement/a-deux", icon: "people", title: "Jouer à deux", detail: "Avec un enfant, un ami, un voisin. Chacun son tour." },
    ],
  },
  en: {
    title: "Exercises",
    searchTitle: "Exercises to spot scams",
    description: "Three exercises without a time limit: ten situations, a practice phone, and a game for two.",
    lead: "Choose an exercise. Take all the time you need.",
    exercises: [
      { href: "/entrainement/situations", icon: "checklist", title: "Scam or normal?", detail: "Ten situations, with an explanation after each answer." },
      { href: "/entrainement/telephone", icon: "phone", title: "The practice phone", detail: "It rings, it receives messages. You decide." },
      { href: "/entrainement/a-deux", icon: "people", title: "Play together", detail: "With a child, a friend, a neighbour. Take turns." },
    ],
  },
} satisfies Record<string, { exercises: CardLink[] } & Record<string, unknown>>;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/entrainement">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/entrainement", texts[lang]);
}

export default async function TrainingPage({ params }: PageProps<"/[lang]/entrainement">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">{text.lead}</p>
      <CardLinks
        links={text.exercises.map((exercise) => ({ ...exercise, href: toPath(lang, exercise.href) }))}
      />
    </div>
  );
}
