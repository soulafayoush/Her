"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { courses } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { logAudit } from "@/lib/audit";
import { deleteMedia } from "@/lib/media";
import { resolveImageChange, finishImageChange } from "@/lib/image-change";

import { toErrors, isUuid, isRealDate, isUniqueViolation, type FormState } from "@/lib/form-utils";
export type CourseFormState = FormState;

const schema = z.object({
  title: z.string().trim().min(3, "اسم الدورة قصير جداً").max(200),
  instructor: z.string().trim().min(2, "اسم المدربة مطلوب").max(120),
  subtitle: z.string().trim().max(200).default(""),
  category: z.string().trim().min(1).max(80).default("ورشة تدريبية"),
  duration: z.string().trim().max(120).default(""),
  startsOn: z.string().refine(isRealDate, "تاريخ غير صحيح"),
  description: z.string().trim().min(10, "الوصف قصير جداً").max(5000),
  registrationOpen: z.boolean(),
  isPublished: z.boolean(),
});

function parse(formData: FormData) {
  return schema.safeParse({
    title: formData.get("title") ?? "",
    instructor: formData.get("instructor") ?? "",
    subtitle: formData.get("subtitle") ?? "",
    category: formData.get("category") || undefined,
    duration: formData.get("duration") ?? "",
    startsOn: formData.get("startsOn") ?? "",
    description: formData.get("description") ?? "",
    registrationOpen: formData.get("registrationOpen") === "on",
    isPublished: formData.get("isPublished") === "on",
  });
}

function refresh() {
  revalidatePath("/courses");
  revalidatePath("/admin/courses");
}

export async function createCourse(_prev: CourseFormState, formData: FormData): Promise<CourseFormState> {
  const session = await requireAdmin();
  const parsed = parse(formData);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };

  const img = await resolveImageChange(formData);
  if (!img.ok) return { message: "تحققي من الحقول.", errors: { image: img.error } };

  try {
    const [row] = await db.insert(courses).values({ ...parsed.data, imageId: img.imageId }).returning({ id: courses.id });
    await logAudit(session, "create", "course", row.id, parsed.data.title);
  } catch (err) {
    await finishImageChange(img, null, false); // no orphan file when the insert fails
    console.error("createCourse failed", err instanceof Error ? err.message : "unknown");
    return { message: "تعذّر الحفظ، حاولي مرة أخرى." };
  }
  refresh();
  redirect("/admin/courses");
}

export async function updateCourse(id: string, _prev: CourseFormState, formData: FormData): Promise<CourseFormState> {
  const session = await requireAdmin();
  if (!isUuid(id)) return { message: "الدورة غير موجودة." };
  const parsed = parse(formData);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };

  const [existing] = await db.select({ imageId: courses.imageId }).from(courses).where(eq(courses.id, id)).limit(1);
  if (!existing) return { message: "الدورة غير موجودة." };

  const img = await resolveImageChange(formData, existing.imageId);
  if (!img.ok) return { message: "تحققي من الحقول.", errors: { image: img.error } };

  try {
    await db.update(courses).set({ ...parsed.data, imageId: img.imageId, updatedAt: new Date() }).where(eq(courses.id, id));
  } catch (err) {
    await finishImageChange(img, existing.imageId, false);
    console.error("updateCourse failed", isUniqueViolation(err) ? "unique violation" : err instanceof Error ? err.message : "unknown");
    return { message: "تعذّر الحفظ، حاولي مرة أخرى." };
  }
  await finishImageChange(img, existing.imageId, true);
  await logAudit(session, "update", "course", id, parsed.data.title);
  refresh();
  redirect("/admin/courses");
}

export async function deleteCourse(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) return;
  const [row] = await db.select({ title: courses.title, imageId: courses.imageId }).from(courses).where(eq(courses.id, id)).limit(1);
  if (!row) return;
  await db.delete(courses).where(eq(courses.id, id));
  await deleteMedia(row.imageId);
  await logAudit(session, "delete", "course", id, row.title);
  refresh();
}
