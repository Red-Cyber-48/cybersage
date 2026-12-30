import type { User } from "@supabase/supabase-js";
import { clearFollowUp } from "./follow-up.ts";
import type { Lang } from "./i18n.ts";
import { createLocalStore } from "./local-store.ts";
import { disableNotifications } from "./notifications.ts";
import { clearPersonalStores } from "./personal-stores.ts";
import { clearProgress, setSyncedStudent, syncProgress } from "./progress-store.ts";
import { getSupabase, isAccountEnabled, mayBeSignedIn, unwrap } from "./supabase.ts";

export type Role = "organisation" | "family" | "learner";

export type Profile = { id: string; role: Role; display_name: string; phone: string | null; verified_at: string | null };

/** Relatives can start at once. An organisation waits until it has been checked by hand. */
export const isWaitingForCheck = (profile: Profile) =>
  profile.role === "organisation" && !profile.verified_at;

/** Someone who follows a student. "Required": only the organisation can end this follow-up. */
export type Follower = Pick<Profile, "id" | "display_name" | "phone" | "role" | "verified_at"> & {
  isRequired: boolean;
};

export type Account =
  /** "loading" is only used before the first check. */
  | { status: "loading" | "disabled" | "signed-out" }
  | { status: "supervisor"; profile: Profile }
  | {
      status: "student";
      studentId: string;
      name: string;
      followers: Follower[];
    };

/** The last known account is kept, so the site still knows the person when offline. */
export const accountStore = createLocalStore<Account>("account", { status: "loading" });

async function readAccount(user: User): Promise<Account> {
  const supabase = await getSupabase();
  const findProfile = () =>
    unwrap(supabase.from("profiles").select("id, role, display_name, phone, verified_at").eq("id", user.id));

  let [profile] = (await findProfile()) as Profile[];
  // First visit after the confirmation e-mail: the choices made at sign-up are applied now.
  if (!profile && !user.is_anonymous && user.user_metadata.role) {
    await unwrap(
      supabase.rpc("set_up_account", {
        new_role: user.user_metadata.role,
        new_name: user.user_metadata.name,
      }),
    );
    [profile] = (await findProfile()) as Profile[];
  }
  if (profile && profile.role !== "learner") return { status: "supervisor", profile };

  const [login] = await unwrap(
    supabase.from("student_logins").select("student_id").eq("user_id", user.id),
  );
  if (!login) return { status: "signed-out" };

  const [students, supervisions] = await Promise.all([
    unwrap(supabase.from("students").select("display_name, created_by").eq("id", login.student_id)),
    unwrap(
      supabase
        .from("supervisions")
        .select("profiles(id, display_name, phone, role, verified_at)")
        .eq("student_id", login.student_id)
        .order("created_at"),
    ),
  ]);
  const student = students[0];
  const followers = supervisions
    .flatMap((row) => row.profiles as unknown as Omit<Follower, "isRequired">)
    .map((follower) => ({
      ...follower,
      // The same rule as private.is_required_follow_up() in the database.
      isRequired:
        follower.role === "organisation" &&
        Boolean(follower.verified_at) &&
        follower.id === student.created_by,
    }));

  return {
    status: "student",
    studentId: login.student_id,
    name: student.display_name,
    followers,
  };
}

/** Finds out who is signed in. Called once per visit, and after each change. */
export async function refreshAccount(): Promise<void> {
  if (!isAccountEnabled) {
    accountStore.set({ status: "disabled" });
    return;
  }
  if (!mayBeSignedIn()) {
    accountStore.set({ status: "signed-out" });
    return;
  }
  try {
    const supabase = await getSupabase();
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    const user = data.session?.user;
    accountStore.set(user ? await readAccount(user) : { status: "signed-out" });
    // An account nobody opens for two years is erased. Nothing waits for this answer.
    if (user) void supabase.rpc("record_visit").then(() => undefined);
  } catch {
    // Offline: keep the last known account.
    if (accountStore.get().status === "loading") accountStore.set({ status: "signed-out" });
  }
  const account = accountStore.get();
  setSyncedStudent(account.status === "student" ? account.studentId : null);
  await syncProgress();
}

