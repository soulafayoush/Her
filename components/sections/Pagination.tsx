import { AppLink } from "@/components/ui/AppLink";

/** Server-rendered pagination using plain links (works without JavaScript and is crawlable). */
export function Pagination({
  current,
  total,
  basePath,
  mode = "path",
}: {
  current: number;
  total: number;
  basePath: string;
  /** "path": /articles/page/2 (public, cacheable). "query": /admin/messages?page=2 (dynamic pages) */
  mode?: "path" | "query";
}) {
  if (total <= 1) return null;
  const href = (n: number) => (n === 1 ? basePath : mode === "query" ? `${basePath}?page=${n}` : `${basePath}/page/${n}`);
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <nav aria-label="الصفحات" className="flex items-center justify-center gap-2 mt-12">
      {current > 1 && (
        <AppLink href={href(current - 1)} className="px-4 py-2 text-sm rounded-full border border-brand-purple/30 text-brand-purple hover:bg-brand-purple/5">
          السابق
        </AppLink>
      )}
      {pages.map((n) => (
        <AppLink
          key={n}
          href={href(n)}
          ariaLabel={`الصفحة ${n}`}
          className={`w-9 h-9 flex items-center justify-center text-sm rounded-full ${
            n === current ? "bg-brand-purple text-white" : "text-brand-purple hover:bg-brand-purple/5"
          }`}
        >
          {n}
        </AppLink>
      ))}
      {current < total && (
        <AppLink href={href(current + 1)} className="px-4 py-2 text-sm rounded-full border border-brand-purple/30 text-brand-purple hover:bg-brand-purple/5">
          التالي
        </AppLink>
      )}
    </nav>
  );
}
