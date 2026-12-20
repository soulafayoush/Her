"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { logAudit } from "@/lib/audit";
import { deleteMedia } from "@/lib/media";
import { resolveImageChange, finishImageChange } from "@/lib/image-change";
import { toErrors, isUuid, slugify, isUniqueViolation, isRealDate } from "@/lib/form-utils";

export type { FormState } from "@/lib/form-utils";
import type { FormState } from "@/lib/form-utils";

const schema = z.object({
  title: z.string().trim().min(3, "العنوان قصير جداً").max(200),
  slug: z.string().trim().max(80),
  excerpt: z.string().trim().min(10, "الملخص قصير جداً").max(500),
  content: z.string().trim().min(20, "المحتوى قصير جداً").max(50000),
  author: z.string().trim().min(2, "اسم الكاتبة مطلوب").max(120),
  category: z.string().trim().max(80),
  publishedOn: z.string().refine(isRealDate, "تاريخ غير صحيح"),
  isPublished: z.boolean(),
});

const parse = (fd: FormData) =>
  schema.safeParse({
    title: fd.get("title") ?? "",
    slug: fd.get("slug") ?? "",
    excerpt: fd.get("excerpt") ?? "",
    content: fd.get("content") ?? "",
    author: fd.get("author") ?? "",
    category: fd.get("category") ?? "",
    publishedOn: fd.get("publishedOn") ?? "",
    isPublished: fd.get("isPublished") === "on",
  });

const refresh = () => {
  revalidatePath("/articles");
  revalidatePath("/articles/[slug]", "page");
  revalidatePath("/articles/page/[page]", "page"); // pages 2+ of the list
  revalidatePath("/admin/articles");
};

function values(d: z.infer<typeof schema>, imageId: string | null) {
  const { publishedOn, slug, ...rest } = d;
  return { ...rest, slug: slugify(slug || d.title), imageId, publishedAt: new Date(`${publishedOn}T12:00:00Z`) };
}

export async function createArticle(_p: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  const parsed = parse(fd);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };

  const img = await resolveImageChange(fd);
  if (!img.ok) return { message: "تحققي من الحقول.", errors: { image: img.error } };
  const imageId = img.imageId;

  try {
    const [row] = await db.insert(articles).values(values(parsed.data, imageId)).returning({ id: articles.id });
    await logAudit(session, "create", "article", row.id, parsed.data.title);
  } catch (err) {
    await finishImageChange(img, null, false);
    if (isUniqueViolation(err)) return { message: "تحققي من الحقول.", errors: { slug: "هذا الرابط مستخدم، اختاري غيره." } };
    throw err;
  }
  refresh();
  redirect("/admin/articles");
}

export async function updateArticle(id: string, _p: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  if (!isUuid(id)) return { message: "مقال غير موجود." };
  const parsed = parse(fd);
  if (!parsed.success) return { message: "تحققي من الحقول.", errors: toErrors(parsed.error.issues) };

  const [existing] = await db.select({ imageId: articles.imageId }).from(articles).where(eq(articles.id, id)).limit(1);
  if (!existing) return { message: "مقال غير موجود." };

  const img = await resolveImageChange(fd, existing.imageId);
  if (!img.ok) return { message: "تحققي من الحقول.", errors: { image: img.error } };
  const imageId = img.imageId;

  try {
    await db.update(articles).set(values(parsed.data, imageId)).where(eq(articles.id, id));
  } catch (err) {
    await finishImageChange(img, existing.imageId, false);
    if (isUniqueViolation(err)) return { message: "تحققي من الحقول.", errors: { slug: "هذا الرابط مستخدم، اختاري غيره." } };
    throw err;
  }
  await finishImageChange(img, existing.imageId, true);
  await logAudit(session, "update", "article", id, parsed.data.title);
  refresh();
  redirect("/admin/articles");
}

export async function deleteArticle(fd: FormData) {
  const session = await requireAdmin();
  const id = String(fd.get("id") ?? "");
  if (!isUuid(id)) return;
  const [row] = await db.select({ title: articles.title, imageId: articles.imageId }).from(articles).where(eq(articles.id, id)).limit(1);
  if (!row) return;
  await db.delete(articles).where(eq(articles.id, id));
  await deleteMedia(row.imageId);
  await logAudit(session, "delete", "article", id, row.title);
  refresh();
}
