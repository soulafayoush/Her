"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, ne } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { teamMembers, departments } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { logAudit } from "@/lib/audit";
import { deleteMedia } from "@/lib/media";
import { resolveImageChange, finishImageChange } from "@/lib/image-change";
import { toErrors, isUuid, isHttpUrl, isUniqueViolation, type FormState } from "@/lib/form-utils";

export type { FormState } from "@/lib/form-utils";

const link = z.string().trim().max(300).refine((v) => v === "" || isHttpUrl(v), "الرابط يجب أن يبدأ بـ https://");

const schema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جداً").max(120),
  role: z.string().trim().max(120),
  bio: z.string().trim().max(3000),
  isLeader: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(9999),
  instagram: link,
  telegram: link,
  whatsapp: link,
});

const parse = (fd: FormData) =>
  schema.safeParse({
    name: fd.get("name") ?? "",
    role: fd.get("role") ?? "",
    bio: fd.get("bio") ?? "",
    isLeader: fd.get("isLeader") === "on",
    sortOrder: fd.get("sortOrder") || 0,
    instagram: fd.get("instagram") ?? "",
    telegram: fd.get("telegram") ?? "",
    whatsapp: fd.get("whatsapp") ?? "",
  });

const refresh = (departmentId: string) => {
  revalidatePath("/departments/[slug]", "page");
  revalidatePath(`/admin/departments/${departmentId}/team`);
};

export async function createMember(departmentId: string, _p: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  if (!isUuid(departmentId)) return { message: "قسم غير موجود." };
  const [dept] = await db.select({ id: departments.id }).from(departments).where(eq(departments.id, departmentId)).limit(1);
  if (!dept) return { message: "قسم غير موجود." };

  const parsed = parse(fd);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };

  const img = await resolveImageChange(fd);
  if (!img.ok) return { message: "تحققي من الحقول.", errors: { image: img.error } };

  try {
    const id = await db.transaction(async (tx) => {
      // A department has one leader: promoting this member demotes the previous one
      if (parsed.data.isLeader) {
        await tx.update(teamMembers).set({ isLeader: false }).where(and(eq(teamMembers.departmentId, departmentId), eq(teamMembers.isLeader, true)));
      }
      const [row] = await tx.insert(teamMembers).values({ ...parsed.data, departmentId, imageId: img.imageId }).returning({ id: teamMembers.id });
      return row.id;
    });
    await logAudit(session, "create", "team_member", id, parsed.data.name);
  } catch (err) {
    await finishImageChange(img, null, false);
    console.error("createMember failed", isUniqueViolation(err) ? "unique violation" : err instanceof Error ? err.message : "unknown");
    return { message: "تعذّر الحفظ، حاولي مرة أخرى." };
  }
  refresh(departmentId);
  redirect(`/admin/departments/${departmentId}/team`);
}

export async function updateMember(id: string, _p: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  if (!isUuid(id)) return { message: "عضو غير موجود." };
  const [existing] = await db.select().from(teamMembers).where(eq(teamMembers.id, id)).limit(1);
  if (!existing) return { message: "عضو غير موجود." };

  const parsed = parse(fd);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };

  const img = await resolveImageChange(fd, existing.imageId);
  if (!img.ok) return { message: "تحققي من الحقول.", errors: { image: img.error } };

  try {
    await db.transaction(async (tx) => {
      if (parsed.data.isLeader) {
        await tx
          .update(teamMembers)
          .set({ isLeader: false })
          .where(and(eq(teamMembers.departmentId, existing.departmentId), eq(teamMembers.isLeader, true), ne(teamMembers.id, id)));
      }
      await tx.update(teamMembers).set({ ...parsed.data, imageId: img.imageId }).where(eq(teamMembers.id, id));
    });
  } catch (err) {
    await finishImageChange(img, existing.imageId, false);
    console.error("updateMember failed", err instanceof Error ? err.message : "unknown");
    return { message: "تعذّر الحفظ، حاولي مرة أخرى." };
  }
  await finishImageChange(img, existing.imageId, true);
  await logAudit(session, "update", "team_member", id, parsed.data.name);
  refresh(existing.departmentId);
  redirect(`/admin/departments/${existing.departmentId}/team`);
}

export async function deleteMember(fd: FormData) {
  const session = await requireAdmin();
  const id = String(fd.get("id") ?? "");
  if (!isUuid(id)) return;
  const [row] = await db.select().from(teamMembers).where(eq(teamMembers.id, id)).limit(1);
  if (!row) return;
  await db.delete(teamMembers).where(eq(teamMembers.id, id));
  await deleteMedia(row.imageId);
  await logAudit(session, "delete", "team_member", id, row.name);
  refresh(row.departmentId);
}
