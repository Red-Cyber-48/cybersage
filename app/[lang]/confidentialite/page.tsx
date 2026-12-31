import type { Metadata } from "next";
import Link from "next/link";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { toPath } from "@/lib/navigation";
import { CONTACT_EMAIL, HAS_CONTACT_EMAIL } from "@/lib/site";

type Section = { title: string; paragraphs?: string[]; list?: string[] };

const texts: Record<"fr" | "en", { title: string; description: string; lead: string; sections: Section[]; help: string }> = {
  fr: {
    title: "Vos données",
    description: "Ce que le site garde, où, pendant combien de temps, et comment tout effacer.",
    lead: "Vous pouvez utiliser tout le site sans compte. Dans ce cas, rien ne quitte votre appareil.",
    sections: [
      {
        title: "Sans compte",
        paragraphs: [
          "Vos résultats, votre leçon en cours, les questions déjà vues, la taille du texte et les couleurs sont gardés sur votre appareil. Personne d’autre ne les voit, nous non plus.",
          "Pour tout effacer, videz les données du site dans les réglages de votre navigateur.",
        ],
      },
      {
        title: "Avec un compte ou un numéro d’élève",
        paragraphs: ["Ces informations sont envoyées à notre base de données :"],
        list: [
          "votre prénom ou votre surnom, et votre e-mail si vous en avez donné un ;",
          "vos résultats, la leçon en cours et votre temps de cours par jour ;",
          "le jour de votre dernière visite ;",
          "les questions que vous envoyez, avec la capture d’écran si vous en joignez une ;",
          "le numéro de téléphone de la personne qui vous suit, si elle l’a écrit ;",
          "une adresse technique de votre appareil, si vous acceptez les notifications.",
        ],
      },
      {
        title: "Qui voit vos progrès ?",
        paragraphs: [
          "Seulement les personnes qui vous suivent. Leur nom est écrit dans « Mes proches ».",
          "Vous pouvez arrêter de partager avec un proche quand vous voulez. Si un établissement a créé votre compte, c’est lui qui peut arrêter le suivi.",
        ],
      },
      {
        title: "Ce qui ne part jamais",
        paragraphs: [
          "Le nom de votre banque et la liste de vos services restent sur votre appareil. Vos réponses aux questions du quiz aussi : seul le score est envoyé.",
          "Quand vous vous déconnectez, le nom de votre banque et vos services sont aussi effacés de l’appareil.",
          "Quand vous vérifiez un message, rien n’est envoyé tant que vous n’avez pas touché « Envoyer ».",
        ],
      },
      {
        title: "Combien de temps ?",
        paragraphs: [
          "Les captures d’écran sont effacées au bout de 30 jours. Le reste est gardé jusqu’à ce que le compte soit supprimé.",
          "Un compte que personne n’ouvre pendant deux ans est effacé automatiquement, avec ses résultats. Il suffit de revenir une fois pour le garder.",
          "Le site est hébergé par Vercel, et la base de données par Supabase.",
        ],
      },
      {
        title: "Tout effacer",
        paragraphs: [
          "Ouvrez votre espace, puis « Supprimer mon compte ». L’effacement est immédiat. Si un établissement vous suit, demandez-lui d’effacer votre dossier.",
        ],
      },
      {
        title: "Vos droits",
        paragraphs: [
          "Vos données servent à une seule chose : faire marcher votre compte. Vous pouvez demander à les voir, à les corriger, à les recevoir ou à les effacer.",
          "Si notre réponse ne vous convient pas, vous pouvez vous adresser à la CNIL, sur cnil.fr. Elle protège les données personnelles en France.",
        ],
      },
      {
        title: "Pas de publicité",
        paragraphs: [
          "Le site n’affiche pas de publicité, ne vend rien et ne mesure pas vos visites. Il ne vous demandera jamais votre numéro de carte ni un code de votre banque.",
        ],
      },
      {
        title: "Nous écrire",
        paragraphs: [
          `Pour une question sur vos données : ${CONTACT_EMAIL}`,
          HAS_CONTACT_EMAIL
            ? "N’envoyez jamais de mot de passe, de code ni de numéro de carte, même à nous."
            : "C’est une adresse d’exemple, car ce site est un projet d’école. Personne ne reçoit encore ces messages.",
        ],
      },
    ],
    help: "Je me sers du site sans compte",
  },
  en: {
    title: "Your data",
    description: "What the site keeps, where, for how long, and how to erase everything.",
    lead: "You can use the whole site without an account. In that case, nothing leaves your device.",
    sections: [
      {
        title: "Without an account",
        paragraphs: [
          "Your results, your current lesson, the questions you have seen, the text size and the colours are kept on your device. Nobody else can see them, and neither can we.",
          "To erase everything, clear the site’s data in your browser settings.",
        ],
      },
      {
        title: "With an account or a student number",
        paragraphs: ["This information is sent to our database:"],
        list: [
          "your first name or nickname, and your e-mail address if you gave one;",
          "your results, the current lesson and your study time per day;",
          "the day of your last visit;",
          "the questions you send, with the screenshot if you attach one;",
          "the phone number of the person who follows you, if they wrote it down;",
          "a technical address of your device, if you accept notifications.",
        ],
      },
      {
        title: "Who sees your progress?",
        paragraphs: [
          "Only the people who follow you. Their names are listed in “My people”.",
          "You can stop sharing with a relative whenever you like. If an organisation created your account, only the organisation can end the follow-up.",
        ],
      },
      {
        title: "What never leaves",
        paragraphs: [
          "The name of your bank and the list of your services stay on your device. So do your quiz answers: only the score is sent.",
          "When you sign out, the name of your bank and your services are erased from the device too.",
          "When you check a message, nothing is sent until you tap “Send”.",
        ],
      },
      {
        title: "For how long?",
        paragraphs: [
          "Screenshots are erased after 30 days. The rest is kept until the account is deleted.",
          "An account that nobody opens for two years is erased automatically, with its results. Coming back once is enough to keep it.",
          "The site is hosted by Vercel, and the database by Supabase.",
        ],
      },
      {
        title: "Erase everything",
        paragraphs: [
          "Open your space, then “Delete my account”. It is erased immediately. If an organisation follows you, ask them to erase your record.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "Your data is used for one thing only: making your account work. You can ask to see it, correct it, receive it or erase it.",
          "If our answer does not satisfy you, you can turn to the CNIL, at cnil.fr. It protects personal data in France.",
        ],
      },
      {
        title: "No advertising",
        paragraphs: [
          "The site shows no advertising, sells nothing and does not track your visits. It will never ask for your card number or a code from your bank.",
        ],
      },
      {
        title: "Write to us",
        paragraphs: [
          `For a question about your data: ${CONTACT_EMAIL}`,
          HAS_CONTACT_EMAIL
            ? "Never send a password, a code or a card number, even to us."
            : "This is an example address, because this site is a school project. Nobody receives these messages yet.",
        ],
      },
    ],
    help: "Use the site without an account",
  },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/confidentialite">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/confidentialite", texts[lang]);
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/confidentialite">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">
        <strong>{text.lead}</strong>
      </p>
      <div className="prose">
        {text.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.list && (
              <ul>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p style={{ marginTop: "2.5rem" }}>
          <Link href={toPath(lang, "/cours")} className="button button-secondary">
            {text.help}
          </Link>
        </p>
      </div>
    </div>
  );
}
