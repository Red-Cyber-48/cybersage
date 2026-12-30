"use client";

import { contacts, cyber17Url } from "@/content/contacts";
import { getStepsFor, losses } from "@/content/emergency";
import { sources } from "@/content/sources";
import type { Lang } from "@/lib/i18n";
import { EMPTY_KIT, kitStore } from "@/lib/personal-stores";
import { CallCard } from "./CallCard";
import { Icon } from "./icons";
import styles from "./EmergencyKit.module.css";

const texts = {
  fr: {
    question: "Qu’est-ce que l’escroc a obtenu ?",
    hint: "Cochez ce qui correspond. La liste s’adapte. Si vous ne savez pas, passez directement à l’étape 1.",
    steps: "Faites ceci, dans l’ordre",
    done: "C’est fait",
    progress: (done: number, total: number) => `${done} sur ${total} faites`,
    online: "Sur internet, le site 17Cyber vous pose quelques questions, puis vous conseille.",
    open: "Ouvrir 17Cyber.gouv.fr",
    links: {
      perceval: "Signaler la fraude à la carte (Perceval)",
      thesee: "Porter plainte en ligne (THESEE)",
      whatsappRecovery: "Lire l’aide officielle de WhatsApp",
      pharos: "Signaler l’image à la police (Pharos)",
      identityTheft: "Lire la fiche officielle sur l’usurpation d’identité",
    },
    print: "Vous pouvez fermer la page et revenir : ce qui est fait reste coché.",
    clear: "Tout décocher",
  },
  en: {
    question: "What did the scammer get?",
    hint: "Tick what applies. The list adapts. If you do not know, go straight to step 1.",
    steps: "Do this, in order",
    done: "Done",
    progress: (done: number, total: number) => `${done} of ${total} done`,
    online: "On the internet, the French 17Cyber website asks you a few questions, then advises you.",
    open: "Open 17Cyber.gouv.fr",
    links: {
      perceval: "Report the card fraud (Perceval)",
      thesee: "Report it online (THESEE)",
      whatsappRecovery: "Read the official WhatsApp help page",
      pharos: "Report the picture to the police (Pharos)",
      identityTheft: "Read the official French page about identity theft",
    },
    print: "You can close the page and come back: what is done stays ticked.",
    clear: "Untick everything",
  },
};

/** The steps to follow after a scam, adapted to what was given away. */
export function EmergencyKit({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const kit = kitStore.use();
  const steps = getStepsFor(kit.selected);
  const doneCount = steps.filter((step) => kit.done.includes(step.id)).length;

  const toggle = <T extends string>(list: T[], id: T) =>
    list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

  return (
    <>
      <fieldset className="choice-group no-print">
        <legend>{text.question}</legend>
        <p className="prose">{text.hint}</p>
        {losses.map((loss) => (
          <label key={loss.id} className="choice">
            <input
              type="checkbox"
              checked={kit.selected.includes(loss.id)}
              onChange={() => kitStore.set({ ...kit, selected: toggle(kit.selected, loss.id) })}
            />
            {loss.label[lang]}
          </label>
        ))}
      </fieldset>

      <h2>{text.steps}</h2>
      <p role="status">{text.progress(doneCount, steps.length)}</p>
      <ol className={styles.steps}>
        {steps.map((step) => {
          const isDone = kit.done.includes(step.id);
          return (
            <li key={step.id} className={isDone ? styles.done : undefined}>
              <h3>{step.title[lang]}</h3>
              {step.text[lang].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {step.contacts?.map((id) => (
                <CallCard key={id} lang={lang} contact={contacts[lang][id]} />
              ))}
              {step.id === "help" && (
                <p>
                  {text.online} <a href={cyber17Url}>{text.open}</a>
                </p>
              )}
              {step.links && (
                <ul className="link-list">
                  {step.links.map((id) => (
                    <li key={id}>
                      <a href={sources[id].url}>{text.links[id as keyof typeof text.links]}</a>
                    </li>
                  ))}
                </ul>
              )}
              <label className={styles.check}>
                <input
                  type="checkbox"
                  checked={isDone}
                  aria-label={`${text.done}, ${step.title[lang]}`}
                  onChange={() => kitStore.set({ ...kit, done: toggle(kit.done, step.id) })}
                />
                {text.done}
                {isDone && <Icon name="check" />}
              </label>
            </li>
          );
        })}
      </ol>
      <p className="prose no-print">{text.print}</p>
      {(kit.done.length > 0 || kit.selected.length > 0) && (
        <button
          type="button"
          className="button button-secondary no-print"
          onClick={() => kitStore.set(EMPTY_KIT)}
        >
          {text.clear}
        </button>
      )}
    </>
  );
}
