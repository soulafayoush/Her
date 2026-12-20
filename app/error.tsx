"use client";

import { useEffect } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { RefreshCw, Home, AlertCircle } from "lucide-react";

/**
 * Global Error Boundary
 * Catches unexpected errors in any server or client component
 * and displays a friendly error UI with retry option.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console (replace with error reporting service in production)
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-purple-light/5 via-white to-brand-cyan-light/5 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg border border-brand-purple/10 p-8 text-center">
        {/* Error Icon */}
        <div className="w-20 h-20 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-6">
          <AlertCircle className="w-10 h-10 text-red-500" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-brand-dark mb-2">
          حدث خطأ ما
        </h1>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          عذراً، حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى أو العودة إلى الصفحة الرئيسية.
        </p>

        {/* Error digest (for debugging) */}
        {error.digest && (
          <p className="text-xs text-gray-400 mb-6 font-mono" dir="ltr">
            Error ID: {error.digest}
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-purple text-white text-sm font-medium rounded-full hover:bg-brand-purple/90 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            إعادة المحاولة
          </button>
          <AppLink
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-white text-brand-purple text-sm font-medium rounded-full border border-brand-purple/20 hover:bg-brand-purple/5 transition-colors"
          >
            <Home className="w-4 h-4" />
            الصفحة الرئيسية
          </AppLink>
        </div>
      </div>
    </div>
  );
}
