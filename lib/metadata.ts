import type { Metadata } from "next";
import { languages, type Lang } from "./i18n.ts";
import { toPath } from "./navigation.ts";
import { isPublicPage } from "./public-pages.ts";
import { SITE_NAME, shareImage } from "./site.ts";

type PageText = {
  title: string;
  description?: string;
  /** Title for the search results, when the one on the page is too short to be understood alone. */
  searchTitle?: string;
};

/**
 * What a page tells search engines and messaging apps: its title, its description,
 * its official address, and where to find it in the other language.
 * A page that is not in lib/public-pages.ts asks not to be listed.
 */
export function toMetadata(lang: Lang, href: string, text: PageText): Metadata {
  const title = text.searchTitle ?? text.title;
  const { description } = text;
  if (!isPublicPage(href)) return { title, description, robots: { index: false } };

  return {
    title,
    description,
    alternates: {
      canonical: toPath(lang, href),
      languages: {
        ...Object.fromEntries(languages.map((other) => [other, toPath(other, href)])),
        "x-default": toPath("fr", href),
      },
    },
    openGraph: {
      title,
      description,
      url: toPath(lang, href),
      siteName: SITE_NAME,
      locale: lang === "fr" ? "fr_FR" : "en_GB",
      type: "website",
      images: shareImage[lang],
    },
    twitter: { card: "summary_large_image" },
  };
}
