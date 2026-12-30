"use client";

import { useSyncExternalStore } from "react";
import { getTextSize, setTextSize, sizes, subscribeToTextSize, type TextSize } from "@/lib/text-size";
import styles from "./Toolbar.module.css";

export function TextSizeControl() {
  const current = useSyncExternalStore(subscribeToTextSize, getTextSize, (): TextSize => "normal");

  return (
    <div className={styles.sizes} role="group" aria-label="Taille du texte">
      <span className={styles.sizesLabel} aria-hidden="true">
        Taille du texte
      </span>
      {sizes.map((size) => (
        <button
          key={size.id}
          type="button"
          className={`${styles.size} ${styles[size.id]}`}
          aria-pressed={current === size.id}
          aria-label={size.label}
          title={size.label}
          onClick={() => setTextSize(size.id)}
        >
          A
        </button>
      ))}
    </div>
  );
}
