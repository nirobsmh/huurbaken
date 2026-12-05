import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/legal-page";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { company, fillCompany } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata({
    locale,
    key: "imprint",
    title: dict.pages.imprint,
    description: dict.imprint.lead,
  });
}

export default async function ImprintPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.imprint;
  const [director] = company.managingDirectors;

  const address = (
    <>
      {company.street}
      <br />
      {company.postalCode} {company.city}, {company.country[locale]}
    </>
  );

  // The details German law asks for (§ 5 DDG), in the order readers expect them.
  const details: { label: string; value: ReactNode }[] = [
    {
      label: t.details.provider,
      value: (
        <>
          {company.legalName}
          <br />
          {address}
        </>
      ),
    },
    { label: t.details.represented, value: company.managingDirectors.join(", ") },
    {
      label: t.details.contact,
      value: (
        <>
          <a href={company.phoneHref} className="text-brick hover:underline">
            {company.phone}
          </a>
          <br />
          <a href={`mailto:${company.email}`} className="text-brick hover:underline">
            {company.email}
          </a>
        </>
      ),
    },
    { label: t.details.register, value: company.registry },
    { label: t.details.vat, value: company.vatId },
    {
      label: t.details.responsible,
      value: (
        <>
          {director}
          <br />
          {address}
        </>
      ),
    },
  ];

  return (
    <LegalPage
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      updated={t.updated}
      sections={t.sections}
      fill={(text) => fillCompany(text, locale)}
      intro={
        <dl className="mb-12 divide-y divide-navy/10 rounded-2xl bg-white px-6 ring-1 ring-navy/10 sm:px-8">
          {details.map((row) => (
            <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt className="font-semibold">{row.label}</dt>
              <dd className="text-navy/85">{row.value}</dd>
            </div>
          ))}
        </dl>
      }
    />
  );
}
