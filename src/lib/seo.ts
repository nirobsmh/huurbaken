import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { href, type RouteKey } from "@/i18n/routes";
import { company } from "@/lib/site";

/**
 * The site's public origin, used for canonical URLs, hreflang links, the sitemap and social
 * previews. Set NEXT_PUBLIC_SITE_URL for a custom domain; on Vercel the production domain is
 * picked up automatically.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);

export const SITE_NAME = "Huurbaken";

/** Absolute URL of a page, e.g. absoluteUrl("nl", "faq") → "https://…/nl/veelgestelde-vragen". */
export function absoluteUrl(locale: Locale, key: RouteKey): string {
  return new URL(href(locale, key), siteUrl).href;
}

/** The same page in every language, plus x-default (Dutch) for visitors who match neither. */
export function languageAlternates(key: RouteKey): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, href(locale, key)])),
    "x-default": href(defaultLocale, key),
  };
}

const ogLocale: Record<Locale, string> = { nl: "nl_NL", en: "en_GB" };

type PageMetadataInput = {
  locale: Locale;
  key: RouteKey;
  /** Page name; " | Huurbaken" is added. Leave out on the home page to use `fullTitle`. */
  title?: string;
  /** A complete title, used as is (the home page). */
  fullTitle?: string;
  description: string;
};

/**
 * Metadata for one page: title, description, canonical URL, hreflang links and the Open Graph
 * and X (Twitter) preview. The preview image comes from app/[lang]/opengraph-image.tsx.
 */
export function pageMetadata({
  locale,
  key,
  title,
  fullTitle,
  description,
}: PageMetadataInput): Metadata {
  const resolvedTitle = fullTitle ?? `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: resolvedTitle },
    description,
    alternates: { canonical: href(locale, key), languages: languageAlternates(key) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((other) => other !== locale).map((other) => ogLocale[other]),
      url: href(locale, key),
      title: resolvedTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: resolvedTitle, description },
  };
}

// ---------------------------------------------------------------------------------------------
// Structured data (schema.org), rendered with <JsonLd> from components/json-ld.tsx.

/** The company and the website, for the home page. */
export function organizationJsonLd(locale: Locale, description: string) {
  const home = absoluteUrl(locale, "home");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl.origin}/#organization`,
        name: SITE_NAME,
        legalName: company.legalName,
        url: home,
        logo: new URL("/icon-512.png", siteUrl).href,
        description,
        email: company.email,
        telephone: company.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: company.street,
          postalCode: company.postalCode,
          addressLocality: company.city,
          addressCountry: "DE",
        },
        areaServed: { "@type": "Country", name: "Germany" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: company.phone,
          email: company.email,
          availableLanguage: ["nl", "de", "en"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        name: SITE_NAME,
        url: home,
        inLanguage: locale,
        publisher: { "@id": `${siteUrl.origin}/#organization` },
      },
    ],
  };
}

/** Every question and answer on the FAQ page. */
export function faqJsonLd(locale: Locale, items: { q: string; a: string }[]) {
  // Soft hyphens only help line breaking on screen.
  const clean = (text: string) => text.replaceAll("\u00ad", "");
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: absoluteUrl(locale, "faq"),
    inLanguage: locale,
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: clean(q),
      acceptedAnswer: { "@type": "Answer", text: clean(a) },
    })),
  };
}
