"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { AppLink } from "@/components/ui/AppLink";
import { navItems } from "@/lib/data";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-brand-purple/10 shadow-sm" aria-label="التنقل الرئيسي">
        <div className="container-brand">
          <div className="flex items-center justify-between h-20">
            {/* Logo (right side in RTL) */}
            <AppLink href="/" ariaLabel="الصفحة الرئيسية">
              <Logo />
            </AppLink>

            {/* Desktop Navigation - RTL order */}
            <div className="hidden lg:flex items-center gap-7">
              {navItems.map((item) => (
                <AppLink
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-brand-dark hover:text-brand-purple transition-colors relative group flex items-center gap-1"
                >
                  {item.label}
                  <span className="absolute -bottom-1 right-0 left-0 h-0.5 bg-brand-cyan scale-x-0 group-hover:scale-x-100 transition-transform origin-right" />
                </AppLink>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-brand-purple"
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
          <div id="mobile-menu" className="lg:hidden border-t border-gray-100 bg-white animate-fade-in">
            <div className="container-brand py-4 space-y-3">
              {navItems.map((item) => (
                <AppLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 text-sm font-medium text-brand-dark hover:text-brand-purple transition-colors"
                >
                  {item.label}
                </AppLink>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Announcement / Welcome Bar */}
      <div className="bg-brand-purple text-white py-3.5">
        <div className="container-brand">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <p className="text-sm md:text-base font-medium">أهلاً أينما كنتِ ....!</p>

            <AppLink
              href="/join"
              className="px-5 py-1.5 text-sm font-medium bg-white text-brand-purple rounded-full hover:bg-white/90 transition-colors whitespace-nowrap"
            >
              انضمّي لنا
            </AppLink>
          </div>
        </div>
      </div>
    </>
  );
}
