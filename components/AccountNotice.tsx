import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";

const texts = {
  fr: {
    disabledTitle: "Les comptes ne sont pas encore ouverts",
    disabled: "Tout le reste du site marche sans compte. Vos progrès restent sur cet appareil.",
    lessons: "Aller aux leçons",
    signIn: "Se connecter",
    signUp: "Créer un compte",
  },
  en: {
    disabledTitle: "Accounts are not open yet",
    disabled: "The rest of the site works without an account. Your progress stays on this device.",
    lessons: "Go to the lessons",
    signIn: "Sign in",
    signUp: "Create an account",
  },
};

/** Shown when the site runs without a database (see .env.example). */
export function AccountsDisabled({ lang }: { lang: Lang }) {
  const text = texts[lang];
  return (
    <>
      <h1>{text.disabledTitle}</h1>
      <p className="lead prose">{text.disabled}</p>
      <Link href={toPath(lang, "/cours")} className="button">
        {text.lessons}
      </Link>
    </>
  );
}

export function SignInLinks({ lang }: { lang: Lang }) {
  const text = texts[lang];
  return (
    <div className="button-row">
      <Link href={toPath(lang, "/connexion")} className="button">
        {text.signIn}
      </Link>
      <Link href={toPath(lang, "/inscription")} className="button button-secondary">
        {text.signUp}
      </Link>
    </div>
  );
}
