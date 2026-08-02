/**
 * Loaded on demand, inside the form's submit handler, so supabase-js never
 * lands in the first-load bundle. The anon key is insert-only by RLS policy.
 */
export async function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase env vars are missing");

  const { createClient } = await import("@supabase/supabase-js");
  return createClient(url, key);
}
