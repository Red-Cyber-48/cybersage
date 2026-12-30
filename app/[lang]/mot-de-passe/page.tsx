import type { Metadata } from "next";
import { PasswordForm } from "@/components/PasswordForm";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: { title: "Mot de passe oublié", description: "Choisir un nouveau mot de passe." },
  en: { title: "Forgotten password", description: "Choose a new password." },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/mot-de-passe">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/mot-de-passe", texts[lang]);
}

export default async function PasswordPage({ params }: PageProps<"/[lang]/mot-de-passe">) {
  return (
    <div className="container page-main">
      <PasswordForm lang={toLang((await params).lang)} />
    </div>
  );
}
