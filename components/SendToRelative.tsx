import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { ShareButton } from "./ShareButton";

const texts = {
  fr: {
    label: "Envoyer à un proche",
    site: "J’ai trouvé un site gratuit pour apprendre à éviter les arnaques. Regarde, et dis-moi ce que tu en penses.",
    scam: (title: string) => `Je pense à toi. Lis cette fiche, pour ne pas te faire avoir : « ${title} ».`,
    presentationLabel: "Envoyer cette page",
    presentation: "Voici un site gratuit pour apprendre à éviter les arnaques, avec un atelier d’une heure prêt à animer.",
  },
  en: {
    label: "Send to someone close",
    site: "I have found a free website to learn how to avoid scams. Have a look, and tell me what you think.",
    scam: (title: string) => `Thinking of you. Read this sheet, so you don’t get caught: “${title}”.`,
    presentationLabel: "Send this page",
    presentation: "Here is a free website to learn how to avoid scams, with a one-hour workshop ready to run.",
  },
};

type SendToRelativeProps = {
  lang: Lang;
  /** The sheet to send. Without it, the message is about the whole site. */
  scam?: { slug: string; title: string };
  /** For the page made for charities and town halls. */
  isPresentation?: boolean;
};

/** Sends the site, or one sheet, with a message already written. */
export function SendToRelative({ lang, scam, isPresentation = false }: SendToRelativeProps) {
  const text = texts[lang];
  if (isPresentation) {
    return (
      <ShareButton
        lang={lang}
        label={text.presentationLabel}
        text={text.presentation}
        path={toPath(lang, "/presentation")}
      />
    );
  }
  return (
    <ShareButton
      lang={lang}
      label={text.label}
      text={scam ? text.scam(scam.title) : text.site}
      path={toPath(lang, scam ? `/arnaques/${scam.slug}` : "/")}
    />
  );
}
