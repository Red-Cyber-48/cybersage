import type { Metadata } from "next";
import Link from "next/link";
import { DailyMessageCard } from "@/components/DailyMessageCard";
import { HomeTry } from "@/components/HomeTry";
import { Icon } from "@/components/icons";
import { NextLesson } from "@/components/NextLesson";
import { SendToRelative } from "@/components/SendToRelative";
import { StructuredData } from "@/components/StructuredData";
import { dailyMessages } from "@/content/daily-messages";
import { quizSituations } from "@/content/quiz";
import { scams } from "@/content/scams";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";
import { siteDescription, siteTitle } from "@/lib/site";
import { describeSite } from "@/lib/structured-data";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "Repérez les arnaques, cinq minutes à la fois.",
    lead: "Une histoire, des pièges à trouver, trois questions. À votre rythme.",
    doubt: "J’ai un doute",
    doubtDetail: "Un message bizarre ? Vérifions ensemble.",
    practise: "M’entraîner",
    practiseDetail: "Seul, à deux, ou sur un téléphone d’essai.",
    urgent: "Je me suis fait avoir",
    urgentDetail: "Quoi faire, dans l’ordre.",
    helpTitle: "Vous accompagnez quelqu’un ?",
    help: "Suivez ses progrès et répondez à ses questions.",
    helpLink: "Voir comment ça marche",
    sendTitle: "Vous pensez à quelqu’un ?",
    send: "Envoyez-lui le site. Ajoutez un mot à vous, pour montrer que le message vient vraiment de vous.",
  },
  en: {
    title: "Spot scams, five minutes at a time.",
    lead: "A story, traps to find, three questions. At your own pace.",
    doubt: "I have a doubt",
    doubtDetail: "A strange message? Let’s check it together.",
    practise: "Practise",
    practiseDetail: "Alone, with someone, or on a practice phone.",
    urgent: "I’ve been scammed",
    urgentDetail: "What to do, in order.",
    helpTitle: "Are you helping someone?",
    help: "Follow their progress and answer their questions.",
    helpLink: "See how it works",
    sendTitle: "Thinking of someone?",
    send: "Send them the site. Add a few words of your own, to show that the message really comes from you.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return {
    ...toMetadata(lang, "/", { title: siteTitle[lang], description: siteDescription[lang] }),
    // The name of the site is already in this title.
    title: { absolute: siteTitle[lang] },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];
  const titles = Object.fromEntries(scams[lang].map((scam) => [scam.slug, scam.title]));

  return (
    <div className="container">
      <StructuredData items={describeSite(lang)} />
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

      <div className={styles.others}>
        <section>
          <h2>{text.sendTitle}</h2>
          <p>{text.send}</p>
          <SendToRelative lang={lang} />
        </section>
        <section>
          <h2>{text.helpTitle}</h2>
          <p>{text.help}</p>
          <Link href={toPath(lang, "/accompagner")} className="button button-secondary">
            {text.helpLink}
          </Link>
        </section>
      </div>
    </div>
  );
}
