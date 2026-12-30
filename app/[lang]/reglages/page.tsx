import type { Metadata } from "next";
import { SettingsMenu } from "@/components/SettingsMenu";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: { title: "Réglages", description: "L’affichage, votre compte, vos proches et ce qui vous concerne." },
  en: { title: "Settings", description: "The display, your account, your people and what concerns you." },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/reglages">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/reglages", texts[lang]);
}

export default async function SettingsPage({ params }: PageProps<"/[lang]/reglages">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <h1>{texts[lang].title}</h1>
      <SettingsMenu lang={lang} />
    </div>
  );
}
