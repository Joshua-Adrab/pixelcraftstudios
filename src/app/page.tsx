import Link from "next/link";
import type { Metadata } from "next";
import {
  HOME_FAQS,
  HOME_FEATURES,
  HOME_INDUSTRIES,
  HOME_PRICING,
  HOME_PROCESS,
  HOME_RELATED_SERVICES,
  HOME_SERVICES,
  HOME_TESTIMONIALS,
  HOME_TRUST_HIGHLIGHTS,
} from "@/config/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildArticleNode,
  buildGraph,
  buildOrganizationNode,
  buildServiceNode,
  buildWebPageNode,
  buildWebSiteNode,
} from "@/lib/seo/schema";
import { StructuredData } from "@/lib/seo/structured-data";
import { HomeHeroVisual } from "@/components/sections/HeroVisuals";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { PricingSection } from "@/components/pricing/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { RelatedServicesSection } from "@/components/sections/RelatedServicesSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Website Design From $19 | PixelCraftStudios",
  description:
    "Affordable custom website design from $19 USD for small businesses worldwide. Up to 3 pages, mobile-first, SEO-ready, unlimited revisions & 2–3 day delivery.",
  path: "/",
  ogTitle: "Custom Website Design From $19 USD | PixelCraftStudios",
  ogImageAlt:
    "PixelCraftStudios custom small business website design starting at $19 USD worldwide",
});

