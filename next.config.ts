import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy without nonces on purpose: a nonce forces every page to render
 * per request, which would undo the static/ISR caching. 'unsafe-inline' is still needed for
 * Next's inline bootstrap scripts, but everything else is locked down (no third-party origins,
 * no framing, no plugins, forms and base URI restricted to this site).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "script-src-attr 'none'", // inline onclick="..." attributes stay blocked even though <script> blocks are allowed
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/**
 * Environment doctor: prints one status line at the very start of every
 * production build (Vercel included) so a missing or malformed variable is
 * immediately visible in the build log. Prints statuses only — never values.
 */
function envDoctorLine(): string {
  const dbRaw = (process.env.DATABASE_URL ?? "").trim().replace(/^["'`]+|["'`]+$/g, "").trim();
  const dbOk =
    !!dbRaw &&
    /^postgres(ql)?:\/\//i.test(dbRaw) &&
    (() => {
      try {
        return !!new URL(dbRaw).hostname;
      } catch {
        return false;
      }
    })();
  const originOk = (v: string | undefined) => {
    if (!v) return true; // optional variable
    const t = v.trim().replace(/\/+$/, "");
    if (!t) return true;
    const withProto = /^https?:\/\//i.test(t) ? t : `https://${t}`;
    try {
      const h = new URL(withProto).hostname.toLowerCase();
      // Same rule as lib/site-url.ts: a plausible dotted host (or localhost).
      return h === "localhost" || (h.includes(".") && !h.startsWith("."));
    } catch {
      return false;
    }
  };
  const secretRaw = (process.env.BETTER_AUTH_SECRET ?? process.env.AUTH_SECRET ?? "").trim();
  return [
    `DATABASE_URL=${!dbRaw ? "missing" : dbOk ? "ok" : "INVALID"}`,
    `SECRET=${!secretRaw ? "missing" : secretRaw.length >= 32 ? "ok" : "too-short"}`,
    `ADMIN_EMAILS=${/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(process.env.ADMIN_EMAILS ?? "") ? "ok" : process.env.ADMIN_EMAILS ? "INVALID" : "missing"}`,
    `REQUIRE_2FA=${process.env.REQUIRE_2FA ?? "unset"}`,
    `NEXT_PUBLIC_SITE_URL=${process.env.NEXT_PUBLIC_SITE_URL ? (originOk(process.env.NEXT_PUBLIC_SITE_URL) ? "ok" : "INVALID") : "unset(ok)"}`,
    `BETTER_AUTH_URL=${process.env.BETTER_AUTH_URL ? (originOk(process.env.BETTER_AUTH_URL) ? "ok" : "INVALID") : "unset(ok)"}`,
  ].join(" ");
}

if (process.env.NODE_ENV === "production") {
  console.log(`[env-doctor] ${envDoctorLine()}`);
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // No remotePatterns on purpose: the site only uses local images.
  // If you add remote images later, whitelist exact hostnames (never "**").
  poweredByHeader: false,
  images: {
    // Uploaded images are served from /api/media/[id]; the optimizer resizes them and caches variants
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    // Image uploads go through Server Actions (2 MB images + form overhead)
    serverActions: { bodySizeLimit: "3mb" },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Only meaningful over HTTPS; browsers ignore it on plain HTTP
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
