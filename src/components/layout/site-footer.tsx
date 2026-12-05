import Link from "next/link";
import { Logo, LogoMark } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href, type RouteKey } from "@/i18n/routes";
import { company } from "@/lib/site";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer } = dict;
  const columns: { title: string; links: RouteKey[] }[] = [
    { title: footer.company, links: ["howItWorks", "whatWeBuy", "about"] },
    { title: footer.help, links: ["sell", "faq", "contact"] },
    { title: footer.legal, links: ["privacy", "imprint"] },
  ];

  return (
    <footer className="bg-navy text-sand">
      <div aria-hidden="true" className="relative bg-sand">
        <div className="rooftops h-16" />
        <LogoMark
          title=""
          animate="always"
          className="absolute bottom-0 left-[58%] size-24 translate-y-3 sm:left-[64%] sm:size-28 sm:translate-y-3.5"
        />
      </div>
      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Link
              href={href(locale, "home")}
              aria-label={dict.common.homeLink}
              className="inline-block rounded-sm"
            >
              <Logo variant="reversed" title="" className="h-9 w-auto" />
            </Link>
            <p className="mt-5 text-sand/75">{footer.tagline}</p>
            <ButtonLink href={href(locale, "sell")} variant="light" className="mt-7">
              {dict.nav.cta}
            </ButtonLink>
          </div>

          {/* Contact column sizes to its content so the email address never breaks mid-word. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1fr_1fr_1fr_auto]">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="font-sans text-sm font-semibold tracking-wide text-ember uppercase">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((key) => (
                    <li key={key}>
                      <Link
                        href={href(locale, key)}
                        className="text-sand/85 hover:text-white hover:underline"
                      >
                        {dict.pages[key]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-sans text-sm font-semibold tracking-wide text-ember uppercase">
                {footer.contact}
              </h2>
              <address className="mt-4 space-y-3 text-sand/85 not-italic">
                <p>
                  <a href={company.phoneHref} className="hover:text-white hover:underline">
                    {company.phone}
                  </a>
                  <br />
                  <span className="text-sm text-sand/60">{footer.hours}</span>
                </p>
                <p>
                  <a
                    href={`mailto:${company.email}`}
                    className="whitespace-nowrap hover:text-white hover:underline"
                  >
                    {company.email}
                  </a>
                </p>
                <p className="text-sm">
                  {company.street}
                  <br />
                  {company.postalCode} {company.city}, {company.country[locale]}
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-sand/15 pt-6 text-sm text-sand/60 sm:flex-row sm:justify-between">
          <p>
            © {company.copyrightYear} {company.legalName}. {footer.rights}
          </p>
          <p>{footer.demo}</p>
        </div>
      </Container>
    </footer>
  );
}
