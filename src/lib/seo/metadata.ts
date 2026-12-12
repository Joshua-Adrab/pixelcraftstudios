import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { getCanonicalUrl } from "./canonical";

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImageAlt?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

export function isProductionEnvironment(): boolean {
  if (process.env.VERCEL_ENV) {
    return process.env.VERCEL_ENV === "production";
  }
  return true;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImageAlt,
  ogType = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonical = getCanonicalUrl(path);
  const allowIndex = !noIndex && isProductionEnvironment();
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;
  const resolvedAlt = ogImageAlt ?? SITE_CONFIG.ogImage.alt;

  return {
    title,
    description,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    alternates: noIndex
      ? undefined
      : {
          canonical,
          languages: {
            en: canonical,
            "x-default": canonical,
          },
        },
    robots: allowIndex
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        }
      : {
          index: false,
          follow: false,
        },
    openGraph: {
      type: ogType,
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      locale: SITE_CONFIG.locale,
      alternateLocale: [...SITE_CONFIG.alternateLocales],
      ...(ogType === "article" && publishedTime ? { publishedTime } : {}),
      ...(ogType === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: getCanonicalUrl(SITE_CONFIG.ogImage.url),
          width: SITE_CONFIG.ogImage.width,
          height: SITE_CONFIG.ogImage.height,
          type: SITE_CONFIG.ogImage.type,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: SITE_CONFIG.twitterHandle,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          url: getCanonicalUrl(SITE_CONFIG.ogImage.url),
          alt: resolvedAlt,
        },
      ],
    },
  };
}
