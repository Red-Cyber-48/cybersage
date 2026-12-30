import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { toLang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "M’entraîner",
    description: "Trois exercices sans limite de temps : dix situations, un téléphone d’essai, et une partie à deux.",
    lead: "Choisissez un exercice. Aucun n’a de limite de temps.",
    exercises: [
      { href: "/entrainement/situations", icon: "checklist", title: "Arnaque ou normal ?", detail: "Dix situations, et une explication après chaque réponse." },
      { href: "/entrainement/telephone", icon: "phone", title: "Le téléphone d’essai", detail: "Il sonne, il reçoit des messages. Vous décidez." },
      { href: "/entrainement/a-deux", icon: "people", title: "Jouer à deux", detail: "Avec un enfant, un ami, un voisin. Chacun son tour." },
    ],
  },
  en: {
    title: "Practise",
    description: "Three exercises without a time limit: ten situations, a practice phone, and a game for two.",
    lead: "Choose an exercise. None of them has a time limit.",
    exercises: [
      { href: "/entrainement/situations", icon: "checklist", title: "Scam or normal?", detail: "Ten situations, with an explanation after each answer." },
      { href: "/entrainement/telephone", icon: "phone", title: "The practice phone", detail: "It rings, it receives messages. You decide." },
      { href: "/entrainement/a-deux", icon: "people", title: "Play together", detail: "With a child, a friend, a neighbour. Take turns." },
    ],
  },
} satisfies Record<string, { exercises: { href: string; icon: IconName; title: string; detail: string }[] } & Record<string, unknown>>;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/entrainement">): Promise<Metadata> {
  const text = texts[toLang((await params).lang)];
  return { title: text.title, description: text.description };
}

export default async function TrainingPage({ params }: PageProps<"/[lang]/entrainement">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">{text.lead}</p>
      <ul className={styles.exercises}>
        {text.exercises.map((exercise) => (
          <li key={exercise.href}>
            <Link href={toPath(lang, exercise.href)}>
              <Icon name={exercise.icon} className={styles.icon} />
              <span className={styles.name}>{exercise.title}</span>
              <span className={styles.detail}>{exercise.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
