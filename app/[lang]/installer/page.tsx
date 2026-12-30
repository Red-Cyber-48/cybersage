import type { Metadata } from "next";
import { BackLink } from "@/components/BackLink";
import { InstallButton } from "@/components/InstallButton";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "Mettre le site sur mon écran",
    description: "Comment ajouter Cyber-Sage à l’écran d’accueil d’un iPhone, d’un téléphone Android ou d’un ordinateur.",
    lead: "Le site devient un petit dessin sur votre écran, comme une application. Il s’ouvre d’un geste, même sans internet.",
    button: "L’ajouter maintenant",
    guides: [
      {
        title: "Sur un iPhone ou un iPad",
        steps: [
          "Ouvrez ce site avec Safari.",
          "Touchez le bouton Partager : un carré avec une flèche vers le haut.",
          "Faites défiler, puis touchez « Sur l’écran d’accueil ».",
          "Touchez « Ajouter ».",
        ],
      },
      {
        title: "Sur un téléphone Android",
        steps: [
          "Ouvrez ce site avec Chrome.",
          "Touchez les trois points, en haut à droite.",
          "Touchez « Ajouter à l’écran d’accueil », ou « Installer l’application ».",
          "Confirmez.",
        ],
      },
      {
        title: "Sur un ordinateur",
        steps: [
          "Ouvrez ce site avec Chrome ou Edge.",
          "Cliquez sur le petit écran avec une flèche, au bout de la barre d’adresse.",
          "Cliquez sur « Installer ».",
        ],
      },
    ],
    help: "Cela ne marche pas ? Montrez cette page à un proche. Les mots peuvent changer un peu selon les appareils.",
  },
  en: {
    title: "Put the site on my screen",
    description: "How to add Cyber-Sage to the home screen of an iPhone, an Android phone or a computer.",
    lead: "The site becomes a small picture on your screen, like an app. It opens with one tap, even without internet.",
    button: "Add it now",
    guides: [
      {
        title: "On an iPhone or iPad",
        steps: [
          "Open this site with Safari.",
          "Tap the Share button: a square with an arrow pointing up.",
          "Scroll down, then tap “Add to Home Screen”.",
          "Tap “Add”.",
        ],
      },
      {
        title: "On an Android phone",
        steps: [
          "Open this site with Chrome.",
          "Tap the three dots, at the top right.",
          "Tap “Add to Home screen”, or “Install app”.",
          "Confirm.",
        ],
      },
      {
        title: "On a computer",
        steps: [
          "Open this site with Chrome or Edge.",
          "Click the small screen with an arrow, at the end of the address bar.",
          "Click “Install”.",
        ],
      },
    ],
    help: "It does not work? Show this page to someone close. The words may be slightly different on your device.",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/installer">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/installer", texts[lang]);
}

export default async function InstallPage({ params }: PageProps<"/[lang]/installer">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <BackLink lang={lang} />
      <h1>{text.title}</h1>
      <p className="lead prose">{text.lead}</p>
      <InstallButton label={text.button} />
      <div className={styles.guides}>
        {text.guides.map((guide) => (
          <section key={guide.title}>
            <h2>{guide.title}</h2>
            <ol>
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <p className="prose">{text.help}</p>
    </div>
  );
}
