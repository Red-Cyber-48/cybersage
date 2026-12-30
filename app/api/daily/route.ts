import { createHash, timingSafeEqual } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { scamSlugs } from "@/content/scams";
import type { Result } from "@/lib/progress";
import { planReminders, toSentKey, type SentDates, type StudentRecord } from "@/lib/reminders";
import { getReminderMessage } from "@/lib/server/messages";
import { sendToUsers } from "@/lib/server/push";
import { getAdminSupabase } from "@/lib/server/supabase-admin";
import { fetchAll, unwrap } from "@/lib/supabase";

/**
 * Called once a day by Vercel (see vercel.json), which sends CRON_SECRET.
 * Erases what must not be kept, then sends the reminders and the alerts.
 */
export const maxDuration = 60;

export async function GET(request: Request) {
  if (!isAllowed(request)) return Response.json({ error: "not allowed" }, { status: 401 });
  const supabase = getAdminSupabase();
  if (!supabase) return Response.json({ error: "not configured" }, { status: 503 });

  // First, so that a problem with the reminders never delays the cleaning.
  const { error } = await supabase.rpc("clean_up");
  if (error) console.error("clean_up failed", error.message);

  const [students, sent] = await Promise.all([readStudents(supabase), readSentDates(supabase)]);
  const reminders = planReminders(students, sent, scamSlugs);

  let reachedCount = 0;
  for (const reminder of reminders) {
    const reached = await sendToUsers(supabase, [reminder.userId], (lang) =>
      getReminderMessage(lang, reminder),
    );
    if (!reached.has(reminder.userId)) continue;
    reachedCount++;
    await unwrap(
      supabase
        .from("sent_notifications")
        .upsert(
          reminder.topics.map((topic) => ({
            user_id: reminder.userId,
            topic,
            sent_at: new Date().toISOString(),
          })),
        )
        .select("topic"),
    );
  }
  return Response.json({ cleaned: !error, planned: reminders.length, reached: reachedCount });
}

/** Compares fingerprints, which always takes the same time. */
function isAllowed(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const hash = (text: string) => createHash("sha256").update(text).digest();
  const given = request.headers.get("authorization") ?? "";
  return timingSafeEqual(hash(given), hash(`Bearer ${secret}`));
}

async function readSentDates(supabase: SupabaseClient): Promise<SentDates> {
  const rows = await fetchAll<{ user_id: string; topic: string; sent_at: string }>((from, to) =>
    supabase
      .from("sent_notifications")
      .select("user_id, topic, sent_at")
      .order("user_id")
      .order("topic")
      .range(from, to),
  );
  return new Map(rows.map((row) => [toSentKey(row.user_id, row.topic), row.sent_at]));
}

/** Only the people who accepted notifications matter: the others are left out. */
async function readStudents(supabase: SupabaseClient): Promise<StudentRecord[]> {
  type ResultRow = Omit<Result, "completedAt"> & { student_id: string; completed_at: string };
  const [devices, students, logins, supervisions, results, days] = await Promise.all([
    fetchAll<{ user_id: string }>((from, to) =>
      supabase.from("push_subscriptions").select("user_id").order("endpoint").range(from, to),
    ),
    fetchAll<{ id: string; display_name: string; created_at: string }>((from, to) =>
      supabase
        .from("students")
        .select("id, display_name, created_at")
        .order("id")
        .range(from, to),
    ),
    fetchAll<{ student_id: string; user_id: string }>((from, to) =>
      supabase.from("student_logins").select("student_id, user_id").order("user_id").range(from, to),
    ),
    fetchAll<{ student_id: string; supervisor_id: string }>((from, to) =>
      supabase
        .from("supervisions")
        .select("student_id, supervisor_id")
        .order("student_id")
        .order("supervisor_id")
        .range(from, to),
    ),
    fetchAll<ResultRow>((from, to) =>
      supabase
        .from("results")
        .select("id, student_id, activity, score, total, completed_at")
        .order("id")
        .range(from, to),
    ),
    fetchAll<{ student_id: string; day: string }>((from, to) =>
      supabase
        .from("study_days")
        .select("student_id, day")
        .order("student_id")
        .order("day")
        .range(from, to),
    ),
  ]);

  const reachable = new Set(devices.map((device) => device.user_id));
  const ofStudent = <T extends { student_id: string }>(rows: T[]) =>
    Map.groupBy(rows, (row) => row.student_id);
  const [loginsOf, supervisionsOf, resultsOf, daysOf] = [
    ofStudent(logins),
    ofStudent(supervisions),
    ofStudent(results),
    ofStudent(days),
  ];

  return students.map(({ id, display_name, created_at }) => ({
    id,
    name: display_name,
    created_at,
    loginIds: (loginsOf.get(id) ?? [])
      .map((row) => row.user_id)
      .filter((user) => reachable.has(user)),
    supervisorIds: (supervisionsOf.get(id) ?? [])
      .map((row) => row.supervisor_id)
      .filter((user) => reachable.has(user)),
    studyDays: (daysOf.get(id) ?? []).map((row) => row.day),
    results: (resultsOf.get(id) ?? []).map((row) => ({
      id: row.id,
      activity: row.activity,
      score: row.score,
      total: row.total,
      completedAt: row.completed_at,
    })),
  }));
}
