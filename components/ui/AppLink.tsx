import Link from "next/link";
import { ReactNode } from "react";

interface AppLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
  dir?: "ltr" | "rtl";
  /** WAI-ARIA current page marker for navigation links */
  ariaCurrent?: "page" | "step" | "location" | "date" | "time" | "true" | "false";
}

/**
 * Unified Link component that uses next/link for internal routes
 * and falls back to <a> for external links, anchors (#), tel:, mailto:, etc.
 * This prevents full page reloads on internal navigation while
 * preserving external link behavior.
 */
export function AppLink({
  href,
  children,
  className,
  target,
  rel,
  ariaLabel,
  onClick,
  style,
  dir,
  ariaCurrent,
}: AppLinkProps) {
  // External links, anchors, and special protocols use regular <a>
  const isExternal =
    href.startsWith("http") ||
    href.startsWith("//") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#");

  if (isExternal) {
    return (
      <a
        href={href}
        className={className}
        target={target}
        rel={rel || (target === "_blank" ? "noopener noreferrer" : undefined)}
        aria-label={ariaLabel}
        aria-current={ariaCurrent}
        onClick={onClick}
        style={style}
        dir={dir}
      >
        {children}
      </a>
    );
  }

  // Internal links use next/link for SPA navigation
  return (
    <Link
      href={href}
      className={className}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      onClick={onClick}
      style={style}
      dir={dir}
    >
      {children}
    </Link>
  );
}
