import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Connection to the database, from the browser.
 * The key below is public on purpose: the rules in supabase/migrations decide
 * what each signed-in person may read or write.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const SESSION_KEY = "cyber-sage-session";

/** Without these two settings, the site works fully but offers no account. */
export const isAccountEnabled = Boolean(url && publishableKey);

/**
 * True when the page was opened from a "new password" e-mail.
 * Read at once: the library removes this information from the address when it starts.
 */
export const isPasswordRecovery =
  typeof window !== "undefined" && window.location.hash.includes("type=recovery");

/** True when the link of an e-mail is too old, or has already been used. */
export const isExpiredLink =
  typeof window !== "undefined" &&
  `${window.location.hash}${window.location.search}`.includes("error_code=");

let client: Promise<SupabaseClient> | null = null;

/** The library is only downloaded when someone uses an account. */
export function getSupabase(): Promise<SupabaseClient> {
  client ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(url!, publishableKey!, {
      auth: { storageKey: SESSION_KEY, flowType: "implicit" },
    }),
  );
  return client;
}

/** True when a session is saved here, or when the person arrives from a confirmation e-mail. */
export function mayBeSignedIn(): boolean {
  try {
    return localStorage.getItem(SESSION_KEY) !== null || location.hash.includes("access_token");
  } catch {
    return false;
  }
}

/** Throws the error of a database call, so callers can use a simple try / catch. */
export async function unwrap<T>(
  request: PromiseLike<{ data: T; error: { message: string } | null }>,
): Promise<NonNullable<T>> {
  const { data, error } = await request;
  if (error) throw new Error(error.message);
  return data as NonNullable<T>;
}

const PAGE_SIZE = 1000;

/** Reads every line of a table: the database sends 1000 lines at most each time. */
export async function fetchAll<T>(
  getPage: (
    from: number,
    to: number,
  ) => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Promise<T[]> {
  const rows: T[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const page = (await unwrap(getPage(from, from + PAGE_SIZE - 1))) as T[];
    rows.push(...page);
    if (page.length < PAGE_SIZE) return rows;
  }
}
