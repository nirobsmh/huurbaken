"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonClasses } from "@/components/ui/button";

type Props = { href: string; label: string; note: string };

/**
 * Phones only: keeps the one thing we want visitors to do a thumb's reach away.
 * Hidden on the form page itself and its thank-you page.
 */
export function MobileCtaBar({ href, label, note }: Props) {
  const pathname = usePathname();
  if (pathname === href || pathname.startsWith(`${href}/`)) return null;

  return (
    <>
      {/* Spacer so the bar never covers the end of the page. */}
      <div aria-hidden="true" className="h-24 sm:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy/10 bg-sand/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
        <Link href={href} className={buttonClasses("primary", "md", "w-full")}>
          {label}
        </Link>
        <p className="mt-1.5 text-center text-xs text-slate">{note}</p>
      </div>
    </>
  );
}
