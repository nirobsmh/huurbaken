import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex max-w-full items-center justify-center gap-2 rounded-full text-center leading-tight font-semibold text-balance transition-colors disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  // The brand's one action color: the lit doorway.
  primary: "bg-brick text-white shadow-sm hover:bg-brick-dark",
  secondary: "border border-navy/20 bg-white/70 text-navy hover:border-navy/40 hover:bg-white",
  light: "bg-sand text-navy hover:bg-white",
};

const sizes: Record<Size, string> = {
  // min-h rather than h, so long Dutch labels can wrap on narrow phones instead of overflowing.
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-12 px-6 py-2.5 text-base",
  lg: "min-h-14 px-7 py-3 text-lg",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant, size, className, ...rest }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...rest} />;
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...rest} />;
}
