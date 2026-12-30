"use client";

import type { Message } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { personalise } from "@/lib/services";
import { servicesStore } from "@/lib/services-store";
import { MessageMock } from "./MessageMock";

/** A fake message that names the person's own bank, if they gave it. */
export function PersonalMessage({ lang, message }: { lang: Lang; message: Message }) {
  const { bank } = servicesStore.use();
  return <MessageMock lang={lang} message={personalise(message, bank)} />;
}
