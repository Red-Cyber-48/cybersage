import type { Metadata } from "next";
import Link from "next/link";
import { IconMark } from "@/components/marks";
import type { IconName } from "@/components/icons";
import { PrintButton } from "@/components/PrintButton";
import { Questions } from "@/components/Questions";
import { SendToRelative } from "@/components/SendToRelative";
import { quizSituations } from "@/content/quiz";
import { scamSlugs } from "@/content/scams";
import { sources } from "@/content/sources";
import { toLang, type Translated } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import styles from "./page.module.css";

type PresentationText = {
  title: string;
  searchTitle: string;
  description: string;
  lead: string;
  try: string;
  print: string;
  figures: [figure: string | number, label: string][];
  contentTitle: string;
  content: { icon: IconName; title: string; text: string }[];
  workshopTitle: string;
  workshopLead: string;
  workshop: [duration: string, title: string, text: string, href: string][];
  questionsTitle: string;
  questions: { question: string; answer: string }[];
  followTitle: string;
  follow: string;
  followLink: string;
};

const sourceCount = Object.keys(sources).length;

const texts: Translated<PresentationText> = {
  fr: {
    title: "Faire connaître ce site",
    searchTitle: "Atelier anti-arnaque gratuit pour associations et mairies",
    description:
      "Un site gratuit pour apprendre à éviter les arnaques, et un atelier d’une heure prêt à animer dans une association, une mairie, une bibliothèque ou un club.",
    lead: "Cyber-Sage est un site gratuit pour apprendre à reconnaître les arnaques du quotidien. Il s’utilise seul, en famille ou en groupe.",
    try: "Essayer le site",
    print: "Imprimer cette page",
    figures: [
      [scamSlugs.length, "leçons, chacune sur une arnaque"],
      [quizSituations.fr.length, "situations pour s’entraîner"],
      [sourceCount, "pages officielles citées"],
      ["0 €", "et aucune publicité"],
    ],
    contentTitle: "Ce que l’on y trouve",
    content: [
      { icon: "book", title: "Apprendre", text: "Des leçons en petites étapes : une histoire, des pièges à trouver, les bons gestes, trois questions." },
      { icon: "question", title: "Vérifier un message", text: "Un message bizarre ? Trois questions suffisent pour voir le risque." },
      { icon: "phone", title: "Réagir", text: "Après une arnaque : quoi faire, dans l’ordre, avec les numéros officiels." },
      { icon: "print", title: "Imprimer", text: "Des fiches sur papier, dont une à garder près du téléphone." },
    ],
    workshopTitle: "Un atelier d’une heure, prêt à animer",
    workshopLead: "Il faut un écran que tout le monde voit, et internet. Personne n’a besoin de créer un compte.",
    workshop: [
      ["10 min", "Parler", "Lisez une des trois histoires à voix haute. Demandez : « Et vous, qu’auriez-vous fait ? »", "/histoires"],
      ["20 min", "Apprendre", "Faites ensemble la leçon sur le faux SMS. Chacun montre les pièges qu’il voit.", "/cours/faux-sms"],
      ["20 min", "Jouer", "Lancez les dix situations. Le groupe vote à main levée : arnaque ou normal ?", "/entrainement/situations"],
      ["10 min", "Emporter", "Donnez à chacun la fiche à garder près du téléphone, à compléter sur place.", "/fiche"],
    ],
    questionsTitle: "Vos questions",
    questions: [
      { question: "Est-ce vraiment gratuit ?", answer: "Oui. Le site n’a ni abonnement, ni publicité, et il ne vend rien." },
      { question: "Qui a fait ce site ?", answer: "C’est un projet étudiant, pas un service officiel. Les conseils viennent de sites officiels, cités sous chaque fiche." },
      { question: "Faut-il créer un compte ?", answer: "Non. Sans compte, tout le contenu est ouvert, et rien ne quitte l’appareil." },
      { question: "Peut-on l’utiliser quand on voit mal ?", answer: "Oui. Le texte s’agrandit, les contrastes se règlent, et chaque leçon existe en « lecture facile ». Si l’appareil a une voix française, un bouton lit la page." },
    ],
    followTitle: "Suivre un groupe dans la durée",
    follow: "Un établissement peut aussi inscrire ses élèves, voir leurs progrès et imprimer un rapport chaque mois.",
    followLink: "Voir l’espace de suivi",
  },
  en: {
    title: "Tell others about this website",
    searchTitle: "Free anti-scam workshop for charities and town halls",
    description:
      "A free website to learn how to avoid scams, and a one-hour workshop ready to run in a charity, a town hall, a library or a club.",
    lead: "Cyber-Sage is a free website to learn how to recognise everyday scams. Use it alone, with your family or in a group.",
    try: "Try the website",
    print: "Print this page",
    figures: [
      [scamSlugs.length, "lessons, each about one scam"],
      [quizSituations.en.length, "situations to practise with"],
      [sourceCount, "official pages quoted"],
      ["€0", "and no advertising"],
    ],
    contentTitle: "What you will find",
    content: [
      { icon: "book", title: "Learn", text: "Step-by-step lessons: a story, traps to find, the right steps, three questions." },
      { icon: "question", title: "Check a message", text: "A strange message? Three questions are enough to see the risk." },
      { icon: "phone", title: "React", text: "After a scam: what to do, in order, with the official French numbers." },
      { icon: "print", title: "Print", text: "Sheets on paper, including one to keep by the phone." },
    ],
    workshopTitle: "A one-hour workshop, ready to run",
    workshopLead: "You need a screen that everyone can see, and the internet. Nobody has to create an account.",
    workshop: [
      ["10 min", "Talk", "Read one of the three stories aloud. Ask: “What would you have done?”", "/histoires"],
      ["20 min", "Learn", "Take the lesson about the fake text together. Everyone points out the traps they see.", "/cours/faux-sms"],
      ["20 min", "Play", "Start the ten situations. The group votes with raised hands: scam or normal?", "/entrainement/situations"],
      ["10 min", "Take home", "Give everyone the sheet to keep by the phone, and fill it in together.", "/fiche"],
    ],
    questionsTitle: "Your questions",
    questions: [
      { question: "Is it really free?", answer: "Yes. The website has no subscription and no advertising, and it sells nothing." },
      { question: "Who made this website?", answer: "It is a student project, not an official service. The advice comes from official French websites, quoted under each sheet." },
      { question: "Do we need an account?", answer: "No. Without an account, all the content is open, and nothing leaves the device." },
      { question: "Can people with low vision use it?", answer: "Yes. The text can be enlarged, the contrast can be changed, and each lesson has an “easy reading” version. If the device has an English voice, a button reads the page." },
    ],
    followTitle: "Follow a group over time",
    follow: "An organisation can also register its students, see their progress and print a report every month.",
    followLink: "See the follow-up space",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/presentation">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/presentation", texts[lang]);
}

