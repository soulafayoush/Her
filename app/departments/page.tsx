import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloralOrnament } from "@/components/ui/Illustrations";
import { AppLink } from "@/components/ui/AppLink";
import { getPublishedDepartments } from "@/lib/queries/catalog";
import { Code, Languages, Film, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "أقسام لها",
  description:
    "تعرّفي على أقسام مبادرة لها - قسم البرمجة، قسم الترجمة، قسم المونتاج وفريق مميز ذو خبرات عالية.",
  alternates: { canonical: "/departments" },
  openGraph: {
    title: "أقسام لها | لها",
    description: "يضم مبادرة لها كادراً مميزاً ذو خبرات ومهارات عالية في مختلف الأقسام.",
    url: "/departments",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 487, alt: "لها" }],
  },
};

const departmentIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "code": Code,
  "languages": Languages,
  "film": Film,
};

// ISR: static HTML refreshed hourly and on demand when the admin saves
export const revalidate = 3600;

export default async function DepartmentsPage() {
  const departments = await getPublishedDepartments();

  return (
    <>
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="relative bg-white py-12 md:py-16 overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-brand-cyan-light/30 rounded-full blur-3xl" />
        <div className="container-brand relative z-10 text-center">
          <div className="flex justify-center mb-4">
            <FloralOrnament className="w-16 h-16" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-brand-purple mb-3">
            أقسام لها
          </h1>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            يضم مبادرة لها كادراً مميزاً ذو خبرات ومهارات عالية في مختلف الأقسام
          </p>
        </div>
      </section>

      {/* ===== Departments List ===== */}
      <section className="section-padding bg-gradient-to-b from-white to-brand-purple-light/5">
        <div className="container-brand">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => {
              const Icon = departmentIcons[dept.icon] || Code;
              return (
                <div key={dept.id} className="card-brand group p-7 hover:-translate-y-1">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-purple-light flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-dark mb-2">{dept.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">
                    {dept.description}
                  </p>
                  {dept.leader && (
                    <p className="text-xs text-brand-purple mb-3">
                      القائدة: {dept.leader}
                    </p>
                  )}
                  <AppLink
                    href={dept.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-brand-purple hover:gap-2 transition-all"
                  >
                    المزيد
                    <ArrowLeft className="w-4 h-4" />
                  </AppLink>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
