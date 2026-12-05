import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import type en from "./messages/en.json";
import { hasLocale, type Locale } from "./config";

export type Dictionary = typeof en;

// Typed against the English file, so a key missing from nl.json fails type-checking.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  nl: () => import("./messages/nl.json").then((m) => m.default),
  en: () => import("./messages/en.json").then((m) => m.default),
};

/** The current locale, read from the `[lang]` root segment. 404s on unknown locales. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
}

/** The dictionary for the current request's locale. Server-only. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
