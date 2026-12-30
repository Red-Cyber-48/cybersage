"use client";

import { useRef, useState, type ReactNode } from "react";
import type { TrapsScreen as Content } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { stopSpeech } from "@/lib/speech";
import { AnswerResult } from "../AnswerResult";
import { Icon } from "../icons";
import { AlertMark } from "../marks";
import { MessageFrame } from "../MessageMock";
import styles from "./Screens.module.css";

const texts = {
  fr: {
    found: (count: number, total: number) => `Pièges trouvés : ${count} sur ${total}`,
    trap: "Piège.",
    normal: "Rien de louche ici.",
    show: "Montrer les pièges",
    shown: (total: number) => `Voici les ${total} pièges.`,
    done: "Bravo !",
    doneDetail: (total: number) => `Vous avez trouvé les ${total} pièges.`,
  },
  en: {
    found: (count: number, total: number) => `Traps found: ${count} of ${total}`,
    trap: "A trap.",
    normal: "Nothing suspicious here.",
    show: "Show the traps",
    shown: (total: number) => `Here are the ${total} traps.`,
    done: "Well done!",
    doneDetail: (total: number) => `You have found the ${total} traps.`,
  },
};

type TrapsScreenProps = { lang: Lang; screen: Content; next: ReactNode };

/** A message to search with the finger. Every piece answers, trap or not. */
export function TrapsScreen({ lang, screen, next }: TrapsScreenProps) {
  const text = texts[lang];
  const [touched, setTouched] = useState<number[]>([]);
  const [isShown, setIsShown] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);

  const traps = screen.pieces.flatMap((piece, index) => (piece.isTrap ? [index] : []));
  const found = traps.filter((index) => touched.includes(index)).length;
  const hasFoundAll = found === traps.length;

  function show() {
    stopSpeech();
    setIsShown(true);
    // The button disappears: the keyboard and the screen reader go to the answer.
    statusRef.current?.focus();
  }

  return (
    <>
      <p ref={statusRef} role="status" tabIndex={-1} className={styles.count}>
        {isShown && !hasFoundAll ? text.shown(traps.length) : text.found(found, traps.length)}
      </p>
      <MessageFrame lang={lang} kind={screen.frame}>
        <ul className={styles.pieces}>
          {screen.pieces.map((piece, index) => {
            const isOpen = touched.includes(index) || (isShown && piece.isTrap);
            return (
              <li key={piece.text} className={isOpen ? (piece.isTrap ? styles.trap : styles.normal) : undefined}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    stopSpeech();
                    if (!isOpen) setTouched([...touched, index]);
                  }}
                >
                  {piece.text}
                </button>
                {isOpen && (
                  <p role="status">
                    {piece.isTrap ? (
                      <AlertMark className={styles.pieceMark} />
                    ) : (
                      <Icon name="check" className={styles.pieceIcon} />
                    )}
                    <span>
                      <strong>{piece.isTrap ? text.trap : text.normal}</strong> {piece.why}
                    </span>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </MessageFrame>
      {hasFoundAll && !isShown && (
        <AnswerResult isRight title={text.done}>
          <p>{text.doneDetail(traps.length)}</p>
        </AnswerResult>
      )}
      {hasFoundAll || isShown ? (
        next
      ) : (
        <button type="button" className="button button-secondary" onClick={show}>
          {text.show}
        </button>
      )}
    </>
  );
}
