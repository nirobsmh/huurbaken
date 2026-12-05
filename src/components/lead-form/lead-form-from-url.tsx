"use client";

import { useSearchParams } from "next/navigation";
import { LeadForm, type LeadFormProps } from "@/components/lead-form/lead-form";
import { isPropertyType } from "@/lib/property-types";

/**
 * Reads `?type=` (set by the home page tiles) to preselect the property type. Reading search
 * params happens in the browser, so the page itself stays static; wrap this in <Suspense>.
 */
export function LeadFormFromUrl(props: Omit<LeadFormProps, "initialType">) {
  const type = useSearchParams().get("type");
  return <LeadForm {...props} initialType={isPropertyType(type) ? type : undefined} />;
}
