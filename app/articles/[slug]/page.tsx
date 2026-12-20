import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AppLink } from "@/components/ui/AppLink";
import { getArticleBySlug } from "@/lib/queries/catalog";
import { formatArabicDate } from "@/lib/utils";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  const url = `/articles/${slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: `${article.title} | لها`,
      description: article.excerpt,
      url,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image || "/logo.png" }],
    },
  };
}

// ISR: static HTML refreshed hourly and on demand when the admin saves
export const revalidate = 3600;

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return notFound();

  // Plain text only: paragraphs are split on blank lines and rendered as escaped text
  const paragraphs = article.content.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    author: { "@type": "Person", name: article.author },
    datePublished: article.date,
    description: article.excerpt,
  };

  return (
    <>
      <Navbar />
      <main className="bg-white py-12 md:py-16">
        <article className="container-brand max-w-3xl">
          <AppLink href="/articles" className="text-sm text-brand-purple hover:underline">← كل المقالات</AppLink>
          <h1 className="text-3xl md:text-4xl font-bold text-brand-purple mt-4 mb-3">{article.title}</h1>
          <p className="text-sm text-gray-500 mb-8">
            كتابة: <span className="font-medium text-gray-700">{article.author}</span> ·{" "}
            <time dateTime={article.date}>{formatArabicDate(article.date)}</time>
          </p>
          {article.image && (
            <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden mb-8">
              <Image src={article.image} alt="" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
            </div>
          )}
          <div className="space-y-5 text-gray-700 leading-loose">
            {paragraphs.map((p, i) => (
              <p key={i} className="whitespace-pre-line">{p}</p>
            ))}
          </div>
        </article>
        {/* JSON.stringify output is escaped for </script> below */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </main>
      <Footer />
    </>
  );
}
