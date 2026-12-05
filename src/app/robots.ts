import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** /robots.txt: everything may be crawled. The thank-you page opts out with its own noindex. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
    host: siteUrl.origin,
  };
}
