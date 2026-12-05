import {
  ArrowRight,
  KeyRound,
  Languages,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/logo";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { company } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata({
    locale,
    key: "contact",
    title: dict.pages.contact,
    description: dict.contact.lead,
  });
}

function ContactCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy/10 sm:p-7">
      <span className="grid size-12 place-items-center rounded-xl bg-brick/10">
        <Icon aria-hidden="true" className="size-6 text-brick" strokeWidth={1.75} />
      </span>
      <h2 className="mt-5 font-sans text-lg font-semibold">{title}</h2>
      <div className="mt-2 space-y-1">{children}</div>
    </li>
  );
}

export default async function ContactPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.contact;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead}>
        <p className="inline-flex items-center gap-2 font-medium">
          <Languages aria-hidden="true" className="size-5 text-brick" />
          {t.languages}
        </p>
      </PageHeader>

      <Container className="py-16 sm:py-24">
        <ul className="grid gap-5 md:grid-cols-3">
          <ContactCard icon={Phone} title={t.phoneTitle}>
            <a
              href={company.phoneHref}
              className="text-lg font-semibold text-brick hover:underline"
            >
              {company.phone}
            </a>
            <p className="text-slate">{dict.footer.hours}</p>
          </ContactCard>
          <ContactCard icon={Mail} title={t.emailTitle}>
            <a
              href={`mailto:${company.email}`}
              className="text-lg font-semibold break-all text-brick hover:underline"
            >
              {company.email}
            </a>
            <p className="text-slate">{t.emailText}</p>
          </ContactCard>
          <ContactCard icon={MapPin} title={t.visitTitle}>
            <address className="not-italic">
              {company.legalName}
              <br />
              {company.street}
              <br />
              {company.postalCode} {company.city}, {company.country[locale]}
            </address>
            <p className="text-slate">{t.visitText}</p>
          </ContactCard>
        </ul>

        <section
          aria-labelledby="offer-title"
          className="relative mt-12 overflow-hidden rounded-3xl bg-brick px-6 py-10 text-white sm:px-12 sm:py-14"
        >
          <LogoMark
            variant="reversed"
            title=""
            className="pointer-events-none absolute -right-10 -bottom-12 size-56 opacity-15 sm:size-72"
          />
          <div className="relative max-w-2xl">
            <h2
              id="offer-title"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {t.offerTitle}
            </h2>
            <p className="mt-4 text-lg text-white/90">{t.offerText}</p>
            <ButtonLink href={href(locale, "sell")} variant="light" size="lg" className="mt-8">
              {t.offerCta}
              <ArrowRight aria-hidden="true" className="size-5" />
            </ButtonLink>
          </div>
        </section>

        <section
          aria-labelledby="tenants-title"
          className="mt-12 flex max-w-3xl gap-4 rounded-2xl bg-stone/60 p-6 sm:gap-5 sm:p-8"
        >
          <KeyRound aria-hidden="true" className="mt-1 size-6 shrink-0 text-navy" />
          <div>
            <h2 id="tenants-title" className="font-sans text-lg font-semibold">
              {t.tenantsTitle}
            </h2>
            <p className="mt-2 text-navy/85">{t.tenantsText}</p>
          </div>
        </section>
      </Container>
    </>
  );
}
