import { Briefcase, GraduationCap, List, FileText, MessageCircle } from "lucide-react";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { AppLink } from "@/components/ui/AppLink";
import { getDashboardStats } from "@/lib/queries/admin";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const s = await getDashboardStats();

  const cards = [
    { label: "الدورات", value: s.coursesTotal, note: `${s.coursesOpen} مفتوحة للتسجيل`, icon: GraduationCap, href: "/admin/courses" },
    { label: "المقالات", value: s.articlesTotal, note: "", icon: FileText, href: "/admin/articles" },
    { label: "الخدمات", value: s.servicesTotal, note: "", icon: Briefcase, href: "/admin/services" },
    { label: "الأقسام", value: s.departmentsTotal, note: "", icon: List, href: "/admin/departments" },
    { label: "رسائل غير مقروءة", value: s.unread, note: "", icon: MessageCircle, href: "/admin/messages" },
  ];

  return (
    <div>
      <AdminTopBar title="الرئيسية" />
      <div className="mb-8">
        <h2 className="text-lg font-bold text-brand-dark mb-1">مرحباً بك في لوحة التحكم</h2>
        <p className="text-sm text-gray-500">أرقام حقيقية من قاعدة البيانات</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
        {cards.map((c) => (
          <AppLink key={c.label} href={c.href} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
            <c.icon className="w-6 h-6 text-brand-purple mb-3" />
            <p className="text-3xl font-bold text-brand-dark">{c.value}</p>
            <p className="text-sm text-gray-600">{c.label}</p>
            {c.note && <p className="text-xs text-gray-400 mt-1">{c.note}</p>}
          </AppLink>
        ))}
      </div>
    </div>
  );
}
