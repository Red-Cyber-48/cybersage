import type { Metadata } from "next";
import { stories } from "@/content/stories";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "Trois histoires",
    searchTitle: "Trois histoires d’arnaques, pour en parler",
    description: "Trois histoires inventées, mais qui ressemblent à la vraie vie, pour parler des arnaques sans honte.",
    invented: "Ces trois histoires sont inventées. Elles ressemblent à ce qui arrive tous les jours, à tout âge.",
  },
  en: {
    title: "Three stories",
    searchTitle: "Three scam stories, to talk about them",
    description: "Three invented stories that feel like real life, to talk about scams without shame.",
    invented: "These three stories are invented. They look like what happens every day, at any age.",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/histoires">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/histoires", texts[lang]);
}

export default async function StoriesPage({ params }: PageProps<"/[lang]/histoires">) {
  const lang = toLang((await params).lang);

  return (
    <div className="container page-main">
      <h1>{texts[lang].title}</h1>
      <p className="lead prose">
        <strong>{texts[lang].invented}</strong>
      </p>
      {stories[lang].map((story) => (
        <article key={story.title} className={styles.story}>
          <h2>{story.title}</h2>
          <div>
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className={styles.lesson}>{story.lesson}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
