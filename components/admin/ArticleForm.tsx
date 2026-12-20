"use client";

import { useActionState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { Field, ImageField, inputClass, primaryBtn } from "./fields";
import type { FormState } from "@/app/admin/(panel)/articles/actions";
import type { ArticleRow } from "@/db/schema";

export function ArticleForm({ action, article, submitLabel }: { action: (p: FormState, f: FormData) => Promise<FormState>; article?: ArticleRow; submitLabel: string }) {
  const [state, formAction, pending] = useActionState(action, { message: "" });
  const e = state.errors ?? {};
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-50 max-w-3xl space-y-5" noValidate>
      <Field id="title" label="عنوان المقال" error={e.title}>
        <input id="title" name="title" required defaultValue={article?.title} className={inputClass} />
      </Field>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="author" label="الكاتبة" error={e.author}>
          <input id="author" name="author" required defaultValue={article?.author} className={inputClass} />
        </Field>
        <Field id="category" label="التصنيف" error={e.category}>
          <input id="category" name="category" defaultValue={article?.category} className={inputClass} />
        </Field>
        <Field id="publishedOn" label="تاريخ النشر" error={e.publishedOn}>
          <input id="publishedOn" name="publishedOn" type="date" required defaultValue={article?.publishedAt.toISOString().slice(0, 10) ?? today} className={inputClass} />
        </Field>
        <Field id="slug" label="رابط المقال (اختياري)" error={e.slug}>
          <input id="slug" name="slug" dir="ltr" defaultValue={article?.slug} className={inputClass} />
        </Field>
      </div>
      <Field id="excerpt" label="ملخص قصير" error={e.excerpt}>
        <textarea id="excerpt" name="excerpt" rows={3} required defaultValue={article?.excerpt} className={`${inputClass} resize-none`} />
      </Field>
      <Field id="content" label="نص المقال (اتركي سطراً فارغاً بين الفقرات)" error={e.content}>
        <textarea id="content" name="content" rows={14} required defaultValue={article?.content} className={`${inputClass} resize-y leading-relaxed`} />
      </Field>
      <ImageField currentUrl={article?.imageId ? `/api/media/${article.imageId}` : undefined} error={e.image} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isPublished" defaultChecked={article?.isPublished ?? true} /> منشور في الموقع
      </label>
      {state.message && <p role="alert" className="text-sm text-red-600">{state.message}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={pending} className={primaryBtn}>{pending ? "جارٍ الحفظ..." : submitLabel}</button>
        <AppLink href="/admin/articles" className="px-8 py-2.5 rounded-full border border-brand-purple/20 text-brand-purple text-sm font-medium hover:bg-brand-purple/5">إلغاء</AppLink>
      </div>
    </form>
  );
}
