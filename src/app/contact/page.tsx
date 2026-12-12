import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildGraph,
  buildOrganizationNode,
  buildWebPageNode,
  buildWebSiteNode,
  ORG_ID,
} from "@/lib/seo/schema";
import { StructuredData } from "@/lib/seo/structured-data";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Web Design & SEO Consultation",
  description:
    "Book a free consultation with PixelCraftStudios for custom web design, global SEO, digital marketing, or mobile apps. Replies within 24 hours worldwide.",
  path: "/contact",
  ogTitle: "Free Web Design & SEO Consultation | PixelCraftStudios",
  ogImageAlt: "Contact PixelCraftStudios for a free global web design and SEO consultation",
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  const schema = buildGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      path: "/contact",
      name: "Free Web Design & SEO Consultation | PixelCraftStudios",
      description:
        "Book a free consultation with PixelCraftStudios for custom web design, global SEO, digital marketing, or mobile apps. Replies within 24 hours worldwide.",
      pageType: "ContactPage",
      aboutId: ORG_ID,
      breadcrumbs,
    }),
  ]);

  return (
    <>
      <StructuredData data={schema} />

      <header className="hero hero-compact">
        <div className="hero-bg-circle c1" aria-hidden="true" />
        <div className="hero-bg-circle c2" aria-hidden="true" />
        <div className="hero-bg-lines" aria-hidden="true" />
        <div className="hero-inner hero-inner-narrow">
          <Breadcrumbs items={breadcrumbs} />
          <div className="hero-eyebrow">
            <div className="eyebrow-dot" aria-hidden="true" />
            <span className="eyebrow-text">Worldwide Response Within 24 Hours</span>
          </div>
          <h1>
            Let&apos;s Build Something
            <br />
            <span className="accent">Great Together</span>
          </h1>
          <p className="hero-desc" style={{ marginBottom: 0 }}>
            Tell us about your project and we&apos;ll put together a free,
            no-obligation roadmap tailored to your business, global market, and
            budget.
          </p>
        </div>
      </header>

      <section className="contact-wrap">
        <div className="contact-grid">
          <div>
            <h2
              style={{
                fontSize: "1.55rem",
                fontWeight: 700,
                color: "var(--navy)",
                marginBottom: "0.6rem",
              }}
            >
              Get in Touch
            </h2>
            <p
              style={{
                fontSize: "0.92rem",
                color: "var(--slate)",
                lineHeight: 1.75,
                marginBottom: "2.25rem",
              }}
            >
              Whether you need a custom website, global &amp; local SEO rankings,
              paid campaigns, or an iOS &amp; Android mobile app — we&apos;d love
              to hear your goals.
            </p>

            {[
              {
                icon: "📧",
                title: "Email Us",
                content: (
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    style={{
                      fontSize: "0.86rem",
                      color: "var(--slate)",
                      textDecoration: "none",
                    }}
                  >
                    {SITE_CONFIG.email}
                  </a>
                ),
              },
              {
                icon: "⏱️",
                title: "Response Time",
                content: (
                  <p style={{ fontSize: "0.86rem", color: "var(--slate)", lineHeight: 1.6 }}>
                    We reply to every inquiry within 24 hours across all time
                    zones, often same day.
                  </p>
                ),
              },
              {
                icon: "🌍",
                title: "We Work Globally & Remotely",
                content: (
                  <p style={{ fontSize: "0.86rem", color: "var(--slate)", lineHeight: 1.6 }}>
                    Serving businesses across the US, UK, Canada, Australia,
                    Europe, Asia-Pacific &amp; worldwide.
                  </p>
                ),
              },
            ].map((detail) => (
              <div
                key={detail.title}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "var(--navy)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "1.1rem",
                  }}
                  aria-hidden="true"
                >
                  {detail.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-outfit), sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "var(--navy)",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {detail.title}
                  </h3>
                  {detail.content}
                </div>
              </div>
            ))}

            <div
              style={{
                marginTop: "2.25rem",
                paddingTop: "2rem",
                borderTop: "1px solid var(--border-navy)",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-outfit), sans-serif",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--slate)",
                  marginBottom: "1rem",
                }}
              >
                We Can Help With
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {[
                  "Custom Website Design (From $19 USD)",
                  "Global & Local SEO Rankings",
                  "Social Media & Paid Ads",
                  "Mobile App Development",
                  "Technical SEO Audits & Strategy",
                ].map((label) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      fontSize: "0.85rem",
                      color: "var(--navy)",
                      fontWeight: 500,
                    }}
                  >
                    <span
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "50%",
                        background: "var(--gold)",
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "1.5rem" }}>
                <Link
                  href="/affordable-website-design"
                  style={{
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    color: "var(--navy)",
                    textDecoration: "underline",
                    textDecorationColor: "var(--gold)",
                    textUnderlineOffset: "3px",
                  }}
                >
                  Explore the $19 Starter Website Package →
                </Link>
              </div>
            </div>
          </div>

          <Suspense
            fallback={
              <div
                className="form-card"
                style={{ minHeight: "540px" }}
                aria-busy="true"
              />
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
