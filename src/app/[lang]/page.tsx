import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";

export default async function HomePage() {
  const locale = await getLocale();
  const { home } = await getDictionary();

  return (
    <Container as="section" className="py-20 sm:py-28">
      <p className="text-sm font-semibold tracking-wide text-brick uppercase">{home.eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        {home.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate sm:text-xl">{home.lead}</p>
      <ButtonLink href={href(locale, "sell")} size="lg" className="mt-10">
        {home.cta}
      </ButtonLink>
      <p className="mt-16 text-sm text-slate">{home.note}</p>
    </Container>
  );
}
