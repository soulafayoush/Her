import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CourseCard } from "@/components/sections/CourseCard";
import { HeroIllustration } from "@/components/ui/Illustrations";
import { getPublishedCourses } from "@/lib/queries/courses";

export const metadata: Metadata = {
  title: "الدورات التدريبية",
  description:
    "تصفحي دورات وورش مبادرة لها التدريبية المجانية - دورات في التطوير المهني والشخصي والصحة النفسية للمرأة.",
  alternates: {
    canonical: "/courses",
  },
  openGraph: {
    title: "الدورات التدريبية | لها",
    description:
      "دورات وورش تدريبية متخصصة لتطوير مهاراتك في مختلف المجالات.",
    url: "/courses",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 487, alt: "لها" }],
  },
};

// Cached (ISR). Admin actions call revalidatePath, so edits appear immediately.
export const revalidate = 3600;

export default async function CoursesPage() {
  const courses = await getPublishedCourses();

  return (
    <>
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="relative bg-white py-12 md:py-16 overflow-hidden">
        {/* Decorative overlapping circles */}
        <div className="absolute top-10 right-1/3 w-64 h-64 bg-brand-purple-light/25 rounded-full blur-3xl" />
        <div className="absolute top-20 left-1/3 w-72 h-72 bg-brand-cyan-light/35 rounded-full blur-3xl" />

        <div className="container-brand relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Title (RIGHT in RTL) */}
            <div className="text-center md:text-right">
              <h1 className="text-3xl md:text-5xl font-bold text-brand-purple">
                الدورات التدريبية
              </h1>
            </div>

            {/* Illustration (LEFT) */}
            <div className="hidden md:block">
              <HeroIllustration className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>

        {/* Thin divider */}
        <div className="container-brand mt-8">
          <div className="h-px bg-brand-purple/10" />
        </div>
      </section>

      {/* ===== Courses List ===== */}
      <section className="section-padding bg-gray-50">
        <div className="container-brand">
          {/* Courses - single column */}
          {courses.length === 0 ? (
            <p className="text-center text-gray-500">لا توجد دورات منشورة حالياً، تابعينا قريباً.</p>
          ) : (
            <div className="space-y-6 max-w-4xl mx-auto">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
