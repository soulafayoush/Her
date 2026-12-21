import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { Course } from "@/types";
import { AppLink } from "@/components/ui/AppLink";
import { formatArabicDate } from "@/lib/utils";

interface CourseCardProps {
  course: Course;
}

/**
 * Course Card Component
 * Matches UI: image on RIGHT edge, content flows full-width on LEFT
 * Fields: date/meta, title, description with highlighted link, CTA button
 */
export function CourseCard({ course }: CourseCardProps) {
  const isEnded = !course.isAvailable;
  // Unique gradient id: several cards render on one page, duplicate SVG ids collide.
  // course.id is a UUID, so it is unique per card — and no React hook is needed,
  // which keeps this a Server Component (hooks are not allowed there).
  const gradientId = `course-grad-${course.id}`;

  // Parse description to highlight the telegram link line
  const descriptionLines = course.description.split("\n");

  return (
    <article className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-purple/20 transition-all duration-300 overflow-hidden group">
      <div className="flex flex-col md:flex-row">
        {/* Image thumbnail (RIGHT edge in RTL) */}
        <div className="md:w-1/3 h-56 md:h-auto bg-gradient-to-br from-brand-purple-light/20 to-brand-cyan-light/20 flex items-center justify-center relative overflow-hidden">
          {course.image ? (
            <Image src={course.image} alt={course.title} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <>
          {/* Decorative illustration - woman teacher with glasses */}
          <svg viewBox="0 0 200 280" className="h-full w-full max-h-72" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            {/* Background */}
            <rect width="200" height="280" fill={`url(#${gradientId})`} />
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F5F0FF" />
                <stop offset="100%" stopColor="#E6FCFE" />
              </linearGradient>
            </defs>

            {/* Whiteboard */}
            <rect x="20" y="30" width="160" height="45" rx="2" fill="white" opacity="0.7" />
            <line x1="30" y1="45" x2="110" y2="45" stroke="#6527BE" strokeWidth="1.5" opacity="0.4" />
            <line x1="30" y1="55" x2="130" y2="55" stroke="#9681EB" strokeWidth="1.5" opacity="0.4" />
            <line x1="30" y1="65" x2="90" y2="65" stroke="#45CFDD" strokeWidth="1.5" opacity="0.4" />

            {/* Person - teacher */}
            {/* Head */}
            <circle cx="100" cy="130" r="26" fill="#6527BE" opacity="0.7" />
            {/* Glasses */}
            <circle cx="90" cy="128" r="7" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
            <circle cx="110" cy="128" r="7" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
            <line x1="97" y1="128" x2="103" y2="128" stroke="white" strokeWidth="2" opacity="0.9" />
            {/* Hair */}
            <path d="M 74 125 Q 70 100 100 100 Q 130 100 126 125" stroke="#6527BE" strokeWidth="3" fill="none" opacity="0.8" />

            {/* Body/sweater (beige/cream) */}
            <path d="M 65 280 Q 65 170 100 170 Q 135 170 135 280 Z" fill="#6527BE" opacity="0.5" />

            {/* Books in arms */}
            <rect x="78" y="190" width="44" height="35" rx="2" fill="#9681EB" opacity="0.8" />
            <rect x="80" y="187" width="40" height="5" rx="1" fill="#45CFDD" opacity="0.7" />
            <line x1="83" y1="202" x2="117" y2="202" stroke="white" strokeWidth="1" opacity="0.6" />
            <line x1="83" y1="212" x2="112" y2="212" stroke="white" strokeWidth="1" opacity="0.6" />
          </svg>
            </>
          )}

          {/* Ended badge - top-right over image */}
          {isEnded && (
            <span className="absolute top-3 right-3 px-3 py-1 bg-brand-purple/80 text-white text-xs font-medium rounded-full backdrop-blur-sm">
              {course.category}
            </span>
          )}
        </div>

        {/* Content (LEFT - flows full width) */}
        <div className="md:w-2/3 p-5 md:p-6">
          {/* Date/Meta line */}
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3 flex-wrap">
            <Calendar className="w-3.5 h-3.5" />
            <time dateTime={course.date}>{formatArabicDate(course.date)}</time>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <Clock className="w-3.5 h-3.5" />
            <span>{course.duration}</span>
          </div>

          {/* Title */}
          <h3 className="text-base md:text-lg font-bold text-brand-purple group-hover:text-brand-purple-light transition-colors mb-3">
            {course.title}
          </h3>

          {/* Description with highlighted telegram link */}
          <div className="text-xs md:text-sm text-gray-600 leading-relaxed mb-4 space-y-1">
            {descriptionLines.map((line, idx) => {
              // Highlight the telegram/app line in purple
              if (line.includes("تطبيق تيليجرام") || line.includes("الورشة على تطبيق")) {
                return (
                  <p key={idx} className="text-brand-purple font-medium">
                    {line}
                  </p>
                );
              }
              return <p key={idx}>{line}</p>;
            })}
          </div>

          {/* CTA - registration happens through the contact page */}
          <div>
            {isEnded ? (
              <span className="inline-flex items-center px-5 py-2 text-sm font-medium rounded-full bg-gray-200 text-gray-500">
                انتهى التسجيل
              </span>
            ) : (
              <AppLink
                href="/contact"
                className="inline-flex items-center px-5 py-2 text-sm font-medium rounded-full bg-brand-purple text-white hover:bg-brand-purple/90 transition-colors"
              >
                سجّلي الآن
              </AppLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
