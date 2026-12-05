import { BadgeCheck, Calculator, Handshake, Users, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/final-cta";
import { Stats } from "@/components/home/stats";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { initials } from "@/lib/initials";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata({
    locale,
    key: "about",
    title: dict.pages.about,
    description: dict.about.lead,
  });
}

// Same order as about.values in the dictionaries.
const valueIcons: LucideIcon[] = [Users, Calculator, Handshake, BadgeCheck];

export default async function AboutPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.about;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <section aria-labelledby="story-title" className="py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="story-title" title={t.storyTitle} />
            <div className="mt-6 space-y-4 text-lg text-pretty text-navy/85">
              {t.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone lg:aspect-[4/5]">
            <Image
              src={photos.hero}
              alt={dict.home.hero.imageAlt}
              fill
              sizes="(min-width: 1152px) 540px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <Stats dict={dict} />

      <section aria-labelledby="values-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="values-title" title={t.valuesTitle} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {t.values.map((value, i) => {
              const Icon = valueIcons[i];
              return (
                <li
                  key={value.title}
                  className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy/10 sm:p-8"
                >
                  <Icon aria-hidden="true" className="size-7 text-brick" strokeWidth={1.75} />
                  <h3 className="mt-4 text-xl font-semibold">{value.title}</h3>
                  <p className="mt-2 text-slate">{value.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="team-title" className="bg-stone/45 py-16 sm:py-24">
        <Container>
          <SectionHeading id="team-title" title={t.teamTitle} lead={t.teamLead} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.team.map((person) => (
              <li key={person.name} className="rounded-2xl bg-white p-6 ring-1 ring-navy/10">
                <span
                  aria-hidden="true"
                  className="grid size-16 place-items-center rounded-full bg-navy font-display text-xl font-semibold text-sand"
                >
                  {initials(person.name)}
                </span>
                <h3 className="mt-5 font-sans text-lg font-semibold">{person.name}</h3>
                <p className="mt-1 text-slate">{person.role}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate">{t.demo}</p>
        </Container>
      </section>

      <div className="pt-16 sm:pt-24">
        <FinalCta dict={dict} sellHref={href(locale, "sell")} />
      </div>
    </>
  );
}
