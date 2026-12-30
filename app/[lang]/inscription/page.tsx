import type { Metadata } from "next";
import { SignUpForm } from "@/components/SignUpForm";
import { toLang } from "@/lib/i18n";
import { toMetadata } from "@/lib/metadata";

const texts = {
  fr: { title: "Créer un compte", description: "Créer un compte pour apprendre, pour aider un proche ou pour un établissement." },
  en: { title: "Create an account", description: "Create an account to learn, to help someone close or for an organisation." },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/inscription">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return toMetadata(lang, "/inscription", texts[lang]);
}

export default async function SignUpPage({ params }: PageProps<"/[lang]/inscription">) {
  return (
    <div className="container page-main">
      <SignUpForm lang={toLang((await params).lang)} />
    </div>
  );
}
