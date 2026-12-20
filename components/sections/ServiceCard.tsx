import { GraduationCap, Heart, FileText, Book, Headphones, ArrowLeft } from "lucide-react";
import { Service } from "@/types";
import { AppLink } from "@/components/ui/AppLink";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "graduation-cap": GraduationCap,
  "heart": Heart,
  "file-text": FileText,
  "book": Book,
  "headphones": Headphones,
};

interface ServiceCardProps {
  service: Service;
  index?: number;
}

/**
 * Service Card Component
 * Displays a single service with icon, title, description, and "المزيد" link
 * Matches UI: gradient icon, rounded card
 */
export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || GraduationCap;

  return (
    <div className="card-brand group p-7 hover:-translate-y-1">
      {/* Gradient Icon */}
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-purple-light flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-7 h-7 text-white" />
      </div>

      <h3 className="text-lg font-bold text-brand-dark mb-2">
        {service.title}
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">
        {service.description}
      </p>
      {service.href ? (
        <AppLink
          href={service.href}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-purple hover:gap-2 transition-all"
        >
          المزيد
          <ArrowLeft className="w-4 h-4" />
        </AppLink>
      ) : (
        <span className="inline-block text-xs font-medium text-brand-purple bg-brand-purple/10 rounded-full px-3 py-1">
          قريباً
        </span>
      )}
    </div>
  );
}
