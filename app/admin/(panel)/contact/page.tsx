import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettingsRow } from "@/lib/queries/settings";
import { siteSettings as defaults } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const row = await getSettingsRow();
  const c = defaults.contact;
  // First visit: start from the official values so nothing looks empty
  const values = row ?? {
    phone: c.phone, email: c.email, address: c.address,
    facebook: c.social.facebook ?? "", facebookGroup: c.social.facebookGroup ?? "",
    instagram: c.social.instagram ?? "", twitter: c.social.twitter ?? "",
    telegram: c.social.telegram ?? "", whatsapp: c.social.whatsapp ?? "",
    linkedin: c.social.linkedin ?? "", youtube: c.social.youtube ?? "",
  };

  return (
    <div>
      <AdminTopBar title="معلومات التواصل" />
      <SettingsForm values={values} />
    </div>
  );
}
