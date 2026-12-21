import { Bell, Plus } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";

interface AdminTopBarProps {
  /** Required unless a breadcrumb is given */
  title?: string;
  breadcrumb?: string;
  showSearch?: boolean;
  searchPlaceholder?: string;
  addButtonLabel?: string;
  /** Where the add button goes (server component: use a link, not a handler) */
  addHref?: string;
}

export function AdminTopBar({
  title,
  breadcrumb,
  showSearch = false,
  searchPlaceholder = "ابحث...",
  addButtonLabel,
  addHref,
}: AdminTopBarProps) {
  const addButton = addButtonLabel && addHref && (
    <AppLink
      href={addHref}
      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-l from-brand-purple-light to-brand-purple text-white text-sm font-bold rounded-full shadow-md shadow-brand-purple/25 hover:shadow-lg hover:-translate-y-px transition-all whitespace-nowrap"
    >
      <Plus className="w-4 h-4" strokeWidth={2.5} />
      {addButtonLabel}
    </AppLink>
  );

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        {/* Title / Breadcrumb (right side) */}
        <div>
          {breadcrumb ? (
            <h1 className="text-xl md:text-2xl font-bold text-brand-dark">
              {breadcrumb.split("/").map((part, idx, arr) => (
                <span key={idx}>
                  <span className={idx === arr.length - 1 ? "text-brand-purple" : "text-gray-400"}>
                    {part.trim()}
                  </span>
                  {idx < arr.length - 1 && <span className="text-gray-300 mx-1">/</span>}
                </span>
              ))}
            </h1>
          ) : (
            <h1 className="text-xl md:text-2xl font-bold text-brand-dark">{title}</h1>
          )}
        </div>

        {/* User actions (left side) */}
        <div className="flex items-center gap-3">
          {/* Notification Bell */}
          <button type="button" aria-label="الإشعارات" className="w-10 h-10 rounded-full bg-brand-purple-light/15 flex items-center justify-center hover:bg-brand-purple-light/25 transition-colors relative">
            <Bell className="w-5 h-5 text-brand-purple" />
          </button>

          {/* User Avatar */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-purple-light to-brand-cyan flex items-center justify-center border-2 border-white shadow-sm">
              <svg viewBox="0 0 40 40" className="w-full h-full" fill="none">
                <circle cx="20" cy="15" r="7" fill="white" opacity="0.9" />
                <path d="M 6 40 Q 6 25 20 25 Q 34 25 34 40 Z" fill="white" opacity="0.9" />
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* Search + Add Button Row — زر الإضافة يظهر دائماً عند تحديده، مع البحث أو بدونه */}
      {showSearch ? (
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <input
              type="search"
              aria-label={searchPlaceholder}
              placeholder={searchPlaceholder}
              className="w-full pr-10 pl-4 py-2.5 text-sm rounded-full bg-white border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
            />
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {addButton}
        </div>
      ) : (
        addButton && <div className="flex">{addButton}</div>
      )}
    </div>
  );
}
