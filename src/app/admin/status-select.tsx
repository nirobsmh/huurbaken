"use client";

import { useFormStatus } from "react-dom";
import { leadStatuses, statusLabels } from "@/lib/leads/status";
import type { LeadStatus } from "@/lib/supabase/types";
import { updateStatus } from "./actions";

const tone: Record<LeadStatus, string> = {
  new: "border-brick/40 bg-brick/10 text-brick-dark",
  contacted: "border-navy/20 bg-stone/60 text-navy",
  offer_sent: "border-navy/20 bg-navy text-sand",
  closed: "border-sage/40 bg-sage/10 text-sage",
};

function Saving() {
  const { pending } = useFormStatus();
  return (
    <span aria-live="polite" className="text-xs text-slate">
      {pending ? "Saving…" : ""}
    </span>
  );
}

/** Changes a lead's status as soon as a new one is picked. Without JavaScript: pick, then Save. */
export function StatusSelect({ id, status }: { id: string; status: LeadStatus }) {
  return (
    <form action={updateStatus} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <Saving />
      <label htmlFor={`status-${id}`} className="sr-only">
        Status
      </label>
      <select
        id={`status-${id}`}
        name="status"
        defaultValue={status}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
        className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${tone[status]}`}
      >
        {leadStatuses.map((value) => (
          <option key={value} value={value}>
            {statusLabels[value]}
          </option>
        ))}
      </select>
      <noscript>
        <button type="submit" className="text-sm font-semibold underline">
          Save
        </button>
      </noscript>
    </form>
  );
}
