import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ContactForm } from "@/components/sections/ContactForm";
import { HeroIllustration, FloralOrnament } from "@/components/ui/Illustrations";
import { homeStats, aboutParagraphs } from "@/lib/data";
import { getPublishedServices, getPublishedDepartments } from "@/lib/queries/catalog";
import { getSiteSettings } from "@/lib/queries/settings";
import { Phone, ArrowLeft, Code, Languages, Film, GraduationCap, Users, Newspaper, Sparkles } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";
import { SocialLinks } from "@/components/ui/SocialLinks";

export const metadata: Metadata = {
  title: "لها | مبادرة رقمية تطوعية لتمكين المرأة",
  description:
    "مبادرة رقمية تطوعية مجانية تستهدف الفتيات السوريات والعربيات. انضمي لعائلة لها واكتشفي مواهبك المخفية عبر دورات تدريبية واستشارات نفسية ومقالات.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "لها | مبادرة رقمية تطوعية لتمكين المرأة",
    description:
      "كل امرأة قادرة على إحداث تغيير حقيقي. انضمي لعائلة لها واكتشفي مواهبك المخفية!",
    url: "/",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 487, alt: "لها" }],
  },
};

const departmentIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "code": Code,
  "languages": Languages,
  "film": Film,
};

/** Icons for the hero stats (order matches lib/data homeStats) */
const statIcons = [GraduationCap, Users, Newspaper];

// ISR: static HTML refreshed hourly and on demand when the admin saves
export const revalidate = 3600;

export default async function HomePage() {
  const [homeServices, departments, siteSettings] = await Promise.all([
    getPublishedServices(),
    getPublishedDepartments(),
    getSiteSettings(),
  ]);

  return (
    <>
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="relative overflow-hidden bg-white">
        {/* Decorative blurred circles */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-brand-purple-light/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-brand-cyan-light/30 rounded-full blur-3xl" />

        <div className="container-brand relative z-10 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Text Content */}
            <div className="text-center md:text-right">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-purple/5 text-brand-purple text-xs font-bold mb-5 border border-brand-purple/15">
                <Sparkles className="w-3.5 h-3.5" />
                مبادرة رقمية تطوعية · مجانية بالكامل
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
                <span className="text-brand-purple">مبادرة</span>{" "}
                <span className="text-gradient">لها</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 font-medium mb-3 leading-relaxed max-w-md mx-auto md:mx-0">
                كل امرأة قادرة على إحداث تغيير حقيقي
              </p>
              <p className="text-sm md:text-base text-gray-500 mb-8 max-w-md mx-auto md:mx-0 leading-relaxed">
                انضمي لعائلة لها واكتشفي مواهبك المخفية عبر دورات تدريبية واستشارات نفسية ومقالات تهمّك.
              </p>
              <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
                <AppLink href="/join" className="btn-primary">
                  انضمّي لنا
                  <ArrowLeft className="w-4 h-4" />
                </AppLink>
                <AppLink href="/courses" className="btn-secondary">
                  تصفّحي الدورات
                </AppLink>
              </div>
            </div>

            {/* Illustration */}
            <div className="hidden md:block">
              <HeroIllustration className="w-full max-w-md mx-auto" />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4 md:gap-6 mt-12 md:mt-16 max-w-3xl mx-auto">
            {homeStats.map((stat, idx) => {
              const StatIcon = statIcons[idx % statIcons.length];
              return (
                <div
                  key={stat.id}
                  className="bg-white rounded-3xl p-5 md:p-6 text-center border border-brand-purple/10 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-brand-purple/10 to-brand-cyan/10 flex items-center justify-center mx-auto mb-3">
                    <StatIcon className="w-5 h-5 md:w-6 md:h-6 text-brand-purple" />
                  </div>
                  <div className="text-2xl md:text-4xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-600">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== About Intro Section ===== */}
      <section className="section-padding bg-gradient-to-b from-brand-purple-light/5 to-white">
        <div className="container-brand">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              <FloralOrnament className="w-16 h-16" />
            </div>
            <h2 className="text-2xl md:text-4xl font-bold mb-6">
              <span className="text-brand-purple">مبادرة</span>{" "}
              <span className="text-brand-cyan">لها</span>
            </h2>
            <div className="space-y-3 mb-8">
              {aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
            <AppLink href="/about" className="btn-primary">
              تعرّفي على المزيد
            </AppLink>
          </div>
        </div>
      </section>

      {/* ===== Services Section ===== */}
      <section className="section-padding bg-white">
        <div className="container-brand">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-3">
              <span className="text-brand-purple">لتعرّفي على</span>{" "}
              <span className="text-brand-cyan">خدماتنا</span>
            </h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">
              تقدم مبادرة لها بإشراف فريق مختص مجموعة متنوعة من الخدمات تهدف لدعم المرأة وتثقيفها في مختلف المجالات، لتعرّفي على هذه الخدمات معاً!
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== Departments Section ===== */}
      <section className="section-padding bg-gradient-to-b from-white to-brand-purple-light/5">
        <div className="container-brand">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-3">
              <span className="text-brand-purple">لنكتشف أقسام</span>{" "}
              <span className="text-brand-cyan">لها</span>
            </h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">
              تضم مبادرة لها كادراً مميزاً ذو خبرات ومهارات عالية، موزع في العديد من الأقسام. لتعرّفي عليها معاً!
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {departments.map((dept) => {
              const Icon = departmentIcons[dept.icon] || Code;
              return (
                <div key={dept.id} className="card-brand group p-7 hover:-translate-y-1 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-purple-light/20 to-brand-cyan-light/20 flex items-center justify-center mb-5 mx-auto group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-brand-purple" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-dark mb-2">{dept.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">
                    {dept.description}
                  </p>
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

      {/* ===== Contact / CTA Section with wave ===== */}
      <section className="relative py-16 md:py-24">
        {/* Wave top */}
        <div className="absolute top-0 right-0 left-0">
          <svg viewBox="0 0 1200 60" className="w-full h-auto block" preserveAspectRatio="none">
            <path d="M0,0 L1200,0 L1200,30 C900,60 300,0 0,30 Z" fill="url(#waveGradient)" />
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9681EB" />
                <stop offset="100%" stopColor="#A7EDE7" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple-light/20 via-white to-brand-cyan-light/20" />

        <div className="container-brand relative z-10 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text + Contact Info */}
            <div>
              <h2 className="text-2xl md:text-4xl font-bold mb-4">
                <span className="text-brand-purple">نحن هنا</span>{" "}
                <span className="text-brand-cyan">من أجلك</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                للحصول على أية معلومات عن كيفية الانضمام إلى فريق <span className="text-brand-purple font-medium">لها</span> أو الاستفادة من خدماتنا:
              </p>

              {/* HR Department */}
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-2xl shadow-sm">
                  <p className="text-xs text-gray-400 mb-1">قسم الموارد البشرية:</p>
                  <AppLink href={`tel:${siteSettings.contact.phone}`} className="flex items-center gap-2 text-sm font-medium text-brand-dark" dir="ltr">
                    <Phone className="w-4 h-4 text-brand-purple" />
                    {siteSettings.contact.phone}
                  </AppLink>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-3">
                    <span className="text-brand-purple font-medium">لها</span> على مواقع التواصل الاجتماعي:
                  </p>
                  <SocialLinks social={siteSettings.contact.social} />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
