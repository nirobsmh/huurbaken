import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { supabaseEnv } from "./config";
import type { Database } from "./types";

/**
 * Supabase as the signed-in admin, using the session cookies. Row level security applies, so it
 * can only read leads and change their status. For Server Components and Server Actions.
 * Returns null when Supabase isn't configured.
 */
export async function createSessionClient() {
  const env = supabaseEnv();
  if (!env) return null;
  const cookieStore = await cookies();

  return createServerClient<Database>(env.url, env.publishableKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet)
            cookieStore.set(name, value, options);
        } catch {
          // Server Components can't set cookies. The proxy refreshes the session instead.
        }
      },
    },
  });
}

/**
 * Supabase with the secret key, which bypasses row level security. Only used on the server to
 * save leads from the form. Returns null when Supabase isn't configured.
 */
export function createSecretClient() {
  const env = supabaseEnv();
  if (!env) return null;
  return createClient<Database>(env.url, env.secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
