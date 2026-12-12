import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { BLOG_POSTS } from "@/content/blog/posts";
import { getCanonicalUrl } from "@/lib/seo/canonical";

const CORE_ROUTES = [
  "/",
  "/affordable-website-design",
  "/pricing",
  "/seo-service",
  "/digital-marketing",
  "/mobile-app-development",
  "/blog",
  "/about",
  "/contact",
  "/privacy-policy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const coreEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => {
    const url = getCanonicalUrl(route);
    return {
      url,
      lastModified: new Date(SITE_CONFIG.lastUpdated),
      alternates: {
        languages: {
          en: url,
          "x-default": url,
        },
      },
    };
  });

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const url = getCanonicalUrl(`/blog/${post.slug}`);
    return {
      url,
      lastModified: new Date(post.updatedAt),
      alternates: {
        languages: {
          en: url,
          "x-default": url,
        },
      },
    };
  });

  return [...coreEntries, ...blogEntries];
}
