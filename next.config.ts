import type { NextConfig } from "next";
import { isSecretKey } from "./lib/public-key.ts";

const isDev = process.env.NODE_ENV === "development";

// The browser talks to the database directly: its address must be allowed.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

// Two boxes side by side in the settings of the host are easy to mix up: better no site at all.
if (isSecretKey(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "")) {
  throw new Error("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY contains the secret key. Change it now.");
}

// The site only loads its own files, so everything else is limited to 'self'.
// 'unsafe-inline' is needed by the small scripts Next.js adds to static pages.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${supabaseUrl}`.trim(),
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// Identifies each deployment. This file is read by several processes, which must agree on it.
process.env.NEXT_PUBLIC_BUILD_ID ??=
  process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ?? String(Date.now());

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Otherwise "next dev" writes an AGENTS.md file at the root of the project.
  agentRules: false,
  // The offline copy and the pages left open are renewed when it changes.
  env: { NEXT_PUBLIC_BUILD_ID: process.env.NEXT_PUBLIC_BUILD_ID },
  // Pages live under /fr and /en, so an unknown address has no layout: it needs its own page.
  experimental: { globalNotFound: true, agentUpgrade: false },
  async redirects() {
    return [
      // The browser's first language decides. French is the default.
      {
        source: "/",
        has: [{ type: "header", key: "accept-language", value: "en.*" }],
        destination: "/en",
        permanent: false,
      },
      { source: "/", destination: "/fr", permanent: false },
      // The progress is now on the same page as the lessons.
      { source: "/:lang(fr|en)/mon-parcours", destination: "/:lang/cours", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          // Another website never learns that a visitor comes from here.
          { key: "Referrer-Policy", value: "same-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
