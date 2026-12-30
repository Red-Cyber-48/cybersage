import { searchTexts } from "@/content/search";
import { scams } from "@/content/scams";
import { languages } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { CONTENT_DATE, SITE_NAME, SITE_URL, siteDescription } from "@/lib/site";

/** A summary of the site for the assistants that look for this file: https://llmstxt.org */
export const dynamic = "force-static";

const texts = {
  fr: { sheets: "Fiches, avec leurs sources officielles", urgent: "Que faire après une arnaque", numbers: "Numéros officiels à appeler en France", about: "À propos et sources" },
  en: { sheets: "Sheets, with their official sources", urgent: "What to do after a scam", numbers: "Official numbers to call in France", about: "About and sources" },
};

export function GET() {
  const sections = languages.flatMap((lang) => {
    const text = texts[lang];
    const toLink = (title: string, href: string) => `- [${title}](${SITE_URL}${toPath(lang, href)})`;
    return [
      `## ${text.sheets} (${lang})`,
      "",
      ...scams[lang].map(
        ({ slug }) => `${toLink(searchTexts[slug][lang].title, `/arnaques/${slug}`)}: ${searchTexts[slug][lang].description}`,
      ),
      toLink(text.urgent, "/urgence"),
      toLink(text.numbers, "/numeros"),
      toLink(text.about, "/a-propos"),
      "",
    ];
  });
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${siteDescription.fr}`,
    ">",
    `> ${siteDescription.en}`,
    "",
    `Projet étudiant, pas un service officiel. Student project, not an official service. ${CONTENT_DATE}.`,
    "",
    ...sections,
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
