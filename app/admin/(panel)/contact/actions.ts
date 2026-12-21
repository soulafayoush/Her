"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { isHttpUrl } from "@/lib/form-utils";
import { logAudit } from "@/lib/audit";

export interface SettingsState {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
}

// Links must be http(s) or empty: never javascript: or data:
const link = z
  .string()
  .trim()
  .max(300)
  .refine((v) => v === "" || isHttpUrl(v), "الرابط يجب أن يبدأ بـ https://");

const schema = z.object({
  phone: z.string().trim().max(40),
  email: z.string().trim().max(254).refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "بريد غير صحيح"),
  address: z.string().trim().max(200),
  facebook: link,
  facebookGroup: link,
  instagram: link,
  twitter: link,
  telegram: link,
  whatsapp: link,
  linkedin: link,
  youtube: link,
});

export async function saveSettings(_prev: SettingsState, formData: FormData): Promise<SettingsState> {
  const session = await requireAdmin();

  const parsed = schema.safeParse(Object.fromEntries(
    ["phone", "email", "address", "facebook", "facebookGroup", "instagram", "twitter", "telegram", "whatsapp", "linkedin", "youtube"].map((k) => [k, formData.get(k) ?? ""])
  ));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
    return { ok: false, message: "تحققي من الحقول.", errors };
  }

  await db
    .insert(siteSettings)
    .values({ id: "main", ...parsed.data })
    .onConflictDoUpdate({ target: siteSettings.id, set: { ...parsed.data, updatedAt: new Date() } });

  await logAudit(session, "update", "settings", "main", "contact info");
  revalidateTag("site-settings");
  revalidatePath("/", "layout");
  return { ok: true, message: "تم الحفظ." };
}
