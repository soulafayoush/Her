"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { departments, teamMembers } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { logAudit } from "@/lib/audit";
import { deleteMedia } from "@/lib/media";
import { resolveImageChange, finishImageChange } from "@/lib/image-change";
import { toErrors, isUuid, slugify, isUniqueViolation } from "@/lib/form-utils";

export type { FormState } from "@/lib/form-utils";
import type { FormState } from "@/lib/form-utils";

const schema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جداً").max(120),
  slug: z.string().trim().max(80),
  description: z.string().trim().min(10, "الوصف قصير جداً").max(1000),
  icon: z.enum(["code", "languages", "film"]),
  leader: z.string().trim().max(120),
  membersCount: z.coerce.number().int().min(0).max(1000),
  sortOrder: z.coerce.number().int().min(0).max(9999),
  isPublished: z.boolean(),
});

const parse = (fd: FormData) =>
  schema.safeParse({
    name: fd.get("name") ?? "",
    slug: fd.get("slug") ?? "",
    description: fd.get("description") ?? "",
    icon: fd.get("icon") ?? "",
    leader: fd.get("leader") ?? "",
    membersCount: fd.get("membersCount") || 0,
    sortOrder: fd.get("sortOrder") || 0,
    isPublished: fd.get("isPublished") === "on",
  });

const refresh = () => {
  revalidatePath("/departments");
  revalidatePath("/departments/[slug]", "page");
  revalidatePath("/join");
  revalidatePath("/");
  revalidatePath("/admin/departments");
};

export async function createDepartment(_p: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  const parsed = parse(fd);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };

  const img = await resolveImageChange(fd);
  if (!img.ok) return { message: "تحققي من الحقول.", errors: { image: img.error } };
  const imageId = img.imageId;

  const slug = slugify(parsed.data.slug || parsed.data.name);
  try {
    const [row] = await db.insert(departments).values({ ...parsed.data, slug, imageId }).returning({ id: departments.id });
    await logAudit(session, "create", "department", row.id, parsed.data.name);
  } catch (err) {
    await finishImageChange(img, null, false);
    if (isUniqueViolation(err)) return { message: "تحققي من الحقول.", errors: { slug: "هذا الرابط مستخدم، اختاري غيره." } };
    throw err;
  }
  refresh();
  redirect("/admin/departments");
}

export async function updateDepartment(id: string, _p: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  if (!isUuid(id)) return { message: "قسم غير موجود." };
  const parsed = parse(fd);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };

  const [existing] = await db.select({ imageId: departments.imageId }).from(departments).where(eq(departments.id, id)).limit(1);
  if (!existing) return { message: "قسم غير موجود." };

  const img = await resolveImageChange(fd, existing.imageId);
  if (!img.ok) return { message: "تحققي من الحقول.", errors: { image: img.error } };
  const imageId = img.imageId;

  const slug = slugify(parsed.data.slug || parsed.data.name);
  try {
    await db.update(departments).set({ ...parsed.data, slug, imageId }).where(eq(departments.id, id));
  } catch (err) {
    await finishImageChange(img, existing.imageId, false);
    if (isUniqueViolation(err)) return { message: "تحققي من الحقول.", errors: { slug: "هذا الرابط مستخدم، اختاري غيره." } };
    throw err;
  }
  await finishImageChange(img, existing.imageId, true);
  await logAudit(session, "update", "department", id, parsed.data.name);
  refresh();
  redirect("/admin/departments");
}

export async function deleteDepartment(fd: FormData) {
  const session = await requireAdmin();
  const id = String(fd.get("id") ?? "");
  if (!isUuid(id)) return;
  const [row] = await db.select({ name: departments.name, imageId: departments.imageId }).from(departments).where(eq(departments.id, id)).limit(1);
  if (!row) return;
  const memberImages = await db.select({ imageId: teamMembers.imageId }).from(teamMembers).where(eq(teamMembers.departmentId, id));
  await db.delete(departments).where(eq(departments.id, id)); // members are removed by ON DELETE CASCADE
  await deleteMedia(row.imageId);
  for (const m of memberImages) await deleteMedia(m.imageId);
  await logAudit(session, "delete", "department", id, row.name);
  refresh();
}
