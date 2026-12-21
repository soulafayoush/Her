import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/**
 * DATABASE_URL with self-healing for the most common copy/paste mistakes:
 * surrounding quotes, backticks and stray whitespace never belong in a
 * connection string, so they are stripped before use. Anything still
 * invalid fails here with an actionable message instead of a cryptic
 * "TypeError: Invalid URL" deep inside the driver during `next build`.
 */
const rawUrl = (process.env.DATABASE_URL ?? "").trim();
const url = rawUrl.replace(/^["'`]+|["'`]+$/g, "").trim();

if (!url) {
  throw new Error(
    "DATABASE_URL is not set. On Vercel: Settings → Environment Variables → add DATABASE_URL with the Neon POOLED connection string (postgresql://…)."
  );
}

if (!/^postgres(ql)?:\/\//i.test(url)) {
  throw new Error(
    `DATABASE_URL must start with "postgresql://" (it starts with "${url.slice(0, 14)}…"). Paste the full Neon connection string, without quotes.`
  );
}

let parsedUrl: URL;
try {
  parsedUrl = new URL(url);
} catch {
  throw new Error(
    "DATABASE_URL is not a valid URL — remove quotes, spaces or line breaks and paste the Neon connection string exactly as shown (postgresql://user:password@host/db?sslmode=require)."
  );
}

if (parsedUrl.hostname.endsWith(".neon.tech") && !parsedUrl.hostname.includes("-pooler")) {
  console.warn(
    "[db] DATABASE_URL uses a direct Neon endpoint — on Vercel prefer the POOLED connection string (host contains “-pooler”)."
  );
}

// Reuse one connection pool across hot reloads in dev
const globalForDb = globalThis as unknown as { pgClient?: ReturnType<typeof postgres> };

const client =
  globalForDb.pgClient ??
  postgres(url, {
    // Small pool: serverless platforms run many instances, each with its own pool
    max: Number(process.env.DB_POOL_MAX ?? 5),
    idle_timeout: 20,
    connect_timeout: 10,
    // Required when using a transaction pooler (Supabase pooler / PgBouncer)
    prepare: false,
  });

if (process.env.NODE_ENV !== "production") globalForDb.pgClient = client;

export const db = drizzle(client, { schema });
