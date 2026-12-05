// Shared locale config. Safe to import from the proxy, server and client code.

export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "nl";

/** Cookie that remembers the visitor's explicit language choice. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeNames: Record<Locale, string> = {
  nl: "Nederlands",
  en: "English",
};

export function hasLocale(value: string | undefined | null): value is Locale {
  return locales.includes(value as Locale);
}

/** Swap (or add) the locale prefix of a pathname, keeping the rest of the path. */
export function localizePath(pathname: string, locale: Locale): string {
  const segments = pathname.split("/");
  if (hasLocale(segments[1])) {
    segments[1] = locale;
    return segments.join("/") || `/${locale}`;
  }
  return `/${locale}${pathname === "/" ? "" : pathname}`;
}
