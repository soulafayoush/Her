"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { services } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { logAudit } from "@/lib/audit";
import { toErrors, isUuid, isInternalPath } from "@/lib/form-utils";

export type { FormState } from "@/lib/form-utils";
import type { FormState } from "@/lib/form-utils";

const ICONS = ["graduation-cap", "heart", "file-text", "book", "headphones"] as const;

const schema = z.object({
  title: z.string().trim().min(2, "العنوان قصير جداً").max(150),
  description: z.string().trim().min(10, "الوصف قصير جداً").max(1000),
  icon: z.enum(ICONS),
  // Internal paths only (e.g. /courses). Empty = "coming soon"
  href: z.string().trim().max(200).refine((v) => v === "" || isInternalPath(v), "مسار داخلي فقط، مثل /courses (بدون // أو رابط خارجي)"),
  sortOrder: z.coerce.number().int().min(0).max(9999),
  isPublished: z.boolean(),
});

const parse = (fd: FormData) =>
  schema.safeParse({
    title: fd.get("title") ?? "",
    description: fd.get("description") ?? "",
    icon: fd.get("icon") ?? "",
    href: fd.get("href") ?? "",
    sortOrder: fd.get("sortOrder") || 0,
    isPublished: fd.get("isPublished") === "on",
  });

const refresh = () => {
  revalidatePath("/services");
  revalidatePath("/");
  revalidatePath("/admin/services");
};

export async function createService(_p: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  const parsed = parse(fd);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };
  const [row] = await db.insert(services).values(parsed.data).returning({ id: services.id });
  await logAudit(session, "create", "service", row.id, parsed.data.title);
  refresh();
  redirect("/admin/services");
}

export async function updateService(id: string, _p: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  if (!isUuid(id)) return { message: "خدمة غير موجودة." };
  const parsed = parse(fd);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };
  await db.update(services).set(parsed.data).where(eq(services.id, id));
  await logAudit(session, "update", "service", id, parsed.data.title);
  refresh();
  redirect("/admin/services");
}

export async function deleteService(fd: FormData) {
  const session = await requireAdmin();
  const id = String(fd.get("id") ?? "");
  if (!isUuid(id)) return;
  const [row] = await db.select({ title: services.title }).from(services).where(eq(services.id, id)).limit(1);
  if (!row) return;
  await db.delete(services).where(eq(services.id, id));
  await logAudit(session, "delete", "service", id, row.title);
  refresh();
}
