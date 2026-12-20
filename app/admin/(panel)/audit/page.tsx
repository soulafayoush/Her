import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { getRecentAudit } from "@/lib/queries/admin";

export const dynamic = "force-dynamic";

const actionLabel: Record<string, string> = { create: "إضافة", update: "تعديل", delete: "حذف", mark_read: "قراءة" };
const entityLabel: Record<string, string> = { course: "دورة", article: "مقال", service: "خدمة", department: "قسم", settings: "إعدادات", message: "رسالة" };

export default async function AuditPage() {
  const rows = await getRecentAudit();
  return (
    <div>
      <AdminTopBar title="سجل التدقيق" />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-brand-purple-light/10 text-xs text-brand-dark">
            <tr>
              <th className="p-3 text-right">الوقت</th>
              <th className="p-3 text-right">المستخدمة</th>
              <th className="p-3 text-right">العملية</th>
              <th className="p-3 text-right">التفاصيل</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {rows.length === 0 && (
              <tr><td colSpan={4} className="p-6 text-center text-gray-500">لا توجد عمليات مسجّلة.</td></tr>
            )}
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="p-3 whitespace-nowrap text-xs text-gray-500">{r.createdAt.toLocaleString("ar-EG", { timeZone: "Asia/Damascus" })}</td>
                <td className="p-3 text-xs" dir="ltr">{r.userEmail}</td>
                <td className="p-3">{actionLabel[r.action] ?? r.action} {entityLabel[r.entity] ?? r.entity}</td>
                <td className="p-3 text-gray-600">{r.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
