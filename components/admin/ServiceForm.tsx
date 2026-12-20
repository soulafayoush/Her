"use client";

import { useActionState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { Field, inputClass, primaryBtn } from "./fields";
import type { FormState } from "@/app/admin/(panel)/services/actions";
import type { ServiceRow } from "@/db/schema";

const icons = [
  ["graduation-cap", "قبعة تخرج (دورات)"],
  ["heart", "قلب (استشارات)"],
  ["file-text", "ملف (مجلة)"],
  ["book", "كتاب"],
  ["headphones", "سماعات (صوتيات)"],
];

export function ServiceForm({ action, service, submitLabel }: { action: (p: FormState, f: FormData) => Promise<FormState>; service?: ServiceRow; submitLabel: string }) {
  const [state, formAction, pending] = useActionState(action, { message: "" });
  const e = state.errors ?? {};
  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-50 max-w-2xl space-y-5" noValidate>
      <Field id="title" label="اسم الخدمة" error={e.title}>
        <input id="title" name="title" required defaultValue={service?.title} className={inputClass} />
      </Field>
      <Field id="description" label="الوصف" error={e.description}>
        <textarea id="description" name="description" rows={4} required defaultValue={service?.description} className={`${inputClass} resize-none`} />
      </Field>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="icon" label="الأيقونة" error={e.icon}>
          <select id="icon" name="icon" defaultValue={service?.icon ?? "graduation-cap"} className={inputClass}>
            {icons.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </Field>
        <Field id="href" label="الرابط الداخلي (اختياري)" error={e.href}>
          <input id="href" name="href" dir="ltr" placeholder="/courses" defaultValue={service?.href} className={inputClass} />
        </Field>
      </div>
      <Field id="sortOrder" label="الترتيب (الأصغر أولاً)" error={e.sortOrder}>
        <input id="sortOrder" name="sortOrder" type="number" min={0} defaultValue={service?.sortOrder ?? 0} className={inputClass} />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isPublished" defaultChecked={service?.isPublished ?? true} /> منشورة في الموقع
      </label>
      {state.message && <p role="alert" className="text-sm text-red-600">{state.message}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={pending} className={primaryBtn}>{pending ? "جارٍ الحفظ..." : submitLabel}</button>
        <AppLink href="/admin/services" className="px-8 py-2.5 rounded-full border border-brand-purple/20 text-brand-purple text-sm font-medium hover:bg-brand-purple/5">إلغاء</AppLink>
      </div>
    </form>
  );
}
