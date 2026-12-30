import type { Metadata } from "next";
import { BackLink } from "@/components/BackLink";
import { AccountSettings } from "@/components/AccountSettings";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: { title: "Mon compte", description: "Se connecter, recevoir des alertes ou se déconnecter." },
  en: { title: "My account", description: "Sign in, get alerts or sign out." },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/reglages/compte">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/reglages/compte", texts[lang]);
}

export default async function AccountPage({ params }: PageProps<"/[lang]/reglages/compte">) {
  const lang = toLang((await params).lang);
  return (
    <div className="container page-main">
      <BackLink lang={lang} />
      <AccountSettings lang={lang} />
    </div>
  );
}
