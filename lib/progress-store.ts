import { createLocalStore } from "./local-store.ts";
import { addSeen } from "./draw.ts";
import { newId } from "./new-id.ts";
import {
  EMPTY_PROGRESS,
  mergeProgress,
  toDay,
  type Progress,
  type Result,
} from "./progress.ts";
import { fetchAll, getSupabase, unwrap } from "./supabase.ts";

/**
 * Progress is always written on the device first, so lessons work offline and
 * without an account. The "outbox" remembers what the database does not know yet.
 */
type Outbox = {
  resultIds: string[];
  /** Lessons whose position changed. */
  positions: string[];
  studySeconds: Record<string, number>;
};

const EMPTY_OUTBOX: Outbox = { resultIds: [], positions: [], studySeconds: {} };

export const progressStore = createLocalStore<Progress>("progress", EMPTY_PROGRESS);
const outboxStore = createLocalStore<Outbox>("outbox", EMPTY_OUTBOX);

/**
 * Questions already shown, for each activity, so the next ones are different.
 * Only useful on this device: it is never sent.
 */
const seenStore = createLocalStore<Record<string, string[]>>("seen-questions", {});

export function getSeen(activity: string): string[] {
  return seenStore.get()[activity] ?? [];
}

export function rememberSeen(activity: string, ids: string[]) {
  seenStore.set({ ...seenStore.get(), [activity]: addSeen(getSeen(activity), ids) });
}

/** Set by lib/account.ts when a student is signed in. */
let studentId: string | null = null;

export function setSyncedStudent(id: string | null) {
  studentId = id;
}

export function saveResult(activity: string, score: number, total: number): Result {
  const result: Result = {
    id: newId(),
    activity,
    score,
    total,
    completedAt: new Date().toISOString(),
  };
  const progress = progressStore.get();
  progressStore.set({ ...progress, results: [...progress.results, result] });
  const outbox = outboxStore.get();
  outboxStore.set({ ...outbox, resultIds: [...outbox.resultIds, result.id] });
  void syncProgress();
  return result;
}

/** Remembers the current screen of a lesson. Null when the lesson is finished. */
export function savePosition(slug: string, step: number | null) {
  const progress = progressStore.get();
  const positions = { ...progress.positions };
  if (step === null) delete positions[slug];
  else positions[slug] = step;
  progressStore.set({ ...progress, positions });

  const outbox = outboxStore.get();
  if (!outbox.positions.includes(slug)) {
    outboxStore.set({ ...outbox, positions: [...outbox.positions, slug] });
  }
}

export function addStudySeconds(seconds: number) {
  const day = toDay(new Date());
  const add = (days: Record<string, number>) => ({ ...days, [day]: (days[day] ?? 0) + seconds });
  const progress = progressStore.get();
  progressStore.set({ ...progress, studySeconds: add(progress.studySeconds) });
  const outbox = outboxStore.get();
  outboxStore.set({ ...outbox, studySeconds: add(outbox.studySeconds) });
}

/** Used when someone signs out: the next person on this device starts from zero. */
export function clearProgress() {
  progressStore.set(EMPTY_PROGRESS);
  outboxStore.set(EMPTY_OUTBOX);
  seenStore.set({});
}

let currentSync: Promise<void> | null = null;

/** Sends what is waiting, then reads everything again. Does nothing without a student account. */
export function syncProgress(): Promise<void> {
  if (!studentId || !navigator.onLine) return Promise.resolve();
  currentSync ??= runSync(studentId)
    // No network, or the database is asleep: the outbox is kept for the next time.
    .catch(() => {})
    .finally(() => {
      currentSync = null;
    });
  return currentSync;
}

async function runSync(student: string) {
  const supabase = await getSupabase();
  await sendResults(student);
  await sendPositions(student);
  await sendStudyTime();

  type ResultRow = Omit<Result, "completedAt"> & { completed_at: string };
  const [results, positions, days] = await Promise.all([
    fetchAll<ResultRow>((from, to) =>
      supabase
        .from("results")
        .select("id, activity, score, total, completed_at")
        .eq("student_id", student)
        .order("completed_at")
        .order("id")
        .range(from, to),
    ),
    unwrap(supabase.from("lesson_positions").select("activity, step").eq("student_id", student)),
    fetchAll<{ day: string; seconds: number }>((from, to) =>
      supabase
        .from("study_days")
        .select("day, seconds")
        .eq("student_id", student)
        .order("day")
        .range(from, to),
    ),
  ]);

  const remote: Progress = {
    results: results.map(({ completed_at, ...result }) => ({
      ...result,
      completedAt: completed_at,
    })),
    positions: Object.fromEntries(positions.map((row) => [row.activity, row.step])),
    studySeconds: Object.fromEntries(days.map((row) => [row.day, row.seconds])),
  };
  progressStore.set(keepWaitingChanges(remote));
}

/** Changes made during the exchange are still in the outbox: they must stay visible. */
function keepWaitingChanges(remote: Progress): Progress {
  const local = progressStore.get();
  const outbox = outboxStore.get();
  const merged = mergeProgress(
    {
      results: local.results.filter((result) => outbox.resultIds.includes(result.id)),
      positions: {},
      studySeconds: {},
    },
    remote,
  );
  for (const slug of outbox.positions) {
    if (slug in local.positions) merged.positions[slug] = local.positions[slug];
    else delete merged.positions[slug];
  }
  const studySeconds = { ...merged.studySeconds };
  for (const [day, seconds] of Object.entries(outbox.studySeconds)) {
    studySeconds[day] = (studySeconds[day] ?? 0) + seconds;
  }
  return { ...merged, studySeconds };
}

async function sendResults(student: string) {
  const ids = outboxStore.get().resultIds;
  if (ids.length === 0) return;
  const rows = progressStore
    .get()
    .results.filter((result) => ids.includes(result.id))
    .map(({ completedAt, ...result }) => ({
      ...result,
      student_id: student,
      completed_at: completedAt,
    }));
  const supabase = await getSupabase();
  // A result already received is simply ignored.
  await unwrap(supabase.from("results").upsert(rows, { ignoreDuplicates: true }));
  const outbox = outboxStore.get();
  outboxStore.set({ ...outbox, resultIds: outbox.resultIds.filter((id) => !ids.includes(id)) });
}

async function sendPositions(student: string) {
  const supabase = await getSupabase();
  for (const activity of outboxStore.get().positions) {
    const step = progressStore.get().positions[activity];
    await unwrap(
      step === undefined
        ? supabase
            .from("lesson_positions")
            .delete()
            .eq("student_id", student)
            .eq("activity", activity)
        : supabase.from("lesson_positions").upsert({
            student_id: student,
            activity,
            step,
            updated_at: new Date().toISOString(),
          }),
    );
    // If the person moved on in the meantime, the new position is still to be sent.
    if (progressStore.get().positions[activity] === step) {
      const outbox = outboxStore.get();
      outboxStore.set({
        ...outbox,
        positions: outbox.positions.filter((slug) => slug !== activity),
      });
    }
  }
}

async function sendStudyTime() {
  const supabase = await getSupabase();
  for (const [day, seconds] of Object.entries(outboxStore.get().studySeconds)) {
    await unwrap(
      supabase.rpc("add_study_time", { study_day: day, extra_seconds: Math.round(seconds) }),
    );
    // Only remove what was sent: the clock may have added seconds since.
    const outbox = outboxStore.get();
    const studySeconds = { ...outbox.studySeconds };
    studySeconds[day] -= seconds;
    if (studySeconds[day] <= 0) delete studySeconds[day];
    outboxStore.set({ ...outbox, studySeconds });
  }
}
