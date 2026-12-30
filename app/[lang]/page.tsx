import Link from "next/link";
import { DailyMessageCard } from "@/components/DailyMessageCard";
import { HomeTry } from "@/components/HomeTry";
import { Icon } from "@/components/icons";
import { NextLesson } from "@/components/NextLesson";
import { dailyMessages } from "@/content/daily-messages";
import { quizSituations } from "@/content/quiz";
import { scams } from "@/content/scams";
import { toLang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "Apprenez à repérer les arnaques, cinq minutes à la fois.",
    lead: "Des leçons courtes, des exemples concrets, et de l’aide tout de suite si vous avez un doute.",
    doubt: "J’ai un doute",
    doubtDetail: "Un message ou un appel vous semble bizarre ? Vérifions ensemble.",
    practise: "M’entraîner",
    practiseDetail: "Seul, à deux, ou sur un téléphone d’essai.",
    urgent: "Je me suis fait avoir",
    urgentDetail: "Quoi faire, dans l’ordre.",
    helpTitle: "Vous accompagnez quelqu’un ?",
    help: "Un parent, un ami, les résidents d’un établissement : suivez leurs progrès et répondez à leurs questions.",
    helpLink: "Voir comment ça marche",
  },
  en: {
    title: "Learn to spot scams, five minutes at a time.",
    lead: "Short lessons, real-life examples, and help right away if you have a doubt.",
    doubt: "I have a doubt",
    doubtDetail: "Does a message or a call feel strange? Let’s check it together.",
    practise: "Practise",
    practiseDetail: "Alone, with someone, or on a practice phone.",
    urgent: "I’ve been scammed",
    urgentDetail: "What to do, in order.",
    helpTitle: "Are you helping someone?",
    help: "A parent, a friend, the residents of a care home: follow their progress and answer their questions.",
    helpLink: "See how it works",
  },
};

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];
  const titles = Object.fromEntries(scams[lang].map((scam) => [scam.slug, scam.title]));

  return (
    <div className="container">
      <div className={styles.hero}>
        <div className={styles.intro}>
          <h1>{text.title}</h1>
          <p className="lead">{text.lead}</p>
          <NextLesson lang={lang} titles={titles} />
        </div>
        <div className={styles.try}>
          <HomeTry lang={lang} situation={quizSituations[lang][0]} />
        </div>
      </div>

      <ul className={styles.actions}>
        <li className={styles.doubt}>
          <Link href={toPath(lang, "/doute")}>
            <Icon name="question" className={styles.icon} />
            <span className={styles.name}>{text.doubt}</span>
            <span>{text.doubtDetail}</span>
          </Link>
        </li>
        <li className={styles.practise}>
          <Link href={toPath(lang, "/entrainement")}>
            <Icon name="checklist" className={styles.icon} />
            <span className={styles.name}>{text.practise}</span>
            <span>{text.practiseDetail}</span>
          </Link>
        </li>
        <li className={styles.urgent}>
          <Link href={toPath(lang, "/urgence")}>
            <Icon name="phone" className={styles.icon} />
            <span className={styles.name}>{text.urgent}</span>
            <span>{text.urgentDetail}</span>
          </Link>
        </li>
      </ul>

      <DailyMessageCard lang={lang} messages={dailyMessages[lang]} />

      <section className={styles.help}>
        <h2>{text.helpTitle}</h2>
        <p>{text.help}</p>
        <Link href={toPath(lang, "/accompagner")} className="button button-secondary">
          {text.helpLink}
        </Link>
      </section>
    </div>
  );
}
