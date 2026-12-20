import { Pencil } from "lucide-react";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { AppLink } from "@/components/ui/AppLink";
import { getAllArticlesForAdmin } from "@/lib/queries/catalog";
import { formatArabicDate } from "@/lib/utils";
import { deleteArticle } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const rows = await getAllArticlesForAdmin();
  return (
    <div>
      <AdminTopBar breadcrumb="المقالات" addButtonLabel="إضافة مقال" addHref="/admin/articles/new" />
      <div className="bg-white rounded-3xl shadow-sm border border-gray-50 divide-y divide-gray-50">
        {rows.length === 0 && <p className="p-8 text-center text-sm text-gray-500">لا توجد مقالات.</p>}
        {rows.map((a) => (
          <div key={a.id} className="flex items-center gap-4 p-5">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-brand-dark">{a.title} {!a.isPublished && <span className="text-xs text-gray-400">(مسودة)</span>}</p>
              <p className="text-xs text-gray-500">{a.author} · {formatArabicDate(a.publishedAt)}</p>
            </div>
            <AppLink href={`/admin/articles/${a.id}`} ariaLabel="تعديل" className="w-9 h-9 rounded-lg bg-brand-purple-light/15 flex items-center justify-center hover:bg-brand-purple-light/25">
              <Pencil className="w-4 h-4 text-brand-purple" />
            </AppLink>
            <form action={deleteArticle}>
              <input type="hidden" name="id" value={a.id} />
              <DeleteButton label="حذف" confirmMessage={`حذف المقال «${a.title}»؟`} />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
