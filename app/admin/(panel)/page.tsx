import { Briefcase, GraduationCap, List, FileText, MessageCircle, Plus, Zap } from "lucide-react";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { AppLink } from "@/components/ui/AppLink";
import { getDashboardStats } from "@/lib/queries/admin";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const s = await getDashboardStats();

  const cards = [
    { label: "الدورات", value: s.coursesTotal, note: `${s.coursesOpen} مفتوحة للتسجيل`, icon: GraduationCap, href: "/admin/courses", addHref: "/admin/courses/new" },
    { label: "المقالات", value: s.articlesTotal, note: "", icon: FileText, href: "/admin/articles", addHref: "/admin/articles/new" },
    { label: "الخدمات", value: s.servicesTotal, note: "", icon: Briefcase, href: "/admin/services", addHref: "/admin/services/new" },
    { label: "الأقسام", value: s.departmentsTotal, note: "", icon: List, href: "/admin/departments", addHref: "/admin/departments/new" },
    { label: "رسائل غير مقروءة", value: s.unread, note: "", icon: MessageCircle, href: "/admin/messages" },
  ];

  const quickActions = [
    { label: "مقال جديد", href: "/admin/articles/new", icon: FileText },
    { label: "دورة جديدة", href: "/admin/courses/new", icon: GraduationCap },
    { label: "خدمة جديدة", href: "/admin/services/new", icon: Briefcase },
    { label: "قسم جديد", href: "/admin/departments/new", icon: List },
  ];

  return (
    <div>
      <AdminTopBar title="الرئيسية" />
      <div className="mb-8">
        <h2 className="text-lg font-bold text-brand-dark mb-1">مرحباً بك في لوحة التحكم</h2>
        <p className="text-sm text-gray-500">أرقام حقيقية من قاعدة البيانات</p>
      </div>

      {/* Quick add actions — إضافة مباشرة بضغطة واحدة */}
      <div className="mb-8 bg-white rounded-2xl p-5 shadow-sm border border-gray-50 max-w-4xl">
        <p className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark mb-3">
          <Zap className="w-4 h-4 text-brand-cyan" />
          إضافة سريعة
        </p>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((a) => (
            <AppLink
              key={a.href}
              href={a.href}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-purple/5 border border-brand-purple/15 text-sm font-bold text-brand-purple hover:bg-brand-purple hover:text-white hover:border-brand-purple transition-all"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              {a.label}
            </AppLink>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
        {cards.map((c) => (
          <AppLink key={c.label} href={c.href} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between">
              <c.icon className="w-6 h-6 text-brand-purple mb-3" />
              {c.addHref && (
                <span className="w-7 h-7 rounded-lg bg-brand-purple/10 flex items-center justify-center group-hover:bg-brand-purple transition-colors" aria-hidden="true">
                  <Plus className="w-4 h-4 text-brand-purple group-hover:text-white" strokeWidth={2.5} />
                </span>
              )}
            </div>
            <p className="text-3xl font-bold text-brand-dark">{c.value}</p>
            <p className="text-sm text-gray-600">{c.label}</p>
            {c.note && <p className="text-xs text-gray-400 mt-1">{c.note}</p>}
          </AppLink>
        ))}
      </div>
    </div>
  );
}
