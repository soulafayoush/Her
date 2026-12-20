import { AppLink } from "@/components/ui/AppLink";
import { Home, Search } from "lucide-react";

/**
 * 404 Not Found Page
 * Displayed when a user visits a route that doesn't exist.
 * Styled consistently with the brand design.
 */
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-purple-light/5 via-white to-brand-cyan-light/5 px-4">
      <div className="max-w-md w-full text-center">
        {/* Large 404 */}
        <div className="relative mb-8">
          <h1 className="text-8xl md:text-9xl font-bold text-gradient leading-none">
            404
          </h1>
          {/* Decorative circles */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-purple-light/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-cyan-light/30 rounded-full blur-2xl" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-brand-dark mb-3">
          الصفحة غير موجودة
        </h2>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          عذراً، الصفحة التي تبحثين عنها غير موجودة أو تم نقلها إلى موقع آخر.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <AppLink
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-purple text-white text-sm font-medium rounded-full hover:bg-brand-purple/90 transition-colors"
          >
            <Home className="w-4 h-4" />
            الصفحة الرئيسية
          </AppLink>
          <AppLink
            href="/articles"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-white text-brand-purple text-sm font-medium rounded-full border border-brand-purple/20 hover:bg-brand-purple/5 transition-colors"
          >
            <Search className="w-4 h-4" />
            تصفح المقالات
          </AppLink>
        </div>
      </div>
    </div>
  );
}
