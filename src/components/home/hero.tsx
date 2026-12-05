import { ArrowRight, Check, KeyRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PropertyIcon } from "@/components/home/property-icon";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n/dictionaries";
import { photos } from "@/lib/photos";
import { propertyTypes } from "@/lib/property-types";

type Props = { dict: Dictionary; sellHref: string };

/**
 * The hero doubles as step 1 of the lead form: each tile opens the form with the property type
 * already chosen, so the most motivated visitors are one click from the form.
 */
export function Hero({ dict, sellHref }: Props) {
  const { hero } = dict.home;

  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="grid items-center gap-10 pt-8 pb-14 sm:pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-16 lg:pb-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-sm font-semibold text-brick ring-1 ring-navy/10">
            <KeyRound aria-hidden="true" className="size-4" />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.6rem]"
          >
            {hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-pretty text-slate sm:text-xl">{hero.lead}</p>

          <div className="mt-8 rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgb(19_41_61/0.45)] ring-1 ring-navy/10 sm:p-6">
            <h2 id="hero-start" className="font-sans text-lg font-semibold">
              {hero.start}
            </h2>
            <p className="mt-1 text-sm text-slate">{hero.startHint}</p>
            <ul aria-labelledby="hero-start" className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
              {propertyTypes.map((type) => (
                <li key={type}>
                  <Link
                    href={`${sellHref}?type=${type}`}
                    className="group flex h-full min-h-24 flex-col justify-between gap-3 rounded-xl border border-navy/15 bg-sand/60 p-3 font-semibold transition-colors hover:border-brick hover:bg-white sm:p-4"
                  >
                    <span className="flex items-start justify-between">
                      <PropertyIcon type={type} className="size-6 text-brick" strokeWidth={1.75} />
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 text-navy/40 transition group-hover:translate-x-0.5 group-hover:text-brick"
                      />
                    </span>
                    {/* hyphens-manual: long Dutch words carry a soft hyphen in the dictionary. */}
                    <span className="text-sm leading-snug break-words hyphens-manual min-[400px]:text-[0.95rem] sm:text-base">
                      {dict.home.propertyTypes[type]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-navy/80">
            {hero.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-sage" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          {/* Stone block offset behind the photo: a quiet nod to the brick-and-sand palette. */}
          <div
            aria-hidden="true"
            className="absolute top-8 -right-8 -bottom-6 left-12 -z-10 hidden rounded-[2rem] bg-stone sm:block lg:-right-10"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone shadow-xl sm:aspect-[2/1] lg:aspect-[4/5]">
            <Image
              src={photos.hero}
              alt={hero.imageAlt}
              fill
              preload
              sizes="(min-width: 1152px) 500px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-3 left-3 max-w-[17rem] rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-navy/10 backdrop-blur sm:bottom-5 sm:left-5 sm:p-4 lg:bottom-10 lg:-left-6">
            <p className="flex items-center gap-2 font-semibold">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sage text-white">
                <Check aria-hidden="true" className="size-4" strokeWidth={3} />
              </span>
              {hero.badgeTitle}
            </p>
            <p className="mt-1 hidden pl-9 text-sm text-slate sm:block">{hero.badgeText}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
