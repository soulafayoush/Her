import { Pencil } from "lucide-react";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { AppLink } from "@/components/ui/AppLink";
import { getAllDepartmentsForAdmin } from "@/lib/queries/catalog";
import { deleteDepartment } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminDepartmentsPage() {
  const rows = await getAllDepartmentsForAdmin();
  return (
    <div>
      <AdminTopBar breadcrumb="الأقسام" addButtonLabel="إضافة قسم" addHref="/admin/departments/new" />
      <div className="bg-white rounded-3xl shadow-sm border border-gray-50 divide-y divide-gray-50">
        {rows.length === 0 && <p className="p-8 text-center text-sm text-gray-500">لا توجد أقسام.</p>}
        {rows.map((d) => (
          <div key={d.id} className="flex items-center gap-4 p-5">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-brand-dark">{d.name} {!d.isPublished && <span className="text-xs text-gray-400">(مسودة)</span>}</p>
              <p className="text-xs text-gray-500">{d.leader && `القائدة: ${d.leader} · `}{d.membersCount} عضو · <span dir="ltr">/departments/{d.slug}</span></p>
            </div>
            <AppLink href={`/admin/departments/${d.id}/team`} className="text-xs font-medium text-brand-purple hover:underline">الفريق</AppLink>
            <AppLink href={`/admin/departments/${d.id}`} ariaLabel="تعديل" className="w-9 h-9 rounded-lg bg-brand-purple-light/15 flex items-center justify-center hover:bg-brand-purple-light/25">
              <Pencil className="w-4 h-4 text-brand-purple" />
            </AppLink>
            <form action={deleteDepartment}>
              <input type="hidden" name="id" value={d.id} />
              <DeleteButton label="حذف" confirmMessage={`حذف القسم «${d.name}»؟`} />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
