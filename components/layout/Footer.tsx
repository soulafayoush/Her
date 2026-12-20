import { Facebook, Instagram, Send } from "lucide-react";
import { Logo } from "./Logo";
import { AppLink } from "@/components/ui/AppLink";
import { SocialLink } from "@/components/ui/SocialLink";
import { navItems } from "@/lib/data";
import { getSiteSettings } from "@/lib/queries/settings";

export async function Footer() {
  const { contact } = await getSiteSettings();

  return (
    <footer className="bg-brand-purple text-white relative overflow-hidden">
      {/* Solid purple background */}
      <div className="absolute inset-0 bg-brand-purple" />

      <div className="relative z-10">
        <div className="container-brand py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Logo Column (right in RTL) */}
            <div className="flex flex-col items-center md:items-start gap-4">
              <Logo variant="white" />
              {/* Social Icons - at bottom */}
              <div className="flex items-center gap-3 pt-4">
                <SocialLink
                  href={contact.social.facebook}
                  className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors"
                  ariaLabel="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </SocialLink>
                <SocialLink
                  href={contact.social.instagram}
                  className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors"
                  ariaLabel="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </SocialLink>
                <SocialLink
                  href={contact.social.telegram}
                  className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors"
                  ariaLabel="Telegram"
                >
                  <Send className="w-4 h-4" />
                </SocialLink>
              </div>
            </div>

            {/* Links Column (center) */}
            <div className="space-y-3">
              <div className="flex flex-col gap-3 items-center md:items-start">
                {navItems.map((item) => (
                  <AppLink
                    key={item.href}
                    href={item.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </AppLink>
                ))}
              </div>
            </div>

            {/* Newsletter Column (left in RTL) */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white">النشرة البريدية:</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                لكي تبقي على معرفة بكل جديد من لها، راسلينا لنضيفك إلى نشرتنا البريدية:
              </p>
              <AppLink
                href="/contact"
                className="inline-flex px-5 py-2.5 rounded-full bg-white/20 text-white text-sm font-medium border border-white/30 hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white transition-colors"
              >
                راسلينا للاشتراك
              </AppLink>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-white/20 py-4 bg-brand-purple/80">
          <div className="container-brand">
            <p className="text-center text-xs text-white/70">
              جميع الحقوق محفوظة © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
