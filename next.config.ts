import type { NextConfig } from "next";
import { localizedRouting } from "./src/i18n/routes";

const { rewrites, redirects } = localizedRouting();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return redirects;
  },
  async rewrites() {
    // beforeFiles so Dutch slugs resolve before any dynamic [lang] catch-all route.
    return { beforeFiles: rewrites, afterFiles: [], fallback: [] };
  },
};

export default nextConfig;
