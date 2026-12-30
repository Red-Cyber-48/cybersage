import { after } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { DoubtAnswer } from "@/lib/doubts";
import { getAnswerMessage, getQuestionMessage } from "@/lib/server/messages";
import { sendToUsers } from "@/lib/server/push";
import { getAdminSupabase } from "@/lib/server/supabase-admin";
import { unwrap } from "@/lib/supabase";

/**
 * Called by the browser after a question or an answer has been saved.
 * The browser only gives the id of the question. Who is told, and what, is decided here,
 * from the database: nobody can use this address to write to someone else.
 */
export const maxDuration = 20;

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

type DoubtRow = {
  id: string;
  answer: DoubtAnswer | null;
  answered_by: string | null;
  student_id: string;
  students: { display_name: string };
};

export async function POST(request: Request) {
  const supabase = getAdminSupabase();
  if (!supabase) return Response.json({ error: "not configured" }, { status: 503 });

  const token = request.headers.get("authorization")?.replace(/^Bearer /, "");
  const body: unknown = await request.json().catch(() => null);
  const doubtId = (body as { doubtId?: unknown } | null)?.doubtId;
  if (!token || typeof doubtId !== "string" || !UUID.test(doubtId)) {
    return Response.json({ error: "bad request" }, { status: 400 });
  }

  const { data } = await supabase.auth.getUser(token);
  if (!data.user) return Response.json({ error: "not signed in" }, { status: 401 });
  const userId = data.user.id;

  const [doubt] = (await unwrap(
    supabase
      .from("doubts")
      .select("id, answer, answered_by, student_id, students(display_name)")
      .eq("id", doubtId),
  )) as unknown as DoubtRow[];
  if (!doubt) return Response.json({ error: "not found" }, { status: 404 });

  const [loginIds, supervisorIds] = await Promise.all([
    listUserIds(supabase, "student_logins", "user_id", doubt.student_id),
    listUserIds(supabase, "supervisions", "supervisor_id", doubt.student_id),
  ]);

  // The answer is safe to send as soon as it exists. Sending goes on after the response.
  if (loginIds.includes(userId) && doubt.answer === null) {
    if (await claim(supabase, doubt.id, "question_notified_at")) {
      const name = doubt.students.display_name;
      after(() => sendToUsers(supabase, supervisorIds, (lang) => getQuestionMessage(lang, name)));
    }
  } else if (doubt.answer !== null && doubt.answered_by === userId) {
    if (await claim(supabase, doubt.id, "answer_notified_at")) {
      const { answer } = doubt;
      const [profile] = await unwrap(
        supabase.from("profiles").select("display_name").eq("id", userId),
      );
      after(() =>
        sendToUsers(supabase, loginIds, (lang) =>
          getAnswerMessage(lang, answer, profile.display_name),
        ),
      );
    }
  } else {
    return Response.json({ error: "not allowed" }, { status: 403 });
  }
  return Response.json({ ok: true });
}

async function listUserIds(
  supabase: SupabaseClient,
  table: "student_logins" | "supervisions",
  column: "user_id" | "supervisor_id",
  studentId: string,
): Promise<string[]> {
  const rows = await unwrap(supabase.from(table).select(column).eq("student_id", studentId));
  return (rows as unknown as Record<string, string>[]).map((row) => row[column]);
}

/** True for the first call only: calling this address twice sends nothing more. */
async function claim(
  supabase: SupabaseClient,
  doubtId: string,
  column: "question_notified_at" | "answer_notified_at",
): Promise<boolean> {
  const rows = await unwrap(
    supabase
      .from("doubts")
      .update({ [column]: new Date().toISOString() })
      .eq("id", doubtId)
      .is(column, null)
      .select("id"),
  );
  return rows.length === 1;
}
