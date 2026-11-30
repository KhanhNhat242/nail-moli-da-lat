import type { NextConfig } from "next";
import { legacyRedirects, sectionHref } from "./lib/navigation";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  // Website một trang: URL các trang cũ chuyển về section tương ứng (REQUIREMENTS 8.1).
  // Query (vd. /dat-lich?mau=...) được Next.js tự chuyển tiếp sang đích.
  async redirects() {
    return legacyRedirects.map(({ source, id }) => ({
      source,
      destination: sectionHref(id),
      permanent: true,
    }));
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
