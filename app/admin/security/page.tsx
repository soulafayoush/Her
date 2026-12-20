import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/dal";
import { SecuritySettings } from "@/components/admin/SecuritySettings";

export const metadata = { title: "الأمان" };

// Lives outside the (panel) group on purpose: admins without 2FA must be able to reach it
export default async function SecurityPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return <SecuritySettings twoFactorEnabled={!!session.user.twoFactorEnabled} email={session.user.email} />;
}
