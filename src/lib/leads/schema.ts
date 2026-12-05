import { z } from "zod";
import { propertyTypes } from "@/lib/property-types";

/**
 * One schema for the lead form, used twice: in the browser to check each step before moving on,
 * and in the server action as the real gate. Error messages are keys into `form.errors` in the
 * dictionaries, so both sides show the same translated text.
 */

export const occupancies = ["full", "partial", "vacant"] as const;
export const timelines = ["asap", "3months", "6months", "exploring"] as const;

export const errorKeys = [
  "chooseType",
  "chooseOne",
  "units",
  "location",
  "rent",
  "tooLong",
  "name",
  "email",
  "phone",
  "consent",
  "invalid",
] as const;
export type ErrorKey = (typeof errorKeys)[number];

/** "1.250", "€ 1,250" and "1250" all become 1250; an empty field becomes undefined. */
const wholeNumber = (error: ErrorKey, max: number) =>
  z.preprocess((value) => {
    const digits = String(value ?? "").replace(/[^\d]/g, "");
    return digits === "" ? undefined : Number(digits);
  }, z.number({ error }).int({ error }).min(1, { error }).max(max, { error }).optional());

/** Types where we need to know how many units there are. */
const multiUnit = new Set<string>(["building", "portfolio"]);

export const leadSchema = z.object({
  // Step 1: the property
  type: z.enum(propertyTypes, { error: "chooseType" }),
  units: wholeNumber("units", 9999),
  location: z
    .string({ error: "location" })
    .trim()
    .min(3, { error: "location" })
    .max(120, { error: "tooLong" }),
  occupancy: z.enum(occupancies, { error: "chooseOne" }),

  // Step 2: plans
  timeline: z.enum(timelines, { error: "chooseOne" }),
  rent: wholeNumber("rent", 10_000_000),
  message: z.string().trim().max(2000, { error: "tooLong" }).optional(),

  // Step 3: contact details
  name: z.string({ error: "name" }).trim().min(2, { error: "name" }).max(100, { error: "tooLong" }),
  email: z
    .string({ error: "email" })
    .trim()
    .max(254, { error: "tooLong" })
    .pipe(z.email({ error: "email" })),
  phone: z
    .string({ error: "phone" })
    .trim()
    .regex(/^\+?[0-9\s()./-]{6,24}$/, { error: "phone" })
    .refine((value) => value.replace(/\D/g, "").length >= 6, { error: "phone" }),
  consent: z.literal("on", { error: "consent" }).transform(() => true),
});

export type Lead = z.output<typeof leadSchema>;
export type LeadField = keyof Lead;
export type FieldErrors = Partial<Record<LeadField, ErrorKey>>;

/** The fields on each of the three form steps, in display order. */
export const stepFields: readonly (readonly LeadField[])[] = [
  ["type", "units", "location", "occupancy"],
  ["timeline", "rent", "message"],
  ["name", "email", "phone", "consent"],
];

export function needsUnits(type: string) {
  return multiUnit.has(type);
}

function isErrorKey(value: string): value is ErrorKey {
  return (errorKeys as readonly string[]).includes(value);
}

/** Validate raw form values. Pass `fields` to only report errors for those fields (one step). */
export function validateLead(
  input: Record<string, unknown>,
  fields?: readonly LeadField[],
): { data?: Lead; errors: FieldErrors } {
  const result = leadSchema.safeParse(input);
  const errors: FieldErrors = {};

  for (const issue of result.error?.issues ?? []) {
    const field = issue.path[0] as LeadField | undefined;
    if (!field || errors[field]) continue;
    errors[field] = isErrorKey(issue.message) ? issue.message : "invalid";
  }

  // Cross-field rule, checked here rather than with a Zod refinement: refinements only run once
  // every field is valid, and the form needs this error on step 1 already.
  if (needsUnits(String(input.type ?? "")) && result.data?.units === undefined) {
    const digits = String(input.units ?? "").replace(/\D/g, "");
    if (!digits) errors.units ??= "units";
  }

  if (fields) {
    for (const field of Object.keys(errors) as LeadField[]) {
      if (!fields.includes(field)) delete errors[field];
    }
  }

  const valid = result.success && Object.keys(errors).length === 0;
  return valid ? { data: result.data, errors } : { errors };
}
