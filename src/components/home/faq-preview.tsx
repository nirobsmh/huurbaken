import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

/** The questions marked `featured` on the FAQ page, so both pages share one set of answers. */
export function FaqPreview({ dict, moreHref }: { dict: Dictionary; moreHref: string }) {
  const { faq } = dict.home;
  const featured = dict.faq.categories
    .flatMap((category) => category.items)
    .filter((item) => "featured" in item && item.featured);

  return (
    <section aria-labelledby="faq-title" className="border-t border-navy/10 py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
          <Link
            href={moreHref}
            className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brick hover:underline"
          >
            {faq.more}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <FaqList items={featured} />
      </Container>
    </section>
  );
}
