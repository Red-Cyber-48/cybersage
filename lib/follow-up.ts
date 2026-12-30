import { useSyncExternalStore } from "react";
import { getInactiveDays, getStuckLessons, INACTIVE_DAYS } from "./alerts.ts";
import type { Result } from "./progress.ts";
import { fetchAll, getSupabase, unwrap } from "./supabase.ts";

/** Everything a supervisor may read: their students, their groups and all the results. */

export type Student = {
  id: string;
  display_name: string;
  created_by: string | null;
  created_at: string;
  results: Result[];
  studySeconds: Record<string, number>;
  /** False while nobody has used the student number yet. */
  isConnected: boolean;
  groupIds: string[];
};

export type Group = { id: string; name: string };

export type FollowUp = { students: Student[]; groups: Group[] };

type State = { status: "loading" | "failed" | "ready"; data: FollowUp };

let state: State = { status: "loading", data: { students: [], groups: [] } };
const listeners = new Set<() => void>();

function setState(newState: State) {
  state = newState;
  listeners.forEach((listener) => listener());
}

/** Shared by all the pages of the space: going from one to another reads nothing again. */
export function useFollowUp(): State {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    () => state,
    () => state,
  );
}

/** Forgets everything when another person signs in. */
export function clearFollowUp() {
  setState({ status: "loading", data: { students: [], groups: [] } });
}

export async function loadFollowUp(): Promise<void> {
  try {
    setState({ status: "ready", data: await readFollowUp() });
  } catch {
    // After a first success, the last known data is better than an error page.
    if (state.status !== "ready") setState({ ...state, status: "failed" });
  }
}

async function readFollowUp(): Promise<FollowUp> {
  const supabase = await getSupabase();
  type StudentRow = Pick<Student, "id" | "display_name" | "created_by" | "created_at">;
  type ResultRow = Omit<Result, "completedAt"> & { student_id: string; completed_at: string };
  type DayRow = { student_id: string; day: string; seconds: number };
  type MemberRow = { group_id: string; student_id: string };

  const [students, groups, members, logins, results, days] = await Promise.all([
    fetchAll<StudentRow>((from, to) =>
      supabase
        .from("students")
        .select("id, display_name, created_by, created_at")
        .order("display_name")
        .order("id")
        .range(from, to),
    ),
    unwrap(supabase.from("groups").select("id, name").order("name")) as Promise<Group[]>,
    fetchAll<MemberRow>((from, to) =>
      supabase
        .from("group_members")
        .select("group_id, student_id")
        .order("group_id")
        .order("student_id")
        .range(from, to),
    ),
    fetchAll<{ student_id: string }>((from, to) =>
      supabase.from("student_logins").select("student_id").order("user_id").range(from, to),
    ),
    fetchAll<ResultRow>((from, to) =>
      supabase
        .from("results")
        .select("id, student_id, activity, score, total, completed_at")
        .order("completed_at")
        .order("id")
        .range(from, to),
    ),
    fetchAll<DayRow>((from, to) =>
      supabase
        .from("study_days")
        .select("student_id, day, seconds")
        .order("student_id")
        .order("day")
        .range(from, to),
    ),
  ]);

  const connected = new Set(logins.map((login) => login.student_id));
  return {
    groups,
    students: students.map((student) => ({
      ...student,
      isConnected: connected.has(student.id),
      groupIds: members
        .filter((member) => member.student_id === student.id)
        .map((member) => member.group_id),
      results: results
        .filter((result) => result.student_id === student.id)
        .map(({ id, activity, score, total, completed_at }) => ({
          id,
          activity,
          score,
          total,
          completedAt: completed_at,
        })),
      studySeconds: Object.fromEntries(
        days.filter((day) => day.student_id === student.id).map((day) => [day.day, day.seconds]),
      ),
    })),
  };
}

export type Alert = { student: Student; stuckLessons: string[]; inactiveDays: number | null };

/** Students who may need a call, those who are stuck first. */
export function getAlerts(students: Student[], slugs: readonly string[]): Alert[] {
  return students
    .map((student) => {
      const days = getInactiveDays(student, student.results, Object.keys(student.studySeconds));
      return {
        student,
        stuckLessons: getStuckLessons(student.results, slugs),
        inactiveDays: days >= INACTIVE_DAYS ? days : null,
      };
    })
    .filter((alert) => alert.stuckLessons.length > 0 || alert.inactiveDays !== null)
    .sort((a, b) => b.stuckLessons.length - a.stuckLessons.length);
}

/** Date of the last sign of life, or null when the student has never started. */
export function getLastActivity(student: Student): string | null {
  const dates = [
    ...student.results.map((result) => result.completedAt),
    ...Object.keys(student.studySeconds),
  ];
  return dates.sort().at(-1) ?? null;
}

// Changes. Each one reads everything again, so the page always shows what is really saved.

export async function addStudent(name: string, groupId: string | null): Promise<string> {
  const supabase = await getSupabase();
  const id = (await unwrap(
    supabase.rpc("create_student", { new_name: name, target_group: groupId }),
  )) as string;
  await loadFollowUp();
  return id;
}

export async function renameStudent(id: string, name: string) {
  const supabase = await getSupabase();
  await unwrap(supabase.from("students").update({ display_name: name }).eq("id", id));
  await loadFollowUp();
}

export async function stopFollowing(id: string) {
  const supabase = await getSupabase();
  await unwrap(supabase.rpc("stop_following", { target_student: id }));
  await loadFollowUp();
}

export async function addGroup(name: string) {
  const supabase = await getSupabase();
  await unwrap(supabase.from("groups").insert({ name }));
  await loadFollowUp();
}


/** The students stay: only the group disappears. */
export async function deleteGroup(id: string) {
  const supabase = await getSupabase();
  await unwrap(supabase.from("groups").delete().eq("id", id));
  await loadFollowUp();
}

export async function setGroupMember(groupId: string, studentId: string, isMember: boolean) {
  const supabase = await getSupabase();
  await unwrap(
    isMember
      ? supabase.from("group_members").insert({ group_id: groupId, student_id: studentId })
      : supabase
          .from("group_members")
          .delete()
          .eq("group_id", groupId)
          .eq("student_id", studentId),
  );
  await loadFollowUp();
}
