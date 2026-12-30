import type { Metadata } from "next";
import { SourceList } from "@/components/SourceList";
import { DutySign, StopSign, WarningSign } from "@/components/signs";
import { sources, type SourceId } from "@/content/sources";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "À propos et sources",
  description:
    "Pourquoi ce site existe, à qui il s’adresse, comment il respecte votre vie privée, et toutes ses sources officielles.",
};

const allSourceIds = Object.keys(sources) as SourceId[];

export default function AboutPage() {
  return (
    <div className="container page-main">
      <h1>À propos de ce site</h1>
      <p className="lead prose">
        <strong>Projet étudiant, ce site n’est pas un service officiel.</strong>
      </p>

      <div className="prose">
        <h2>La question de départ</h2>
        <p>
          Comment aider les personnes âgées à reconnaître et à éviter les arnaques du quotidien : le
          phishing (un faux message qui imite un organisme connu), le faux conseiller bancaire, les
          appels « Allô » et les faux SMS ?
        </p>

        <h2>Pour qui ?</h2>
        <p>
          Pour les personnes âgées, qu’elles soient à l’aise ou non avec le numérique. Leurs
          proches peuvent aussi s’en servir, pour en parler ensemble ou imprimer la fiche.
        </p>

        <h2>Le code des panneaux</h2>
        <p>Tout le monde connaît les panneaux de la route. Sur ce site, ils veulent toujours dire la même chose :</p>
      </div>
      <ul className={styles.code}>
        <li>
          <WarningSign />
          Triangle rouge : un signe d’arnaque
        </li>
        <li>
          <StopSign />
          Panneau STOP : ce qu’il ne faut jamais faire
        </li>
        <li>
          <DutySign />
          Rond bleu : ce qu’il faut faire
        </li>
      </ul>

      <div className="prose">
        <h2>Un site lisible par tous</h2>
        <ul>
          <li>Le texte est grand, et vous pouvez encore l’agrandir en haut de chaque page.</li>
          <li>
            La police, Atkinson Hyperlegible Next, a été dessinée pour les personnes malvoyantes.
          </li>
          <li>Si votre appareil a une voix française, un bouton lit la page à voix haute.</li>
          <li>Tout le site s’utilise au clavier, sans souris.</li>
          <li>Une couleur est toujours accompagnée d’une forme ou d’un mot.</li>
          <li>Il n’y a jamais de limite de temps.</li>
        </ul>

        <h2>Vos données restent chez vous</h2>
        <p>
          Ce site n’a ni compte, ni cookie, ni statistiques de visite. Vos réponses à
          l’entraînement et à la page « J’ai un doute » ne quittent pas votre appareil, et
          disparaissent quand vous fermez la page.
        </p>
        <p>
          Seule la taille du texte est gardée en mémoire, sur votre appareil, pour la retrouver à la
          prochaine visite.
        </p>

        <h2>Les exemples</h2>
        <p>
          Tous les messages et tous les dialogues sont inventés. Les numéros affichés dans ces exemples
          sont réservés à la fiction, et les adresses des faux sites ne mènent nulle part.
        </p>

        <h2 id="sources">Les sources</h2>
        <p>
          Les conseils et les numéros viennent de sites officiels. Ils ont été vérifiés en décembre
          2026. Les prix et les horaires peuvent changer : en cas de doute, consultez la page officielle.
        </p>
        <SourceList ids={allSourceIds} />
      </div>
    </div>
  );
}
