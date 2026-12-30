import type { Metadata } from "next";
import { SignInForm } from "@/components/SignInForm";
import { toLang } from "@/lib/i18n";

const texts = {
  fr: { title: "Se connecter", description: "Se connecter avec un numéro d’élève ou un e-mail." },
  en: { title: "Sign in", description: "Sign in with a student number or an e-mail address." },
};

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/connexion">): Promise<Metadata> {
  return texts[toLang((await params).lang)];
}

export default async function SignInPage({ params }: PageProps<"/[lang]/connexion">) {
  return (
    <div className="container page-main">
      <SignInForm lang={toLang((await params).lang)} />
    </div>
  );
}
