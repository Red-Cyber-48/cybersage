import type { Metadata } from "next";
import { CardLinks } from "@/components/CardLinks";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";
import { footerLinks, toPath } from "@/lib/navigation";

const texts = {
  fr: { title: "Toutes les pages", description: "Toutes les pages du site : fiches, numéros utiles, dictionnaire, histoires, réglages et accompagnement." },
  en: { title: "All pages", description: "All the pages of the site: sheets, useful numbers, dictionary, stories, settings and help for families." },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/plan">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/plan", texts[lang]);
}

export default async function AllPages({ params }: PageProps<"/[lang]/plan">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <h1>{texts[lang].title}</h1>
      {footerLinks.map((group) => (
        <section key={group.title.en}>
          <h2>{group.title[lang]}</h2>
          <CardLinks
            links={group.links.map((link) => ({
              href: toPath(lang, link.href),
              icon: link.icon,
              title: link.label[lang],
            }))}
          />
        </section>
      ))}
    </div>
  );
}
