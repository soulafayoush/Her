/**
 * Admin Loading UI
 * Displayed while admin pages are loading.
 */
export default function AdminLoading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        {/* Spinner */}
        <div className="relative w-12 h-12 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-brand-purple-light/20" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-purple border-l-brand-purple animate-spin" />
        </div>

        <p className="text-sm text-gray-500 font-medium">
          جاري التحميل...
        </p>
      </div>
    </div>
  );
}
