import type { Lang } from "@/lib/i18n";
import { toWhatsAppUrl } from "@/lib/phone";
import { Icon } from "./icons";

const texts = {
  fr: { call: (name: string) => `Appeler ${name}`, whatsapp: "Écrire sur WhatsApp" },
  en: { call: (name: string) => `Call ${name}`, whatsapp: "Write on WhatsApp" },
};

type CallRelativeProps = { lang: Lang; name: string; phone: string };

/** Real calls to someone the person knows. The number was typed by that relative. */
export function CallRelative({ lang, name, phone }: CallRelativeProps) {
  return (
    <div className="button-row">
      <a href={`tel:${phone}`} className="button">
        <Icon name="phone" />
        {texts[lang].call(name)}
      </a>
      <a href={toWhatsAppUrl(phone)} className="button button-secondary">
        <Icon name="sms" />
        {texts[lang].whatsapp}
      </a>
    </div>
  );
}
