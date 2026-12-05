import { Check, Clock } from "lucide-react";
import type { Metadata } from "next";
import { FinalCta } from "@/components/final-cta";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata({
    locale,
    key: "howItWorks",
    title: dict.pages.howItWorks,
    description: dict.howItWorks.lead,
  });
}

export default async function HowItWorksPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.howItWorks;
  const sellHref = href(locale, "sell");

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead}>
        <ButtonLink href={sellHref} size="lg">
          {t.cta}
        </ButtonLink>
      </PageHeader>

      <section aria-labelledby="steps-title" className="py-16 sm:py-24">
        <Container>
          <h2 id="steps-title" className="sr-only">
            {t.stepsTitle}
          </h2>
          {/* A vertical timeline: the line runs behind the numbers, from the first to the last. */}
          <ol className="relative max-w-3xl space-y-10 before:absolute before:top-6 before:bottom-6 before:left-[23px] before:w-0.5 before:bg-navy/15">
            {t.steps.map((step, i) => (
              <li key={step.title} className="relative flex gap-5 sm:gap-7">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-brick font-display text-xl font-semibold text-white ring-8 ring-sand"
                >
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="text-xl font-semibold sm:text-2xl">{step.title}</h3>
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-medium ring-1 ring-navy/10">
                    <Clock aria-hidden="true" className="size-4 text-brick" />
                    {step.time}
                  </p>
                  <p className="mt-3 text-pretty text-slate">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="documents-title" className="bg-stone/45 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading id="documents-title" title={t.documentsTitle} lead={t.documentsLead} />
          <ul className="space-y-3 self-center">
            {t.documents.map((doc) => (
              <li
                key={doc}
                className="flex gap-3 rounded-xl bg-white px-4 py-3.5 shadow-sm ring-1 ring-navy/10"
              >
                <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
                {doc}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="price-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="price-title" title={t.priceTitle} lead={t.priceLead} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.priceFactors.map((factor) => (
              <li key={factor.title} className="border-t-2 border-brick pt-5">
                <h3 className="text-xl font-semibold">{factor.title}</h3>
                <p className="mt-2 text-slate">{factor.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="costs-title" className="pb-16 sm:pb-24">
        <Container>
          <SectionHeading id="costs-title" title={t.costsTitle} lead={t.costsLead} />
          <div className="mt-10 max-w-3xl overflow-hidden rounded-2xl bg-white ring-1 ring-navy/10">
            <table className="w-full text-left">
              <thead className="bg-navy text-sm text-sand">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    {t.costsHead[0]}
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    {t.costsHead[1]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {t.costs.map((row) => (
                  <tr key={row.item}>
                    <th scope="row" className="px-5 py-4 align-top font-medium">
                      {row.item}
                    </th>
                    <td className="px-5 py-4 align-top text-slate">{row.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <FinalCta dict={dict} sellHref={sellHref} />
    </>
  );
}
