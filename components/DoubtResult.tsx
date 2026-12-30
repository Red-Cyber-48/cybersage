import Link from "next/link";
import { contacts } from "@/content/contacts";
import type { DoubtLevel } from "@/lib/doubt";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { CallCard } from "./CallCard";
import { Icon } from "./icons";
import { AlertMark, IconMark, NeverMark } from "./marks";
import styles from "./DoubtResult.module.css";

type Advice = { level: string; title: string; steps: string[] };

const texts: Record<
  Lang,
  Record<DoubtLevel, Advice> & {
    limit: string;
    ask: string;
    urgentQuestion: string;
    urgentLink: string;
  }
> = {
  fr: {
    stop: {
      level: "Risque très élevé",
      title: "Arrêtez tout, c’est très probablement une arnaque.",
      steps: [
        "Raccrochez, ou fermez le message. Ne répondez plus.",
        "Ne donnez rien : ni code, ni carte, ni argent.",
        "Appelez vous-même votre banque ou votre proche, avec un numéro que vous connaissez déjà.",
      ],
    },
    caution: {
      level: "Risque réel",
      title: "Méfiance, vérifiez avant de faire quoi que ce soit.",
      steps: [
        "Ne touchez pas le lien. Rien ne vous oblige à répondre maintenant.",
        "Allez vous-même sur le site officiel, en tapant son adresse, ou appelez avec un numéro que vous connaissez déjà.",
        "Montrez le message à un proche.",
      ],
    },
    "no-sign": {
      level: "Aucun signe signalé",
      title: "Vous n’avez signalé aucun signe d’alerte.",
      steps: [
        "Cela ne prouve pas que le message est honnête. Si quelque chose vous gêne, faites confiance à votre impression.",
        "Pour vérifier, appelez la personne ou l’organisme avec un numéro que vous connaissez déjà, pas avec celui du message.",
      ],
    },
    limit: "Ce conseil dépend seulement de vos réponses. Il ne remplace pas une vraie vérification.",
    ask: "Demander l’avis d’un proche",
    urgentQuestion: "Vous avez déjà donné quelque chose ?",
    urgentLink: "Voir les gestes d’urgence",
  },
  en: {
    stop: {
      level: "Very high risk",
      title: "Stop everything, it is very probably a scam.",
      steps: [
        "Hang up, or close the message. Do not reply any more.",
        "Give nothing: no code, no card, no money.",
        "Call your bank or your relative yourself, with a number you already know.",
      ],
    },
    caution: {
      level: "Real risk",
      title: "Be careful, check before you do anything.",
      steps: [
        "Do not tap the link. Nothing forces you to answer now.",
        "Go to the official website yourself, by typing its address, or call a number you already know.",
        "Show the message to someone close.",
      ],
    },
    "no-sign": {
      level: "No sign reported",
      title: "You have not reported any warning sign.",
      steps: [
        "This does not prove that the message is honest. If something bothers you, trust your feeling.",
        "To be sure, call the person or the organisation with a number you already know, not the one in the message.",
      ],
    },
    limit: "This advice only depends on your answers. It does not replace a real check.",
    ask: "Ask someone close for their opinion",
    urgentQuestion: "Have you already given something?",
    urgentLink: "See what to do right now",
  },
};

type DoubtResultProps = {
  lang: Lang;
  level: DoubtLevel;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onAsk: () => void;
};

/** The advice. It never says that a message is safe. */
export function DoubtResult({ lang, level, headingRef, onAsk }: DoubtResultProps) {
  const text = texts[lang];
  const advice = text[level];

  return (
    <section className={`${styles.result} ${styles[level]}`}>
      <p className={styles.level}>
        {level === "stop" && <NeverMark className={styles.mark} />}
        {level === "caution" && <AlertMark className={styles.mark} />}
        {level === "no-sign" && <IconMark icon="search" className={styles.mark} />}
        {advice.level}
      </p>
      <h1 ref={headingRef} tabIndex={-1}>
        {advice.title}
      </h1>
      <ol>
        {advice.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>{text.limit}</p>
      <div className="button-row">
        <button type="button" className="button button-large" onClick={onAsk}>
          <Icon name="people" />
          {text.ask}
        </button>
      </div>
      <CallCard lang={lang} contact={contacts[lang].infoScam} />
      {level === "stop" && (
        <p>
          <strong>{text.urgentQuestion}</strong>{" "}
          <Link href={toPath(lang, "/urgence")}>{text.urgentLink}</Link>
        </p>
      )}
    </section>
  );
}
