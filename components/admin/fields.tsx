"use client";

import { useState } from "react";

export const inputClass =
  "w-full px-4 py-3 text-sm rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/30 focus-visible:border-brand-purple transition-all";

export const primaryBtn =
  "px-8 py-2.5 bg-gradient-to-l from-brand-purple-light to-brand-purple text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all disabled:opacity-60";

export function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-dark mb-2">{label}</label>
      {children}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}

/** File input with preview of the current image and a "remove" checkbox */
export function ImageField({ currentUrl, error }: { currentUrl?: string; error?: string }) {
  const [preview, setPreview] = useState<string | null>(null);
  const shown = preview ?? currentUrl;

  return (
    <div>
      <label htmlFor="image" className="block text-sm font-medium text-brand-dark mb-2">الصورة (JPG أو PNG أو WebP، حتى 2 ميغابايت)</label>
      {shown && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={shown} alt="" className="w-40 h-28 object-cover rounded-xl border mb-3" />
      )}
      <input
        id="image"
        name="image"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="block text-sm"
        onChange={(e) => {
          const f = e.target.files?.[0];
          setPreview(f ? URL.createObjectURL(f) : null);
        }}
      />
      {currentUrl && (
        <label className="flex items-center gap-2 text-xs text-gray-600 mt-2">
          <input type="checkbox" name="removeImage" /> حذف الصورة الحالية
        </label>
      )}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
