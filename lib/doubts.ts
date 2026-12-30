import type { Channel } from "../content/types.ts";
import type { DoubtLevel } from "./doubt.ts";
import { getSupabase, unwrap } from "./supabase.ts";

/** Questions sent by a student to the people who follow them. */
export type DoubtAnswer = "ok" | "stop";

export type Doubt = {
  id: string;
  student_id: string;
  channel: Channel | null;
  level: DoubtLevel | null;
  note: string;
  can_reuse: boolean;
  created_at: string;
  answer: DoubtAnswer | null;
  answered_by: string | null;
  answered_at: string | null;
};

const COLUMNS =
  "id, student_id, channel, level, note, can_reuse, created_at, answer, answered_by, answered_at";

/** The database only returns the questions this person may read. */
export async function listDoubts(limit = 50): Promise<Doubt[]> {
  const supabase = await getSupabase();
  return (await unwrap(
    supabase
      .from("doubts")
      .select(COLUMNS)
      .order("created_at", { ascending: false })
      .limit(limit),
  )) as Doubt[];
}

export async function askAdvice(question: {
  note: string;
  channel: Channel | null;
  level: DoubtLevel | null;
  screenshot: string | null;
  canReuse: boolean;
}): Promise<string> {
  const supabase = await getSupabase();
  const id = (await unwrap(
    supabase.rpc("ask_advice", {
      doubt_note: question.note,
      doubt_channel: question.channel,
      doubt_level: question.level,
      screenshot: question.screenshot,
      reuse_allowed: question.canReuse,
    }),
  )) as string;
  void sendNotification(id);
  return id;
}

export async function answerDoubt(id: string, answer: DoubtAnswer) {
  const supabase = await getSupabase();
  await unwrap(supabase.rpc("answer_doubt", { target_doubt: id, new_answer: answer }));
  void sendNotification(id);
}

/** Null when there was no screenshot, or when it has been erased after 30 days. */
export async function getScreenshot(id: string): Promise<string | null> {
  const supabase = await getSupabase();
  const rows = await unwrap(supabase.from("doubt_images").select("data_url").eq("doubt_id", id));
  return rows[0]?.data_url ?? null;
}

/**
 * Asks the server to notify the other side. The server reads the question itself
 * and decides who must be told. Without notification, the question still appears in the app.
 */
async function sendNotification(doubtId: string) {
  try {
    const supabase = await getSupabase();
    const { data } = await supabase.auth.getSession();
    await fetch("/api/notify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${data.session?.access_token}`,
      },
      body: JSON.stringify({ doubtId }),
      keepalive: true,
    });
  } catch {
    // Nothing to tell the person: the question itself has been saved.
  }
}

const MAX_SIDE = 1400;
/** Same limit as in the database (doubt_images). */
const MAX_LENGTH = 700_000;

/** Makes a small JPEG in the browser. The location hidden in some photos disappears too. */
export async function shrinkScreenshot(file: File): Promise<string> {
  const image = await createImageBitmap(file);
  let scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height));

  for (let attempt = 0; attempt < 6; attempt++) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const context = canvas.getContext("2d")!;
    // JPEG has no transparency: the background would become black.
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.75);
    if (dataUrl.length <= MAX_LENGTH) return dataUrl;
    scale *= 0.75;
  }
  throw new Error("Image too large");
}
