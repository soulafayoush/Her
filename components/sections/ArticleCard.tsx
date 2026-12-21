import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Article } from "@/types";
import { AppLink } from "@/components/ui/AppLink";
import { formatArabicDate } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
}

/**
 * Article Card Component
 * Matches UI: horizontal card with image on right, text on left
 * Title + author, excerpt, link to the full article
 */
export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-purple/20 transition-all duration-300 overflow-hidden group">
      <div className="flex flex-col md:flex-row">
        {/* Image thumbnail */}
        <div className="md:w-2/5 h-40 md:h-auto bg-gradient-to-br from-brand-purple-light/20 to-brand-cyan-light/20 flex items-center justify-center relative overflow-hidden">
          {article.image ? (
            <Image src={article.image} alt={article.title} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <>
          {/* Decorative illustration - teapot/cup for Ramadan article */}
          <svg viewBox="0 0 200 200" className="w-32 h-32 text-brand-purple/30" fill="currentColor">
            <ellipse cx="100" cy="140" rx="55" ry="10" opacity="0.3" />
            {/* Plate */}
            <ellipse cx="100" cy="135" rx="50" ry="8" />
            {/* Cup */}
            <path d="M 60 100 Q 60 75 100 75 Q 140 75 140 100 L 138 125 Q 138 132 130 132 L 70 132 Q 62 132 62 125 Z" />
            {/* Handle */}
            <path d="M 140 90 Q 158 90 158 108 Q 158 118 148 118" fill="none" stroke="currentColor" strokeWidth="4" />
            {/* Steam */}
            <path d="M 80 60 Q 75 50 80 40 Q 85 30 80 22" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.5" />
            <path d="M 100 55 Q 95 45 100 35 Q 105 25 100 17" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.5" />
            <path d="M 120 60 Q 115 50 120 40 Q 125 30 120 22" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.5" />
            {/* Dates */}
            <ellipse cx="55" cy="145" rx="6" ry="10" transform="rotate(-15 55 145)" opacity="0.6" />
            <ellipse cx="145" cy="145" rx="6" ry="10" transform="rotate(15 145 145)" opacity="0.6" />
            <ellipse cx="65" cy="150" rx="5" ry="8" transform="rotate(-10 65 150)" opacity="0.5" />
          </svg>
            </>
          )}
        </div>

        {/* Content */}
        <div className="md:w-3/5 p-5 md:p-6">
          {/* Category chip */}
          {article.category && (
            <span className="inline-block text-[11px] font-bold text-brand-cyan bg-brand-cyan/10 rounded-full px-3 py-0.5 mb-2">
              {article.category}
            </span>
          )}
          {/* Title + Author */}
          <h3 className="text-base md:text-lg font-bold text-brand-purple group-hover:text-brand-purple-light transition-colors mb-1.5">
            {article.title}
          </h3>
          <p className="text-xs text-gray-500 mb-3">
            كتابة: <span className="font-medium text-gray-700">{article.author}</span>
          </p>

          {/* Excerpt */}
          <div className="text-xs md:text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
            {article.excerpt}
          </div>

          {article.slug && (
            <AppLink
              href={`/articles/${article.slug}`}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-brand-purple bg-white border border-brand-purple/30 rounded-full hover:bg-brand-purple/5 transition-colors"
            >
              قراءة المزيد
              <ArrowLeft className="w-3.5 h-3.5" />
            </AppLink>
          )}
          <time className="block text-xs text-gray-400 mt-3" dateTime={article.date}>{formatArabicDate(article.date)}</time>
        </div>
      </div>
    </article>
  );
}
