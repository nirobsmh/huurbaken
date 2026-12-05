import { ArrowRight, Check, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BeaconRays } from "@/components/beacon-rays";
import { LogoMark } from "@/components/logo";
import { PropertyIcon } from "@/components/property-icon";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n/dictionaries";
import { rise } from "@/lib/motion";
import { photos } from "@/lib/photos";
import { propertyTypes } from "@/lib/property-types";

type Props = { dict: Dictionary; sellHref: string };

/**
 * The hero doubles as step 1 of the lead form: each tile opens the form with the property type
 * already chosen, so the most motivated visitors are one click from the form.
 */
export function Hero({ dict, sellHref }: Props) {
  const { hero } = dict.home;
  // "Sell your rented property. Your tenants stay.": the promise gets the brand's accent color.
  const [claim, ...promise] = hero.title.split(/(?<=\.)\s+/);

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Warm light behind the photo, and a faint dot grid that fades out: the beacon's glow. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[-15%] size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(224_122_85/0.22),transparent)] lg:right-[-5%]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgb(19_41_61/0.07)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_70%)] [background-size:22px_22px]" />
      </div>

      <Container className="grid items-center gap-10 pt-8 pb-14 sm:pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-16 lg:pb-20">
        <div>
          <p
            style={rise(0)}
            className="rise inline-flex items-center gap-2 rounded-full bg-white/80 py-1 pr-3 pl-1.5 text-sm font-semibold text-brick-dark shadow-xs ring-1 ring-navy/10"
          >
            <LogoMark title="" animate="always" className="size-6" />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            style={rise(1)}
            className="rise mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.6rem]"
          >
            {claim}{" "}
            {promise.length > 0 && (
              <span className="relative inline-block text-brick-dark">
                {promise.join(" ")}
                {/* Hand-drawn underline under the promise. */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-ember/70 sm:-bottom-2 sm:h-3"
                >
                  <path
                    d="M2 9 C 60 3, 120 2, 180 5 S 270 9, 298 4"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            )}
          </h1>
          <p
            style={rise(2)}
            className="rise mt-6 max-w-xl text-lg text-pretty text-slate sm:text-xl"
          >
            {hero.lead}
          </p>

          <div
            style={rise(3)}
            className="rise mt-8 rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgb(19_41_61/0.45)] ring-1 ring-navy/10 sm:p-6"
          >
            <h2 id="hero-start" className="font-sans text-lg font-semibold">
              {hero.start}
            </h2>
            <p className="mt-1 text-sm text-slate">{hero.startHint}</p>
            <ul aria-labelledby="hero-start" className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
              {propertyTypes.map((type) => (
                <li key={type}>
                  <Link
                    href={`${sellHref}?type=${type}`}
                    className="group flex h-full min-h-24 flex-col justify-between gap-3 rounded-xl border border-navy/15 bg-sand/60 p-3 font-semibold transition hover:-translate-y-0.5 hover:border-brick hover:bg-white hover:shadow-md sm:p-4"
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

          <ul
            style={rise(4)}
            className="rise mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-navy/80"
          >
            {hero.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-sage" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div style={rise(2)} className="rise relative">
          {/* The beacon's rays, shining from the photo's corner. */}
          <BeaconRays className="absolute -top-9 right-8 hidden w-24 text-ember sm:block lg:-top-11 lg:w-28" />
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
          <div className="float absolute bottom-3 left-3 max-w-[17rem] rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-navy/10 backdrop-blur sm:bottom-5 sm:left-5 sm:p-4 lg:bottom-10 lg:-left-6">
            <p className="flex items-center gap-2 font-semibold">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sage text-white">
                <Check aria-hidden="true" className="size-4" strokeWidth={3} />
              </span>
              {hero.badgeTitle}
            </p>
            <p className="mt-1 hidden pl-9 text-sm text-slate sm:block">{hero.badgeText}</p>
          </div>
          {/* Second badge, floating out of step with the first. It repeats a point listed
              under the form, so screen readers skip it. */}
          <p
            aria-hidden="true"
            style={{ animationDelay: "-3s" }}
            className="float absolute top-6 -right-2 hidden items-center gap-2 rounded-full bg-navy py-2 pr-4 pl-2 text-sm font-semibold text-sand shadow-lg sm:flex lg:-right-6"
          >
            <span className="grid size-7 place-items-center rounded-full bg-brick">
              <Clock aria-hidden="true" className="size-4 text-white" />
            </span>
            {hero.points[2]}
          </p>
        </div>
      </Container>
    </section>
  );
}
