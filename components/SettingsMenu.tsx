"use client";

import { accountStore } from "@/lib/account";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import { CardLinks, type CardLink } from "./CardLinks";

const texts = {
  fr: {
    display: "Affichage",
    displayDetail: "Taille du texte, couleurs, langue",
    people: "Mes proches",
    peopleDetail: "Qui m’aide, inviter quelqu’un",
    habits: "Ce qui me concerne",
    habitsDetail: "Ma banque, mes services",
    account: "Mon compte",
    signIn: "Me connecter ou créer un compte",
    signedIn: (name: string) => `${name}. Alertes, déconnexion`,
    install: "Mettre le site sur mon écran",
    data: "Vos données",
  },
  en: {
    display: "Display",
    displayDetail: "Text size, colours, language",
    people: "My people",
    peopleDetail: "Who helps me, invite someone",
    habits: "What concerns me",
    habitsDetail: "My bank, my services",
    account: "My account",
    signIn: "Sign in or create an account",
    signedIn: (name: string) => `${name}. Alerts, sign out`,
    install: "Put the site on my screen",
    data: "Your data",
  },
};

/** Everything a person may adjust, one card for each subject. */
export function SettingsMenu({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const account = accountStore.use();
  const isSupervisor = account.status === "supervisor";
  const name =
    account.status === "student"
      ? account.name
      : account.status === "supervisor"
        ? account.profile.display_name
        : null;

  const links: CardLink[] = [
    { href: "/reglages/affichage", icon: "settings", title: text.display, detail: text.displayDetail },
  ];
  // Without a database, the site has no accounts (see .env.example).
  if (account.status !== "disabled") {
    links.push({
      href: "/reglages/compte",
      icon: "lock",
      title: text.account,
      detail: name ? text.signedIn(name) : text.signIn,
    });
    if (!isSupervisor) {
      links.push({ href: "/mes-proches", icon: "people", title: text.people, detail: text.peopleDetail });
    }
  }
  if (!isSupervisor) {
    links.push({ href: "/mes-habitudes", icon: "checklist", title: text.habits, detail: text.habitsDetail });
  }
  links.push(
    { href: "/installer", icon: "home", title: text.install },
    { href: "/confidentialite", icon: "book", title: text.data },
  );

  return <CardLinks links={links.map((link) => ({ ...link, href: toPath(lang, link.href) }))} />;
}
