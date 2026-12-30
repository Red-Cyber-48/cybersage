import type { Metadata } from "next";
import Link from "next/link";
import { IconMark } from "@/components/marks";
import type { IconName } from "@/components/icons";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";
import styles from "./page.module.css";

type Point = { icon: IconName; title: string; text: string };

const texts: Record<
  "fr" | "en",
  {
    title: string;
    searchTitle: string;
    description: string;
    lead: string;
    start: string;
    signIn: string;
    points: Point[];
    organisationTitle: string;
    organisation: string[];
    stepsTitle: string;
    steps: string[];
    trustTitle: string;
    trust: string;
    trustLink: string;
  }
> = {
  fr: {
    title: "Aider quelqu’un à éviter les arnaques",
    searchTitle: "Aider un proche à éviter les arnaques",
    description: "Suivez les progrès d’un proche ou d’un groupe, répondez à ses doutes et imprimez un rapport chaque mois.",
    lead: "Un parent, un ami, un groupe : vous voyez ce qui est acquis, et vous répondez en un geste quand quelqu’un hésite.",
    start: "Créer mon espace",
    signIn: "J’ai déjà un espace",
    points: [
      { icon: "question", title: "Répondre à ses doutes", text: "La personne vous envoie sa question, avec une photo de l’écran si besoin. Vous répondez « C’est bon » ou « Stop, appelle-moi »." },
      { icon: "checklist", title: "Voir ses progrès", text: "Les leçons validées, les notes, le temps de cours, et ce que la personne sait déjà faire." },
      { icon: "bell", title: "Recevoir une alerte", text: "Quand elle bloque plusieurs fois sur une leçon, ou quand elle ne vient plus depuis deux semaines." },
      { icon: "phone", title: "Être joignable", text: "Un bouton pour vous appeler apparaît chez elle, si vous donnez votre numéro." },
    ],
    organisationTitle: "Pour un établissement",
    organisation: [
      "Résidence, club, association, mairie, centre social : inscrivez vos élèves avec un simple prénom, et rangez-les dans plusieurs groupes.",
      "Un carnet de notes, un graphique des thèmes à retravailler, un rapport chaque mois, et un label à afficher quand le groupe a réussi.",
      "Nous vérifions chaque établissement à la main avant d’ouvrir son espace. Personne ne peut donc prendre son nom.",
    ],
    stepsTitle: "Comment commencer",
    steps: [
      "Créez votre espace avec votre e-mail.",
      "Ajoutez la personne avec son prénom. Vous recevez un numéro à dix chiffres.",
      "Donnez-lui sa carte. Elle écrit son numéro une fois, et c’est tout : ni e-mail, ni mot de passe.",
    ],
    trustTitle: "La personne sait toujours qui la suit",
    trust: "Votre nom s’affiche avant qu’elle accepte, puis dans « Mes proches ».",
    trustLink: "Vos données, en détail",
  },
  en: {
    title: "Help someone avoid scams",
    searchTitle: "Help someone close avoid scams",
    description: "Follow the progress of someone close or of a group, answer their doubts and print a report every month.",
    lead: "A parent, a friend, a group: you see what they have learned, and you answer with one tap when someone hesitates.",
    start: "Create my space",
    signIn: "I already have a space",
    points: [
      { icon: "question", title: "Answer their doubts", text: "The person sends you their question, with a photo of the screen if needed. You answer “It is fine” or “Stop, call me”." },
      { icon: "checklist", title: "See their progress", text: "The lessons passed, the grades, the study time, and what the person already knows how to do." },
      { icon: "bell", title: "Be notified", text: "When they get stuck on a lesson several times, or when they have not come for two weeks." },
      { icon: "phone", title: "Be reachable", text: "A button to call you appears on their side, if you give your number." },
    ],
    organisationTitle: "For an organisation",
    organisation: [
      "Care home, club, charity, town hall, community centre: register your students with just a first name, and sort them into several groups.",
      "A gradebook, a chart of the themes to work on, a report every month, and a label to display when the group has succeeded.",
      "We check every organisation by hand before opening its space, so nobody can use its name.",
    ],
    stepsTitle: "How to start",
    steps: [
      "Create your space with your e-mail address.",
      "Add the person with their first name. You get a ten-digit number.",
      "Give them their card. They write their number once, and that is all: no e-mail, no password.",
    ],
    trustTitle: "The person always knows who follows them",
    trust: "Your name is shown before they accept, then in “My people”.",
    trustLink: "Your data, in detail",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/accompagner">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/accompagner", texts[lang]);
}

export default async function HelpersPage({ params }: PageProps<"/[lang]/accompagner">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">{text.lead}</p>
      <div className="button-row">
        <Link href={toPath(lang, "/inscription")} className="button button-large">
          {text.start}
        </Link>
        <Link href={toPath(lang, "/connexion")} className="button button-secondary">
          {text.signIn}
        </Link>
      </div>

      <ul className={styles.points}>
        {text.points.map((point) => (
          <li key={point.title}>
            <IconMark icon={point.icon} className={styles.mark} />
            <div>
              <h2>{point.title}</h2>
              <p>{point.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className={styles.organisation}>
        <h2>{text.organisationTitle}</h2>
        {text.organisation.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="prose">
        <h2>{text.stepsTitle}</h2>
        <ol>
          {text.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <h2>{text.trustTitle}</h2>
        <p>
          {text.trust} <Link href={toPath(lang, "/confidentialite")}>{text.trustLink}</Link>
        </p>
      </section>
    </div>
  );
}
