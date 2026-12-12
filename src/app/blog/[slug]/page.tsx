import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOG_POSTS, getBlogPostBySlug } from "@/content/blog/posts";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getCanonicalUrl } from "@/lib/seo/canonical";
import {
  buildArticleNode,
  buildGraph,
  buildOrganizationNode,
  buildWebPageNode,
  buildWebSiteNode,
} from "@/lib/seo/schema";
import { StructuredData } from "@/lib/seo/structured-data";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Guide Not Found",
      description: "The requested guide could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    ogTitle: `${post.seoTitle} | PixelCraftStudios`,
    ogType: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    ogImageAlt: post.title,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const path = `/blog/${post.slug}`;
  const canonicalUrl = getCanonicalUrl(path);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Guides & Blog", path: "/blog" },
    { name: post.seoTitle, path },
  ];

  const schema = buildGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      path,
      name: `${post.seoTitle} | PixelCraftStudios`,
      description: post.description,
      breadcrumbs,
      faqs: post.faqs,
      dateModified: post.updatedAt,
      speakableSelectors: ["h1", ".answer-box"],
    }),
    buildArticleNode({
      id: `${canonicalUrl}#article`,
      type: "BlogPosting",
      headline: post.title,
      description: post.description,
      path,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      webpageId: `${canonicalUrl}#webpage`,
    }),
  ]);

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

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
            <span className="eyebrow-text">
              {post.category} · {post.readTime}
            </span>
          </div>
          <h1>{post.title}</h1>
          <p className="hero-desc" style={{ marginBottom: "1rem" }}>
            {post.description}
          </p>
          <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.68)" }}>
            By {post.author} · Published {post.publishedAt} · Updated{" "}
            {post.updatedAt}
          </p>
        </div>
      </header>

      <section className="section content-section">
        <article className="content-article">
          <div className="answer-box">
            <strong>Quick Answer:</strong> {post.quickAnswer}
          </div>

          {post.sections.map((section) => (
            <div key={section.heading} style={{ marginBottom: "2.25rem" }}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
              {section.table && (
                <div className="data-table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={header}>{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, idx) => (
                        <tr key={idx}>
                          {row.cells.map((cell, cIdx) => (
                            <td key={cIdx}>
                              {cIdx === 0 ? <strong>{cell}</strong> : cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.bullets && (
                <ul>
                  {section.bullets.map((b) => (
                    <li key={b.label}>
                      <strong>{b.label}</strong> {b.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <hr className="content-divider" />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Link href={post.relatedServiceHref} className="btn-gold">
              {post.relatedServiceLabel} →
            </Link>
            <Link
              href="/blog"
              style={{
                fontSize: "0.88rem",
                fontWeight: 600,
                color: "var(--navy)",
              }}
            >
              ← Back to all guides
            </Link>
          </div>
        </article>
      </section>

      {post.faqs.length > 0 && (
        <FaqAccordion
          tagLine="Article FAQ"
          heading="Frequently Asked Questions"
          items={post.faqs}
        />
      )}

      <section className="section services-bg" aria-labelledby="more-guides-heading">
        <div className="section-center">
          <div className="tag-line">Continue reading</div>
          <h2 className="section-heading" id="more-guides-heading">
            More Global Growth Guides
          </h2>
          <div className="divider" />
        </div>
        <div className="related-grid">
          {relatedPosts.map((rel) => (
            <Link
              key={rel.slug}
              href={`/blog/${rel.slug}`}
              className="service-card"
            >
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  display: "block",
                  marginBottom: "0.5rem",
                }}
              >
                {rel.category}
              </span>
              <h3>{rel.title}</h3>
              <p>{rel.excerpt}</p>
              <p
                style={{
                  marginTop: "1rem",
                  fontSize: "0.82rem",
                  color: "var(--gold)",
                  fontWeight: 600,
                }}
              >
                Read guide →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner
        heading={
          <>
            Ready to Apply This to <em>Your Business?</em>
          </>
        }
        description="Book a free consultation with our team and get a clear, no-obligation action plan tailored to your website, SEO, or marketing goals."
        primaryLabel="Get a Free Consultation →"
        primaryHref="/contact"
      />
    </>
  );
}
