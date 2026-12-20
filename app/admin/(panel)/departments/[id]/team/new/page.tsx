import { notFound } from "next/navigation";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { MemberForm } from "@/components/admin/MemberForm";
import { getDepartmentById } from "@/lib/queries/catalog";
import { createMember } from "../actions";

export default async function NewMemberPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dept = await getDepartmentById(id);
  if (!dept) return notFound();
  return (
    <div>
      <AdminTopBar breadcrumb={`الأقسام / ${dept.name} / إضافة عضوة`} />
      <MemberForm action={createMember.bind(null, dept.id)} backHref={`/admin/departments/${dept.id}/team`} submitLabel="إضافة" />
    </div>
  );
}
