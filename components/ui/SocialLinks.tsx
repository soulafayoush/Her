import {
  Facebook,
  Users,
  Instagram,
  Send,
  MessageCircle,
  Linkedin,
  Youtube,
} from "lucide-react";
import { SocialLink } from "@/components/ui/SocialLink";
import type { ContactInfo } from "@/types";

type Social = ContactInfo["social"];

interface SocialLinksProps {
  social: Social;
  /** Base classes for every icon button (size, shape, colors) */
  className?: string;
  /** Classes for the icon glyph itself */
  iconClassName?: string;
}

interface Entry {
  key: keyof Social;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  /** Hover ring/background when href is present */
  hover: string;
  icon: string;
}

/**
 * Every official account in one place — renders only the links that are
 * actually configured (SocialLink hides empty/placeholder values).
 * Brand colors: each platform lights up with its own color on hover.
 */
const entries: Entry[] = [
  {
    key: "facebook",
    label: "صفحتنا على الفيسبوك",
    Icon: Facebook,
    hover: "hover:bg-[#1877F2]/10 hover:text-[#1877F2] hover:border-[#1877F2]/40",
    icon: "text-brand-purple",
  },
  {
    key: "facebookGroup",
    label: "غروبنا على الفيسبوك",
    Icon: Users,
    hover: "hover:bg-[#1877F2]/10 hover:text-[#1877F2] hover:border-[#1877F2]/40",
    icon: "text-brand-purple",
  },
  {
    key: "instagram",
    label: "حسابنا على الإنستغرام",
    Icon: Instagram,
    hover: "hover:bg-[#E4405F]/10 hover:text-[#E4405F] hover:border-[#E4405F]/40",
    icon: "text-brand-purple",
  },
  {
    key: "telegram",
    label: "قناتنا على التلغرام",
    Icon: Send,
    hover: "hover:bg-[#229ED9]/10 hover:text-[#229ED9] hover:border-[#229ED9]/40",
    icon: "text-brand-purple",
  },
  {
    key: "whatsapp",
    label: "قناتنا على الواتساب",
    Icon: MessageCircle,
    hover: "hover:bg-[#25D366]/10 hover:text-[#25D366] hover:border-[#25D366]/40",
    icon: "text-brand-purple",
  },
  {
    key: "linkedin",
    label: "حسابنا على اللينكد إن",
    Icon: Linkedin,
    hover: "hover:bg-[#0A66C2]/10 hover:text-[#0A66C2] hover:border-[#0A66C2]/40",
    icon: "text-brand-purple",
  },
  {
    key: "youtube",
    label: "قناتنا على اليوتيوب",
    Icon: Youtube,
    hover: "hover:bg-[#FF0000]/10 hover:text-[#FF0000] hover:border-[#FF0000]/40",
    icon: "text-brand-purple",
  },
];

export function SocialLinks({ social, className, iconClassName }: SocialLinksProps) {
  return (
    <div className="flex items-center gap-2.5 flex-wrap">
      {entries.map(({ key, label, Icon, hover, icon }) => (
        <SocialLink
          key={key}
          href={social[key]}
          ariaLabel={label}
          className={
            className ??
            `w-11 h-11 rounded-full border border-brand-purple/15 bg-white/80 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 ${hover}`
          }
        >
          <Icon className={iconClassName ?? `w-5 h-5 ${icon} transition-colors`} />
        </SocialLink>
      ))}
    </div>
  );
}
