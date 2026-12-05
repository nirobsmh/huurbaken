import { LogOut, Mail, MessageSquare, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { Container } from "@/components/ui/container";
import en from "@/i18n/messages/en.json";
import { isLeadStatus, leadStatuses, statusLabels } from "@/lib/leads/status";
import { adminUsername } from "@/lib/supabase/admin-login";
import { ADMIN_LOGIN_PATH, ADMIN_PATH } from "@/lib/supabase/proxy";
import { createSessionClient } from "@/lib/supabase/server";
import type { LeadRow, LeadStatus } from "@/lib/supabase/types";
import { signOut } from "./actions";
import { SetupNotice } from "./setup-notice";
import { StatusSelect } from "./status-select";

export const metadata: Metadata = { title: "Leads" };

/** The newest leads shown; plenty for a demo, and keeps the page fast. */
const LIMIT = 500;

// Readable labels for the stored keys, taken from the English form texts.
const typeLabels: Record<string, string> = en.home.propertyTypes;
const occupancyLabels: Record<string, string> = en.form.fields.occupancy.options;
const timelineLabels: Record<string, string> = en.form.fields.timeline.options;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Berlin",
});
const euro = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Leads</h1>
      <p className="mt-2 text-slate">
        Owners who asked for an offer through the website, newest first. Times are Berlin time.
      </p>
      <Suspense fallback={<p className="mt-10 text-slate">Loading leads…</p>}>
        <Leads searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function Leads({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  // Always render on request: the leads and the session are never prerendered.
  await connection();
  const supabase = await createSessionClient();
  if (!supabase) {
    return (
      <div className="mt-10">
        <SetupNotice />
      </div>
    );
  }

  // Checked here as well as in the proxy: never show data on the proxy's word alone.
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth?.claims) redirect(ADMIN_LOGIN_PATH);
  const username = typeof auth.claims.email === "string" ? adminUsername(auth.claims.email) : "";

  const { data: isAdmin } = await supabase.rpc("is_admin");
  const { data: leads, error } = isAdmin
    ? await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(LIMIT)
    : { data: null, error: null };

  const filterParam = (await searchParams).status;
  const filter = isLeadStatus(filterParam) ? filterParam : undefined;

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-navy/10 py-3 text-sm">
        <p className="text-slate">
          Signed in as <span className="font-semibold text-navy">{username}</span>
        </p>
        <form action={signOut}>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 font-semibold hover:text-brick"
          >
            <LogOut aria-hidden="true" className="size-4" />
            Sign out
          </button>
        </form>
      </div>

      {!isAdmin ? (
        <Notice title="No admin access">
          This account isn&apos;t an admin. Run <code>npm run create-admin</code> to set up the
          admin account.
        </Notice>
      ) : error || !leads ? (
        <Notice title="Couldn't load the leads">{error?.message}</Notice>
      ) : (
        <LeadList leads={leads} filter={filter} />
      )}
    </>
  );
}

function LeadList({ leads, filter }: { leads: LeadRow[]; filter?: LeadStatus }) {
  const count = (status?: LeadStatus) =>
    status ? leads.filter((lead) => lead.status === status).length : leads.length;
  const shown = filter ? leads.filter((lead) => lead.status === filter) : leads;
  const tabs: { status?: LeadStatus; label: string }[] = [
    { label: "All" },
    ...leadStatuses.map((status) => ({ status, label: statusLabels[status] })),
  ];

  return (
    <>
      <nav aria-label="Filter by status" className="mt-6">
        <ul className="flex flex-wrap gap-2">
          {tabs.map(({ status, label }) => {
            const active = status === filter;
            return (
              <li key={label}>
                <Link
                  href={status ? `${ADMIN_PATH}?status=${status}` : ADMIN_PATH}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition-colors ${
                    active
                      ? "bg-navy text-sand ring-navy"
                      : "bg-white ring-navy/10 hover:ring-navy/30"
                  }`}
                >
                  {label}
                  <span className={active ? "text-sand/75" : "text-slate"}>{count(status)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {shown.length === 0 ? (
        <Notice title={filter ? `No leads with status "${statusLabels[filter]}"` : "No leads yet"}>
          {filter ? (
            "Pick another filter above."
          ) : (
            <>
              Leads appear here as soon as an owner sends the form on{" "}
              <Link href="/nl/verkopen" className="font-semibold underline">
                /nl/verkopen
              </Link>{" "}
              or{" "}
              <Link href="/en/sell" className="font-semibold underline">
                /en/sell
              </Link>
              .
            </>
          )}
        </Notice>
      ) : (
        <ul className="mt-6 space-y-4">
          {shown.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </ul>
      )}
      {leads.length === LIMIT && (
        <p className="mt-6 text-sm text-slate">
          Showing the newest {LIMIT}. Older leads are in the Supabase table editor.
        </p>
      )}
    </>
  );
}

function LeadCard({ lead }: { lead: LeadRow }) {
  const property = [
    typeLabels[lead.type] ?? lead.type,
    lead.units ? `${lead.units} ${lead.units === 1 ? "unit" : "units"}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <li className="rounded-2xl bg-white p-5 shadow-xs ring-1 ring-navy/10 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-sans text-lg font-semibold break-words">{lead.name}</h2>
          <p className="text-sm text-slate">
            <time dateTime={lead.created_at}>{dateFormat.format(new Date(lead.created_at))}</time>
            {" · "}
            <abbr
              title={
                lead.locale === "nl" ? "Sent from the Dutch site" : "Sent from the English site"
              }
            >
              {lead.locale.toUpperCase()}
            </abbr>
          </p>
        </div>
        <StatusSelect id={lead.id} status={lead.status} />
      </div>

      <dl className="mt-5 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <Detail term="Contact">
          <a
            href={`mailto:${lead.email}`}
            className="flex items-center gap-1.5 font-semibold break-all text-brick-dark hover:underline"
          >
            <Mail aria-hidden="true" className="size-4 shrink-0" />
            {lead.email}
          </a>
          <a
            href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}
            className="mt-1 flex items-center gap-1.5 font-semibold text-brick-dark hover:underline"
          >
            <Phone aria-hidden="true" className="size-4 shrink-0" />
            {lead.phone}
          </a>
        </Detail>
        <Detail term="Property">
          {property}
          <br />
          {lead.location}
        </Detail>
        <Detail term="Rented out">
          {occupancyLabels[lead.occupancy] ?? lead.occupancy}
          <br />
          {lead.rent ? `${euro.format(lead.rent)} / month` : "Rent not given"}
        </Detail>
        <Detail term="Wants to sell">{timelineLabels[lead.timeline] ?? lead.timeline}</Detail>
      </dl>

      {lead.message && (
        <p className="mt-5 flex gap-2.5 rounded-xl bg-sand px-4 py-3 text-sm whitespace-pre-line text-navy/90">
          <MessageSquare aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-slate" />
          <span className="min-w-0 break-words">{lead.message}</span>
        </p>
      )}
    </li>
  );
}

function Detail({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold tracking-wide text-slate uppercase">{term}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

function Notice({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div role="status" className="mt-6 rounded-2xl bg-white p-6 ring-1 ring-navy/10 sm:p-8">
      <h2 className="font-sans text-lg font-semibold">{title}</h2>
      {children && <p className="mt-2 text-navy/85">{children}</p>}
    </div>
  );
}
