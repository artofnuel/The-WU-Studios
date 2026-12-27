import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The brief PDF embeds the full Archivo TTF (₦ glyph) at runtime.
  outputFileTracingIncludes: {
    "/brief/**": ["./lib/brief/fonts/**/*"],
  },
  images: {
    // Sanity image CDN — screenshots and OG crops are served as AVIF/WebP via next/image
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Needed because the app has two root layouts: (site) and (studio)
    globalNotFound: true,
  },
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