export default function HomePage() {
  const schema = buildGraph([
    buildOrganizationNode([
      "Custom Website Design",
      "Small Business Web Development",
      "Technical SEO",
      "Global SEO",
      "Local SEO",
      "Core Web Vitals Optimization",
      "Digital Marketing",
      "Mobile App Development",
    ]),
    buildWebSiteNode(),
    buildWebPageNode({
      path: "/",
      name: "Custom Website Design From $19 | PixelCraftStudios",
      description:
        "Affordable custom website design from $19 USD for small businesses worldwide. Up to 3 pages, mobile-first, SEO-ready, unlimited revisions & 2–3 day delivery.",
      aboutId: "https://pixelcraftstudios.online/#service",
      breadcrumbs: [{ name: "Home", path: "/" }],
      faqs: HOME_FAQS,
      speakableSelectors: ["h1", ".hero-desc", "#content-heading"],
    }),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/#service",
      name: "Custom Website Design for Small Businesses Worldwide",
      serviceType: "Website Design and Development",
      description:
        "Custom website design and development for small businesses worldwide: SEO optimized, mobile-first, Core Web Vitals ready, fast delivery, unlimited revisions. Starter package from $19 USD.",
      path: "/",
      catalogName: "Small Business Website Design Packages",
      tiers: HOME_PRICING,
    }),
    buildArticleNode({
      id: "https://pixelcraftstudios.online/#guide",
      headline: "Why Small Businesses Need a Professional Website in 2026",
      description:
        "A complete global guide explaining why small businesses need a fast, SEO-optimized custom website in 2026, realistic pricing, timelines, and digital growth strategy.",
      path: "/",
      datePublished: "2025-05-23",
      dateModified: "2026-12-12",
      webpageId: "https://pixelcraftstudios.online/#webpage",
    }),
  ]);

  return (
    <>
      <StructuredData data={schema} />

      {/* ═══ HERO ═══ */}
      <header className="hero">
        <div className="hero-bg-circle c1" aria-hidden="true" />
        <div className="hero-bg-circle c2" aria-hidden="true" />
        <div className="hero-bg-lines" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-eyebrow" role="status" aria-label="Custom websites starting at 19 USD worldwide">
            <div className="eyebrow-dot" aria-hidden="true" />
            <span className="eyebrow-text">
              Starter Custom Websites From $19 USD · Worldwide
            </span>
          </div>
          <h1>
            Custom Website Design
            <br />
            for <span className="accent">Small Businesses</span>
            <br />
            Starting at $19
          </h1>
          <p className="hero-desc">
            Launch a fast, custom-coded, SEO-ready website for your small
            business starting at just <strong>$19 USD one-time</strong> — up to
            3 custom pages, mobile-first layout, contact form, 2–3 day delivery,
            and unlimited revisions. Trusted worldwide across the US, UK,
            Canada, Australia &amp; Europe.
          </p>
          <div className="hero-actions">
            <Link
              href="/contact?plan=starter-19"
              className="btn-gold"
              aria-label="Claim the $19 Starter custom website package"
            >
              Claim $19 Starter Website
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M2 7h10M7 2l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link href="/affordable-website-design" className="btn-ghost">
              See What&apos;s Inside $19 →
            </Link>
          </div>
          <div className="hero-stats" role="list" aria-label="Key service statistics">
            <div className="hero-stat" role="listitem">
              <div className="stat-val">100+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">2–3d</div>
              <div className="stat-label">Avg. Delivery</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">∞</div>
              <div className="stat-label">Revisions</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">$19</div>
              <div className="stat-label">Starting Price</div>
            </div>
          </div>
        </div>
        <HomeHeroVisual />
      </header>

      {/* ═══ TRUST STRIP ═══ */}
      <TrustStrip label="Every website includes:" items={HOME_TRUST_HIGHLIGHTS} starIcon />

      {/* ═══ SERVICES ═══ */}
      <section id="services" className="section services-bg" aria-labelledby="services-heading">
        <div className="section-center">
          <div className="tag-line">What we build</div>
          <h2 className="section-heading" id="services-heading">
            Website Design &amp; Development Services
            <br />
            for Small Businesses
          </h2>
          <p className="section-sub">
            Every website we build is custom-designed, SEO optimized, and built
            specifically to help small businesses attract more clients and grow
            online.
          </p>
          <div className="divider" />
          <p className="intro-para">
            At PixelCraftStudios, we specialize in{" "}
            <strong>small business website design and development</strong>.
            Whether you need a brand-new website or a complete redesign, every
            project is handcrafted — no page builders, no generic templates. Just
            a <strong>professional, SEO optimized website</strong> built around
            your goals, your brand, and your global or local customers.
          </p>
        </div>
        <div className="services-grid" role="list">
          {HOME_SERVICES.map((svc) => (
            <article key={svc.title} className="service-card" role="listitem">
              <div className="svc-icon-wrap" aria-hidden="true">
                {svc.icon}
              </div>
              <h3>{svc.title}</h3>
              <p>{svc.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ═══ WHO WE HELP ═══ */}
      <section id="who" className="section who-bg" aria-labelledby="who-heading">
        <div className="section-center">
          <div className="tag-line">Who we serve</div>
          <h2 className="section-heading" id="who-heading">
            Website Design for Every
            <br />
            Type of Small Business
          </h2>
          <p className="section-sub">
            From solo service providers to growing global brands — if you need a
            professional website that ranks and converts, we build it.
          </p>
          <div className="divider" />
        </div>
        <div className="who-grid" role="list">
          {HOME_INDUSTRIES.map((ind) => (
            <div key={ind.title} className="who-card" role="listitem">
              <span className="who-icon" aria-hidden="true">
                {ind.icon}
              </span>
              <h3>{ind.title}</h3>
              <p>{ind.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PROCESS ═══ */}
      <section className="section process-bg" aria-labelledby="process-heading">
        <div className="section-center">
          <div className="tag-line">How it works</div>
          <h2 className="section-heading" id="process-heading">
            Your Small Business Website
            <br />
            Live in 3 Simple Steps
          </h2>
          <p className="section-sub">
            A transparent, stress-free process — so you always know exactly
            what&apos;s happening and when your site goes live.
          </p>
          <div className="divider" />
        </div>
        <div className="process-steps-3">
          {HOME_PROCESS.map((step) => (
            <div key={step.number} className="process-step">
              <div className="step-number" aria-hidden="true">
                {step.number}
              </div>
              <div className="step-badge" aria-hidden="true">
                {step.icon}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section id="features" className="section" aria-labelledby="features-heading">
        <div className="features-wrap">
          <div>
            <div className="tag-line">Why choose PixelCraftStudios</div>
            <h2 className="section-heading" id="features-heading">
              Professional Website Design
              <br />
              Small Businesses Can Trust
            </h2>
            <p className="section-sub">
              We combine smart design strategy with clean, server-rendered Next.js
              engineering — delivering websites that rank on Google, load fast,
              and turn visitors into paying clients.
            </p>
            <div className="divider" />
            <div className="features-list">
              {HOME_FEATURES.map((feat) => (
                <div key={feat.title} className="feat">
                  <div className="feat-icon" aria-hidden="true">
                    {feat.icon}
                  </div>
                  <div className="feat-text">
                    <h3>{feat.title}</h3>
                    <p>{feat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="visual-card"
            aria-label="Website design preview showing performance score"
          >
            <div
              className="browser-frame"
              role="img"
              aria-label="Browser preview of a small business website"
            >
              <div className="browser-bar" aria-hidden="true">
                <div className="b-dot" style={{ background: "#ff5f57" }} />
                <div className="b-dot" style={{ background: "#febc2e" }} />
                <div className="b-dot" style={{ background: "#28c840" }} />
                <div className="b-addr">yourbusiness.com</div>
              </div>
              <div className="browser-body" aria-hidden="true">
                <div className="b-line w-70" />
                <div className="b-line w-50" />
                <div className="b-line w-gold" />
                <div className="b-cards">
                  <div className="b-card" />
                  <div className="b-card" />
                  <div className="b-card" />
                </div>
                <div className="b-line sm" />
                <div className="b-line xs" />
              </div>
            </div>
            <div
              className="score-badge"
              role="status"
              aria-label="Page speed score 98 out of 100"
            >
              <span className="score-num">98</span>
              <span className="score-label">Page Speed</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EDUCATIONAL CONTENT GUIDE ═══ */}
      <section className="section content-section" aria-labelledby="content-heading">
        <article className="content-article">
          <div className="tag-line">The complete 2026 guide</div>
          <h2 id="content-heading">
            Why Small Businesses Need a Professional Website in 2026
          </h2>
          <p>
            If you run a small business without a fast, custom website, you&apos;re
            invisible to the vast majority of buyers searching on Google and AI
            answer engines. Here&apos;s what the data shows — and what an
            SEO-engineered website actually delivers globally.
          </p>

          <h3>Does a small business really need a website?</h3>
          <p>
            Yes — and here&apos;s why.{" "}
            <strong>Over 97% of consumers search online</strong> before deciding
            which business to trust, whether they&apos;re buying locally or hiring
            remotely across borders. Without a professional website, competitors
            capture that intent. A well-structured website works 24/7 across
            every time zone as your credibility engine, organic search magnet,
            and highest-converting sales channel.
          </p>

          <h3>What makes a high-ranking small business website?</h3>
          <p>
            A modern, high-performing business website must excel on both search
            engines and human conversion:
          </p>
          <ul>
            <li>
              <strong>Sub-2-second Core Web Vitals speed</strong> — Google data
              shows 53% of mobile visitors abandon pages taking over 3 seconds to
              load
            </li>
            <li>
              <strong>Mobile-first responsive architecture</strong> — over 60% of
              global searches occur on smartphones
            </li>
            <li>
              <strong>Technical &amp; international SEO foundation</strong> —
              clean canonical URLs, semantic HTML5 headings, hreflang readiness,
              and validated JSON-LD structured data
            </li>
            <li>
              <strong>Instant E-E-A-T credibility</strong> — bespoke typography,
              transparent pricing, privacy compliance, and clear brand positioning
            </li>
            <li>
              <strong>Frictionless calls-to-action</strong> — making it
              effortless for visitors anywhere in the world to inquire or book a
              consultation
            </li>
          </ul>

          <hr className="content-divider" />

          <h3>How much does a custom small business website cost globally?</h3>
          <p>
            Website design pricing varies widely across regions. Freelancers
            typically charge $500–$5,000, traditional agencies charge
            $5,000–$50,000+, and DIY builders like Wix or Squarespace cost
            $200–$500/year in recurring fees while leaving you with bloated code
            and generic templates. At PixelCraftStudios,{" "}
            <strong>our custom small business website packages start at just $19 USD</strong>{" "}
            — handcrafted, SEO-optimized, globally hosted, and backed by
            unlimited revisions. See the complete breakdown on our{" "}
            <Link href="/affordable-website-design">
              $19 Starter Website Package page
            </Link>{" "}
            or compare options in our{" "}
            <Link href="/blog/small-business-website-cost-2026">
              2026 Small Business Website Cost Guide
            </Link>
            .
          </p>

          <h3>How long does it take to build a custom website?</h3>
          <p>
            With PixelCraftStudios, you receive your{" "}
            <strong>initial custom design concept within 2–3 business days</strong>{" "}
            regardless of your time zone. Starter websites launch within days,
            while larger multi-page custom builds complete within 2–6 weeks —
            with unlimited revisions throughout.
          </p>

          <h3>What is SEO-optimized &amp; AI-search-ready website design?</h3>
          <p>
            An SEO-optimized website is engineered from the code up so Google,
            Bing, and AI search assistants (ChatGPT Search, Perplexity, Google AI
            Overviews) can effortlessly crawl, verify, and cite your business.
            That includes clean heading hierarchy (H1–H3), high-intent copy,
            optimized fonts, Core Web Vitals performance, clean URLs, and
            Google-compliant JSON-LD structured data — all included from day one.
          </p>

          <hr className="content-divider" />

          <h3>How does your website connect to your global digital growth strategy?</h3>
          <p>
            A fast, conversion-focused website is the anchor of every acquisition
            channel. Once launched, accelerate organic discovery across local and
            international markets with our{" "}
            <Link href="/seo-service">global &amp; local SEO services</Link>. For
            rapid lead generation, pair it with our{" "}
            <Link href="/digital-marketing">ROI-focused digital marketing service</Link>{" "}
            across Google Ads, Meta Ads, and email automation. And when
            you&apos;re ready to retain customers on their home screens, explore
            our{" "}
            <Link href="/mobile-app-development">
              custom iOS &amp; Android mobile app development
            </Link>
            .
          </p>
        </article>
      </section>

      {/* ═══ PRICING ═══ */}
      <PricingSection
        background="white"
        tagLine="Transparent global pricing (USD)"
        heading={
          <>
            Affordable Website Design Packages
            <br />
            for Small Businesses Worldwide
          </>
        }
        subtitle="No hidden fees. No surprises. Honest, affordable USD pricing for professional custom website design — serving businesses in the US, UK, Canada, Australia, Europe & worldwide."
        tiers={HOME_PRICING}
      />

      {/* ═══ TESTIMONIALS ═══ */}
      <TestimonialsSection
        background="cream"
        tagLine="Client reviews"
        heading={
          <>
            Small Business Owners Worldwide
            <br />
            Love Their New Websites
          </>
        }
        items={HOME_TESTIMONIALS}
      />

      {/* ═══ FAQ ═══ */}
      <FaqAccordion
        heading={
          <>
            Frequently Asked Questions About
            <br />
            Small Business Website Design
          </>
        }
        subtitle="Clear answers to the most common questions from small business owners about our website design and development service."
        items={HOME_FAQS}
      />

      {/* ═══ RELATED SERVICES ═══ */}
      <RelatedServicesSection
        tagLine="More from PixelCraftStudios"
        heading={
          <>
            Grow Your Small Business
            <br />
            Beyond Just a Website
          </>
        }
        subtitle="A great website is just the beginning. Pair it with SEO, digital marketing, and mobile app development to grow your market worldwide."
        items={HOME_RELATED_SERVICES}
      />

      {/* ═══ CTA ═══ */}
      <CtaBanner
        heading={
          <>
            Ready to Get Your
            <br />
            <em>Small Business Online?</em>
          </>
        }
        description="Join 100+ small businesses that chose PixelCraftStudios for professional website design. SEO optimized, fast delivery, unlimited revisions — guaranteed from $19."
        primaryLabel="Get a Free Consultation →"
        primaryHref="/contact"
        secondaryLabel="View Packages"
        secondaryHref="#pricing"
      />
    </>
  );
}