/** For someone who wants to introduce the site to a charity, a town hall or a club. */
export default async function PresentationPage({ params }: PageProps<"/[lang]/presentation">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className={`container page-main ${styles.page}`}>
      <h1 className="no-print">{text.title}</h1>
      {/* On paper, the name and the address of the site replace the title. */}
      <p className={styles.printTitle}>
        <strong>{SITE_NAME}</strong> {new URL(toPath(lang, "/"), SITE_URL).href}
      </p>
      <p className="lead prose">{text.lead}</p>
      <div className="button-row no-print">
        <Link href={toPath(lang, "/")} className="button">
          {text.try}
        </Link>
        <SendToRelative lang={lang} isPresentation />
        <PrintButton label={text.print} isSecondary />
      </div>

      <ul className={styles.figures}>
        {text.figures.map(([figure, label]) => (
          <li key={label}>
            <strong>{figure}</strong> {label}
          </li>
        ))}
      </ul>

      <h2>{text.contentTitle}</h2>
      <ul className={styles.content}>
        {text.content.map((item) => (
          <li key={item.title}>
            <IconMark icon={item.icon} className={styles.mark} />
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className={styles.workshop}>
        <h2>{text.workshopTitle}</h2>
        <p>{text.workshopLead}</p>
        <ol>
          {text.workshop.map(([duration, title, detail, href]) => (
            <li key={title}>
              <span className={styles.duration}>{duration}</span>
              <div>
                <h3>
                  <Link href={toPath(lang, href)}>{title}</Link>
                </h3>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="no-print">
        <Questions title={text.questionsTitle} questions={text.questions} />
        <section className="prose">
          <h2>{text.followTitle}</h2>
          <p>{text.follow}</p>
          <Link href={toPath(lang, "/accompagner")} className="button button-secondary">
            {text.followLink}
          </Link>
        </section>
      </div>
    </div>
  );
}
