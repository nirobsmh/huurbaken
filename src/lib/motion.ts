import type { CSSProperties } from "react";

/**
 * Inline styles for the motion classes in globals.css.
 * `rise(2)` delays a `.rise` element by two steps; `stagger(1)` offsets a `.reveal` item in a row.
 */
export const rise = (step: number) => ({ "--rise": step }) as CSSProperties;
export const stagger = (index: number) => ({ "--i": index }) as CSSProperties;
