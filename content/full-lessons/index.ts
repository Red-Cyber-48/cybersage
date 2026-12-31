import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";
import { silentCall } from "./appel-allo.ts";
import { trainingAccount } from "./arnaque-cpf.ts";
import { romanceScam } from "./arnaque-sentimentale.ts";
import { fakeFine } from "./fausse-amende.ts";
import { fakeBankAdviser } from "./faux-conseiller-bancaire.ts";
import { fakeRepair } from "./faux-depannage.ts";
import { fakePrize } from "./faux-concours.ts";
import { fakeEmail } from "./faux-mail.ts";
import { fakeInvestment } from "./faux-placement.ts";
import { fakeRelative } from "./faux-proche.ts";
import { fakeShop } from "./faux-site-de-vente.ts";
import { fakeText } from "./faux-sms.ts";
import { fakedVideos } from "./voix-et-videos-truquees.ts";
import { stolenAccount } from "./vol-de-compte-whatsapp.ts";

/** One full lesson per scam. The keys are the slugs of content/fr/scams.ts. */
export const fullLessons: Record<string, Translated<FullLesson>> = {
  "faux-conseiller-bancaire": fakeBankAdviser,
  "appel-allo": silentCall,
  "faux-proche": fakeRelative,
  "faux-sms": fakeText,
  "vol-de-compte-whatsapp": stolenAccount,
  "voix-et-videos-truquees": fakedVideos,
  "fausse-amende": fakeFine,
  "faux-mail": fakeEmail,
  "faux-depannage": fakeRepair,
  "faux-site-de-vente": fakeShop,
  "faux-concours": fakePrize,
  "arnaque-sentimentale": romanceScam,
  "faux-placement": fakeInvestment,
  "arnaque-cpf": trainingAccount,
};
