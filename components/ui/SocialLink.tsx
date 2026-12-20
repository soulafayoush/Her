import { ReactNode } from "react";
import { AppLink } from "@/components/ui/AppLink";

interface SocialLinkProps {
  /** Social URL. Placeholders ("#") and empty values render nothing. */
  href?: string;
  children: ReactNode;
  className?: string;
  ariaLabel: string;
}

/**
 * Renders a social/external link only when a real URL is configured,
 * so the site never shows dead "#" icons.
 */
export function SocialLink({ href, children, className, ariaLabel }: SocialLinkProps) {
  if (!href || href === "#") return null;
  return (
    <AppLink href={href} className={className} ariaLabel={ariaLabel} target="_blank">
      {children}
    </AppLink>
  );
}
