import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { FloralOrnament } from "@/components/ui/Illustrations";
import { getPublishedArticlesPage, ARTICLES_PAGE_SIZE } from "@/lib/queries/catalog";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/sections/Pagination";

/** Shared by /articles (page 1) and /articles/page/[page] */
export async function ArticlesPageView({ page }: { page: number }) {
  const { items: articles, total } = await getPublishedArticlesPage(page);
  const totalPages = Math.max(1, Math.ceil(total / ARTICLES_PAGE_SIZE));
  if (page > totalPages) notFound();

  return (
    <>
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="relative bg-white py-12 md:py-16 overflow-hidden">
        {/* Decorative blurred circles */}
        <div className="absolute top-10 right-20 w-64 h-64 bg-brand-purple-light/20 rounded-full blur-3xl" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-brand-cyan-light/30 rounded-full blur-3xl" />

        <div className="container-brand relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Title with overlapping circles */}
            <div className="text-center md:text-right">
              <div className="relative inline-block">
                <div className="absolute -top-4 -right-6 w-20 h-20 bg-brand-purple-light/30 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -left-6 w-24 h-24 bg-brand-cyan-light/40 rounded-full blur-xl" />
                <h1 className="relative text-3xl md:text-5xl font-bold text-brand-purple">
                  المقالات
                </h1>
              </div>
              <p className="text-gray-500 mt-3 text-sm">
                مقالات متنوعة في الصحة والتطوير والنمو الشخصي
              </p>
            </div>

            {/* Decorative floral ornament */}
            <div className="hidden md:flex justify-center">
              <FloralOrnament className="w-40 h-40" />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container-brand">
        <div className="h-px bg-gray-100" />
      </div>

      {/* ===== Articles List ===== */}
      <section className="section-padding bg-gray-50">
        <div className="container-brand">
          {articles.length === 0 ? (
            <p className="text-center text-gray-500">لا توجد مقالات منشورة بعد.</p>
          ) : (
            <div className="space-y-6 max-w-4xl mx-auto">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}

          <Pagination current={page} total={totalPages} basePath="/articles" />
        </div>
      </section>

      <Footer />
    </>
  );
}
