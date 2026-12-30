import type { Metadata } from "next";
import { BackLink } from "@/components/BackLink";
import { FollowUpSettings } from "@/components/follow-up/FollowUpSettings";
import { toLang } from "@/lib/i18n";

const texts = { fr: "Mon profil", en: "My profile" };

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/suivi/reglages">): Promise<Metadata> {
  // A private space has nothing to show to search engines.
  return { title: texts[toLang((await params).lang)], robots: { index: false } };
}

export default async function SettingsPage({ params }: PageProps<"/[lang]/suivi/reglages">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <BackLink lang={lang} />
      <FollowUpSettings lang={lang} />
    </div>
  );
}
