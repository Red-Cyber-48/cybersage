import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { settingsLink, toPath, type NavigationLink } from "@/lib/navigation";
import { Icon } from "./icons";

/** Goes back to the page above. */
export function BackLink({ lang, link = settingsLink }: { lang: Lang; link?: NavigationLink }) {
  return (
    <Link href={toPath(lang, link.href)} className="back-link">
      <Icon name="arrow" />
      {link.label[lang]}
    </Link>
  );
}
