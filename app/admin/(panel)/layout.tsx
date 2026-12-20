import { requireAdmin } from "@/lib/dal";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Real authorization check (middleware only does an optimistic cookie check)
  await requireAdmin();

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-purple-light/5 via-white to-brand-cyan-light/5" dir="rtl">
      {/* Decorative stars */}
      <div className="fixed inset-0 pointer-events-none opacity-30" aria-hidden="true">
        <div className="absolute top-20 right-1/3 w-1 h-1 bg-brand-purple rounded-full" />
        <div className="absolute top-40 left-1/4 w-1.5 h-1.5 bg-brand-cyan rounded-full" />
        <div className="absolute top-60 right-1/4 w-1 h-1 bg-brand-purple-light rounded-full" />
        <div className="absolute top-32 left-1/3 w-1 h-1 bg-brand-purple rounded-full" />
      </div>

      <AdminSidebar />

      {/* Main Content - offset for sidebar on desktop only (right side in RTL) */}
      <main className="lg:mr-64 p-4 pt-16 md:p-6 md:pt-16 lg:p-8 lg:pt-8 relative z-10">
        <div className="max-w-full overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
