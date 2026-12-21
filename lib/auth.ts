import { betterAuth } from "better-auth";
import { twoFactor } from "better-auth/plugins";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { parseAdminEmails, isEmailAllowed } from "@/lib/admin-email";
import { normalizeOrigin } from "@/lib/site-url";

const isProd = process.env.NODE_ENV === "production";
const trustedIpHeader = process.env.TRUSTED_IP_HEADER;

/**
 * better-auth falls back to reading the raw BETTER_AUTH_URL env value itself
 * when baseURL is undefined — and it throws BetterAuthError("Invalid base
 * URL") at build time if that raw value is malformed. So we must never leave
 * baseURL undefined while the env var is set: pass our normalized value when
 * usable, otherwise any guaranteed-valid URL (the Vercel deployment URL,
 * then localhost) so better-auth never has to read the raw value.
 */
const rawAuthUrlSet = !!(process.env.BETTER_AUTH_URL?.trim() || process.env.NEXT_PUBLIC_SITE_URL?.trim());
const vercelFallback = process.env.VERCEL_URL ? normalizeOrigin(`https://${process.env.VERCEL_URL}`) : undefined;
const resolvedBaseURL =
  normalizeOrigin(process.env.BETTER_AUTH_URL) ??
  normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
  vercelFallback ??
  (rawAuthUrlSet ? "http://localhost:3000" : undefined);

/** Comma-separated list in ADMIN_EMAILS. Only these accounts can register or enter /admin. */
export const adminEmails = () => parseAdminEmails(process.env.ADMIN_EMAILS);
export const isAdminEmail = (email: string | null | undefined) => isEmailAllowed(email, adminEmails());

export const auth = betterAuth({
  appName: "Laha", // shown as the issuer in authenticator apps
  database: drizzleAdapter(db, { provider: "pg", schema }),
  // Explicit normalized baseURL wins over the raw (possibly malformed) env value —
  // see resolvedBaseURL above for why it must never fall back to the raw env.
  baseURL: resolvedBaseURL,
  // Tolerates values without https:// so a malformed env var can never break auth init
  trustedOrigins: [
    normalizeOrigin(process.env.BETTER_AUTH_URL),
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL),
  ].filter((v): v is string => !!v),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 12,
  },

  // Admin sessions: 8 hours absolute, refreshed at most every 30 minutes
  session: {
    expiresIn: 60 * 60 * 8,
    updateAge: 60 * 30,
  },

  // Brute-force protection, stored in Postgres so it works with many instances
  rateLimit: {
    enabled: true, // also in development, so it can be tested
    storage: "database",
    window: 60,
    max: 60,
    customRules: {
      "/sign-in/email": { window: 300, max: 5 },
      "/two-factor/*": { window: 300, max: 5 },
    },
  },

  advanced: {
    useSecureCookies: isProd, // Secure flag: requires HTTPS in production
    ...(trustedIpHeader ? { ipAddress: { ipAddressHeaders: [trustedIpHeader] } } : {}),
  },

  // Public registration is effectively closed: only allowlisted emails can create an account
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (!isAdminEmail(user.email)) {
            throw new Error("Registration is closed");
          }
          return { data: user };
        },
      },
    },
  },

  // nextCookies must be last. It needs a Next.js request scope, so CLI scripts (AUTH_SCRIPT=1) skip it.
  plugins: process.env.AUTH_SCRIPT ? [twoFactor()] : [twoFactor(), nextCookies()],
});
