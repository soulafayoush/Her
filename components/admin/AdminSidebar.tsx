"use client";

import { useState } from "react";
import { Home, Briefcase, List, Phone, Users, FileText, Mail, LogOut, Menu, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Logo } from "@/components/layout/Logo";
import { AppLink } from "@/components/ui/AppLink";
import { sidebarItems, logoutItem } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  briefcase: Briefcase,
  list: List,
  phone: Phone,
  users: Users,
  document: FileText,
  mail: Mail,
  logout: LogOut,
};

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    await authClient.signOut();
    router.replace("/admin/login");
    router.refresh();
  }
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button (top-right, visible on mobile only) */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-brand-purple"
        aria-label="فتح القائمة"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-brand-dark/40 z-40"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed right-0 top-0 h-screen w-64 bg-white border-l border-gray-100 shadow-sm z-50 flex flex-col transition-transform duration-300",
          // Desktop: always visible
          "lg:translate-x-0",
          // Mobile: slide in/out
          isMobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo + Close button (mobile) */}
        <div className="p-6 border-b border-gray-50 relative">
          <Logo />
          <div className="mt-3 text-center">
            <span className="inline-block px-4 py-1 bg-gradient-to-l from-brand-purple to-brand-purple-light rounded-full">
              <span className="text-xs font-medium text-white italic">Her Initiative</span>
            </span>
          </div>
          {/* Close button (mobile only) */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden absolute top-4 left-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500"
            aria-label="إغلاق القائمة"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {sidebarItems.map((item) => {
            const Icon = iconMap[item.icon] || Home;
            const isActive =
              item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <AppLink
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-full text-sm font-medium transition-all",
                  isActive
                    ? "bg-gradient-to-l from-brand-purple-light to-brand-purple text-white shadow-md"
                    : "text-gray-500 hover:bg-brand-purple-light/10 hover:text-brand-purple"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </AppLink>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-50 space-y-1">
          <button
            type="button"
            onClick={signOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-full text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-500 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>تسجيل خروج</span>
          </button>
          <AppLink
            href={logoutItem.href}
            onClick={() => setIsMobileOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-full text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-500 transition-all"
          >
            <Home className="w-5 h-5" />
            <span>{logoutItem.label}</span>
          </AppLink>
        </div>
      </aside>
    </>
  );
}
