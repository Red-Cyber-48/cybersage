import type { Translated } from "../../lib/i18n.ts";
import type { FullLesson } from "../types.ts";
import { fakeText } from "./faux-sms.ts";

/** Lessons that already have their four parts. The others still use the short version. */
export const fullLessons: Record<string, Translated<FullLesson> | undefined> = {
  "faux-sms": fakeText,
};
