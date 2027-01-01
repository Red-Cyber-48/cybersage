import { scamSlugs } from "../content/scams.ts";
import { getLessonsToReview, getNextLesson } from "./progress.ts";
import { progressStore } from "./progress-store.ts";
import { servicesStore } from "./services-store.ts";
import { sortLessons } from "./services.ts";

export type NextStep = {
  kind: "first" | "resume" | "next" | "review" | "done";
  /** Undefined when every lesson is passed. */
  slug?: string;
  href: string;
};

/** What to do now, so nobody has to search. The lessons come in the person's own order. */
export function useNextLesson(): { slugs: string[]; step: NextStep; nextSlug?: string } {
  const progress = progressStore.use();
  const { habits } = servicesStore.use();
  const slugs = sortLessons(scamSlugs, habits);

  const nextSlug = getNextLesson(progress, slugs);
  const isStarted = nextSlug !== undefined && progress.positions[nextSlug] !== undefined;
  const [reviewSlug] = getLessonsToReview(progress.results, slugs);

  let step: NextStep = { kind: "done", href: "/entrainement" };
  if (reviewSlug && !isStarted) {
    step = { kind: "review", slug: reviewSlug, href: `/cours/${reviewSlug}?revision` };
  } else if (nextSlug) {
    const kind = isStarted ? "resume" : progress.results.length > 0 ? "next" : "first";
    step = { kind, slug: nextSlug, href: `/cours/${nextSlug}` };
  }
  return { slugs, step, nextSlug };
}
