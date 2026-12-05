import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";

export type LegalSection = { id: string; title: string; body: string[]; list?: string[] };

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  updated: string;
  /** Label of the jump list. Leave it out for short pages that don't need one. */
  tocLabel?: string;
  sections: LegalSection[];
  /** Replaces placeholders like {email} in the texts. */
  fill: (text: string) => string;
  /** Shown above the sections, e.g. the imprint's company details. */
  intro?: ReactNode;
};

/** Long-form legal text: a jump list on wide screens, readable line lengths everywhere. */
export function LegalPage({
  eyebrow,
  title,
  lead,
  updated,
  tocLabel,
  sections,
  fill,
  intro,
}: Props) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} lead={lead}>
        <p className="text-sm text-slate">{updated}</p>
      </PageHeader>

      <Container
        className={`grid gap-10 py-12 sm:py-16 ${tocLabel ? "lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16" : ""}`}
      >
        {tocLabel ? (
          <nav aria-label={tocLabel} className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-sm font-semibold tracking-wide text-brick-dark uppercase">
                {tocLabel}
              </p>
              <ol className="mt-4 space-y-2.5 text-sm">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-navy/75 hover:text-navy hover:underline"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        ) : null}

        <div className="max-w-3xl">
          {intro}
          <div className="space-y-10">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-28"
              >
                <h2 id={`${section.id}-title`} className="font-sans text-xl font-semibold">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-navy/85">
                  {section.body.map((text) => (
                    <p key={text}>{fill(text)}</p>
                  ))}
                  {section.list ? (
                    <ul className="list-disc space-y-1.5 pl-5 marker:text-brick">
                      {section.list.map((text) => (
                        <li key={text}>{fill(text)}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
