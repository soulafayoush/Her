import type { MetadataRoute } from "next";
import { getPublishedArticleSlugs, getPublishedDepartments } from "@/lib/queries/catalog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://laha-initiative.org";

/**
 * Sitemap (sitemap.xml)
 * Tells search engines about all indexable pages on the site.
 * Accessible at /sitemap.xml
 */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Dynamic pages. A database hiccup must not make the sitemap fail.
  let articleUrls: MetadataRoute.Sitemap = [];
  let departmentUrls: MetadataRoute.Sitemap = [];
  try {
    const [arts, depts] = await Promise.all([getPublishedArticleSlugs(), getPublishedDepartments()]);
    articleUrls = arts.map((a) => ({
        url: `${SITE_URL}/articles/${a.slug}`,
        lastModified: a.publishedAt,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }));
    departmentUrls = depts.map((d) => ({ url: `${SITE_URL}${d.href}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 }));
  } catch {
    /* static routes only */
  }

  const publicRoutes = [
    {
      url: "/",
      priority: 1.0,
      changeFrequency: "weekly" as const,
      lastModified: now,
    },
    {
      url: "/about",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastModified: now,
    },
    {
      url: "/services",
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: now,
    },
    {
      url: "/courses",
      priority: 0.9,
      changeFrequency: "weekly" as const,
      lastModified: now,
    },
    {
      url: "/articles",
      priority: 0.9,
      changeFrequency: "weekly" as const,
      lastModified: now,
    },
    {
      url: "/departments",
      priority: 0.7,
      changeFrequency: "monthly" as const,
      lastModified: now,
    },
    {
      url: "/departments/programming",
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastModified: now,
    },
    {
      url: "/join",
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastModified: now,
    },
    {
      url: "/contact",
      priority: 0.7,
      changeFrequency: "yearly" as const,
      lastModified: now,
    },
  ];

  const staticUrls: MetadataRoute.Sitemap = publicRoutes.map((route) => ({
    url: `${SITE_URL}${route.url}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  return [...staticUrls, ...departmentUrls, ...articleUrls];
}
