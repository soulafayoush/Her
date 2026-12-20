import { notFound } from "next/navigation";
import { Pencil } from "lucide-react";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { AppLink } from "@/components/ui/AppLink";
import { getDepartmentById, getMembersForAdmin } from "@/lib/queries/catalog";
import { deleteMember } from "./actions";

export const dynamic = "force-dynamic";

export default async function DepartmentTeamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dept = await getDepartmentById(id);
  if (!dept) return notFound();
  const members = await getMembersForAdmin(dept.id);

  return (
    <div>
      <AdminTopBar breadcrumb={`الأقسام / ${dept.name} / الفريق`} addButtonLabel="إضافة عضوة" addHref={`/admin/departments/${dept.id}/team/new`} />
      <div className="bg-white rounded-3xl shadow-sm border border-gray-50 divide-y divide-gray-50">
        {members.length === 0 && <p className="p-8 text-center text-sm text-gray-500">لا يوجد أعضاء بعد.</p>}
        {members.map((m) => (
          <div key={m.id} className="flex items-center gap-4 p-5">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-brand-dark">
                {m.name} {m.isLeader && <span className="text-xs text-brand-purple bg-brand-purple/10 rounded-full px-2 py-0.5 mr-1">قائدة</span>}
              </p>
              <p className="text-xs text-gray-500">{m.role}</p>
            </div>
            <AppLink href={`/admin/departments/${dept.id}/team/${m.id}`} ariaLabel="تعديل" className="w-9 h-9 rounded-lg bg-brand-purple-light/15 flex items-center justify-center hover:bg-brand-purple-light/25">
              <Pencil className="w-4 h-4 text-brand-purple" />
            </AppLink>
            <form action={deleteMember}>
              <input type="hidden" name="id" value={m.id} />
              <DeleteButton label="حذف" confirmMessage={`حذف «${m.name}» من الفريق؟`} />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
