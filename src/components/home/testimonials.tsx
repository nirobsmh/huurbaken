import { Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { initials } from "@/lib/initials";
import { stagger } from "@/lib/motion";

export function Testimonials({ dict }: { dict: Dictionary }) {
  const { testimonials } = dict.home;
  return (
    <section aria-labelledby="testimonials-title" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="testimonials-title"
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
        />
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <li key={item.name} style={stagger(i)} className="reveal">
              <figure className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">
                {/* A big quotation mark in the corner. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 right-5 font-display text-[7rem] leading-[0.9] text-stone"
                >
                  &ldquo;
                </span>
                <div role="img" aria-label={testimonials.rating} className="relative flex gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} aria-hidden="true" className="size-5 fill-brick text-brick" />
                  ))}
                </div>
                <blockquote className="relative mt-4 flex-1 text-lg text-pretty">
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-5">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-brick font-semibold text-white"
                  >
                    {initials(item.name)}
                  </span>
                  <span>
                    <span className="block font-semibold">{item.name}</span>
                    <span className="block text-sm text-slate">{item.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate">{testimonials.note}</p>
      </Container>
    </section>
  );
}
