"use client";

import { useState } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { toPath } from "@/lib/navigation";
import type { HabitId } from "@/lib/services";
import { servicesStore } from "@/lib/services-store";
import { Icon } from "./icons";
import styles from "./HabitsForm.module.css";

const texts = {
  fr: {
    habits: "Qu’est-ce qui vous concerne ?",
    options: {
      calls: "Le téléphone, pour les appels",
      texts: "Les SMS ou WhatsApp",
      email: "Les e-mails",
      bank: "Ma banque sur internet ou sur l’application",
      shopping: "Les achats ou les ventes en ligne",
      dating: "Les réseaux sociaux ou les sites de rencontre",
      computer: "Un ordinateur",
      driving: "Une voiture ou une moto",
      savings: "Des économies que je voudrais placer",
      work: "Un travail, ou une recherche d’emploi",
    },
    bank: "Quelle est votre banque ?",
    bankHelp: "Son nom apparaîtra dans les exemples, pour que ce soit plus vrai.",
    others: "Quels autres services utilisez-vous ?",
    othersHelp: "Votre électricité, votre mutuelle, votre opérateur… Ajoutez-les un par un.",
    add: "Ajouter",
    remove: "Retirer",
    privacy: "Ces noms restent sur cet appareil. Nous ne les recevons jamais, et vos proches non plus. N’écrivez ni numéro de compte, ni mot de passe.",
    saved: "C’est enregistré au fur et à mesure.",
    done: "Voir mes leçons",
    phone: "Essayer sur le téléphone d’essai",
  },
  en: {
    habits: "What concerns you?",
    options: {
      calls: "The telephone, for calls",
      texts: "Text messages or WhatsApp",
      email: "E-mail",
      bank: "My bank on the internet or in the app",
      shopping: "Buying or selling online",
      dating: "Social media or dating sites",
      computer: "A computer",
      driving: "A car or a motorbike",
      savings: "Savings I would like to invest",
      work: "A job, or looking for one",
    },
    bank: "Which bank are you with?",
    bankHelp: "Its name will appear in the examples, to make them feel real.",
    others: "Which other services do you use?",
    othersHelp: "Your electricity, your health cover, your phone company… Add them one by one.",
    add: "Add",
    remove: "Remove",
    privacy: "These names stay on this device. We never receive them, and neither do the people who help you. Do not write any account number or password.",
    saved: "Everything is saved as you go.",
    done: "See my lessons",
    phone: "Try them on the practice phone",
  },
};

const MAX_OTHERS = 10;

/** The person says what they use. Lessons and examples adapt, and no lesson disappears. */
export function HabitsForm({ lang }: { lang: Lang }) {
  const text = texts[lang];
  const services = servicesStore.use();
  const [newService, setNewService] = useState("");

  function toggle(habit: HabitId) {
    const habits = services.habits.includes(habit)
      ? services.habits.filter((item) => item !== habit)
      : [...services.habits, habit];
    servicesStore.set({ ...services, habits });
  }

  function add(event: React.FormEvent) {
    event.preventDefault();
    const name = newService.trim();
    if (!name || services.others.includes(name) || services.others.length >= MAX_OTHERS) return;
    servicesStore.set({ ...services, others: [...services.others, name] });
    setNewService("");
  }

  return (
    <>
      <fieldset className="choice-group">
        <legend>{text.habits}</legend>
        {(Object.keys(text.options) as HabitId[]).map((habit) => (
          <label key={habit} className="choice">
            <input
              type="checkbox"
              checked={services.habits.includes(habit)}
              onChange={() => toggle(habit)}
            />
            {text.options[habit]}
          </label>
        ))}
      </fieldset>

      <div className="field">
        <label htmlFor="bank">{text.bank}</label>
        <span id="bank-help">{text.bankHelp}</span>
        <input
          id="bank"
          aria-describedby="bank-help"
          value={services.bank}
          maxLength={40}
          autoComplete="off"
          onChange={(event) => servicesStore.set({ ...services, bank: event.target.value })}
        />
      </div>

      <form onSubmit={add} className="field">
        <label htmlFor="new-service">{text.others}</label>
        <span id="others-help">{text.othersHelp}</span>
        <div className={styles.add}>
          <input
            id="new-service"
            aria-describedby="others-help"
            value={newService}
            maxLength={40}
            autoComplete="off"
            onChange={(event) => setNewService(event.target.value)}
          />
          <button type="submit" className="button button-secondary">
            {text.add}
          </button>
        </div>
      </form>

      {services.others.length > 0 && (
        <ul className={styles.services}>
          {services.others.map((name) => (
            <li key={name}>
              {name}
              <button
                type="button"
                aria-label={`${text.remove} ${name}`}
                onClick={() =>
                  servicesStore.set({
                    ...services,
                    others: services.others.filter((item) => item !== name),
                  })
                }
              >
                <Icon name="close" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="prose">
        {text.privacy} {text.saved}
      </p>
      <div className="button-row">
        <Link href={toPath(lang, "/cours")} className="button">
          {text.done}
        </Link>
        <Link href={toPath(lang, "/entrainement/telephone")} className="button button-secondary">
          {text.phone}
        </Link>
      </div>
    </>
  );
}
