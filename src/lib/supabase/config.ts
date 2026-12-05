// Supabase settings from the environment. All three are server-only: the browser never talks to
// Supabase directly, so no key needs the NEXT_PUBLIC_ prefix.
//
// SUPABASE_URL              Project URL, e.g. https://abcd1234.supabase.co
// SUPABASE_PUBLISHABLE_KEY  Publishable (or legacy "anon") key: used for admin sign-in
// SUPABASE_SECRET_KEY       Secret (or legacy "service_role") key: used to save leads

export function supabaseEnv() {
  const url = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  return url && publishableKey && secretKey ? { url, publishableKey, secretKey } : null;
}
