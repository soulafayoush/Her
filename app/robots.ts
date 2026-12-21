import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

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
    sitemap: `${siteUrl()}/sitemap.xml`,
    host: siteUrl(),
  };
}
