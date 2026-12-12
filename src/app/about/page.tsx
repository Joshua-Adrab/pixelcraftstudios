import Link from "next/link";
import type { Metadata } from "next";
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
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "About PixelCraftStudios | Global Web & SEO Agency",
  description:
    "Meet PixelCraftStudios — a remote global web design, SEO, digital marketing & mobile app agency helping small businesses and startups grow worldwide.",
  path: "/about",
  ogImageAlt: "About PixelCraftStudios global web design and SEO agency",
});

const VALUES = [
  {
    icon: "🎯",
    title: "Results First",
    description:
      "We measure our success by yours. Every design decision, every SEO strategy, and every ad campaign is built around driving real, measurable outcomes for your business.",
  },
  {
    icon: "💬",
    title: "Radical Transparency",
    description:
      "No hidden fees, no jargon, no surprises. You always know exactly what we're doing, why we're doing it, and what results to expect — before we start.",
  },
  {
    icon: "⚡",
    title: "Speed Without Compromise",
    description:
      "We move fast because your business can't afford to wait. Our average website concept delivery is 2–3 days, without cutting corners on quality or craftsmanship.",
  },
  {
    icon: "🤝",
    title: "Partnership Mindset",
    description:
      "We're not just a vendor — we're a long-term partner. We invest in understanding your business deeply so every solution fits your specific market goals.",
  },
  {
    icon: "♾️",
    title: "Unlimited Revisions",
    description:
      "You shouldn't pay more just because a design needs adjusting. We revise until you're 100% happy — no limits, no extra charges, no frustration.",
  },
  {
    icon: "📈",
    title: "Growth-Oriented",
    description:
      "We don't build just for today. Every website, campaign, and strategy is designed to scale cleanly as your business grows across regions.",
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ];

  const schema = buildGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      path: "/about",
      name: "About PixelCraftStudios | Global Web & SEO Agency",
      description:
        "Meet PixelCraftStudios — a remote global web design, SEO, digital marketing & mobile app agency helping small businesses and startups grow worldwide.",
      pageType: "AboutPage",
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
            <span className="eyebrow-text">Our Global Story</span>
          </div>
          <h1>
            Built to Help <span className="accent">Growing Businesses</span> Win
            Globally
          </h1>
          <p className="hero-desc" style={{ marginBottom: 0 }}>
            We&apos;re a remote team of designers, web engineers, SEO
            strategists, and marketers partnering with ambitious businesses
            across the US, UK, Canada, Australia, Europe, and worldwide.
          </p>
        </div>
      </header>

      {/* STORY */}
      <section className="section services-bg">
        <div className="story-grid">
          <div>
            <p className="tag-line">Our Story</p>
            <h2 className="section-heading">
              We Started Because Small Businesses Deserved Better
            </h2>
            <div className="divider" style={{ marginBottom: "2rem" }} />
            <p
              style={{
                fontSize: "0.96rem",
                color: "var(--slate)",
                lineHeight: 1.85,
                marginBottom: "1.25rem",
              }}
            >
              PixelCraftStudios was founded with one clear mission: give small
              business owners access to the same quality of web design, SEO, and
              digital marketing that large corporations pay tens of thousands of
              dollars for — at transparent prices that make sense.
            </p>
            <p
              style={{
                fontSize: "0.96rem",
                color: "var(--slate)",
                lineHeight: 1.85,
                marginBottom: "1.25rem",
              }}
            >
              We saw too many great businesses losing customers to competitors
              simply because their online presence didn&apos;t reflect the
              quality of their work — not because they didn&apos;t care, but
              because{" "}
              <strong style={{ color: "var(--navy)" }}>
                the options were either too expensive or too complicated.
              </strong>
            </p>
            <p
              style={{
                fontSize: "0.96rem",
                color: "var(--slate)",
                lineHeight: 1.85,
              }}
            >
              So we built PixelCraftStudios to bridge that gap. Fast delivery,
              transparent USD pricing, unlimited revisions, and an engineering
              team that genuinely cares about your search visibility and
              long-term growth.
            </p>
          </div>
          <div className="visual-card" style={{ color: "var(--white)" }}>
            <div
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: "1.5rem",
              }}
            >
              By the numbers
            </div>
            <div
              style={{
                display: "flex",
                border: "1px solid rgba(201,168,76,.18)",
                borderRadius: "var(--r-lg)",
                overflow: "hidden",
                marginBottom: "1.5rem",
              }}
            >
              {[
                { val: "100+", lbl: "Happy Clients" },
                { val: "50+", lbl: "Apps Launched" },
                { val: "98%", lbl: "Satisfaction Rate" },
              ].map((s, idx) => (
                <div
                  key={s.lbl}
                  style={{
                    flex: 1,
                    padding: "1.25rem 0.85rem",
                    textAlign: "center",
                    borderRight:
                      idx < 2 ? "1px solid rgba(201,168,76,.18)" : "none",
                  }}
                >
                  <div className="stat-val">{s.val}</div>
                  <div className="stat-label">{s.lbl}</div>
                </div>
              ))}
            </div>
            <p
              style={{
                fontSize: "0.92rem",
                color: "rgba(255,255,255,.78)",
                lineHeight: 1.75,
                fontStyle: "italic",
                borderLeft: "2px solid var(--gold)",
                paddingLeft: "1rem",
              }}
            >
              &ldquo;We don&apos;t just build websites. We build fast, scalable
              digital foundations that help small businesses compete and thrive
              worldwide.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* MISSION QUOTE */}
      <div
        style={{
          background: "var(--navy)",
          padding: "5rem 6%",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <blockquote
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(1.4rem,3vw,2.2rem)",
            fontWeight: 700,
            color: "var(--white)",
            lineHeight: 1.4,
            maxWidth: "800px",
            margin: "0 auto",
            letterSpacing: "-0.02em",
          }}
        >
          &ldquo;Every small business deserves a website that works as hard as{" "}
          <em style={{ color: "var(--gold-light)" }}>they</em> do.&rdquo;
          <cite
            style={{
              display: "block",
              fontSize: "0.85rem",
              fontFamily: "var(--font-outfit), sans-serif",
              fontStyle: "normal",
              color: "rgba(255,255,255,0.68)",
              marginTop: "1.5rem",
              fontWeight: 400,
            }}
          >
            — The PixelCraftStudios Team
          </cite>
        </blockquote>
      </div>

      {/* VALUES */}
      <section className="section who-bg section-center">
        <p className="tag-line">What We Stand For</p>
        <h2 className="section-heading">Our Values</h2>
        <p className="section-sub">
          Everything we build is guided by these principles — shaping how we
          engineer, communicate, and deliver results for clients worldwide.
        </p>
        <div className="divider" />
        <div className="values-grid" style={{ textAlign: "left" }}>
          {VALUES.map((v) => (
            <div key={v.title} className="service-card" style={{ background: "var(--white)" }}>
              <span
                style={{ fontSize: "1.75rem", marginBottom: "1rem", display: "block" }}
                aria-hidden="true"
              >
                {v.icon}
              </span>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="section services-bg">
        <div style={{ maxWidth: "680px" }}>
          <p className="tag-line">Why Choose Us</p>
          <h2 className="section-heading">What Makes PixelCraftStudios Different</h2>
          <div className="divider" />
        </div>
        <div className="features-list" style={{ maxWidth: "700px" }}>
          {[
            {
              title: "Affordable Pricing for Global Businesses",
              body: "Websites starting at $49 USD, SEO from $149/mo, digital marketing from $199/mo, and mobile apps from $999. Transparent global pricing with no surprise retainer traps.",
            },
            {
              title: "Fast Turnaround — 2 to 3 Days for Website Concepts",
              body: "We respect your time across every time zone. Most website design concepts are delivered within 2–3 business days from onboarding.",
            },
            {
              title: "Full-Service Remote Digital Agency",
              body: "From custom Next.js websites to global SEO, paid campaigns, and iOS & Android apps — every growth layer works together seamlessly.",
            },
            {
              title: "Technical SEO & Core Web Vitals Built In",
              body: "Every site we ship is engineered for global speed and search visibility — semantic HTML5, server rendering, fast edge caching, and Google-compliant JSON-LD.",
            },
            {
              title: "Dedicated Worldwide Support, Always",
              body: "You get a dedicated point of contact, 30-day post-launch support, and guaranteed 24-hour email responses across North America, Europe, UK, Australia, and Asia-Pacific.",
            },
          ].map((item) => (
            <div key={item.title} className="feat" style={{ background: "var(--cream)" }}>
              <div
                className="feat-icon"
                style={{ color: "var(--gold)", fontWeight: 700 }}
                aria-hidden="true"
              >
                ✓
              </div>
              <div className="feat-text">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "2.25rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link href="/" className="btn-gold">
            Explore Web Design →
          </Link>
          <Link
            href="/seo-service"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "0.85rem 1.75rem",
              borderRadius: "100px",
              border: "1.5px solid var(--border-navy)",
              color: "var(--navy)",
              fontSize: "0.9rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Explore Global SEO →
          </Link>
        </div>
      </section>

      <CtaBanner
        heading={
          <>
            Ready to Grow Your <em>Business Globally?</em>
          </>
        }
        description="Let's talk about your goals. Free consultation, no pressure, no obligation."
        primaryLabel="Get a Free Consultation →"
        primaryHref="/contact"
      />
    </>
  );
}
