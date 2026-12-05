import { Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

function initials(name: string) {
  return name
    .split(" ")
    .filter((part) => part[0] === part[0]?.toUpperCase())
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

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
          {testimonials.items.map((item) => (
            <li key={item.name}>
              <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy/10 sm:p-7">
                <div role="img" aria-label={testimonials.rating} className="flex gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} aria-hidden="true" className="size-5 fill-brick text-brick" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-lg text-pretty">
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-5">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-stone font-semibold"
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
