"use client";

import { useActionState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { Field, ImageField, inputClass, primaryBtn } from "./fields";
import type { FormState } from "@/lib/form-utils";
import type { TeamMemberRow } from "@/db/schema";

export function MemberForm({
  action,
  member,
  backHref,
  submitLabel,
}: {
  action: (p: FormState, f: FormData) => Promise<FormState>;
  member?: TeamMemberRow;
  backHref: string;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, { message: "" });
  const e = state.errors ?? {};
  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-50 max-w-2xl space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="name" label="الاسم" error={e.name}>
          <input id="name" name="name" required defaultValue={member?.name} className={inputClass} />
        </Field>
        <Field id="role" label="الصفة / التخصص" error={e.role}>
          <input id="role" name="role" defaultValue={member?.role} className={inputClass} />
        </Field>
      </div>
      <Field id="bio" label="نبذة (اتركي سطراً فارغاً بين الفقرات)" error={e.bio}>
        <textarea id="bio" name="bio" rows={6} defaultValue={member?.bio} className={`${inputClass} resize-y`} />
      </Field>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Field id="instagram" label="إنستغرام" error={e.instagram}>
          <input id="instagram" name="instagram" dir="ltr" placeholder="https://instagram.com/..." defaultValue={member?.instagram} className={inputClass} />
        </Field>
        <Field id="telegram" label="تيليجرام" error={e.telegram}>
          <input id="telegram" name="telegram" dir="ltr" placeholder="https://t.me/..." defaultValue={member?.telegram} className={inputClass} />
        </Field>
        <Field id="whatsapp" label="واتساب" error={e.whatsapp}>
          <input id="whatsapp" name="whatsapp" dir="ltr" placeholder="https://wa.me/..." defaultValue={member?.whatsapp} className={inputClass} />
        </Field>
      </div>
      <ImageField currentUrl={member?.imageId ? `/api/media/${member.imageId}` : undefined} error={e.image} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <Field id="sortOrder" label="الترتيب" error={e.sortOrder}>
          <input id="sortOrder" name="sortOrder" type="number" min={0} defaultValue={member?.sortOrder ?? 0} className={inputClass} />
        </Field>
        <label className="flex items-center gap-2 text-sm pb-3">
          <input type="checkbox" name="isLeader" defaultChecked={member?.isLeader ?? false} /> قائدة القسم (واحدة فقط، والسابقة تصبح عضوة)
        </label>
      </div>
      {state.message && <p role="alert" className="text-sm text-red-600">{state.message}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={pending} className={primaryBtn}>{pending ? "جارٍ الحفظ..." : submitLabel}</button>
        <AppLink href={backHref} className="px-8 py-2.5 rounded-full border border-brand-purple/20 text-brand-purple text-sm font-medium hover:bg-brand-purple/5">إلغاء</AppLink>
      </div>
    </form>
  );
}
