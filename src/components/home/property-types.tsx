import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PropertyIcon } from "@/components/property-icon";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { stagger } from "@/lib/motion";
import { photos } from "@/lib/photos";
import { propertyTypes } from "@/lib/property-types";

type Props = { dict: Dictionary; sellHref: string; moreHref: string };

export function PropertyTypes({ dict, sellHref, moreHref }: Props) {
  const { types } = dict.home;
  return (
    <section aria-labelledby="types-title" className="bg-stone/45 py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="types-title"
            eyebrow={types.eyebrow}
            title={types.title}
            lead={types.lead}
          />
          <ButtonLink href={moreHref} variant="secondary" className="self-start lg:self-auto">
            {types.cta}
          </ButtonLink>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {propertyTypes.map((type, i) => {
            const item = types.items[type];
            return (
              // The title link is stretched over the whole card, so the card is one tab stop.
              <li key={type} style={stagger(i)} className="reveal">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10 transition duration-300 focus-within:ring-2 focus-within:ring-brick hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/9] overflow-hidden bg-stone sm:aspect-[4/3]">
                    <Image
                      src={photos[type]}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1152px) 270px, (min-width: 1024px) 23vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <PropertyIcon type={type} className="size-6 text-brick" strokeWidth={1.75} />
                    <h3 className="mt-3 text-xl font-semibold">
                      <Link
                        href={`${sellHref}?type=${type}`}
                        className="outline-none after:absolute after:inset-0"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-slate">{item.text}</p>
                    <p
                      aria-hidden="true"
                      className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brick"
                    >
                      {types.cardCta}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
