import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { locales } from "@/i18n/config";
import { href } from "@/i18n/routes";
import { SITE_NAME, siteUrl } from "@/lib/seo";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Defaults for every page. Each page adds its own title, canonical URL and hreflang links
// through pageMetadata() in src/lib/seo.ts.
export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    metadataBase: siteUrl,
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: SITE_NAME,
    // The phone number is a link already; stop iOS from styling other numbers as phone links.
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#f6f1e9",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <html lang={locale} className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-sand"
        >
          {dict.common.skipToContent}
        </a>

        <SiteHeader locale={locale} dict={dict} />

        <main id="main" className="flex-1">
          {children}
        </main>

        <SiteFooter locale={locale} dict={dict} />
        <MobileCtaBar href={href(locale, "sell")} label={dict.nav.cta} note={dict.nav.ctaNote} />
      </body>
    </html>
  );
}
