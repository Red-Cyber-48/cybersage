import { createLocalStore } from "./local-store.ts";
import { NO_SERVICES, type Services } from "./services.ts";

/** Stays on this device, even with an account. See lib/services.ts. */
export const servicesStore = createLocalStore<Services>("services", NO_SERVICES);
