import type { ReactNode } from "react";
import { BeaconRays } from "@/components/beacon-rays";
import { LogoMark } from "@/components/logo";
import { Container } from "@/components/ui/container";
import { rise } from "@/lib/motion";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Extra content under the lead, e.g. buttons or a jump list. */
  children?: ReactNode;
};

/** The top band of every content page: eyebrow, the page's only h1 and a lead. */
export function PageHeader({ eyebrow, title, lead, children }: Props) {
  return (
    <div className="relative isolate overflow-hidden border-b border-navy/10 bg-stone/45">
      {/* The beacon at the band's right edge: a warm glow, the mark with its door lit. */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-1/3 lg:block">
        <div className="absolute top-1/2 right-0 size-[30rem] translate-x-1/3 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(224_122_85/0.25),transparent)]" />
        <LogoMark
          title=""
          animate="always"
          className="absolute right-16 -bottom-6 size-56 opacity-90 xl:right-28"
        />
      </div>
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl lg:max-w-[calc(100%-18rem)]">
          <p
            style={rise(0)}
            className="rise inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-brick-dark uppercase"
          >
            <BeaconRays className="w-5 text-brick lg:hidden" />
            {eyebrow}
          </p>
          <h1
            style={rise(1)}
            className="rise mt-3 text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {title}
          </h1>
          {lead ? (
            <p style={rise(2)} className="rise mt-5 text-lg text-pretty text-slate sm:text-xl">
              {lead}
            </p>
          ) : null}
        </div>
        {children ? (
          <div style={rise(3)} className="rise mt-8">
            {children}
          </div>
        ) : null}
      </Container>
    </div>
  );
}
