import type { Metadata } from "next";
import Link from "next/link";
import { DailyMessageCard } from "@/components/DailyMessageCard";
import { HomeTry } from "@/components/HomeTry";
import { HomeNext } from "@/components/HomeNext";
import { Icon } from "@/components/icons";
import { PathPreview } from "@/components/PathPreview";
import { SendToRelative } from "@/components/SendToRelative";
import { Stop } from "@/components/Stop";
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
    title: "Repérez les arnaques, pas à pas.",
    lead: "Cinq minutes par étape, à votre rythme.",
    doubt: "J’ai un doute",
    urgent: "Je me suis fait avoir",
    helpTitle: "Vous accompagnez quelqu’un ?",
    help: "Suivez ses progrès et répondez à ses questions.",
    helpLink: "Voir comment ça marche",
    sendTitle: "Vous pensez à quelqu’un ?",
    send: "Envoyez-lui le site. Ajoutez un mot à vous, pour montrer que le message vient vraiment de vous.",
  },
  en: {
    title: "Spot scams, step by step.",
    lead: "Five minutes a step, at your own pace.",
    doubt: "I have a doubt",
    urgent: "I’ve been scammed",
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
    <div className={styles.home}>
      <StructuredData items={describeSite(lang)} />
      <div className={styles.top}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.intro}>
            <h1>{text.title}</h1>
            <p className="lead">{text.lead}</p>
            {/* On a wide screen, both are in the menu, just above. */}
            <ul className={styles.help}>
              <li>
                <Link href={toPath(lang, "/doute")} className={styles.doubt}>
                  <Icon name="question" />
                  {text.doubt}
                </Link>
              </li>
              <li>
                <Link href={toPath(lang, "/urgence")} className={styles.urgent}>
                  <Icon name="phone" />
                  {text.urgent}
                </Link>
              </li>
            </ul>
          </div>
          <HomeNext lang={lang} titles={titles} />
          <div className={`${styles.item} ${styles.try}`}>
            <Stop icon="sms" state="review" className={styles.stop} />
            <HomeTry lang={lang} situation={quizSituations[lang][0]} />
          </div>
        </div>
      </div>
      <PathPreview lang={lang} />

      <div className="container">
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
    </div>
  );
}
