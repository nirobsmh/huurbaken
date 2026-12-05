import { CircleCheck, Info } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  // Only reachable after sending the form: keep it out of search results.
  return { title: `${dict.pages.thanks} | Huurbaken`, robots: { index: false } };
}

export default async function ThankYouPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const { thanks, sell } = dict;

  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-3xl">
        <div className="grid size-16 place-items-center rounded-full bg-sage text-white">
          <CircleCheck aria-hidden="true" className="size-9" strokeWidth={1.75} />
        </div>
        <h1 className="mt-6 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
          {thanks.title}
        </h1>
        <p className="mt-4 text-lg text-pretty text-slate sm:text-xl">{thanks.lead}</p>

        <section
          aria-labelledby="next-title"
          className="mt-10 rounded-2xl bg-white p-6 ring-1 ring-navy/10 sm:p-8"
        >
          <h2 id="next-title" className="font-sans text-lg font-semibold">
            {sell.asideTitle}
          </h2>
          <ol className="mt-5 space-y-4">
            {sell.asideSteps.map((text, i) => (
              <li key={text} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-brick text-sm font-semibold text-white"
                >
                  {i + 1}
                </span>
                <span className="text-navy/85">{text}</span>
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-6 flex items-start gap-2 text-sm text-slate">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {thanks.demo}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={href(locale, "home")}>{thanks.home}</ButtonLink>
          <ButtonLink href={href(locale, "faq")} variant="secondary">
            {thanks.faq}
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
