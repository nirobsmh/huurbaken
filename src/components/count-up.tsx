"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Splits a stat like "1,850+", "4,8/5" or "48 uur" into the number and the text around it, and
 * works out how the number is written (thousands separator or decimal comma/point), so the
 * animated in-between values look like the final one in either language.
 */
function parse(value: string) {
  const match = value.match(/\d[\d.,]*/);
  if (!match || match.index === undefined) return null;
  const raw = match[0];
  const before = value.slice(0, match.index);
  const after = value.slice(match.index + raw.length);

  // "1,850" / "1.850": a separator followed by exactly three digits groups thousands.
  const thousands = /^\d{1,3}([.,]\d{3})+$/.test(raw) ? raw.match(/[.,]/)![0] : null;
  const decimal = !thousands && /[.,]/.test(raw) ? raw.match(/[.,]/)![0] : null;
  const digits = decimal ? raw.split(decimal)[1].length : 0;
  const target = Number(raw.replace(/[.,]/g, (sep) => (sep === decimal ? "." : "")));
  if (!Number.isFinite(target) || target === 0) return null;

  const format = (n: number) => {
    let text = n.toFixed(digits);
    if (decimal) text = text.replace(".", decimal);
    if (thousands) text = text.replace(/\B(?=(\d{3})+(?!\d))/g, thousands);
    return before + text + after;
  };
  return { target, format };
}

const DURATION = 1400;

/**
 * Shows `value`, counting up to it the first time it scrolls into view. The server renders the
 * final value, so search engines, screen readers and visitors without JavaScript (or who prefer
 * reduced motion) just see the number.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const parsed = parse(value);
    if (!el || !parsed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen when the page loads: don't make the number jump back to zero.
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          const eased = 1 - Math.pow(1 - t, 3);
          setText(parsed.format(parsed.target * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    setText(parsed.format(0));
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <>
      {/* Screen readers get the final value straight away; the counting is visual only. */}
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {text}
      </span>
    </>
  );
}
