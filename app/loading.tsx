/**
 * Global Loading UI
 * Displayed while server components are fetching data or during navigation.
 * Uses a branded spinner with the brand gradient colors.
 */
export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        {/* Spinner */}
        <div className="relative w-16 h-16 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-brand-purple-light/20" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-purple border-l-brand-purple animate-spin" />
        </div>

        {/* Loading text */}
        <p className="text-sm text-gray-500 font-medium">
          جاري التحميل...
        </p>
      </div>
    </div>
  );
}
