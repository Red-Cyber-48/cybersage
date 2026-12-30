import type { Metadata } from "next";
import { CardLinks } from "@/components/CardLinks";
import { toLang } from "@/lib/i18n";
import { footerLinks, toPath } from "@/lib/navigation";

const texts = {
  fr: { title: "Toutes les pages", description: "La liste de toutes les pages du site." },
  en: { title: "All pages", description: "The list of all the pages of the site." },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/plan">): Promise<Metadata> {
  return texts[toLang((await params).lang)];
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
