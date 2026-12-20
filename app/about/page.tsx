import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroIllustration, FloralOrnament } from "@/components/ui/Illustrations";
import { aboutStats, values, visionText, missionText, aboutParagraphs } from "@/lib/data";
import { Heart, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "حول المبادرة",
  description:
    "تعرّفي على مبادرة لها - مبادرة رقمية تطوعية مجانية تأسست في 29/06/2022، تعرّفي على رؤيتنا ورسالتنا وقيمنا وإنجازاتنا في تمكين المرأة.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "حول المبادرة | لها",
    description:
      "مبادرة رقمية تطوعية مجانية تستهدف الفتيات السوريات والعربيات - رؤيتنا، رسالتنا، قيمنا وإنجازاتنا.",
    url: "/about",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 487, alt: "لها" }],
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="relative overflow-hidden bg-white py-12 md:py-16">
        {/* Decorative overlapping circles */}
        <div className="absolute top-10 right-1/3 w-64 h-64 bg-brand-purple-light/25 rounded-full blur-3xl" />
        <div className="absolute top-20 left-1/3 w-72 h-72 bg-brand-cyan-light/35 rounded-full blur-3xl" />

        <div className="container-brand relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Title */}
            <div className="text-center md:text-right">
              <h1 className="text-3xl md:text-5xl font-bold text-brand-purple mb-3">
                حول المبادرة
              </h1>
            </div>

            {/* Illustration */}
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

      {/* ===== About Text Section ===== */}
      <section className="section-padding bg-white">
        <div className="container-brand">
          <div className="max-w-3xl mx-auto text-center">
            {/* Decorative overlapping circles behind heading */}
            <div className="relative inline-block mb-6">
              <div className="absolute -top-8 -right-12 w-32 h-32 bg-brand-purple-light/25 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-12 w-40 h-40 bg-brand-cyan-light/35 rounded-full blur-2xl" />
              <h2 className="relative text-2xl md:text-3xl font-bold">
                <span className="text-brand-purple">مبادرة</span>{" "}
                <span className="text-brand-cyan">لها</span>
              </h2>
            </div>
            <div className="space-y-3">
              {aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Vision & Mission Section - alternating rows ===== */}
      <section className="section-padding bg-brand-purple-light/10">
        <div className="container-brand">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Row 1: رؤيتنا (right) + box (left) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Right: Title */}
              <div className="text-center md:text-right">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-cyan/20 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-brand-cyan fill-brand-cyan" />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-purple">رؤيتنا</h3>
                </div>
                {/* Connector line */}
                <div className="hidden md:flex items-center gap-2 justify-end">
                  <div className="w-2 h-2 rounded-full bg-brand-cyan" />
                  <div className="h-0.5 w-24 bg-brand-cyan/30 rounded-full" />
                </div>
              </div>
              {/* Left: Text box (teal/mint tint) */}
              <div className="bg-brand-cyan-light/25 rounded-3xl p-6 border border-brand-cyan/10">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {visionText}
                </p>
              </div>
            </div>

            {/* Row 2: box (left) + رسالتنا (right) - mirrored */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Left: Text box (lavender tint) */}
              <div className="bg-brand-purple-light/20 rounded-3xl p-6 border border-brand-purple/10 md:order-1">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {missionText}
                </p>
              </div>
              {/* Right: Title */}
              <div className="text-center md:text-right md:order-2">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-brand-purple fill-brand-purple" />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-purple">رسالتنا</h3>
                </div>
                {/* Connector line */}
                <div className="hidden md:flex items-center gap-2 justify-end">
                  <div className="w-2 h-2 rounded-full bg-brand-purple" />
                  <div className="h-0.5 w-24 bg-brand-purple/30 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Achievements Section ===== */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-brand">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-4xl font-bold mb-3">
              <span className="text-brand-cyan">إنجازات</span>{" "}
              <span className="text-brand-purple">لها</span>
            </h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">
              حققت المبادرة العديد من الإنجازات الرائعة خلال العامين الماضيين، لنتعرّف عليها:
            </p>
          </div>
        </div>

        {/* Stats Strip - full-width lavender band */}
        <div className="bg-brand-purple-light/15 py-8">
          <div className="container-brand">
            <div className="relative">
              {/* Arrow buttons */}
              <button className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-sm items-center justify-center text-brand-purple hover:bg-brand-purple/5 z-10">
                ‹
              </button>
              <button className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-sm items-center justify-center text-brand-purple hover:bg-brand-purple/5 z-10">
                ›
              </button>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0">
                {aboutStats.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className={`text-center px-4 ${
                      idx !== aboutStats.length - 1 ? "md:border-l border-brand-purple/15" : ""
                    }`}
                  >
                    <div className="text-3xl md:text-5xl font-bold text-brand-purple mb-2">
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Values Section - wavy gradient banner ===== */}
      <section className="relative overflow-hidden py-16 md:py-24">
        {/* Wavy gradient background: purple to mint */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-purple via-brand-purple-light to-brand-cyan-light/50" />

        {/* Wave top edge */}
        <div className="absolute top-0 right-0 left-0">
          <svg viewBox="0 0 1200 60" className="w-full h-auto block" preserveAspectRatio="none">
            <path d="M0,0 L1200,0 L1200,30 C900,60 300,0 0,30 Z" fill="white" />
          </svg>
        </div>

        {/* Decorative stars */}
        <div className="absolute inset-0 opacity-40 pt-12">
          <Sparkles className="absolute top-16 right-20 w-6 h-6 text-white" />
          <Sparkles className="absolute top-32 left-32 w-4 h-4 text-white" />
          <Sparkles className="absolute bottom-20 right-40 w-5 h-5 text-white" />
          <Sparkles className="absolute bottom-32 left-20 w-6 h-6 text-white" />
          <div className="absolute top-24 left-1/2 w-2 h-2 bg-white rounded-full" />
          <div className="absolute bottom-24 right-1/3 w-2 h-2 bg-white rounded-full" />
        </div>

        <div className="container-brand relative z-10 text-center pt-12">
          <h2 className="text-2xl md:text-4xl font-bold mb-10">
            <span className="text-brand-cyan-light">قيّم</span>{" "}
            <span className="text-white">لها</span>
          </h2>

          {/* Values - one row of 6 pills */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-5xl mx-auto">
            {values.map((value) => (
              <div
                key={value.id}
                className="bg-white rounded-2xl px-6 py-4 text-sm md:text-base font-medium text-brand-purple shadow-md hover:shadow-lg transition-shadow"
              >
                {value.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
