import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import { Logo } from "@/components/logo";
import "../globals.css";

/*
 * Root layout for the team's admin pages. They're English-only and live outside /nl and /en, so
 * they get their own layout instead of the site's header and footer.
 */

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Admin | Huurbaken", template: "%s | Huurbaken admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <header className="border-b border-navy/10 bg-white/60">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-8">
            <Link href="/admin" aria-label="Huurbaken admin" className="rounded-sm">
              <Logo title="" className="h-7 w-auto" />
            </Link>
            <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-semibold tracking-wide text-sand uppercase">
              Admin
            </span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
