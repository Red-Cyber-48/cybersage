"use client";

import { Icon } from "./icons";

type PrintButtonProps = { label: string; isSecondary?: boolean };

/** Opens the print window. From there, a phone or a computer can also save a PDF. */
export function PrintButton({ label, isSecondary = false }: PrintButtonProps) {
  return (
    <button
      type="button"
      className={`button ${isSecondary ? "button-secondary" : ""}`}
      onClick={() => window.print()}
      data-speech-skip
    >
      <Icon name="print" />
      {label}
    </button>
  );
}
