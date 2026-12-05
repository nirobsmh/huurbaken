import { Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { company } from "@/lib/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata({
    locale,
    key: "faq",
    title: dict.pages.faq,
    description: dict.faq.lead,
  });
}

export default async function FaqPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.faq;

  return (
    <>
      <JsonLd
        data={faqJsonLd(
          locale,
          t.categories.flatMap((category) => category.items),
        )}
      />
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead}>
        <nav aria-label={t.topics}>
          <ul className="flex flex-wrap gap-2.5">
            {t.categories.map((category) => (
              <li key={category.id}>
                <a
                  href={`#${category.id}`}
                  className="inline-flex rounded-full bg-white px-4 py-2 font-medium ring-1 ring-navy/10 transition-colors hover:bg-navy hover:text-sand"
                >
                  {category.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="space-y-14">
          {t.categories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              className="scroll-mt-28"
            >
              <h2
                id={`${category.id}-title`}
                className="mb-4 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {category.title}
              </h2>
              <FaqList items={category.items} />
            </section>
          ))}
        </div>

        <aside className="lg:pt-14">
          <div className="rounded-2xl bg-navy p-6 text-sand lg:sticky lg:top-28">
            <h2 className="font-sans text-lg font-semibold text-white">{t.moreTitle}</h2>
            <p className="mt-2 text-sm text-sand/75">{t.moreText}</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-white hover:underline"
                >
                  <Phone aria-hidden="true" className="size-5 text-ember" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex items-center gap-2 font-semibold break-all text-white hover:underline"
                >
                  <Mail aria-hidden="true" className="size-5 shrink-0 text-ember" />
                  {company.email}
                </a>
              </li>
            </ul>
            <ButtonLink href={href(locale, "contact")} variant="light" size="sm" className="mt-6">
              {t.contactCta}
            </ButtonLink>
          </div>
        </aside>
      </Container>

      <FinalCta dict={dict} sellHref={href(locale, "sell")} />
    </>
  );
}
