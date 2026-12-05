import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

/** A few top questions as native <details>: keyboard and screen-reader friendly, no JS. */
export function FaqPreview({ dict, moreHref }: { dict: Dictionary; moreHref: string }) {
  const { faq } = dict.home;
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
        <div className="divide-y divide-navy/10 border-y border-navy/10">
          {faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white ring-1 ring-navy/10 transition-transform group-open:rotate-45">
                  <Plus aria-hidden="true" className="size-4" />
                </span>
              </summary>
              <p className="-mt-1 max-w-2xl pr-14 pb-6 text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
