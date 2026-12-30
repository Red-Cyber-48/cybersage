"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { StoryScreen as Content } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { stopSpeech } from "@/lib/speech";
import { MessageMock } from "../MessageMock";
import { moveTo } from "./move-to";
import styles from "./Screens.module.css";

const texts = { fr: "Et ensuite ?", en: "What happens next?" };

/** The person asks for each new moment: one thing to read at a time. */
export function StoryScreen({ lang, screen, next }: { lang: Lang; screen: Content; next: ReactNode }) {
  const [shown, setShown] = useState(1);
  const lastRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (shown > 1) moveTo(lastRef.current);
  }, [shown]);

  return (
    <>
      <ol className={styles.moments}>
        {screen.moments.slice(0, shown).map((moment, index) => (
          <li key={moment.when} ref={index === shown - 1 ? lastRef : undefined} tabIndex={-1}>
            <p className={styles.when}>{moment.when}</p>
            <p>{moment.text}</p>
            {moment.message && <MessageMock lang={lang} message={moment.message} />}
          </li>
        ))}
      </ol>
      {shown < screen.moments.length ? (
        <button
          type="button"
          className="button button-large"
          onClick={() => {
            stopSpeech();
            setShown(shown + 1);
          }}
        >
          {texts[lang]}
        </button>
      ) : (
        next
      )}
    </>
  );
}
