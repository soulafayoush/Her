import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { AppLink } from "@/components/ui/AppLink";

interface AuthShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/**
 * Shared visual shell for the auth pages (login / two-factor).
 * Pure presentation: the form element and all auth logic stay in each page.
 * Matches the public site identity — gradient blobs + soft white card.
 */
export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <main
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-purple-light/10 via-white to-brand-cyan-light/15 p-4"
      dir="rtl"
    >
      {/* Decorative blurred blobs — same language as the public pages */}
      <div className="absolute top-14 right-14 w-72 h-72 bg-brand-purple-light/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-14 left-14 w-80 h-80 bg-brand-cyan-light/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-12 left-1/3 w-56 h-56 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl shadow-brand-purple/15 border border-brand-purple/10 p-8">
          {/* Brand header */}
          <div className="flex flex-col items-center gap-2.5 mb-7">
            <AppLink href="/" ariaLabel="العودة إلى الموقع" className="rounded-2xl">
              <Logo className="scale-110" />
            </AppLink>
            <h1 className="text-xl font-bold text-brand-purple text-center">{title}</h1>
            {subtitle && <p className="text-xs text-gray-500 text-center -mt-1">{subtitle}</p>}
          </div>

          {children}

          {/* Footer */}
          <div className="mt-7 pt-4 border-t border-gray-100 text-center">
            <AppLink
              href="/"
              className="text-xs text-gray-500 hover:text-brand-purple transition-colors inline-flex items-center gap-1.5"
            >
              العودة إلى الموقع
            </AppLink>
          </div>
        </div>

        <p className="text-center text-[11px] text-gray-400 mt-4">
          منطقة محمية — لفريق مبادرة لها فقط
        </p>
      </div>
    </main>
  );
}
