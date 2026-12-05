import { Phone } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n/dictionaries";
import { company } from "@/lib/site";

export function FinalCta({ dict, sellHref }: { dict: Dictionary; sellHref: string }) {
  const { finalCta } = dict.home;
  return (
    <section aria-labelledby="final-cta-title" className="pb-16 sm:pb-24">
      <Container>
        <div className="reveal relative isolate overflow-hidden rounded-3xl bg-brick px-6 py-12 text-white sm:px-12 sm:py-16">
          {/* The beacon, large and lit: rays pulse, the door glows. */}
          <div
            aria-hidden="true"
            className="absolute -right-24 -bottom-24 -z-10 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(224_122_85/0.55),transparent)]"
          />
          <LogoMark
            variant="reversed"
            title=""
            animate="always"
            rayColor="#ffffff"
            className="pointer-events-none absolute -right-8 -bottom-10 size-56 opacity-30 sm:size-72 lg:right-6 lg:-bottom-6 lg:opacity-40"
          />
          <div className="relative max-w-2xl">
            <h2
              id="final-cta-title"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              {finalCta.title}
            </h2>
            <p className="mt-4 text-lg text-white/90">{finalCta.text}</p>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <ButtonLink href={sellHref} variant="light" size="lg" className="self-start">
                {finalCta.cta}
              </ButtonLink>
              <p className="flex flex-wrap items-center gap-x-2 text-white/90">
                <Phone aria-hidden="true" className="size-4" />
                {finalCta.call}
                <a href={company.phoneHref} className="font-semibold text-white underline">
                  {company.phone}
                </a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
