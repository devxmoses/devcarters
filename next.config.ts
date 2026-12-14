import type { NextConfig } from "next";

/**
 * Security headers applied to every route. A nonce-based script CSP would force
 * every page to render dynamically, so this uses a static-compatible policy:
 * no framing, no plugins, same-origin form posts, and restricted base URIs.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "base-uri 'self'",
      "object-src 'none'",
    ].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The support page moved from /support, then /it-support, to /technical-support.
    // The AI and Capabilities pages were folded into /software-engineering.
    return [
      { source: "/support", destination: "/technical-support", permanent: true },
      { source: "/it-support", destination: "/technical-support", permanent: true },
      { source: "/ai", destination: "/software-engineering", permanent: true },
      { source: "/capabilities", destination: "/software-engineering", permanent: true },
      // The Work section was renamed to Works.
      { source: "/work", destination: "/works", permanent: true },
      { source: "/work/:slug", destination: "/works/:slug", permanent: true },
      // The Experience page moved into the home page.
      { source: "/experience", destination: "/#experience", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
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
