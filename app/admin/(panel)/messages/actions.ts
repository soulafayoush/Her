"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { logAudit } from "@/lib/audit";

const isUuid = (v: string) => /^[0-9a-f-]{36}$/i.test(v);

export async function markMessageRead(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) return;
  await db.update(contactMessages).set({ isRead: true }).where(eq(contactMessages.id, id));
  await logAudit(session, "mark_read", "message", id);
  revalidatePath("/admin/messages");
}

export async function deleteMessage(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) return;
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
  await logAudit(session, "delete", "message", id);
  revalidatePath("/admin/messages");
}
