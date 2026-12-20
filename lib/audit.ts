import "server-only";
import { db } from "@/db";
import { auditLog } from "@/db/schema";

interface Actor {
  user: { id: string; email: string };
}

/** Record who changed what. Never throws: an audit failure must not break the admin action. */
export async function logAudit(
  session: Actor,
  action: "create" | "update" | "delete" | "mark_read",
  entity: string,
  entityId: string,
  summary = ""
) {
  try {
    await db.insert(auditLog).values({
      userId: session.user.id,
      userEmail: session.user.email,
      action,
      entity,
      entityId,
      summary: summary.slice(0, 300),
    });
  } catch (err) {
    console.error("audit log failed", err instanceof Error ? err.message : "unknown");
  }
}
