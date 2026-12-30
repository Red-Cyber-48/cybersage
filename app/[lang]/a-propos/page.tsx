import type { Metadata } from "next";
import Link from "next/link";
import { AlertMark, DoMark, NeverMark } from "@/components/marks";
import { SourceList } from "@/components/SourceList";
import { sources, type SourceId } from "@/content/sources";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "À propos de ce site",
    description: "Pourquoi ce site existe, à qui il s’adresse, comment il a été pensé, et toutes ses sources officielles.",
    status: "C’est un projet étudiant, pas un service officiel.",
    whyTitle: "La question de départ",
    why: "Comment aider chacun à reconnaître et à éviter les arnaques du quotidien : le phishing (un faux message qui imite un organisme connu), le faux conseiller bancaire, les appels « Allô » et les faux SMS ?",
    whoTitle: "Pour qui ?",
    who: "Pour tous les adultes, à l’aise ou non avec le numérique. Un proche ou un établissement peut aussi s’en servir pour accompagner quelqu’un.",
    marksTitle: "Trois repères",
    marks: ["Méfiance : un signe d’arnaque", "Stop : à ne jamais faire", "Bon réflexe : à faire"],
    readTitle: "Un site lisible par tous",
    read: [
      "Le texte est grand, et vous pouvez encore l’agrandir dans les réglages.",
      "Les couleurs se choisissent : clair, sombre, ou contraste fort.",
      "Chaque leçon existe en « lecture facile », avec des phrases très courtes et des dessins.",
      "La police, Atkinson Hyperlegible Next, a été dessinée pour les personnes malvoyantes.",
      "Si votre appareil a une voix française, un bouton lit la page à voix haute.",
      "Tout le site s’utilise au clavier, et il n’y a jamais de limite de temps.",
    ],
    dataTitle: "Vos données",
    data: "Sans compte, rien ne quitte votre appareil.",
    dataLink: "Lire le détail",
    examplesTitle: "Les exemples",
    examples:
      "Tous les messages, les dialogues et les histoires sont inventés. Les numéros affichés dans ces exemples sont réservés à la fiction, et les adresses des faux sites ne mènent nulle part. « L’arnaque du jour », elle, décrit de vraies arnaques, avec sa source.",
    legalTitle: "Mentions légales",
    legal: [
      "Ce site est un projet étudiant, sans but commercial. Comme la loi le permet dans ce cas, le nom de son auteur n’est pas affiché.",
      "Hébergeur : Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis. Site : vercel.com.",
    ],
    sourcesTitle: "Les sources",
    sources:
      "Les conseils et les numéros viennent de sites officiels, consultés en décembre 2026. Les prix et les horaires peuvent changer : en cas de doute, ouvrez la page officielle.",
  },
  en: {
    title: "About this site",
    description: "Why this site exists, who it is for, how it was designed, and all its official sources.",
    status: "This is a student project, not an official service.",
    whyTitle: "The starting question",
    why: "How can we help everyone spot and avoid everyday scams: phishing (a fake message that imitates a well-known organisation), fake bank advisers, “Hello?” calls and fake texts?",
    whoTitle: "Who is it for?",
    who: "For all adults, comfortable with technology or not. A relative or an organisation can also use it to help someone. The numbers and official websites are French.",
    marksTitle: "Three marks",
    marks: ["Be careful: a sign of a scam", "Stop: never do this", "Good habit: do this"],
    readTitle: "A site everyone can read",
    read: [
      "The text is large, and you can make it larger in the settings.",
      "You choose the colours: light, dark, or high contrast.",
      "Each lesson has an “easy reading” version, with very short sentences and drawings.",
      "The typeface, Atkinson Hyperlegible Next, was designed for people with low vision.",
      "If your device has an English voice, a button reads the page aloud.",
      "The whole site works with a keyboard, and there is never a time limit.",
    ],
    dataTitle: "Your data",
    data: "Without an account, nothing leaves your device.",
    dataLink: "Read the details",
    examplesTitle: "The examples",
    examples:
      "All the messages, dialogues and stories are invented. The numbers shown in these examples are reserved for fiction, and the addresses of the fake sites lead nowhere. “Today’s scam” is different: it describes real scams, with their source.",
    legalTitle: "Legal notice",
    legal: [
      "This website is a student project, with no commercial purpose. French law allows its author not to show their name in this case.",
      "Host: Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States. Website: vercel.com.",
    ],
    sourcesTitle: "Sources",
    sources:
      "The advice and the numbers come from official French websites, consulted in December 2026. Prices and opening hours may change: if in doubt, open the official page.",
  },
};

const allSourceIds = Object.keys(sources) as SourceId[];

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/a-propos">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/a-propos", texts[lang]);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/a-propos">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">
        <strong>{text.status}</strong>
      </p>

      <div className="prose">
        <h2>{text.whyTitle}</h2>
        <p>{text.why}</p>
        <h2>{text.whoTitle}</h2>
        <p>{text.who}</p>
        <h2>{text.marksTitle}</h2>
      </div>
      <ul className={styles.marks}>
        {[AlertMark, NeverMark, DoMark].map((Mark, index) => (
          <li key={text.marks[index]}>
            <Mark />
            {text.marks[index]}
          </li>
        ))}
      </ul>

      <div className="prose">
        <h2>{text.readTitle}</h2>
        <ul>
          {text.read.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>{text.dataTitle}</h2>
        <p>
          {text.data} <Link href={toPath(lang, "/confidentialite")}>{text.dataLink}</Link>
        </p>

        <h2>{text.examplesTitle}</h2>
        <p>{text.examples}</p>

        <h2 id="mentions-legales">{text.legalTitle}</h2>
        {text.legal.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <h2 id="sources">{text.sourcesTitle}</h2>
        <p>{text.sources}</p>
        <SourceList ids={allSourceIds} />
      </div>
    </div>
  );
}
