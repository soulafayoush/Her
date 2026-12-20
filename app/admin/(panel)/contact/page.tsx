import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettingsRow } from "@/lib/queries/settings";
import { siteSettings as defaults } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const row = await getSettingsRow();
  const c = defaults.contact;
  // First visit: start from the sample values so nothing looks empty
  const values = row ?? {
    phone: c.phone, email: c.email, address: c.address,
    facebook: "", instagram: "", twitter: "", telegram: "", whatsapp: "",
  };

  return (
    <div>
      <AdminTopBar title="معلومات التواصل" />
      <SettingsForm values={values} />
    </div>
  );
}
