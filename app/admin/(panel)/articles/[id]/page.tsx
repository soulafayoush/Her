import { notFound } from "next/navigation";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { getArticleById } from "@/lib/queries/catalog";
import { updateArticle } from "../actions";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticleById(id);
  if (!article) return notFound();
  return (
    <div>
      <AdminTopBar breadcrumb="المقالات / تعديل مقال" />
      <ArticleForm action={updateArticle.bind(null, article.id)} article={article} submitLabel="حفظ التعديلات" />
    </div>
  );
}
