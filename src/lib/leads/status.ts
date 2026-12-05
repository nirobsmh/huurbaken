import type { LeadStatus } from "@/lib/supabase/types";

/** Follow-up stages a lead moves through on /admin, in order. */
export const leadStatuses = [
  "new",
  "contacted",
  "offer_sent",
  "closed",
] as const satisfies readonly LeadStatus[];

export const statusLabels: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  offer_sent: "Offer sent",
  closed: "Closed",
};

export function isLeadStatus(value: unknown): value is LeadStatus {
  return typeof value === "string" && (leadStatuses as readonly string[]).includes(value);
}
