import {
  BadgeEuro,
  CalendarCheck,
  EyeOff,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { BeaconRays } from "@/components/beacon-rays";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { stagger } from "@/lib/motion";

// Same order as home.benefits.items in the dictionaries.
const icons: LucideIcon[] = [Users, EyeOff, BadgeEuro, ShieldCheck, CalendarCheck, Wrench];

export function Benefits({ dict }: { dict: Dictionary }) {
  const { benefits } = dict.home;
  return (
    <section
      aria-labelledby="benefits-title"
      className="relative isolate overflow-hidden bg-navy py-16 text-sand sm:py-24"
    >
      {/* The beacon shining into the section from the top right. */}
      <div aria-hidden="true" className="absolute -top-40 -right-40 -z-10 size-[36rem]">
        <div className="beacon-glow size-full rounded-full bg-[radial-gradient(closest-side,rgb(224_122_85/0.28),transparent)]" />
      </div>
      <BeaconRays className="absolute top-10 right-10 hidden w-28 text-ember/80 lg:block" />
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
              <li
                key={item.title}
                style={stagger(i % 3)}
                className="reveal group -m-5 rounded-2xl p-5 transition-colors hover:bg-white/5"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-white/8 ring-1 ring-white/15 transition-colors group-hover:bg-brick group-hover:ring-brick">
                  <Icon
                    aria-hidden="true"
                    className="size-6 text-ember transition-colors group-hover:text-white"
                    strokeWidth={1.75}
                  />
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
