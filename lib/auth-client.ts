"use client";

import { createAuthClient } from "better-auth/react";
import { twoFactorClient } from "better-auth/client/plugins";
import { normalizeOrigin } from "@/lib/site-url";

/**
 * Explicit, normalized baseURL for the auth client.
 *
 * Why: the client library resolves the base URL itself and reads the raw
 * BETTER_AUTH_URL env value — if it is set to anything unparseable the
 * internal `new URL()` throws and the whole Next.js build fails during
 * prerender. normalizeOrigin() returns only values that really parse as
 * URLs (undefined otherwise), which makes better-auth fall back to
 * window.location.origin safely.
 */
function clientBaseURL(): string | undefined {
  const env = typeof process !== "undefined" ? process.env : undefined;
  const normalized = normalizeOrigin(env?.BETTER_AUTH_URL) ?? normalizeOrigin(env?.NEXT_PUBLIC_SITE_URL);
  if (normalized) return normalized;
  // Raw env var is set but unusable. better-auth's client reads the raw value
  // itself when baseURL is undefined and throws BetterAuthError("Invalid base
  // URL") during prerender — so hand it a guaranteed-valid origin instead:
  // the live origin in the browser, the Vercel deployment URL, then localhost.
  const rawSet = !!(env?.BETTER_AUTH_URL?.trim() || env?.NEXT_PUBLIC_SITE_URL?.trim());
  if (!rawSet) return undefined; // unset: better-auth's own same-origin default
  if (typeof window !== "undefined") return window.location.origin;
  const vercel = env?.VERCEL_URL ? normalizeOrigin(`https://${env.VERCEL_URL}`) : undefined;
  return vercel ?? "http://localhost:3000";
}

export const authClient = createAuthClient({
  baseURL: clientBaseURL(),
  plugins: [
    twoFactorClient({
      // After a correct password, users with 2FA must enter their code
      onTwoFactorRedirect() {
        window.location.href = "/admin/two-factor";
      },
    }),
  ],
});
