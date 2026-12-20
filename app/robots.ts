import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://laha-initiative.org";

/**
 * Robots.txt (robots.txt)
 * Controls how search engines crawl the site.
 * Accessible at /robots.txt
 *
 * - Allows crawling of all public pages
 * - Disallows the admin dashboard (private area)
 * - Points to the sitemap
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/*", "/api", "/api/*"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
