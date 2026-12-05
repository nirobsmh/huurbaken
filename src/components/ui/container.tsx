import type { ComponentPropsWithoutRef, ElementType } from "react";

type Props<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

/** Centered page-width wrapper with the site's side gutters. */
export function Container<T extends ElementType = "div">({
  as,
  className = "",
  ...rest
}: Props<T>) {
  const Tag = as ?? "div";
  return <Tag className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`} {...rest} />;
}
