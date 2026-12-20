import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { createArticle } from "../actions";

export default function NewArticlePage() {
  return (
    <div>
      <AdminTopBar breadcrumb="المقالات / إضافة مقال" />
      <ArticleForm action={createArticle} submitLabel="نشر المقال" />
    </div>
  );
}
