import type { Metadata } from "next";
import Link from "next/link";
import { CallCard } from "@/components/CallCard";
import { WarningSign } from "@/components/signs";
import { SourceList } from "@/components/SourceList";
import { contacts, cyber17Url } from "@/content/contacts";
import { sources } from "@/content/sources";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Je me suis fait avoir : que faire ?",
  description:
    "Les gestes à faire tout de suite après une arnaque, dans l’ordre, avec les numéros à appeler, leurs prix et leurs horaires.",
};

export default function EmergencyPage() {
  return (
    <div className="container page-main">
      <h1>Ce n’est pas votre faute. Agissez maintenant, dans cet ordre.</h1>
      <p className={styles.danger}>
        Vous êtes en danger, ou quelqu’un est chez vous ? Appelez le <a href="tel:17">17</a>
      </p>

      <ol className={styles.steps}>
        <li>
          <h2>Raccrochez et n’envoyez plus rien</h2>
          <p>
            Ne répondez plus, même si on insiste. Si quelqu’un contrôle votre ordinateur,
            éteignez-le.
          </p>
        </li>
        <li>
          <h2>Appelez votre banque</h2>
          <p>
            Demandez à <strong>bloquer votre carte</strong> et à <strong>contester l’opération</strong>
            . Si vous avez fait un virement, demandez s’il peut encore être annulé.
          </p>
          <p>
            Le numéro est au dos de votre carte ou sur un relevé. Si vous ne le trouvez pas, appelez
            celui-ci pour la carte :
          </p>
          <CallCard contact={contacts.cardBlocking} />
        </li>
        <li>
          <h2>Changez vos mots de passe</h2>
          <p>
            Changez ceux que vous avez donnés. Commencez par votre boîte e-mail, puis votre banque.
          </p>
        </li>
        <li>
          <h2>Gardez les preuves</h2>
          <p>
            N’effacez rien : messages, numéros de téléphone, relevés de compte. Prenez l’écran en
            photo si c’est plus simple.
          </p>
        </li>
        <li>
          <h2>Demandez de l’aide</h2>
          <p>Au téléphone, quelqu’un vous écoute et vous dit quoi faire :</p>
          <CallCard contact={contacts.infoScam} />
          <CallCard contact={contacts.victimSupport} />
          <p>
            Sur internet, le site <a href={cyber17Url}>17Cyber.gouv.fr</a> vous pose quelques questions,
            puis vous conseille. Si besoin, vous pouvez y écrire à un policier ou à un gendarme.
          </p>
        </li>
        <li>
          <h2>Déposez plainte</h2>
          <p>
            Allez au commissariat ou à la gendarmerie, avec vos preuves. Vous pouvez demander à un
            proche de vous accompagner.
          </p>
          <p>Certaines démarches se font aussi en ligne :</p>
          <ul className={styles.online}>
            <li>
              <a href={sources.perceval.url}>Signaler une fraude à la carte bancaire (Perceval)</a>, si
              vous avez toujours votre carte et que vous l’avez fait bloquer.
            </li>
            <li>
              <a href={sources.thesee.url}>Porter plainte en ligne (THESEE)</a>, pour certaines arnaques
              sur internet.
            </li>
          </ul>
        </li>
        <li>
          <h2>Parlez-en à un proche</h2>
          <p>
            Ne gardez pas cela pour vous. Ces escrocs sont des professionnels, et tout le monde peut se
            faire avoir.
          </p>
        </li>
      </ol>

      <aside className={styles.secondScam} aria-labelledby="second-scam">
        <WarningSign className={styles.sign} />
        <div>
          <h2 id="second-scam">Attention à la deuxième arnaque</h2>
          <p>
            Dans les semaines qui suivent, quelqu’un peut vous appeler et promettre de récupérer
            votre argent, contre des frais. Il peut se présenter comme un avocat, un policier ou un
            service officiel.
          </p>
          <p>
            <strong>C’est une autre arnaque.</strong> Ne payez rien et raccrochez.
          </p>
        </div>
      </aside>

      <p>
        <Link href="/fiche" className="button">
          Garder ces numéros près du téléphone
        </Link>
      </p>

      <section data-speech-skip>
        <h2>Sources de cette page</h2>
        <SourceList
          ids={[
            "cardBlocking",
            "cardLost",
            "romanceScam",
            "victimSupport",
            "cyber17",
            "perceval",
            "thesee",
            "recoveryScam",
          ]}
        />
      </section>
    </div>
  );
}
