import { Pencil } from "lucide-react";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { AppLink } from "@/components/ui/AppLink";
import { getAllServicesForAdmin } from "@/lib/queries/catalog";
import { deleteService } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const rows = await getAllServicesForAdmin();
  return (
    <div>
      <AdminTopBar breadcrumb="الخدمات" addButtonLabel="إضافة خدمة" addHref="/admin/services/new" />
      <div className="bg-white rounded-3xl shadow-sm border border-gray-50 divide-y divide-gray-50">
        {rows.length === 0 && <p className="p-8 text-center text-sm text-gray-500">لا توجد خدمات.</p>}
        {rows.map((s) => (
          <div key={s.id} className="flex items-center gap-4 p-5">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-brand-dark">{s.title} {!s.isPublished && <span className="text-xs text-gray-400">(مسودة)</span>}</p>
              <p className="text-xs text-gray-500 line-clamp-1">{s.description}</p>
            </div>
            <AppLink href={`/admin/services/${s.id}`} ariaLabel="تعديل" className="w-9 h-9 rounded-lg bg-brand-purple-light/15 flex items-center justify-center hover:bg-brand-purple-light/25">
              <Pencil className="w-4 h-4 text-brand-purple" />
            </AppLink>
            <form action={deleteService}>
              <input type="hidden" name="id" value={s.id} />
              <DeleteButton label="حذف" confirmMessage={`حذف الخدمة «${s.title}»؟`} />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
