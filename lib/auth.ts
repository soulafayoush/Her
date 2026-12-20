import { betterAuth } from "better-auth";
import { twoFactor } from "better-auth/plugins";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { parseAdminEmails, isEmailAllowed } from "@/lib/admin-email";

const isProd = process.env.NODE_ENV === "production";
const trustedIpHeader = process.env.TRUSTED_IP_HEADER;

/** Comma-separated list in ADMIN_EMAILS. Only these accounts can register or enter /admin. */
export const adminEmails = () => parseAdminEmails(process.env.ADMIN_EMAILS);
export const isAdminEmail = (email: string | null | undefined) => isEmailAllowed(email, adminEmails());

export const auth = betterAuth({
  appName: "Laha", // shown as the issuer in authenticator apps
  database: drizzleAdapter(db, { provider: "pg", schema }),
  trustedOrigins: [process.env.BETTER_AUTH_URL, process.env.NEXT_PUBLIC_SITE_URL].filter(
    (v): v is string => !!v
  ),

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
