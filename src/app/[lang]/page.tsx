import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage() {
  const { home } = await getDictionary();

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="text-sm font-semibold tracking-wide text-brick uppercase">{home.eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        {home.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate sm:text-xl">{home.lead}</p>
      <a
        href="#"
        className="mt-10 inline-flex rounded-full bg-brick px-6 py-3 font-medium text-white transition-colors hover:bg-brick-dark"
      >
        {home.cta}
      </a>
      <p className="mt-16 text-sm text-slate">{home.note}</p>
    </section>
  );
}
