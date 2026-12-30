import type { Translated } from "../lib/i18n.ts";
import { quizSituations as en } from "./en/quiz.ts";
import { quizSituations as fr } from "./fr/quiz.ts";
import type { QuizSituation } from "./types.ts";

export const quizSituations: Translated<QuizSituation[]> = { fr, en };
