"use client";

import { useActionState } from "react";
import { Field, inputClass, primaryBtn } from "./fields";
import type { SettingsState } from "@/app/admin/(panel)/contact/actions";
import { saveSettings } from "@/app/admin/(panel)/contact/actions";
import type { SiteSettingsRow } from "@/db/schema";

const fields: { name: Extract<keyof SiteSettingsRow, string>; label: string; placeholder?: string; dir?: "ltr" }[] = [
  { name: "phone", label: "رقم الهاتف", placeholder: "+963...", dir: "ltr" },
  { name: "email", label: "البريد الإلكتروني", placeholder: "info@example.org", dir: "ltr" },
  { name: "address", label: "العنوان" },
  { name: "facebook", label: "رابط فيسبوك", placeholder: "https://facebook.com/...", dir: "ltr" },
  { name: "instagram", label: "رابط إنستغرام", placeholder: "https://instagram.com/...", dir: "ltr" },
  { name: "twitter", label: "رابط إكس (تويتر)", placeholder: "https://x.com/...", dir: "ltr" },
  { name: "telegram", label: "رابط تيليجرام", placeholder: "https://t.me/...", dir: "ltr" },
  { name: "whatsapp", label: "رابط واتساب", placeholder: "https://wa.me/963...", dir: "ltr" },
];

export function SettingsForm({ values }: { values: Partial<SiteSettingsRow> }) {
  const [state, action, pending] = useActionState<SettingsState, FormData>(saveSettings, { ok: false, message: "" });
  const e = state.errors ?? {};

  return (
    <form action={action} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-50 max-w-2xl space-y-4" noValidate>
      {fields.map((f) => (
        <Field key={f.name} id={f.name} label={f.label} error={e[f.name]}>
          <input id={f.name} name={f.name} defaultValue={(values[f.name] as string | undefined) ?? ""} placeholder={f.placeholder} dir={f.dir} className={inputClass} />
        </Field>
      ))}
      <p className="text-xs text-gray-500">اتركي الحقل فارغاً لإخفاء الأيقونة من الموقع.</p>
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className={`text-sm ${state.ok ? "text-green-700" : "text-red-600"}`}>{state.message}</p>
      )}
      <button type="submit" disabled={pending} className={primaryBtn}>{pending ? "جارٍ الحفظ..." : "حفظ"}</button>
    </form>
  );
}
