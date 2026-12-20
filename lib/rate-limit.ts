import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { appRateLimits } from "@/db/schema";

/**
 * Fixed-window limiter stored in Postgres, so the limit is shared by every server instance.
 * One atomic upsert per call. Returns true when the request is allowed.
 */
export async function allow(key: string, max: number, windowSeconds: number): Promise<boolean> {
  const windowInterval = sql.raw(`interval '${Math.floor(windowSeconds)} seconds'`);
  const [row] = await db
    .insert(appRateLimits)
    .values({ key, count: 1, resetAt: sql`now() + ${windowInterval}` })
    .onConflictDoUpdate({
      target: appRateLimits.key,
      set: {
        count: sql`CASE WHEN ${appRateLimits.resetAt} < now() THEN 1 ELSE ${appRateLimits.count} + 1 END`,
        resetAt: sql`CASE WHEN ${appRateLimits.resetAt} < now() THEN now() + ${windowInterval} ELSE ${appRateLimits.resetAt} END`,
      },
    })
    .returning({ count: appRateLimits.count });

  // Housekeeping without a cron job: about 1% of calls remove long-expired rows.
  // (npm run db:cleanup does the same on a schedule.)
  if (Math.random() < 0.01) void purgeExpiredRateLimits().catch(() => {});

  return row.count <= max;
}

export async function purgeExpiredRateLimits() {
  await db.delete(appRateLimits).where(sql`${appRateLimits.resetAt} < now() - interval '1 hour'`);
}
