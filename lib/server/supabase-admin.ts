import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Connection with the secret key: it ignores the reading rules of the database.
 * Only import this file from app/api: "server-only" stops the build if a page tries. Returns null when the site has no database.
 */
export function getAdminSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) return null;
  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
