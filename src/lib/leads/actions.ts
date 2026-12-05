"use server";

import { redirect } from "next/navigation";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { href } from "@/i18n/routes";
import { type FieldErrors, validateLead } from "@/lib/leads/schema";
import { createSecretClient } from "@/lib/supabase/server";

export type LeadState = { status: "idle" } | { status: "error"; errors: FieldErrors };

/** Humans need a few seconds for three steps; bots post instantly. */
const MIN_FILL_TIME_MS = 3000;

/**
 * Receives the lead form: validates it and saves it to the `leads` table in Supabase, where the
 * team sees it on /admin. Without Supabase configured (or if saving fails), the lead is written
 * to the server log instead, so it's never lost.
 *
 * `locale` is bound on the client: next/root-params is not available inside server actions.
 */
export async function submitLead(
  locale: string,
  _previous: LeadState,
  formData: FormData,
): Promise<LeadState> {
  const lang = hasLocale(locale) ? locale : defaultLocale;
  const thanks = href(lang, "thanks");

  // Spam checks. Bots get the normal thank-you page, so they learn nothing from the response.
  const startedAt = Number(formData.get("startedAt"));
  const tooFast = startedAt > 0 && Date.now() - startedAt < MIN_FILL_TIME_MS;
  if (formData.get("website") || tooFast) {
    console.warn(`[lead] dropped as spam (${tooFast ? "too fast" : "honeypot filled"})`);
    redirect(thanks);
  }

  const { data, errors } = validateLead(Object.fromEntries(formData));
  if (!data) return { status: "error", errors };

  // `consent` is always true at this point; the database records when it was given (consent_at).
  const row = {
    locale: lang,
    type: data.type,
    units: data.units ?? null,
    location: data.location,
    occupancy: data.occupancy,
    timeline: data.timeline,
    rent: data.rent ?? null,
    message: data.message || null,
    name: data.name,
    email: data.email,
    phone: data.phone,
  };

  const supabase = createSecretClient();
  if (!supabase) {
    console.info("[lead] new lead (Supabase not configured)", JSON.stringify(row));
  } else {
    const { error } = await supabase.from("leads").insert(row);
    if (error) {
      // The owner still sees the thank-you page; the lead is kept in the log for follow-up.
      console.error("[lead] could not save to Supabase:", error.message, JSON.stringify(row));
    } else {
      console.info("[lead] saved to Supabase");
    }
  }

  redirect(thanks);
}
