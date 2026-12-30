import type { MetadataRoute } from "next";
import { languages } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { publicPages } from "@/lib/public-pages";
import { CONTENT_DATE, SITE_URL } from "@/lib/site";

/** /sitemap.xml: the list of pages for search engines, each with its two languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.flatMap((href) =>
    languages.map((lang) => ({
      url: SITE_URL + toPath(lang, href),
      lastModified: CONTENT_DATE,
      alternates: {
        languages: Object.fromEntries(languages.map((other) => [other, SITE_URL + toPath(other, href)])),
      },
    })),
  );
}
