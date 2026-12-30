"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

const texts = {
  fr: { yes: "Oui", no: "Non, annuler", failed: "Cela n’a pas marché. Réessayez dans un moment." },
  en: { yes: "Yes", no: "No, cancel", failed: "It did not work. Try again in a moment." },
};

type ConfirmButtonProps = {
  lang: Lang;
  label: string;
  /** Says what will happen, in full. */
  question: string;
  onConfirm: () => Promise<void> | void;
};

/** For actions that cannot be undone: nothing happens before a second, clear answer. */
export function ConfirmButton({ lang, label, question, onConfirm }: ConfirmButtonProps) {
  const text = texts[lang];
  const [state, setState] = useState<"closed" | "asking" | "working" | "failed">("closed");
  const questionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state === "asking") questionRef.current?.focus();
  }, [state]);

  async function confirm() {
    setState("working");
    try {
      await onConfirm();
      setState("closed");
    } catch {
      setState("failed");
    }
  }

  if (state === "closed") {
    return (
      <button type="button" className="button button-secondary" onClick={() => setState("asking")}>
        {label}
      </button>
    );
  }

  return (
    <div>
      <p ref={questionRef} tabIndex={-1} className="form-message">
        {question}
      </p>
      <p role="alert">{state === "failed" && text.failed}</p>
      <div className="button-row">
        <button
          type="button"
          className="button button-danger"
          disabled={state === "working"}
          onClick={confirm}
        >
          {text.yes}
        </button>
        <button type="button" className="button button-secondary" onClick={() => setState("closed")}>
          {text.no}
        </button>
      </div>
    </div>
  );
}
