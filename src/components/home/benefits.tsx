import {
  BadgeEuro,
  CalendarCheck,
  EyeOff,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

// Same order as home.benefits.items in the dictionaries.
const icons: LucideIcon[] = [Users, EyeOff, BadgeEuro, ShieldCheck, CalendarCheck, Wrench];

export function Benefits({ dict }: { dict: Dictionary }) {
  const { benefits } = dict.home;
  return (
    <section aria-labelledby="benefits-title" className="bg-navy py-16 text-sand sm:py-24">
      <Container>
        <SectionHeading
          id="benefits-title"
          eyebrow={benefits.eyebrow}
          title={benefits.title}
          tone="dark"
        />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li key={item.title}>
                <span className="grid size-12 place-items-center rounded-xl bg-white/8 ring-1 ring-white/15">
                  <Icon aria-hidden="true" className="size-6 text-ember" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sand/75">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
