"use client";

import { useActionState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { Field, ImageField, inputClass, primaryBtn } from "./fields";
import type { FormState } from "@/app/admin/(panel)/departments/actions";
import type { DepartmentRow } from "@/db/schema";

export function DepartmentForm({ action, department, submitLabel }: { action: (p: FormState, f: FormData) => Promise<FormState>; department?: DepartmentRow; submitLabel: string }) {
  const [state, formAction, pending] = useActionState(action, { message: "" });
  const e = state.errors ?? {};
  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-50 max-w-2xl space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="name" label="اسم القسم" error={e.name}>
          <input id="name" name="name" required defaultValue={department?.name} className={inputClass} />
        </Field>
        <Field id="slug" label="رابط الصفحة (اختياري)" error={e.slug}>
          <input id="slug" name="slug" dir="ltr" placeholder="translation" defaultValue={department?.slug} className={inputClass} />
        </Field>
      </div>
      <Field id="description" label="وصف القسم" error={e.description}>
        <textarea id="description" name="description" rows={4} required defaultValue={department?.description} className={`${inputClass} resize-none`} />
      </Field>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="leader" label="قائدة القسم" error={e.leader}>
          <input id="leader" name="leader" defaultValue={department?.leader} className={inputClass} />
        </Field>
        <Field id="membersCount" label="عدد الأعضاء" error={e.membersCount}>
          <input id="membersCount" name="membersCount" type="number" min={0} defaultValue={department?.membersCount ?? 0} className={inputClass} />
        </Field>
        <Field id="icon" label="الأيقونة" error={e.icon}>
          <select id="icon" name="icon" defaultValue={department?.icon ?? "code"} className={inputClass}>
            <option value="code">برمجة</option>
            <option value="languages">ترجمة ولغات</option>
            <option value="film">مونتاج وفيديو</option>
          </select>
        </Field>
        <Field id="sortOrder" label="الترتيب" error={e.sortOrder}>
          <input id="sortOrder" name="sortOrder" type="number" min={0} defaultValue={department?.sortOrder ?? 0} className={inputClass} />
        </Field>
      </div>
      <ImageField currentUrl={department?.imageId ? `/api/media/${department.imageId}` : undefined} error={e.image} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isPublished" defaultChecked={department?.isPublished ?? true} /> منشور في الموقع
      </label>
      {state.message && <p role="alert" className="text-sm text-red-600">{state.message}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={pending} className={primaryBtn}>{pending ? "جارٍ الحفظ..." : submitLabel}</button>
        <AppLink href="/admin/departments" className="px-8 py-2.5 rounded-full border border-brand-purple/20 text-brand-purple text-sm font-medium hover:bg-brand-purple/5">إلغاء</AppLink>
      </div>
    </form>
  );
}
