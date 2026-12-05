"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/routes";

type Props = {
  current: Locale;
  label: string;
  className?: string;
  onNavigate?: () => void;
};

const ONE_YEAR = 60 * 60 * 24 * 365;

/** NL | EN toggle that keeps the visitor on the same page and remembers the choice. */
export function LanguageSwitcher({ current, label, className = "", onNavigate }: Props) {
  const pathname = usePathname() ?? `/${current}`;

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center rounded-full border border-navy/15 bg-white/60 p-0.5 text-sm font-medium">
        {locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <Link
                href={switchLocalePath(pathname, locale)}
                hrefLang={locale}
                lang={locale}
                aria-current={active ? "true" : undefined}
                title={localeNames[locale]}
                onClick={() => {
                  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
                  onNavigate?.();
                }}
                className={`block min-w-11 rounded-full px-3 py-1.5 text-center uppercase transition-colors ${
                  active ? "bg-navy text-sand" : "text-navy hover:bg-navy/10"
                }`}
              >
                <span className="sr-only">{localeNames[locale]}</span>
                <span aria-hidden="true">{locale}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
