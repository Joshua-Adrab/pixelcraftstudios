import { SITE_CONFIG } from "@/config/site";
import { getCanonicalUrl } from "./canonical";
import type { BreadcrumbItem, FaqItem, PricingTier } from "@/types/content";

export type JsonLdNode = Record<string, unknown>;

export const ORG_ID = `${SITE_CONFIG.url}/#organization`;
export const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;

export function buildOrganizationNode(
  knowsAbout?: string[],
): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_CONFIG.url}/#logo`,
      url: getCanonicalUrl(SITE_CONFIG.logo.url),
      contentUrl: getCanonicalUrl(SITE_CONFIG.logo.url),
      width: SITE_CONFIG.logo.width,
      height: SITE_CONFIG.logo.height,
      caption: SITE_CONFIG.logo.caption,
    },
    image: getCanonicalUrl(SITE_CONFIG.ogImage.url),
    email: SITE_CONFIG.email,
    description: SITE_CONFIG.description,
    areaServed: [...SITE_CONFIG.areaServed],
    ...(knowsAbout ? { knowsAbout } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE_CONFIG.email,
      url: getCanonicalUrl("/contact"),
      availableLanguage: ["English"],
      areaServed: "Worldwide",
    },
  };
}

export function buildWebSiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_CONFIG.url}/`,
    name: SITE_CONFIG.name,
    description:
      "Custom website design, global SEO, digital marketing, and mobile app development for small businesses worldwide.",
    inLanguage: SITE_CONFIG.language,
    publisher: { "@id": ORG_ID },
  };
}

export function buildBreadcrumbList(items: BreadcrumbItem[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function buildWebPageNode(params: {
  path: string;
  name: string;
  description: string;
  pageType?: string | string[];
  aboutId?: string;
  breadcrumbs: BreadcrumbItem[];
  faqs?: FaqItem[];
  speakableSelectors?: string[];
  dateModified?: string;
  extra?: JsonLdNode;
}): JsonLdNode {
  const url = getCanonicalUrl(params.path);
  const pageId = `${url}#webpage`;
  const hasFaqs = params.faqs && params.faqs.length > 0;
  const resolvedType = params.pageType
    ? params.pageType
    : hasFaqs
      ? ["WebPage", "FAQPage"]
      : "WebPage";

  return {
    "@type": resolvedType,
    "@id": pageId,
    url,
    name: params.name,
    description: params.description,
    inLanguage: SITE_CONFIG.language,
    dateModified: params.dateModified ?? SITE_CONFIG.lastUpdated,
    isPartOf: { "@id": WEBSITE_ID },
    ...(params.aboutId ? { about: { "@id": params.aboutId } } : {}),
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: getCanonicalUrl(SITE_CONFIG.ogImage.url),
      width: SITE_CONFIG.ogImage.width,
      height: SITE_CONFIG.ogImage.height,
    },
    ...(params.speakableSelectors
      ? {
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: params.speakableSelectors,
          },
        }
      : {}),
    breadcrumb: buildBreadcrumbList(params.breadcrumbs),
    ...(hasFaqs
      ? {
          mainEntity: params.faqs!.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : {}),
    ...(params.extra ?? {}),
  };
}

export function buildServiceNode(params: {
  id: string;
  name: string;
  serviceType: string;
  description: string;
  path: string;
  catalogName: string;
  tiers: PricingTier[];
}): JsonLdNode {
  const url = getCanonicalUrl(params.path);
  const offers = params.tiers
    .filter((t) => Boolean(t.priceNumeric))
    .map((tier) => ({
      "@type": "Offer",
      name: tier.name,
      description: tier.schemaDescription ?? tier.subtitle,
      price: tier.priceNumeric,
      priceCurrency: "USD",
      ...(tier.billingCycle === "monthly"
        ? {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: tier.priceNumeric,
              priceCurrency: "USD",
              unitCode: "MON",
            },
          }
        : {}),
      availability: "https://schema.org/InStock",
      url: `${url}#pricing`,
    }));

  return {
    "@type": "Service",
    "@id": params.id,
    name: params.name,
    serviceType: params.serviceType,
    provider: { "@id": ORG_ID },
    description: params.description,
    url,
    areaServed: [...SITE_CONFIG.areaServed],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Small Businesses, Startups, and Growing Brands Worldwide",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: params.catalogName,
      itemListElement: offers,
    },
  };
}

export function buildArticleNode(params: {
  id: string;
  type?: "Article" | "BlogPosting";
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  webpageId: string;
}): JsonLdNode {
  return {
    "@type": params.type ?? "Article",
    "@id": params.id,
    headline: params.headline,
    description: params.description,
    url: getCanonicalUrl(params.path),
    inLanguage: SITE_CONFIG.language,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    image: getCanonicalUrl(SITE_CONFIG.ogImage.url),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@id": params.webpageId },
  };
}

export function buildGraph(nodes: JsonLdNode[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
