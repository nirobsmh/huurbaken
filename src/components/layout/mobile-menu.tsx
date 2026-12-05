"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { NavLink } from "@/components/layout/nav-link";
import { buttonClasses } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";

type Item = { href: string; label: string };

type Props = {
  locale: Locale;
  items: Item[];
  cta: Item;
  labels: { open: string; close: string; nav: string; language: string };
  phone: { display: string; href: string; label: string };
};

/** Full-height menu for phones and tablets (hidden from lg up, where the inline nav shows). */
export function MobileMenu({ locale, items, cta, labels, phone }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 flex size-11 items-center justify-center rounded-full text-navy hover:bg-navy/10"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-navy/10 bg-sand"
      >
        <div className="mx-auto flex min-h-full max-w-6xl flex-col px-4 pt-6 pb-10 sm:px-6">
          <nav aria-label={labels.nav}>
            <ul className="divide-y divide-navy/10">
              {items.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    onClick={close}
                    className="flex items-center justify-between py-4 font-display text-2xl font-semibold text-navy data-active:text-brick"
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-navy/30">
                      →
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-6 pt-10">
            <Link
              href={cta.href}
              onClick={close}
              className={buttonClasses("primary", "lg", "w-full")}
            >
              {cta.label}
            </Link>
            <div className="flex items-center justify-between gap-4">
              <a href={phone.href} className="text-sm text-slate">
                {phone.label}{" "}
                <span className="font-semibold whitespace-nowrap text-navy">{phone.display}</span>
              </a>
              <LanguageSwitcher current={locale} label={labels.language} onNavigate={close} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
