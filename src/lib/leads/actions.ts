"use server";

import { redirect } from "next/navigation";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { href } from "@/i18n/routes";
import { type FieldErrors, validateLead } from "@/lib/leads/schema";

export type LeadState = { status: "idle" } | { status: "error"; errors: FieldErrors };

/** Humans need a few seconds for three steps; bots post instantly. */
const MIN_FILL_TIME_MS = 3000;

/**
 * Receives the lead form. This demo validates and logs the lead (visible in the server or Vercel
 * logs); a real site would store it or send it to the CRM here.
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

  console.info(
    "[lead] new lead",
    JSON.stringify({
      id: crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
      locale: lang,
      ...data,
    }),
  );

  redirect(thanks);
}
