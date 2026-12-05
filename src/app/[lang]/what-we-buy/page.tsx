import {
  ArrowRight,
  Check,
  DoorOpen,
  Hammer,
  MapPin,
  Scale,
  ScrollText,
  Sunset,
  TrendingDown,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/final-cta";
import { PageHeader } from "@/components/page-header";
import { PropertyIcon } from "@/components/property-icon";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { photos } from "@/lib/photos";
import { propertyTypes } from "@/lib/property-types";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata({
    locale,
    key: "whatWeBuy",
    title: dict.pages.whatWeBuy,
    description: dict.whatWeBuy.lead,
  });
}

// Same order as whatWeBuy.situations in the dictionaries.
const situationIcons: LucideIcon[] = [ScrollText, TrendingDown, Scale, Hammer, DoorOpen, Sunset];

export default async function WhatWeBuyPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.whatWeBuy;
  const { types } = dict.home;
  const sellHref = href(locale, "sell");

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      {/* One row per property type, photo and text alternating sides on wide screens. */}
      <div className="space-y-16 py-16 sm:space-y-24 sm:py-24">
        {propertyTypes.map((type, i) => {
          const item = types.items[type];
          return (
            <section key={type} aria-labelledby={`type-${type}`}>
              <Container className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone ${i % 2 ? "md:order-last" : ""}`}
                >
                  <Image
                    src={photos[type]}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <PropertyIcon type={type} className="size-8 text-brick" strokeWidth={1.75} />
                  <h2
                    id={`type-${type}`}
                    className="mt-4 text-3xl font-semibold tracking-tight text-balance hyphens-manual sm:text-4xl"
                  >
                    {item.title}
                  </h2>
                  <p className="mt-4 text-lg text-pretty text-slate">{item.text}</p>
                  <ul className="mt-6 space-y-2.5">
                    {t.types[type].map((point) => (
                      <li key={point} className="flex gap-3">
                        <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={`${sellHref}?type=${type}`} className="mt-8">
                    {types.cardCta}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </ButtonLink>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="situations-title" className="bg-navy py-16 text-sand sm:py-24">
        <Container>
          <SectionHeading
            id="situations-title"
            title={t.situationsTitle}
            lead={t.situationsLead}
            tone="dark"
          />
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {t.situations.map((item, i) => {
              const Icon = situationIcons[i];
              return (
                <li key={item.title}>
                  <span className="grid size-12 place-items-center rounded-xl bg-white/8 ring-1 ring-white/15">
                    <Icon aria-hidden="true" className="size-6 text-ember" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sand/75">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <div className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t.areasTitle}</h2>
            <p className="mt-4 text-lg text-slate">{t.areasLead}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {t.areas.map((city) => (
                <li
                  key={city}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-medium ring-1 ring-navy/10"
                >
                  <MapPin aria-hidden="true" className="size-4 text-brick" />
                  {city}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-stone/60 p-6 sm:p-8">
            <h2 className="font-sans text-lg font-semibold">{t.notTitle}</h2>
            <ul className="mt-4 space-y-3">
              {t.not.map((item) => (
                <li key={item} className="flex gap-3 text-navy/85">
                  <X aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-slate" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>

      <FinalCta dict={dict} sellHref={sellHref} />
    </>
  );
}
