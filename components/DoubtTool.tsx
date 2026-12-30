"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { contacts } from "@/content/contacts";
import { doubtOptions, NONE_OPTION_ID, NONE_OPTION_LABEL } from "@/content/doubt";
import { getDoubtResult, toggleOption, type DoubtResult } from "@/lib/doubt";
import { CallCard } from "./CallCard";
import { DutySign, StopSign, WarningSign } from "./signs";
import styles from "./DoubtTool.module.css";

const allOptions = [...doubtOptions, { id: NONE_OPTION_ID, label: NONE_OPTION_LABEL }];

export function DoubtTool() {
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<DoubtResult | null>(null);
  const [isMissingAnswer, setIsMissingAnswer] = useState(false);
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  function toggle(id: string) {
    setSelected(toggleOption(selected, id));
    // The old advice may be wrong now, so it is removed.
    setResult(null);
    setIsMissingAnswer(false);
  }

  function showResult(event: React.FormEvent) {
    event.preventDefault();
    const newResult = getDoubtResult(selected);
    setResult(newResult);
    setIsMissingAnswer(newResult === null);
  }

  function startAgain() {
    setSelected([]);
    setResult(null);
    document.querySelector<HTMLInputElement>("#doubt-form input")?.focus();
  }

  return (
    <>
      <form id="doubt-form" onSubmit={showResult}>
        <fieldset className={styles.options}>
          <legend>Que vous demande-t-on ?</legend>
          <p>Cochez tout ce qui correspond.</p>
          {allOptions.map((option) => (
            <label key={option.id} className={styles.option}>
              <input
                type="checkbox"
                checked={selected.includes(option.id)}
                onChange={() => toggle(option.id)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
        <button type="submit" className="button">
          Voir le conseil
        </button>
        <p role="alert" className={styles.missing}>
          {isMissingAnswer && "Cochez au moins une case. Si rien ne correspond, choisissez la dernière."}
        </p>
      </form>

      <div aria-live="polite">
        {result && (
          <section className={`${styles.result} ${styles[result] ?? ""}`}>
            {result === "stop" && <StopResult headingRef={resultRef} />}
            {result === "caution" && <CautionResult headingRef={resultRef} />}
            {result === "no-sign" && <NoSignResult headingRef={resultRef} />}
            <button type="button" className="button button-secondary" onClick={startAgain}>
              Vérifier autre chose
            </button>
          </section>
        )}
      </div>
    </>
  );
}

type ResultProps = { headingRef: React.RefObject<HTMLHeadingElement | null> };

function StopResult({ headingRef }: ResultProps) {
  return (
    <>
      <StopSign className={styles.sign} />
      <h2 ref={headingRef} tabIndex={-1}>
        Arrêtez tout, c’est très probablement une arnaque.
      </h2>
      <ol>
        <li>Raccrochez, ou fermez le message. Ne répondez plus.</li>
        <li>Ne donnez rien : ni code, ni carte, ni argent.</li>
        <li>
          Appelez vous-même votre banque ou votre proche, avec un numéro que vous connaissez déjà.
        </li>
        <li>Racontez ce qui s’est passé à quelqu’un de confiance.</li>
      </ol>
      <CallCard contact={contacts.infoScam} />
      <p>
        <strong>Vous avez déjà donné quelque chose ?</strong> Agissez tout de suite, dans l’ordre.
      </p>
      <p>
        <Link href="/urgence" className="button button-danger">
          Voir les gestes d’urgence
        </Link>
      </p>
    </>
  );
}

function CautionResult({ headingRef }: ResultProps) {
  return (
    <>
      <WarningSign className={styles.sign} />
      <h2 ref={headingRef} tabIndex={-1}>
        Méfiance, vérifiez avant de faire quoi que ce soit.
      </h2>
      <ol>
        <li>Ne touchez pas le lien. Rien ne vous oblige à répondre maintenant.</li>
        <li>
          Allez vous-même sur le site officiel, en tapant son adresse, ou appelez avec un numéro que
          vous connaissez déjà.
        </li>
        <li>Montrez le message à un proche.</li>
      </ol>
      <CallCard contact={contacts.infoScam} />
    </>
  );
}

function NoSignResult({ headingRef }: ResultProps) {
  return (
    <>
      <DutySign icon="search" className={styles.sign} />
      <h2 ref={headingRef} tabIndex={-1}>
        Vous n’avez signalé aucun signe d’alerte.
      </h2>
      <p>
        Cela ne prouve pas que le message est honnête. Si quelque chose vous gêne, faites confiance à
        votre impression.
      </p>
      <p>
        Vérifiez en appelant la personne ou l’organisme avec un numéro que vous connaissez déjà.
        N’utilisez pas le numéro du message.
      </p>
      <CallCard contact={contacts.infoScam} />
    </>
  );
}
