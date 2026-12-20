/**
 * Housekeeping for tables that only grow. Safe to run any time (idempotent).
 *   npm run db:cleanup
 * Schedule it daily/weekly: see .github/workflows/cleanup.yml, or any cron / Vercel Cron.
 */
import { sql } from "drizzle-orm";
import { db } from "../db";

async function run(label: string, query: ReturnType<typeof sql>) {
  const res = await db.execute(query);
  console.log(`${label}: ${"count" in res ? res.count : "done"}`);
}

async function main() {
  await run("expired app rate limits", sql`DELETE FROM app_rate_limits WHERE reset_at < now() - interval '1 hour'`);
  await run(
    "old auth rate limits (>1 day)",
    sql`DELETE FROM rate_limit WHERE last_request < (extract(epoch from now() - interval '1 day') * 1000)::bigint`
  );
  await run("expired sessions", sql`DELETE FROM session WHERE expires_at < now()`);
  await run("expired verifications", sql`DELETE FROM verification WHERE expires_at < now()`);
  // Uploaded images that no record points to (failed saves, replaced images): kept 1 day as a grace period
  await run(
    "orphan images",
    sql`DELETE FROM media m
        WHERE m.created_at < now() - interval '1 day'
          AND NOT EXISTS (SELECT 1 FROM courses c WHERE c.image_id = m.id)
          AND NOT EXISTS (SELECT 1 FROM articles a WHERE a.image_id = m.id)
          AND NOT EXISTS (SELECT 1 FROM departments d WHERE d.image_id = m.id)
          AND NOT EXISTS (SELECT 1 FROM team_members t WHERE t.image_id = m.id)`
  );
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
