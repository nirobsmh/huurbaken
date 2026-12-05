import { LogoMark } from "@/components/logo";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * A slow, endless band of the cities Huurbaken buys in. The visible track is decorative (it
 * holds the list twice so it can loop); screen readers get the list once. It pauses on hover and
 * stands still, wrapped, for visitors who prefer reduced motion.
 */
export function CityTicker({ dict }: { dict: Dictionary }) {
  const cities = dict.whatWeBuy.areas;
  const label = dict.home.cities.label;

  const row = (copy: number) => (
    <ul
      className={`flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
    >
      {cities.map((city) => (
        <li key={city} className="flex items-center gap-8 sm:gap-12">
          <span className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap sm:text-3xl">
            {city}
          </span>
          <LogoMark title="" className="size-5 opacity-80" />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label={label}
      className="marquee relative flex items-center overflow-hidden border-y border-navy/10 bg-white/60 py-5 sm:py-6"
    >
      <p className="relative z-10 ml-4 shrink-0 rounded-full bg-brick px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm sm:ml-6 lg:ml-8">
        {label}
      </p>
      <ul className="sr-only">
        {cities.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
      {/* Fades the names in and out at the edges. */}
      <div
        aria-hidden="true"
        className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="marquee-track flex w-max pl-8 motion-reduce:w-auto motion-reduce:flex-wrap">
          {row(0)}
          {row(1)}
        </div>
      </div>
    </section>
  );
}