export async function signIn(email: string, password: string) {
  const supabase = await getSupabase();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await refreshAccount();
}

/** Returns true when the person must first open a confirmation e-mail. */
export async function signUp(
  values: { role: Role; name: string; email: string; password: string },
  lang: Lang,
): Promise<boolean> {
  const supabase = await getSupabase();
  const { data, error } = await supabase.auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      data: { role: values.role, name: values.name, lang },
      emailRedirectTo: `${location.origin}/${lang}/connexion`,
    },
  });
  if (error) throw error;
  if (!data.session) return true;
  await refreshAccount();
  return false;
}

export async function askNewPassword(email: string, lang: Lang) {
  const supabase = await getSupabase();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${location.origin}/${lang}/mot-de-passe`,
  });
  if (error) throw error;
}

export async function changePassword(password: string) {
  const supabase = await getSupabase();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
  await refreshAccount();
}

/** The student decides: a relative can be removed at any time, except a required follow-up. */
export async function removeFollower(studentId: string, followerId: string) {
  const supabase = await getSupabase();
  await unwrap(
    supabase
      .from("supervisions")
      .delete()
      .eq("student_id", studentId)
      .eq("supervisor_id", followerId),
  );
  await refreshAccount();
}

/** Ten digits. "login" is for the student card, "supervision" invites someone to follow. */
export async function createAccessCode(studentId: string, kind: "login" | "supervision") {
  const supabase = await getSupabase();
  return (await unwrap(
    supabase.rpc("create_access_code", { target_student: studentId, code_kind: kind }),
  )) as string;
}

/** "0123456789" becomes "01 23 45 67 89", easier to read aloud and to copy. */
export function formatCode(code: string): string {
  return code.replace(/(\d{2})(?=\d)/g, "$1 ");
}

export type CodePreview =
  | { status: "unknown-code" | "too-many-attempts" | "wrong-account" }
  | {
      status: "ok";
      kind: "login" | "supervision";
      isRequired: boolean;
      studentName: string;
      supervisors: string[];
    };

/** Looks up a student number. A device without account gets an anonymous session first. */
export async function previewStudentNumber(code: string): Promise<CodePreview> {
  const supabase = await getSupabase();
  const { data } = await supabase.auth.getSession();
  if (!data.session) {
    const { error } = await supabase.auth.signInAnonymously();
    if (error) throw error;
  }
  return previewCode(code);
}

export async function previewCode(code: string): Promise<CodePreview> {
  const supabase = await getSupabase();
  return (await unwrap(supabase.rpc("preview_code", { code }))) as CodePreview;
}

export async function redeemCode(code: string): Promise<{ status: string; studentId?: string }> {
  const supabase = await getSupabase();
  const result = await unwrap(supabase.rpc("redeem_code", { code }));
  await refreshAccount();
  return result;
}

/** Leaves this device only. What the database already received is kept there. */
export async function signOut() {
  await syncProgress();
  await leaveDevice();
}

export async function deleteAccount() {
  const supabase = await getSupabase();
  await unwrap(supabase.rpc("delete_my_account"));
  await leaveDevice();
}

/** The next person who uses this device must find nothing of the previous one. */
async function leaveDevice() {
  // Without network the notifications stay registered, but signing out must still work.
  await disableNotifications().catch(() => {});
  const supabase = await getSupabase();
  await supabase.auth.signOut({ scope: "local" });
  setSyncedStudent(null);
  clearProgress();
  clearFollowUp();
  clearPersonalStores();
  accountStore.set({ status: "signed-out" });
}

/** Name and phone number shown to the students this person follows. */
export async function updateProfile(id: string, name: string, phone: string | null) {
  const supabase = await getSupabase();
  await unwrap(supabase.from("profiles").update({ display_name: name, phone }).eq("id", id));
  await refreshAccount();
}
