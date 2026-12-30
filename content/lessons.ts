import type { Translated } from "../lib/i18n.ts";
import { lessonQuestions as en } from "./en/lessons.ts";
import { lessonQuestions as fr } from "./fr/lessons.ts";
import type { LessonQuestion } from "./types.ts";

export const lessonQuestions: Translated<Record<string, LessonQuestion[]>> = { fr, en };
