export const SITE_NAME = "Cyber-Sage";

export const SITE_DESCRIPTION =
  "Apprenez à reconnaître et à éviter les arnaques du quotidien : faux conseiller bancaire, faux SMS, appels louches, faux e-mails.";

// Vercel fills this variable with the production address at build time.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = productionHost ? `https://${productionHost}` : "http://localhost:3000";
