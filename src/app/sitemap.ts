import type { MetadataRoute } from "next";
import { defaultLocale, locales } from "@/i18n/config";
import { pathnames, type RouteKey } from "@/i18n/routes";
import { absoluteUrl } from "@/lib/seo";

// The thank-you page is only reached after sending the form, and is marked noindex.
const HIDDEN: RouteKey[] = ["thanks"];

const priority: Partial<Record<RouteKey, number>> = { home: 1, sell: 0.9 };

/** /sitemap.xml: every page in both languages, each linked to its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  const keys = (Object.keys(pathnames) as RouteKey[]).filter((key) => !HIDDEN.includes(key));

  return keys.flatMap((key) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, key),
      changeFrequency: "monthly" as const,
      priority: priority[key] ?? 0.6,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((other) => [other, absoluteUrl(other, key)])),
          "x-default": absoluteUrl(defaultLocale, key),
        },
      },
    })),
  );
}
