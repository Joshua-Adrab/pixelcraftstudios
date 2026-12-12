import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist. Return to PixelCraftStudios to explore custom website design, global SEO, digital marketing, and mobile apps.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <section
      style={{
        minHeight: "82vh",
        background: "var(--navy)",
        color: "var(--white)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "9rem 6% 5rem",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      <div className="hero-bg-circle c1" aria-hidden="true" />
      <div className="hero-bg-circle c2" aria-hidden="true" />
      <div className="hero-bg-lines" aria-hidden="true" />
      <div style={{ position: "relative", zIndex: 2, maxWidth: "600px" }}>
        <div
          aria-hidden="true"
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(6rem,16vw,10rem)",
            fontWeight: 800,
            lineHeight: 1,
            color: "rgba(201,168,76,0.25)",
            marginBottom: "1rem",
          }}
        >
          404
        </div>
        <div className="hero-eyebrow" style={{ justifyContent: "center" }}>
          <div className="eyebrow-dot" aria-hidden="true" />
          <span className="eyebrow-text">Page not found</span>
        </div>
        <h1
          style={{
            fontSize: "clamp(1.85rem,4vw,2.75rem)",
            fontWeight: 700,
            color: "var(--white)",
            marginBottom: "1rem",
          }}
        >
          This page doesn&apos;t exist
        </h1>
        <p
          style={{
            color: "rgba(255,255,255,0.72)",
            fontSize: "1rem",
            lineHeight: 1.8,
            marginBottom: "2.25rem",
          }}
        >
          The page you&apos;re looking for may have been moved, renamed, or
          never existed. Let&apos;s get you back on track.
        </p>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          <Link href="/" className="btn-gold">
            Back to Home →
          </Link>
          <Link href="/contact" className="btn-ghost">
            Get in Touch
          </Link>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { label: "Website Design", href: "/" },
            { label: "$19 Starter Website", href: "/affordable-website-design" },
            { label: "Pricing", href: "/pricing" },
            { label: "Global SEO", href: "/seo-service" },
            { label: "Digital Marketing", href: "/digital-marketing" },
            { label: "Mobile Apps", href: "/mobile-app-development" },
            { label: "Guides & Blog", href: "/blog" },
            { label: "About Us", href: "/about" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                padding: "0.45rem 1rem",
                border: "1px solid rgba(201,168,76,0.28)",
                borderRadius: "100px",
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.78)",
                textDecoration: "none",
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
