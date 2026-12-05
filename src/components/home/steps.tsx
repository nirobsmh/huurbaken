import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { stagger } from "@/lib/motion";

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
          {/* Line joining the three numbers on wider screens; it draws itself while scrolling in. */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-[16%] left-[16%] hidden h-px bg-navy/15 md:block"
          >
            <div className="draw h-0.5 -translate-y-px bg-[linear-gradient(90deg,var(--color-brick),var(--color-ember))]" />
          </div>
          <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
            {steps.items.map((step, i) => (
              <li
                key={step.title}
                style={stagger(i)}
                className="reveal group relative flex gap-5 md:flex-col md:gap-0"
              >
                <span
                  aria-hidden="true"
                  className="relative grid size-12 shrink-0 place-items-center rounded-full bg-brick font-display text-xl font-semibold text-white shadow-[0_0_0_8px_var(--color-sand),0_10px_24px_-8px_rgb(184_73_42/0.6)] transition-transform group-hover:scale-110 md:mx-auto"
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
