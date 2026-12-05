import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n/dictionaries";

export function Stats({ dict }: { dict: Dictionary }) {
  const { stats } = dict.home;
  return (
    <section aria-label={stats.label} className="border-y border-navy/10 bg-white/60">
      <Container>
        <dl className="grid grid-cols-2 divide-navy/10 lg:grid-cols-4 lg:divide-x">
          {stats.items.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col-reverse gap-1 px-2 py-7 text-center sm:py-9 ${i < 2 ? "border-b border-navy/10 lg:border-b-0" : ""} ${i % 2 === 0 ? "border-r border-navy/10 lg:border-r-0" : ""}`}
            >
              <dt className="text-sm text-balance text-slate sm:text-base">{item.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
