import type { SearchText } from "../content/search.ts";
import { sources } from "../content/sources.ts";
import type { Scam } from "../content/types.ts";
import type { Lang, Translated } from "./i18n.ts";
import { toPath } from "./navigation.ts";
import { CONTENT_DATE, SITE_NAME, SITE_URL, shareImage, siteDescription } from "./site.ts";

/**
 * Descriptions of the pages for search engines and assistants, with the words of schema.org.
 * They only repeat what the page already shows.
 */
export type StructuredData = { "@type": string; [property: string]: unknown };

const publisher = {
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
};

const listNames: Translated<{ sheets: string; lessons: string }> = {
  fr: { sheets: "Les fiches arnaques", lessons: "Cours" },
  en: { sheets: "The scam sheets", lessons: "Lessons" },
};

const toUrl = (lang: Lang, href: string) => SITE_URL + toPath(lang, href);

/** Where the page is in the site: home, list, page. */
function toBreadcrumb(lang: Lang, steps: [name: string, href: string][]): StructuredData {
  return {
    "@type": "BreadcrumbList",
    itemListElement: steps.map(([name, href], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: toUrl(lang, href),
    })),
  };
}

export function describeSite(lang: Lang): StructuredData[] {
  return [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: toUrl(lang, "/"),
      description: siteDescription[lang],
      inLanguage: lang,
      isAccessibleForFree: true,
      publisher,
    },
  ];
}

export function describeSheet(lang: Lang, scam: Scam, search: SearchText): StructuredData[] {
  const href = `/arnaques/${scam.slug}`;
  return [
    {
      "@type": "Article",
      headline: search.title,
      description: search.description,
      url: toUrl(lang, href),
      image: SITE_URL + shareImage[lang].url,
      inLanguage: lang,
      dateModified: CONTENT_DATE,
      isAccessibleForFree: true,
      author: publisher,
      publisher,
      citation: scam.sources.map((id) => ({
        "@type": "WebPage",
        name: sources[id].label,
        url: sources[id].url,
        publisher: { "@type": "Organization", name: sources[id].publisher },
      })),
    },
    {
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: search.questions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    toBreadcrumb(lang, [
      [SITE_NAME, "/"],
      [listNames[lang].sheets, "/arnaques"],
      [scam.title, href],
    ]),
  ];
}

export function describeLesson(lang: Lang, scam: Scam, skill: string): StructuredData[] {
  const href = `/cours/${scam.slug}`;
  return [
    {
      "@type": "LearningResource",
      name: scam.title,
      description: scam.summary,
      url: toUrl(lang, href),
      inLanguage: lang,
      learningResourceType: lang === "fr" ? "Leçon" : "Lesson",
      teaches: skill,
      dateModified: CONTENT_DATE,
      isAccessibleForFree: true,
      publisher,
    },
    toBreadcrumb(lang, [
      [SITE_NAME, "/"],
      [listNames[lang].lessons, "/cours"],
      [scam.title, href],
    ]),
  ];
}

export function describeDictionary(
  lang: Lang,
  title: string,
  entries: { term: string; definition: string }[],
): StructuredData[] {
  return [
    {
      "@type": "DefinedTermSet",
      name: title,
      url: toUrl(lang, "/dictionnaire"),
      inLanguage: lang,
      hasDefinedTerm: entries.map((entry) => ({
        "@type": "DefinedTerm",
        name: entry.term,
        description: entry.definition,
      })),
    },
  ];
}
