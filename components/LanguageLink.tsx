"use client";

import { usePathname } from "next/navigation";
import { switchLang, type Lang } from "@/lib/i18n";

/** Opens the same page in the other language. The page reloads, so <html lang> changes too. */
export function LanguageLink({ lang, className }: { lang: Lang; className?: string }) {
  const pathname = usePathname();
  const other: Lang = lang === "fr" ? "en" : "fr";

  return (
    <a
      href={switchLang(pathname, other)}
      hrefLang={other}
      lang={other}
      className={className}
      // The query string and the anchor are kept.
      onClick={(event) => {
        event.currentTarget.href = switchLang(pathname, other) + location.search + location.hash;
      }}
    >
      {other === "fr" ? "Français" : "English"}
    </a>
  );
}
