import { notFound } from "next/navigation";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { MemberForm } from "@/components/admin/MemberForm";
import { getMemberById } from "@/lib/queries/catalog";
import { updateMember } from "../actions";

export default async function EditMemberPage({ params }: { params: Promise<{ id: string; memberId: string }> }) {
  const { id, memberId } = await params;
  const member = await getMemberById(memberId);
  if (!member || member.departmentId !== id) return notFound();
  return (
    <div>
      <AdminTopBar breadcrumb="الأقسام / الفريق / تعديل" />
      <MemberForm action={updateMember.bind(null, member.id)} member={member} backHref={`/admin/departments/${id}/team`} submitLabel="حفظ التعديلات" />
    </div>
  );
}
