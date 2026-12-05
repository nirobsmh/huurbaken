import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import { Logo, LogoMark } from "@/components/logo";
import { locales, type Locale } from "@/i18n/config";
import en from "@/i18n/messages/en.json";
import nl from "@/i18n/messages/nl.json";
import { href, type RouteKey } from "@/i18n/routes";
import "./globals.css";

/*
 * The 404 page for every unknown URL (/nl/bestaat-niet, /en/no-such-page, …).
 *
 * The [lang] root layout can't render it: the URL matches no route, so Next.js serves this file
 * directly, with a real 404 status. It's prerendered once, so it doesn't know the URL's language.
 * It contains both languages; a tiny inline script shows the one from the URL before the first
 * paint. Without JavaScript, both are shown, Dutch first.
 */

const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const dictionaries = { nl, en };
const SUGGESTIONS: RouteKey[] = ["sell", "howItWorks", "whatWeBuy", "faq", "contact"];
// Next.js re-applies this title after hydration, so it has to work in both languages.
export const metadata: Metadata = { title: "404 | Huurbaken" };

const pickLanguage = `(function(){var l=/^\\/en(\\/|$)/.test(location.pathname)?"en":"nl";var d=document.documentElement;d.lang=l;d.dataset.locale=l;})();`;

function Message({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const t = dict.notFound;
  return (
    // Hidden when the script picked the other language.
    <section
      lang={locale}
      aria-labelledby={`title-${locale}`}
      className={`py-12 sm:py-16 ${locale === "nl" ? "in-data-[locale=en]:hidden" : "border-t border-navy/10 in-data-[locale]:border-t-0 in-data-[locale=nl]:hidden"}`}
    >
      <p className="text-sm font-semibold tracking-wide text-brick-dark uppercase">{t.eyebrow}</p>
      <h1
        id={`title-${locale}`}
        className="mt-3 text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl"
      >
        {t.title}
      </h1>
      <p className="mt-5 text-lg text-pretty text-slate">{t.lead}</p>

      <ul className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
        {SUGGESTIONS.map((key) => (
          <li key={key}>
            <Link
              href={href(locale, key)}
              className="group flex items-center justify-between gap-4 py-3.5 font-semibold hover:text-brick"
            >
              {dict.pages[key]}
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-brick transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href={href(locale, "home")}
        className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-brick px-6 font-semibold text-white shadow-sm hover:bg-brick-dark"
      >
        {t.home}
      </Link>
    </section>
  );
}

export default function GlobalNotFound() {
  return (
    // The script changes lang and data-locale before React hydrates.
    <html
      lang="nl"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
        <header className="border-b border-navy/10">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center px-4 sm:px-6 lg:h-20 lg:px-8">
            <Link href="/" aria-label="Huurbaken" className="rounded-sm">
              <Logo title="" className="h-7 w-auto sm:h-8" />
            </Link>
          </div>
        </header>

        <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <div className="max-w-2xl">
            {locales.map((locale) => (
              <Message key={locale} locale={locale} />
            ))}
          </div>
          {/* The beacon with its door lit: the way back. */}
          <LogoMark title="" className="hidden size-64 lg:block" />
        </main>
      </body>
    </html>
  );
}
