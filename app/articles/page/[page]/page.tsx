import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ArticlesPageView } from "@/components/pages/ArticlesPageView";

export const revalidate = 3600;

type Params = Promise<{ page: string }>;

function parsePage(raw: string): number | null {
  return /^\d{1,4}$/.test(raw) ? Number(raw) : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { page } = await params;
  const n = parsePage(page);
  if (!n) return {};
  return {
    title: `المقالات - صفحة ${n}`,
    alternates: { canonical: `/articles/page/${n}` },
  };
}

export default async function ArticlesPaged({ params }: { params: Params }) {
  const { page } = await params;
  const n = parsePage(page);
  if (n === null || n < 1) return notFound();
  if (n === 1) redirect("/articles"); // one canonical URL for page 1
  return <ArticlesPageView page={n} />;
}
