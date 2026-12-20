"use client";

import { useEffect } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { RefreshCw, AlertCircle } from "lucide-react";

/**
 * Admin Error Boundary
 * Catches errors in admin pages with admin-styled UI.
 */
export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin error:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-50 p-8 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-5">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>

        <h1 className="text-xl font-bold text-brand-dark mb-2">
          حدث خطأ في لوحة التحكم
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          يرجى المحاولة مرة أخرى أو العودة إلى لوحة التحكم.
        </p>

        {error.digest && (
          <p className="text-xs text-gray-400 mb-6 font-mono" dir="ltr">
            Error ID: {error.digest}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-5 py-2 bg-brand-purple text-white text-sm font-medium rounded-full hover:bg-brand-purple/90 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            إعادة المحاولة
          </button>
          <AppLink
            href="/admin"
            className="inline-flex items-center justify-center px-5 py-2 bg-white text-brand-purple text-sm font-medium rounded-full border border-brand-purple/20 hover:bg-brand-purple/5 transition-colors"
          >
            لوحة التحكم
          </AppLink>
        </div>
      </div>
    </div>
  );
}
