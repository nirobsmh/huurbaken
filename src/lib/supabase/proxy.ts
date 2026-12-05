import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseEnv } from "./config";
import type { Database } from "./types";

export const ADMIN_PATH = "/admin";
export const ADMIN_LOGIN_PATH = "/admin/login";

/**
 * Runs in the proxy for /admin URLs: refreshes the Supabase session cookie and sends visitors
 * who aren't signed in to the sign-in page. The admin page checks again before showing any
 * data, so this is a convenience, not the only lock.
 */
export async function adminProxy(request: NextRequest) {
  const env = supabaseEnv();
  // Not configured yet: let the pages explain what to set up.
  if (!env) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient<Database>(env.url, env.publishableKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
        for (const [key, value] of Object.entries(headers ?? {})) response.headers.set(key, value);
      },
    },
  });

  // Verifies the session token (and refreshes it when it's about to expire).
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims);
  const onLogin = request.nextUrl.pathname === ADMIN_LOGIN_PATH;

  if (signedIn === onLogin) {
    const url = request.nextUrl.clone();
    url.pathname = signedIn ? ADMIN_PATH : ADMIN_LOGIN_PATH;
    url.search = "";
    const redirect = NextResponse.redirect(url);
    // Keep any refreshed session cookies.
    for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
    return redirect;
  }
  return response;
}
