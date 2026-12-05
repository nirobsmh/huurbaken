import { CountUp } from "@/components/count-up";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n/dictionaries";
import { stagger } from "@/lib/motion";

export function Stats({ dict }: { dict: Dictionary }) {
  const { stats } = dict.home;
  return (
    <section
      aria-label={stats.label}
      className="relative overflow-hidden bg-navy [background-image:radial-gradient(ellipse_at_top,rgb(224_122_85/0.16),transparent_60%)] text-sand"
    >
      <Container>
        <dl className="grid grid-cols-2 divide-sand/10 lg:grid-cols-4 lg:divide-x">
          {stats.items.map((item, i) => (
            <div
              key={item.label}
              style={stagger(i % 2)}
              className={`reveal flex flex-col-reverse gap-1.5 px-2 py-8 text-center sm:py-10 ${i < 2 ? "border-b border-sand/10 lg:border-b-0" : ""} ${i % 2 === 0 ? "border-r border-sand/10 lg:border-r-0" : ""}`}
            >
              <dt className="text-sm text-balance text-sand/75 sm:text-base">{item.label}</dt>
              <dd className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                <CountUp value={item.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
      {/* A thin ember line: the beacon's light along the band's lower edge. */}
      <div
        aria-hidden="true"
        className="h-1 bg-[linear-gradient(90deg,transparent,var(--color-ember),transparent)] opacity-70"
      />
    </section>
  );
}
