"use client";

import { ArrowLeft, ArrowRight, LoaderCircle, Lock } from "lucide-react";
import Link from "next/link";
import {
  type FormEvent,
  useActionState,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import { ChoiceGroup, Field, FieldError } from "@/components/lead-form/fields";
import { PropertyIcon } from "@/components/property-icon";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { type LeadState, submitLead } from "@/lib/leads/actions";
import {
  type FieldErrors,
  type LeadField,
  needsUnits,
  occupancies,
  stepFields,
  timelines,
  validateLead,
} from "@/lib/leads/schema";
import { type PropertyType, propertyTypes } from "@/lib/property-types";

export type LeadFormProps = {
  locale: Locale;
  t: Dictionary["form"];
  typeLabels: Dictionary["home"]["propertyTypes"];
  privacyHref: string;
  initialType?: PropertyType;
};

type TextKey = Exclude<LeadField, "consent">;
type Values = Record<TextKey, string> & { consent: boolean };

const emptyValues: Values = {
  type: "",
  units: "",
  location: "",
  occupancy: "",
  timeline: "",
  rent: "",
  message: "",
  name: "",
  email: "",
  phone: "",
  consent: false,
};

const initialState: LeadState = { status: "idle" };
const LAST_STEP = stepFields.length - 1;

/**
 * Without JavaScript every step is shown at once and only the final submit button remains, so the
 * form still works as one long form (the server action validates it).
 */
const noScriptCss =
  "form [data-step][hidden]{display:block!important}[data-js-only]{display:none!important}[data-no-js]{display:block!important}";

/** The element to focus for a field: the input itself, or the first option of a radio group. */
function focusId(field: LeadField) {
  if (field === "type") return `lead-type-${propertyTypes[0]}`;
  if (field === "occupancy") return `lead-occupancy-${occupancies[0]}`;
  if (field === "timeline") return `lead-timeline-${timelines[0]}`;
  return `lead-${field}`;
}

function firstInvalid(errors: FieldErrors) {
  return stepFields.flat().find((field) => errors[field]);
}

function toInput(values: Values) {
  return { ...values, consent: values.consent ? "on" : undefined };
}

export function LeadForm({ locale, t, typeLabels, privacyHref, initialType }: LeadFormProps) {
  const action = useMemo(() => submitLead.bind(null, locale), [locale]);
  const [state, formAction, submitting] = useActionState(action, initialState);
  const [, startTransition] = useTransition();

  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({ ...emptyValues, type: initialType ?? "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [focusRequest, setFocusRequest] = useState<{ id: string } | null>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);

  // Errors from the server (rare: the browser checks first) are shown on the step they belong to.
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    if (state.status === "error") showErrors(state.errors);
  }

  useEffect(() => {
    // Lets the server spot bots that submit within a few seconds of the page loading.
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (focusRequest) document.getElementById(focusRequest.id)?.focus();
  }, [focusRequest]);

  function update(field: TextKey, value: string): void;
  function update(field: "consent", value: boolean): void;
  function update(field: LeadField, value: string | boolean) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function showErrors(found: FieldErrors) {
    const field = firstInvalid(found);
    setErrors(found);
    if (!field) return;
    setStep(stepFields.findIndex((fields) => fields.includes(field)));
    setFocusRequest({ id: focusId(field) });
  }

  function goTo(next: number) {
    setStep(next);
    setFocusRequest({ id: `lead-step-${next}` });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // With JavaScript we validate and send ourselves; the `action` prop is the no-JS fallback.
    event.preventDefault();

    if (step < LAST_STEP) {
      const { errors: stepErrors } = validateLead(toInput(values), stepFields[step]);
      if (Object.keys(stepErrors).length) return showErrors(stepErrors);
      return goTo(step + 1);
    }

    const { errors: allErrors } = validateLead(toInput(values));
    if (Object.keys(allErrors).length) return showErrors(allErrors);

    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  const error = (field: LeadField) => {
    const key = errors[field];
    return key ? t.errors[key] : undefined;
  };
  const [consentBefore, consentAfter] = t.fields.consent.label.split("{privacy}");

  const stepHeading = (index: number) => (
    <h2
      id={`lead-step-${index}`}
      tabIndex={-1}
      className="scroll-mt-28 text-2xl font-semibold tracking-tight outline-none"
    >
      <span className="mb-1 block font-sans text-sm font-semibold tracking-normal text-brick">
        {t.stepOf
          .replace("{current}", String(index + 1))
          .replace("{total}", String(stepFields.length))}
      </span>{" "}
      {t.steps[index]}
    </h2>
  );

  return (
    <form action={formAction} onSubmit={handleSubmit} noValidate aria-label={t.label}>
      <noscript>
        <style>{noScriptCss}</style>
      </noscript>

      <div data-js-only aria-hidden="true" className="mb-8 grid grid-cols-3 gap-2">
        {t.steps.map((label, i) => (
          <div key={label}>
            <div
              className={`h-1.5 rounded-full transition-colors ${i <= step ? "bg-brick" : "bg-navy/10"}`}
            />
            <p
              className={`mt-2 truncate text-xs sm:text-sm ${i === step ? "font-semibold text-navy" : "text-slate"}`}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Spam trap: invisible to people, tempting for bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="lead-website">{t.honeypot}</label>
        <input id="lead-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedAtRef} type="hidden" name="startedAt" />

      {/* Step 1: the property */}
      <section data-step hidden={step !== 0} aria-labelledby="lead-step-0" className="space-y-7">
        {stepHeading(0)}
        <ChoiceGroup
          name="type"
          legend={t.fields.type.label}
          variant="tile"
          columns="grid-cols-2 xl:grid-cols-4"
          required
          value={values.type}
          onChange={(value) => update("type", value)}
          error={error("type")}
          choices={propertyTypes.map((type) => ({
            value: type,
            label: typeLabels[type],
            icon: (
              <PropertyIcon type={type} className="size-6 shrink-0 text-brick" strokeWidth={1.75} />
            ),
          }))}
        />
        {needsUnits(values.type) ? (
          <Field
            id="lead-units"
            label={t.fields.units.label}
            hint={t.fields.units.hint}
            error={error("units")}
          >
            {(control) => (
              <input
                {...control}
                name="units"
                inputMode="numeric"
                autoComplete="off"
                required
                value={values.units}
                onChange={(e) => update("units", e.target.value)}
                className={`${control.className} max-w-40`}
              />
            )}
          </Field>
        ) : null}
        <Field
          id="lead-location"
          label={t.fields.location.label}
          hint={t.fields.location.hint}
          error={error("location")}
        >
          {(control) => (
            <input
              {...control}
              name="location"
              autoComplete="off"
              required
              maxLength={120}
              value={values.location}
              onChange={(e) => update("location", e.target.value)}
            />
          )}
        </Field>
        <ChoiceGroup
          name="occupancy"
          legend={t.fields.occupancy.label}
          columns="sm:grid-cols-3"
          required
          value={values.occupancy}
          onChange={(value) => update("occupancy", value)}
          error={error("occupancy")}
          choices={occupancies.map((value) => ({
            value,
            label: t.fields.occupancy.options[value],
          }))}
        />
      </section>

      {/* Step 2: plans */}
      <section data-step hidden={step !== 1} aria-labelledby="lead-step-1" className="space-y-7">
        {stepHeading(1)}
        <ChoiceGroup
          name="timeline"
          legend={t.fields.timeline.label}
          required
          value={values.timeline}
          onChange={(value) => update("timeline", value)}
          error={error("timeline")}
          choices={timelines.map((value) => ({ value, label: t.fields.timeline.options[value] }))}
        />
        <Field
          id="lead-rent"
          label={t.fields.rent.label}
          hint={t.fields.rent.hint}
          optional={t.optional}
          error={error("rent")}
        >
          {(control) => (
            <input
              {...control}
              name="rent"
              inputMode="numeric"
              autoComplete="off"
              value={values.rent}
              onChange={(e) => update("rent", e.target.value)}
              className={`${control.className} max-w-56`}
            />
          )}
        </Field>
        <Field
          id="lead-message"
          label={t.fields.message.label}
          optional={t.optional}
          error={error("message")}
        >
          {(control) => (
            <textarea
              {...control}
              name="message"
              rows={4}
              maxLength={2000}
              placeholder={t.fields.message.placeholder}
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
            />
          )}
        </Field>
      </section>

      {/* Step 3: contact details */}
      <section data-step hidden={step !== 2} aria-labelledby="lead-step-2" className="space-y-7">
        {stepHeading(2)}
        <Field id="lead-name" label={t.fields.name.label} error={error("name")}>
          {(control) => (
            <input
              {...control}
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
            />
          )}
        </Field>
        <Field id="lead-email" label={t.fields.email.label} error={error("email")}>
          {(control) => (
            <input
              {...control}
              type="email"
              name="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
            />
          )}
        </Field>
        <Field
          id="lead-phone"
          label={t.fields.phone.label}
          hint={t.fields.phone.hint}
          error={error("phone")}
        >
          {(control) => (
            <input
              {...control}
              type="tel"
              name="phone"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          )}
        </Field>
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              id="lead-consent"
              type="checkbox"
              name="consent"
              required
              checked={values.consent}
              onChange={(e) => update("consent", e.target.checked)}
              aria-invalid={error("consent") ? true : undefined}
              aria-describedby={error("consent") ? "lead-consent-error" : undefined}
              className="mt-1 size-5 shrink-0 accent-brick"
            />
            <span className="text-navy/90">
              {consentBefore}
              <Link
                href={privacyHref}
                target="_blank"
                className="font-semibold text-brick underline underline-offset-2"
              >
                {t.fields.consent.privacyLink}
              </Link>
              {consentAfter}
            </span>
          </label>
          <FieldError id="lead-consent-error">{error("consent")}</FieldError>
        </div>
        <p className="flex items-start gap-2 text-sm text-slate">
          <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {t.privacyNote}
        </p>
      </section>

      <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-6">
        {step > 0 ? (
          <Button data-js-only variant="secondary" onClick={() => goTo(step - 1)}>
            <ArrowLeft aria-hidden="true" className="size-4" />
            {t.back}
          </Button>
        ) : (
          <span data-js-only />
        )}

        {step < LAST_STEP ? (
          <Button data-js-only type="submit" className="ml-auto">
            {t.next}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        ) : (
          <Button type="submit" size="lg" disabled={submitting} className="ml-auto">
            {submitting ? (
              <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
            ) : null}
            {submitting ? t.sending : t.submit}
          </Button>
        )}

        {/* Only shown when JavaScript is off: one submit for the whole form. */}
        {step < LAST_STEP ? (
          <div data-no-js className="ml-auto hidden">
            <Button type="submit" size="lg">
              {t.submit}
            </Button>
          </div>
        ) : null}
      </div>
    </form>
  );
}
