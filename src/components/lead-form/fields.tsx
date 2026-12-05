import { Check, CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

/** Shared look for text inputs and the textarea. 16px text so iOS does not zoom in on focus. */
export const inputClasses =
  "block w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-base text-navy shadow-xs transition-colors placeholder:text-slate/70 hover:border-navy/35 focus-visible:border-navy aria-invalid:border-brick aria-invalid:bg-brick/[0.03]";

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-brick">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {children}
    </p>
  );
}

type LabelProps = { htmlFor?: string; label: string; optional?: string; as?: "label" | "legend" };

export function FieldLabel({ htmlFor, label, optional, as = "label" }: LabelProps) {
  const Tag = as;
  return (
    <Tag htmlFor={as === "label" ? htmlFor : undefined} className="font-semibold text-navy">
      {label}
      {optional ? <span className="ml-1.5 font-normal text-slate">({optional})</span> : null}
    </Tag>
  );
}

type ControlProps = {
  id: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
  className: string;
};

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: string;
  /** Renders the input or textarea with the id, ARIA wiring and styling already filled in. */
  children: (control: ControlProps) => ReactNode;
};

/** Label, hint and error around one control, wired up with aria-describedby / aria-invalid. */
export function Field({ id, label, hint, error, optional, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} optional={optional} />
      {hint ? (
        <p id={hintId} className="mt-1 text-sm text-slate">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">
        {children({
          id,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
          className: inputClasses,
        })}
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

type Choice = { value: string; label: string; icon?: ReactNode };

type ChoiceGroupProps = {
  name: string;
  legend: string;
  choices: Choice[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  columns?: string;
  required?: boolean;
  /** "tile": icon above the label and no visible radio dot, for short labels with icons. */
  variant?: "row" | "tile";
};

/** Radio buttons styled as large cards: easy to hit on a phone, one tab stop per group. */
export function ChoiceGroup({
  name,
  legend,
  choices,
  value,
  onChange,
  error,
  columns = "sm:grid-cols-2",
  required,
  variant = "row",
}: ChoiceGroupProps) {
  const tile = variant === "tile";
  const errorId = `lead-${name}-error`;
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <FieldLabel as="legend" label={legend} />
      <div className={`mt-2 grid gap-2.5 ${columns}`}>
        {choices.map((choice) => (
          <label
            key={choice.value}
            className={`group relative flex cursor-pointer rounded-xl border bg-white font-medium transition-colors hover:border-navy/40 has-checked:border-brick has-checked:bg-brick/[0.06] has-checked:ring-1 has-checked:ring-brick has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brick ${error ? "border-brick" : "border-navy/20"} ${tile ? "min-h-24 flex-col justify-between gap-3 p-3.5 sm:p-4" : "min-h-14 items-center gap-3 px-4 py-3"}`}
          >
            <input
              type="radio"
              id={`lead-${name}-${choice.value}`}
              name={name}
              value={choice.value}
              checked={value === choice.value}
              onChange={() => onChange(choice.value)}
              required={required}
              className={tile ? "sr-only" : "size-4 shrink-0 accent-brick"}
            />
            {tile ? (
              <Check
                aria-hidden="true"
                strokeWidth={3}
                className="absolute top-3 right-3 size-5 rounded-full bg-brick p-1 text-white opacity-0 transition-opacity group-has-checked:opacity-100"
              />
            ) : null}
            {choice.icon}
            <span className="leading-snug break-words hyphens-manual">{choice.label}</span>
          </label>
        ))}
      </div>
      <FieldError id={errorId}>{error}</FieldError>
    </fieldset>
  );
}
