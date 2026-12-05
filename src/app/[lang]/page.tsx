import { Benefits } from "@/components/home/benefits";
import { FaqPreview } from "@/components/home/faq-preview";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { PropertyTypes } from "@/components/home/property-types";
import { Stats } from "@/components/home/stats";
import { Steps } from "@/components/home/steps";
import { Testimonials } from "@/components/home/testimonials";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const sellHref = href(locale, "sell");

  return (
    <>
      <Hero dict={dict} sellHref={sellHref} />
      <Stats dict={dict} />
      <Steps dict={dict} moreHref={href(locale, "howItWorks")} />
      <PropertyTypes dict={dict} sellHref={sellHref} moreHref={href(locale, "whatWeBuy")} />
      <Benefits dict={dict} />
      <Testimonials dict={dict} />
      <FaqPreview dict={dict} moreHref={href(locale, "faq")} />
      <FinalCta dict={dict} sellHref={sellHref} />
    </>
  );
}
