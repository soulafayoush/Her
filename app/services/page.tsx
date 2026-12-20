import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { FloralOrnament } from "@/components/ui/Illustrations";
import { getPublishedServices } from "@/lib/queries/catalog";

export const metadata: Metadata = {
  title: "خدماتنا",
  description:
    "تعرّفي على خدمات مبادرة لها - دورات تدريبية، استشارات نفسية، مقالات، مجلة إلكترونية، كتب صوتية وبودكاست لدعم المرأة.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "خدماتنا | لها",
    description: "مجموعة متنوعة من الخدمات تهدف لدعم المرأة وتثقيفها في مختلف المجالات.",
    url: "/services",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 487, alt: "لها" }],
  },
};

// ISR: static HTML refreshed hourly and on demand when the admin saves
export const revalidate = 3600;

export default async function ServicesPage() {
  const services = await getPublishedServices();

  return (
    <>
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="relative bg-white py-12 md:py-16 overflow-hidden">
        <div className="absolute top-10 right-20 w-64 h-64 bg-brand-purple-light/20 rounded-full blur-3xl" />
        <div className="container-brand relative z-10 text-center">
          <div className="flex justify-center mb-4">
            <FloralOrnament className="w-16 h-16" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-brand-purple mb-3">
            خدماتنا
          </h1>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            تقدّم مبادرة لها بإشراف فريق مختص مجموعة من الخدمات المتنوعة لدعم المرأة
          </p>
        </div>
      </section>

      {/* ===== Services List ===== */}
      <section className="section-padding bg-gradient-to-b from-white to-brand-purple-light/5">
        <div className="container-brand">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
