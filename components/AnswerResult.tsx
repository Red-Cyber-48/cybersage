"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./AnswerResult.module.css";
import { IconShapes } from "./icons";

type AnswerResultProps = {
  isRight: boolean;
  title: string;
  children: ReactNode;
};

/**
 * The answer to an exercise. It takes the place of the buttons,
 * so the result appears where the person has just tapped.
 */
export function AnswerResult({ isRight, title, children }: AnswerResultProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Screen readers read the result, but the page does not jump: it moves only if needed.
    titleRef.current?.focus({ preventScroll: true });
    const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current?.scrollIntoView({ block: "nearest", behavior: isCalm ? "auto" : "smooth" });
  }, []);

  return (
    <div ref={panelRef} className={`${styles.panel} ${isRight ? styles.right : styles.wrong}`}>
      <svg viewBox="0 0 96 96" className={styles.mark} aria-hidden="true" focusable="false">
        {isRight && (
          <path
            className={styles.rays}
            d="M48 3v9M80 16l-6 6M93 48h-9M80 80l-6-6M48 93v-9M16 80l6-6M3 48h9M16 16l6 6"
          />
        )}
        <g className={styles.bubble}>
          <path
            className={styles.shape}
            d="M43 21h10a22 22 0 0 1 22 22v10a22 22 0 0 1-22 22H27a6 6 0 0 1-6-6V43a22 22 0 0 1 22-22z"
          />
          <g transform="translate(28 28) scale(1.67)" className={styles.drawing}>
            <IconShapes name={isRight ? "check" : "exclamation"} />
          </g>
        </g>
      </svg>
      <div className={styles.text}>
        <h2 ref={titleRef} tabIndex={-1}>
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}
