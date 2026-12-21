import { Phone, Mail, MapPin, Heart } from "lucide-react";
import { Logo } from "./Logo";
import { AppLink } from "@/components/ui/AppLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navItems } from "@/lib/data";
import { getSiteSettings } from "@/lib/queries/settings";

/** Extra content links beyond the main nav */
const contentLinks = [
  { label: "المقالات", href: "/articles" },
  { label: "الدورات التدريبية", href: "/courses" },
  { label: "الخدمات", href: "/services" },
  { label: "الأقسام", href: "/departments" },
  { label: "انضمي لفريقنا", href: "/join" },
];

export async function Footer() {
  const { contact, tagline } = await getSiteSettings();

  return (
    <footer className="relative overflow-hidden text-white bg-gradient-to-b from-[#5B21AE] to-[#43177F]">
      {/* Decorative glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-purple-light/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-16 w-96 h-96 bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="container-brand py-14 md:py-18">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand column */}
            <div className="flex flex-col gap-5">
              <Logo variant="white" />
              <p className="text-sm leading-relaxed text-white/75 max-w-xs">
                {tagline} — كل امرأة قادرة على إحداث تغيير حقيقي.
              </p>
              {/* All official accounts */}
              <div>
                <p className="text-sm font-bold mb-3 text-white/90">تابعينا على</p>
                <SocialLinks
                  social={contact.social}
                  className="w-10 h-10 rounded-full border border-white/25 bg-white/10 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 hover:border-white/50"
                  iconClassName="w-[18px] h-[18px] text-white/85"
                />
              </div>
            </div>

            {/* Quick nav links */}
            <nav aria-label="روابط سريعة">
              <h3 className="text-base font-bold mb-4 text-white/90">روابط سريعة</h3>
              <ul className="space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <AppLink
                      href={item.href}
                      className="text-sm text-white/75 hover:text-white transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan/60 group-hover:bg-brand-cyan transition-colors" />
                      {item.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Content links */}
            <nav aria-label="أقسام المحتوى">
              <h3 className="text-base font-bold mb-4 text-white/90">المحتوى</h3>
              <ul className="space-y-2.5">
                {contentLinks.map((item) => (
                  <li key={item.href}>
                    <AppLink
                      href={item.href}
                      className="text-sm text-white/75 hover:text-white transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-purple-light/70 group-hover:bg-brand-purple-light transition-colors" />
                      {item.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact column */}
            <div>
              <h3 className="text-base font-bold mb-4 text-white/90">تواصلي معنا</h3>
              <ul className="space-y-3 mb-5">
                <li>
                  <AppLink href={`tel:${contact.phone}`} ariaLabel="اتصلي بنا" className="flex items-center gap-3 text-sm text-white/75 hover:text-white transition-colors">
                    <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <span dir="ltr">{contact.phone}</span>
                  </AppLink>
                </li>
                <li>
                  <AppLink href={`mailto:${contact.email}`} ariaLabel="راسلينا بريداً" className="flex items-center gap-3 text-sm text-white/75 hover:text-white transition-colors">
                    <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    {contact.email}
                  </AppLink>
                </li>
                <li className="flex items-center gap-3 text-sm text-white/75">
                  <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  {contact.address}
                </li>
              </ul>
              <AppLink
                href="/contact"
                className="inline-flex px-5 py-2.5 rounded-full bg-white text-brand-purple text-sm font-bold hover:bg-white/90 transition-colors shadow-lg shadow-purple-900/30"
              >
                راسلينا الآن
              </AppLink>
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="border-t border-white/15 py-5 bg-black/10">
          <div className="container-brand flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-white/70">
              جميع الحقوق محفوظة © {new Date().getFullYear()} — مبادرة لها
            </p>
            <p className="text-xs text-white/50 inline-flex items-center gap-1.5">
              صُنع بحب
              <Heart className="w-3 h-3 text-brand-cyan fill-current" aria-hidden="true" />
              لدعم المرأة
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
