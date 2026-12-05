import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLink } from "@/components/layout/nav-link";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href, type RouteKey } from "@/i18n/routes";
import { company } from "@/lib/site";

const NAV: RouteKey[] = ["howItWorks", "whatWeBuy", "about", "faq", "contact"];

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = NAV.map((key) => ({ href: href(locale, key), label: dict.pages[key] }));
  // The desktop bar uses short labels where the page name is long ("Veelgestelde vragen"),
  // so the Dutch header fits on one line from 1024px up.
  const short: Partial<Record<RouteKey, string>> = dict.nav.short;
  const cta = { href: href(locale, "sell"), label: dict.nav.cta };

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10">
      {/*
        The blur lives on its own layer: backdrop-filter on <header> itself would become the
        containing block for the mobile menu's `position: fixed` panel and collapse it.
      */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-sand/90 backdrop-blur-md supports-[backdrop-filter]:bg-sand/75"
      />
      <Container className="flex h-16 items-center gap-2 sm:gap-4 lg:h-20 lg:gap-3 xl:gap-4">
        <Link
          href={href(locale, "home")}
          aria-label={dict.common.homeLink}
          className="group mr-auto shrink-0 rounded-sm"
        >
          <Logo title="" animate="hover" className="h-6 w-auto min-[400px]:h-7 sm:h-8 xl:h-9" />
        </Link>

        <nav aria-label={dict.nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((key, i) => (
              <li key={key}>
                <NavLink
                  href={items[i].href}
                  className="rounded-full px-2 py-2 text-[0.95rem] font-medium whitespace-nowrap text-navy/80 transition-colors hover:bg-navy/5 hover:text-navy data-active:text-brick xl:px-3"
                >
                  {short[key] ?? items[i].label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitcher current={locale} label={dict.common.languageSwitch} />

        {/* Wrapper carries the breakpoint: ButtonLink's own inline-flex would override `hidden`. */}
        <div className="hidden sm:block">
          <ButtonLink href={cta.href} size="sm" className="whitespace-nowrap">
            {cta.label}
          </ButtonLink>
        </div>

        <MobileMenu
          locale={locale}
          items={items}
          cta={cta}
          labels={{
            open: dict.nav.menuOpen,
            close: dict.nav.menuClose,
            nav: dict.nav.label,
            language: dict.common.languageSwitch,
          }}
          phone={{ display: company.phone, href: company.phoneHref, label: dict.nav.callUs }}
        />
      </Container>
    </header>
  );
}
