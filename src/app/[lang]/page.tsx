import type { Metadata } from "next";
import { Benefits } from "@/components/home/benefits";
import { CityTicker } from "@/components/home/city-ticker";
import { FaqPreview } from "@/components/home/faq-preview";
import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";
import { Hero } from "@/components/home/hero";
import { PropertyTypes } from "@/components/home/property-types";
import { Stats } from "@/components/home/stats";
import { Steps } from "@/components/home/steps";
import { Testimonials } from "@/components/home/testimonials";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata({
    locale,
    key: "home",
    fullTitle: dict.meta.title,
    description: dict.meta.description,
  });
}

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const sellHref = href(locale, "sell");

  return (
    <>
      <JsonLd data={organizationJsonLd(locale, dict.meta.description)} />
      <Hero dict={dict} sellHref={sellHref} />
      <Stats dict={dict} />
      <Steps dict={dict} moreHref={href(locale, "howItWorks")} />
      <CityTicker dict={dict} />
      <PropertyTypes dict={dict} sellHref={sellHref} moreHref={href(locale, "whatWeBuy")} />
      <Benefits dict={dict} />
      <Testimonials dict={dict} />
      <FaqPreview dict={dict} moreHref={href(locale, "faq")} />
      <FinalCta dict={dict} sellHref={sellHref} />
    </>
  );
}
