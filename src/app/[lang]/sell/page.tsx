import { Check, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { LeadForm } from "@/components/lead-form/lead-form";
import { LeadFormFromUrl } from "@/components/lead-form/lead-form-from-url";
import { Container } from "@/components/ui/container";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo";
import { company } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  // ?type=… links share this canonical URL, so search engines see one form page per language.
  return pageMetadata({ locale, key: "sell", title: dict.form.label, description: dict.sell.lead });
}

export default async function SellPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const { sell } = dict;

  const formProps = {
    locale,
    t: dict.form,
    typeLabels: dict.home.propertyTypes,
    privacyHref: href(locale, "privacy"),
  };

  return (
    <Container className="grid gap-10 pt-8 pb-16 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12 lg:pt-14 lg:pb-24 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div>
        <p className="text-sm font-semibold tracking-wide text-brick-dark uppercase">
          {sell.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
          {sell.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-pretty text-slate">{sell.lead}</p>

        <div className="relative mt-8 rounded-3xl bg-white p-5 shadow-[0_18px_40px_-24px_rgb(19_41_61/0.45)] ring-1 ring-navy/10 sm:p-8">
          {/* The fallback is the same form without a preselected type, so the static HTML is usable. */}
          <Suspense fallback={<LeadForm {...formProps} />}>
            <LeadFormFromUrl {...formProps} />
          </Suspense>
        </div>
      </div>

      <aside className="space-y-6 lg:pt-36">
        <div className="rounded-2xl bg-stone/60 p-6">
          <h2 className="font-sans text-lg font-semibold">{sell.asideTitle}</h2>
          <ol className="mt-4 space-y-4">
            {sell.asideSteps.map((text, i) => (
              <li key={text} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-brick text-sm font-semibold text-white"
                >
                  {i + 1}
                </span>
                <span className="text-navy/85">{text}</span>
              </li>
            ))}
          </ol>
          <ul className="mt-6 space-y-2 border-t border-navy/10 pt-5 text-sm font-medium">
            {sell.trust.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-sage" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-navy p-6 text-sand">
          <h2 className="font-sans text-lg font-semibold text-white">{sell.callTitle}</h2>
          <p className="mt-1 text-sm text-sand/75">{sell.callText}</p>
          <a
            href={company.phoneHref}
            className="mt-4 inline-flex items-center gap-2 text-lg font-semibold text-white hover:underline"
          >
            <Phone aria-hidden="true" className="size-5 text-ember" />
            {company.phone}
          </a>
        </div>
      </aside>
    </Container>
  );
}
