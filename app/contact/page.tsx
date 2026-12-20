import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/sections/ContactForm";
import { AppLink } from "@/components/ui/AppLink";
import { SocialLink } from "@/components/ui/SocialLink";
import { HeroIllustration } from "@/components/ui/Illustrations";
import { getSiteSettings } from "@/lib/queries/settings";
import { Phone, Mail, MapPin, Facebook, Instagram, Send, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "تواصلي معنا",
  description:
    "تواصلي مع مبادرة لها - للحصول على استفسارات أو الانضمام إلى فريقنا أو الاستفادة من خدماتنا. نحن هنا من أجلك.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "تواصلي معنا | لها",
    description: "نحن هنا للإجابة على استفساراتك ومساعدتك في رحلتك نحو التمكين.",
    url: "/contact",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 487, alt: "لها" }],
  },
};

// ISR: static HTML refreshed hourly and on demand when the admin saves
export const revalidate = 3600;

export default async function ContactPage() {
  const { contact } = await getSiteSettings();

  return (
    <>
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="relative bg-white py-12 md:py-16 overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-brand-cyan-light/30 rounded-full blur-3xl" />
        <div className="container-brand relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-brand-purple mb-3">
            تواصلي معنا
          </h1>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            نحن هنا للإجابة على استفساراتك ومساعدتك في رحلتك نحو التمكين
          </p>
        </div>
      </section>

      {/* ===== Contact Section ===== */}
      <section className="section-padding bg-gradient-to-b from-white to-brand-purple-light/5">
        <div className="container-brand">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                <span className="text-brand-purple">معلومات</span>{" "}
                <span className="text-brand-cyan">التواصل</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                يسعدنا تواصلك معنا في أي وقت. اختر الطريقة المناسبة لك للتواصل مع فريقنا.
              </p>

              <div className="space-y-4">
                {/* Phone */}
                <AppLink href={`tel:${contact.phone}`} className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-brand-purple/5">
                  <div className="w-12 h-12 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-brand-purple" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">الهاتف</p>
                    <p className="text-sm font-medium text-brand-dark" dir="ltr">{contact.phone}</p>
                  </div>
                </AppLink>

                {/* Email */}
                <AppLink href={`mailto:${contact.email}`} className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-brand-purple/5">
                  <div className="w-12 h-12 rounded-full bg-brand-cyan/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-brand-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">البريد الإلكتروني</p>
                    <p className="text-sm font-medium text-brand-dark">{contact.email}</p>
                  </div>
                </AppLink>

                {/* Address */}
                <div className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-brand-purple/5">
                  <div className="w-12 h-12 rounded-full bg-brand-purple-light/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-brand-purple" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">العنوان</p>
                    <p className="text-sm font-medium text-brand-dark">{contact.address}</p>
                  </div>
                </div>

                {/* WhatsApp */}
                <SocialLink ariaLabel="WhatsApp" href={contact.social.whatsapp} className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-brand-purple/5">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">واتساب</p>
                    <p className="text-sm font-medium text-brand-dark">تواصلي عبر واتساب</p>
                  </div>
                </SocialLink>
              </div>

              {/* Social Icons */}
              <div className="mt-8">
                <p className="text-sm font-medium text-brand-dark mb-3">تابعينا على</p>
                <div className="flex items-center gap-3">
                  <SocialLink ariaLabel="Facebook" href={contact.social.facebook} className="w-11 h-11 rounded-full bg-brand-purple/10 flex items-center justify-center hover:bg-brand-purple/20 transition-colors">
                    <Facebook className="w-5 h-5 text-brand-purple" />
                  </SocialLink>
                  <SocialLink ariaLabel="Instagram" href={contact.social.instagram} className="w-11 h-11 rounded-full bg-brand-purple/10 flex items-center justify-center hover:bg-brand-purple/20 transition-colors">
                    <Instagram className="w-5 h-5 text-brand-purple" />
                  </SocialLink>
                  <SocialLink ariaLabel="Telegram" href={contact.social.telegram} className="w-11 h-11 rounded-full bg-brand-purple/10 flex items-center justify-center hover:bg-brand-purple/20 transition-colors">
                    <Send className="w-5 h-5 text-brand-purple" />
                  </SocialLink>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-brand-purple/5">
              <h3 className="text-xl font-bold text-brand-purple mb-6">أرسلي رسالة</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
