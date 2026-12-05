import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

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
    <div className="border-b border-navy/10 bg-stone/45">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-brick-dark uppercase">{eyebrow}</p>
          <h1 className="mt-3 text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          {lead ? <p className="mt-5 text-lg text-pretty text-slate sm:text-xl">{lead}</p> : null}
        </div>
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </div>
  );
}
