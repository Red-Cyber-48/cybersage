import type { Metadata } from "next";
import { CallCard } from "@/components/CallCard";
import { SourceList } from "@/components/SourceList";
import { contacts, cyber17Url, type ContactId } from "@/content/contacts";
import { sources } from "@/content/sources";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

const texts = {
  fr: {
    title: "Les numéros utiles",
    searchTitle: "Arnaque : les numéros utiles à appeler",
    description:
      "Les numéros à appeler en cas d’arnaque, avec leurs prix et leurs horaires : votre banque, Info Escroqueries, aide aux victimes.",
    lead: "Touchez un numéro pour appeler. Les prix et les horaires ont été vérifiés en décembre 2026.",
    groups: [
      { title: "J’ai un doute, je veux un conseil", ids: ["infoScam"] },
      {
        title: "Je me suis fait avoir",
        note: "D’abord, appelez votre banque. Son numéro est au dos de votre carte, sur un relevé ou dans son application. Ne prenez jamais celui d’un message reçu.",
        ids: ["victimSupport"],
      },
      { title: "Je suis en danger", ids: ["police"] },
    ],
    otherTitle: "Sans téléphoner",
    sms: "Un SMS ou un appel louche",
    smsText: "Transférez-le au 33700, sans rien ajouter. C’est le service qui recueille les signalements.",
    smsLink: "Comment faire",
    online: "Une question sur internet",
    onlineText: "Le site officiel 17Cyber pose quelques questions, puis conseille.",
    onlineLink: "Ouvrir 17Cyber.gouv.fr",
    sources: "Sources de cette page",
  },
  en: {
    title: "Useful numbers in France",
    searchTitle: "Scams in France: the numbers to call",
    description:
      "Who to call about a scam in France, with prices and opening hours: your bank, scam helpline, victim support.",
    lead: "Tap a number to call. These numbers work from France. Prices and opening hours were checked in December 2026.",
    groups: [
      { title: "I have a doubt, I want advice", ids: ["infoScam"] },
      {
        title: "I have been scammed",
        note: "First, call your bank. Its number is on the back of your card, on a statement or in its app. Never use the one in a message you received.",
        ids: ["victimSupport"],
      },
      { title: "I am in danger", ids: ["police"] },
    ],
    otherTitle: "Without calling",
    sms: "A strange text or call",
    smsText: "Forward it to 33700, without adding anything. It is the French service that collects reports.",
    smsLink: "How to do it",
    online: "A question on the internet",
    onlineText: "The official 17Cyber website asks a few questions, then gives advice.",
    onlineLink: "Open 17Cyber.gouv.fr",
    sources: "Sources of this page",
  },
} satisfies Record<string, { groups: { title: string; note?: string; ids: ContactId[] }[] } & Record<string, unknown>>;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/numeros">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/numeros", texts[lang]);
}

export default async function NumbersPage({ params }: PageProps<"/[lang]/numeros">) {
  const lang = toLang((await params).lang);
  const text = texts[lang];

  return (
    <div className="container page-main">
      <h1>{text.title}</h1>
      <p className="lead prose">{text.lead}</p>

      {text.groups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          {"note" in group && <p className="prose">{group.note}</p>}
          <div className={styles.cards}>
            {group.ids.map((id) => (
              <CallCard key={id} lang={lang} contact={contacts[lang][id]} />
            ))}
          </div>
        </section>
      ))}

      <section className="prose">
        <h2>{text.otherTitle}</h2>
        <h3>{text.sms}</h3>
        <p>
          {text.smsText} <a href={sources.reporting33700.url}>{text.smsLink}</a>
        </p>
        <h3>{text.online}</h3>
        <p>
          {text.onlineText} <a href={cyber17Url}>{text.onlineLink}</a>
        </p>
      </section>

      <section data-speech-skip>
        <h2>{text.sources}</h2>
        <SourceList
          ids={["thesee", "cardBlocking", "victimSupport", "cyber17", "reporting33700"]}
        />
      </section>
    </div>
  );
}
