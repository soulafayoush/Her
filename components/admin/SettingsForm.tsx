"use client";

import { useActionState } from "react";
import { Field, inputClass, primaryBtn } from "./fields";
import type { SettingsState } from "@/app/admin/(panel)/contact/actions";
import { saveSettings } from "@/app/admin/(panel)/contact/actions";
import type { SiteSettingsRow } from "@/db/schema";

interface SettingsField {
  name: Extract<keyof SiteSettingsRow, string>;
  label: string;
  placeholder?: string;
  dir?: "ltr";
}

/** Rendered as a section heading whenever the value changes */
const fields: (SettingsField & { section?: string })[] = [
  { name: "phone", label: "رقم الهاتف", placeholder: "+963...", dir: "ltr", section: "معلومات التواصل" },
  { name: "email", label: "البريد الإلكتروني", placeholder: "info@example.org", dir: "ltr" },
  { name: "address", label: "العنوان" },
  { name: "facebook", label: "فيسبوك — الصفحة", placeholder: "https://facebook.com/HerInitiative.Syria22", dir: "ltr", section: "روابط التواصل الاجتماعي" },
  { name: "facebookGroup", label: "فيسبوك — المجموعة", placeholder: "https://facebook.com/groups/...", dir: "ltr" },
  { name: "instagram", label: "إنستغرام", placeholder: "https://instagram.com/her.initiative.official", dir: "ltr" },
  { name: "telegram", label: "تيليجرام — القناة", placeholder: "https://t.me/Her_initiative", dir: "ltr" },
  { name: "whatsapp", label: "واتساب — القناة", placeholder: "https://whatsapp.com/channel/...", dir: "ltr" },
  { name: "linkedin", label: "لينكد إن", placeholder: "https://linkedin.com/company/...", dir: "ltr" },
  { name: "youtube", label: "يوتيوب", placeholder: "https://youtube.com/@...", dir: "ltr" },
  { name: "twitter", label: "إكس (تويتر) — اختياري", placeholder: "https://x.com/...", dir: "ltr" },
];

export function SettingsForm({ values }: { values: Partial<SiteSettingsRow> }) {
  const [state, action, pending] = useActionState<SettingsState, FormData>(saveSettings, { ok: false, message: "" });
  const e = state.errors ?? {};

  return (
    <form action={action} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-50 max-w-2xl space-y-4" noValidate>
      {fields.map((f) => (
        <div key={f.name}>
          {f.section && (
            <h3 className="text-base font-bold text-brand-purple pt-4 pb-1 border-b border-brand-purple/10 mb-4">
              {f.section}
            </h3>
          )}
          <Field id={f.name} label={f.label} error={e[f.name]}>
            <input id={f.name} name={f.name} defaultValue={(values[f.name] as string | undefined) ?? ""} placeholder={f.placeholder} dir={f.dir} className={inputClass} />
          </Field>
        </div>
      ))}
      <p className="text-xs text-gray-500">اتركي الحقل فارغاً لإخفاء الأيقونة من الموقع.</p>
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className={`text-sm ${state.ok ? "text-green-700" : "text-red-600"}`}>{state.message}</p>
      )}
      <button type="submit" disabled={pending} className={primaryBtn}>{pending ? "جارٍ الحفظ..." : "حفظ"}</button>
    </form>
  );
}
