import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage() {
  const { home } = await getDictionary();

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="text-sm font-semibold tracking-wide uppercase opacity-70">{home.eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        {home.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg opacity-80 sm:text-xl">{home.lead}</p>
      <a
        href="#"
        className="mt-10 inline-flex rounded-full bg-foreground px-6 py-3 font-medium text-background transition-opacity hover:opacity-90"
      >
        {home.cta}
      </a>
      <p className="mt-16 text-sm opacity-60">{home.note}</p>
    </section>
  );
}
