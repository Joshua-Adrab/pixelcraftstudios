import type { MetadataRoute } from "next";
import { isProductionEnvironment } from "@/lib/seo/metadata";
import { getCanonicalUrl } from "@/lib/seo/canonical";

export default function robots(): MetadataRoute.Robots {
  if (!isProductionEnvironment()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
        ],
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: getCanonicalUrl("/sitemap.xml"),
    host: "https://pixelcraftstudios.online",
  };
}
