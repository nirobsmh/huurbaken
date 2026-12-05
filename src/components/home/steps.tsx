import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

export function Steps({ dict, moreHref }: { dict: Dictionary; moreHref: string }) {
  const { steps } = dict.home;
  return (
    <section aria-labelledby="steps-title" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="steps-title"
          eyebrow={steps.eyebrow}
          title={steps.title}
          lead={steps.lead}
        />
        <div className="relative mt-12">
          {/* Line joining the three numbers on wider screens. */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-[16%] left-[16%] hidden h-px bg-navy/15 md:block"
          />
          <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
            {steps.items.map((step, i) => (
              <li key={step.title} className="relative flex gap-5 md:flex-col md:gap-0">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-brick font-display text-xl font-semibold text-white ring-8 ring-sand md:mx-auto"
                >
                  {i + 1}
                </span>
                <div className="md:mt-6 md:text-center">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-slate">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-12 md:text-center">
          <ButtonLink href={moreHref} variant="secondary">
            {steps.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
