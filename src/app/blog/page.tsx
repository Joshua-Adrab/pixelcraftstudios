import Link from "next/link";
import type { Metadata } from "next";
import { BLOG_HUB_FAQS, BLOG_POSTS } from "@/content/blog/posts";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getCanonicalUrl } from "@/lib/seo/canonical";
import {
  buildGraph,
  buildOrganizationNode,
  buildWebPageNode,
  buildWebSiteNode,
  ORG_ID,
} from "@/lib/seo/schema";
import { StructuredData } from "@/lib/seo/structured-data";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Design, SEO & Growth Guides",
  description:
    "Actionable 2026 guides on custom website costs, global technical SEO, digital marketing ROI, and iOS & Android mobile app strategy for businesses worldwide.",
  path: "/blog",
  ogTitle: "Web Design, SEO & Growth Guides | PixelCraftStudios Blog",
  ogImageAlt: "PixelCraftStudios Web Design, Global SEO, and Digital Growth Guides",
});

export default function BlogHubPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Guides & Blog", path: "/blog" },
  ];

  const schema = buildGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      path: "/blog",
      name: "Web Design, SEO & Growth Guides | PixelCraftStudios Blog",
      description:
        "Actionable 2026 guides on custom website costs, global technical SEO, digital marketing ROI, and iOS & Android mobile app strategy for businesses worldwide.",
      pageType: ["CollectionPage", "Blog", "FAQPage"],
      breadcrumbs,
      faqs: BLOG_HUB_FAQS,
      extra: {
        publisher: { "@id": ORG_ID },
        blogPost: BLOG_POSTS.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: getCanonicalUrl(`/blog/${post.slug}`),
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          image: getCanonicalUrl("/og-image.png"),
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
        })),
      },
    }),
  ]);

  return (
    <>
      <StructuredData data={schema} />

      <header className="hero hero-compact">
        <div className="hero-bg-circle c1" aria-hidden="true" />
        <div className="hero-bg-lines" aria-hidden="true" />
        <div className="hero-inner hero-inner-narrow">
          <Breadcrumbs items={breadcrumbs} />
          <div className="hero-eyebrow">
            <div className="eyebrow-dot" aria-hidden="true" />
            <span className="eyebrow-text">2026 Global Digital Growth Playbooks</span>
          </div>
          <h1>
            Web Design, <span className="accent">Global SEO</span> &amp; Digital
            Growth Guides
          </h1>
          <p className="hero-desc" style={{ marginBottom: 0 }}>
            Practical, data-backed playbooks written by the PixelCraftStudios
            engineering and SEO team to help small businesses and startups
            worldwide rank higher, convert faster, and scale profitably.
          </p>
        </div>
      </header>

      <section className="section services-bg" aria-label="Published digital growth guides">
        <div className="section-center">
          <div className="tag-line">In-Depth Playbooks</div>
          <h2 className="section-heading">Explore All Growth Articles</h2>
          <p className="section-sub">
            Every guide is researched, structured for fast reading, and packed
            with real checklists you can apply immediately.
          </p>
          <div className="divider" />
        </div>
        <div className="services-grid">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="service-card"
              style={{ display: "flex", flexDirection: "column" }}
            >
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: "0.65rem",
                }}
              >
                {post.category}
              </span>
              <h3 style={{ fontSize: "1.15rem", lineHeight: 1.35 }}>
                {post.title}
              </h3>
              <p style={{ flex: 1 }}>{post.excerpt}</p>
              <div
                style={{
                  marginTop: "1.25rem",
                  paddingTop: "0.95rem",
                  borderTop: "1px solid var(--border-navy)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.78rem",
                  color: "var(--slate)",
                }}
              >
                <span>
                  {post.updatedAt} · {post.readTime}
                </span>
                <span style={{ color: "var(--navy)", fontWeight: 600 }}>
                  Read guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FaqAccordion
        tagLine="Quick Answers"
        heading="Global SEO & Digital Growth FAQs"
        items={BLOG_HUB_FAQS}
      />

      <CtaBanner
        heading={
          <>
            Want an Actionable <em>Global Growth Plan?</em>
          </>
        }
        description="Book a free consultation and get a tailored roadmap covering your website performance, global SEO fixes, and lead-generation strategy."
        primaryLabel="Request a Free Consultation →"
        primaryHref="/contact"
      />
    </>
  );
}
