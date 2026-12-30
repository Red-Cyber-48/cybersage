"use client";

import { Icon } from "./icons";

export function PrintButton() {
  return (
    <button type="button" className="button" onClick={() => window.print()} data-speech-skip>
      <Icon name="print" />
      Imprimer cette fiche
    </button>
  );
}
