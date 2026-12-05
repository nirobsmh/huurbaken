// Localized URL slugs. Page folders under app/[lang]/ use the English slug; Dutch slugs are
// mapped onto them by rewrites in next.config.ts. Keep this file free of path aliases:
// next.config.ts imports it.

type Locale = "nl" | "en";

export const pathnames = {
  home: { nl: "/", en: "/" },
  sell: { nl: "/verkopen", en: "/sell" },
  thanks: { nl: "/verkopen/bedankt", en: "/sell/thank-you" },
  howItWorks: { nl: "/zo-werkt-het", en: "/how-it-works" },
  whatWeBuy: { nl: "/wat-wij-kopen", en: "/what-we-buy" },
  about: { nl: "/over-ons", en: "/about" },
  faq: { nl: "/veelgestelde-vragen", en: "/faq" },
  contact: { nl: "/contact", en: "/contact" },
  privacy: { nl: "/privacy", en: "/privacy" },
  imprint: { nl: "/impressum", en: "/imprint" },
} as const satisfies Record<string, Record<Locale, `/${string}`>>;

export type RouteKey = keyof typeof pathnames;

/** Public URL of a page in a given language, e.g. href("nl", "sell") → "/nl/verkopen". */
export function href(locale: Locale, key: RouteKey): string {
  const path = pathnames[key][locale];
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Translate the current URL into another language, keeping the same page. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const match = pathname.match(/^\/(nl|en)(\/.*)?$/);
  if (!match) return `/${to}`;
  const from = match[1] as Locale;
  const rest = (match[2] ?? "/").replace(/\/$/, "") || "/";

  for (const paths of Object.values(pathnames)) {
    if (paths[from] === rest) return paths[to] === "/" ? `/${to}` : `/${to}${paths[to]}`;
  }
  return rest === "/" ? `/${to}` : `/${to}${rest}`;
}

/** Rewrites and redirects so each language only has one URL per page. */
export function localizedRouting() {
  const rewrites: { source: string; destination: string }[] = [];
  const redirects: { source: string; destination: string; permanent: boolean }[] = [];

  for (const { nl, en } of Object.values(pathnames)) {
    if (nl === en) continue;
    // /nl/verkopen serves the page in app/[lang]/sell
    rewrites.push({ source: `/nl${nl}`, destination: `/nl${en}` });
    // Wrong-language slugs go to the right one: /nl/sell → /nl/verkopen, /en/verkopen → /en/sell
    redirects.push({ source: `/nl${en}`, destination: `/nl${nl}`, permanent: true });
    redirects.push({ source: `/en${nl}`, destination: `/en${en}`, permanent: true });
  }
  return { rewrites, redirects };
}
