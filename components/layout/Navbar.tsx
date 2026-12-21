"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { AppLink } from "@/components/ui/AppLink";
import { navItems } from "@/lib/data";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Announcement / Welcome Bar */}
      <div className="bg-gradient-to-l from-brand-purple via-[#7B4BD0] to-brand-purple-light text-white py-3">
        <div className="container-brand">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm md:text-base font-medium">أهلاً أينما كنتِ ....!</p>
            <AppLink
              href="/join"
              className="px-5 py-1.5 text-sm font-bold bg-white text-brand-purple rounded-full hover:bg-white/90 transition-colors whitespace-nowrap shadow-sm"
            >
              انضمّي لنا
            </AppLink>
          </div>
        </div>
      </div>

      {/* Top Navigation Bar */}
      <nav
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-purple/10 shadow-sm supports-[backdrop-filter]:bg-white/75"
        aria-label="التنقل الرئيسي"
      >
        <div className="container-brand">
          <div className="flex items-center justify-between h-20">
            {/* Logo (right side in RTL) */}
            <AppLink href="/" ariaLabel="الصفحة الرئيسية">
              <Logo />
            </AppLink>

            {/* Desktop Navigation - RTL order */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <AppLink
                  key={item.href}
                  href={item.href}
                  ariaCurrent={isActive(item.href) ? "page" : undefined}
                  className={`text-sm font-medium rounded-full px-3.5 py-2 transition-colors relative group ${
                    isActive(item.href)
                      ? "text-brand-purple bg-brand-purple/5"
                      : "text-brand-dark hover:text-brand-purple hover:bg-brand-purple/5"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0.5 right-3 left-3 h-0.5 bg-brand-cyan rounded-full transition-transform origin-right ${
                      isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </AppLink>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <AppLink
                href="/contact"
                className="inline-flex items-center px-5 py-2 text-sm font-bold rounded-full bg-gradient-to-l from-brand-purple-light to-brand-purple text-white shadow-md shadow-brand-purple/25 hover:shadow-lg hover:-translate-y-px transition-all"
              >
                تواصلي معنا
              </AppLink>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-brand-purple rounded-lg hover:bg-brand-purple/5 transition-colors"
              aria-label="القائمة"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-gray-100 bg-white animate-fade-in shadow-lg">
            <div className="container-brand py-4 space-y-1">
              {navItems.map((item) => (
                <AppLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  ariaCurrent={isActive(item.href) ? "page" : undefined}
                  className={`block py-2.5 px-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-brand-purple bg-brand-purple/5"
                      : "text-brand-dark hover:text-brand-purple hover:bg-brand-purple/5"
                  }`}
                >
                  {item.label}
                </AppLink>
              ))}
              <div className="pt-2">
                <AppLink
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-center py-2.5 text-sm font-bold rounded-full bg-gradient-to-l from-brand-purple-light to-brand-purple text-white"
                >
                  تواصلي معنا
                </AppLink>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
