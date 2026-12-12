import Link from "next/link";
import type { Metadata } from "next";
import {
  SEO_FAQS,
  SEO_FEATURES,
  SEO_PRICING,
  SEO_PROCESS,
  SEO_SERVICES,
  SEO_TESTIMONIALS,
  SEO_TRUST_HIGHLIGHTS,
} from "@/config/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildGraph,
  buildOrganizationNode,
  buildServiceNode,
  buildWebPageNode,
  buildWebSiteNode,
} from "@/lib/seo/schema";
import { StructuredData } from "@/lib/seo/structured-data";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SeoHeroVisual } from "@/components/sections/HeroVisuals";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { PricingSection } from "@/components/pricing/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { RelatedServicesSection } from "@/components/sections/RelatedServicesSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Global & Local SEO Services | Rank #1",
  description:
    "Results-driven global & local SEO services for growing businesses worldwide. Technical SEO, keyword strategy & organic leads from $149/mo. Free SEO audit.",
  path: "/seo-service",
  ogTitle: "Global & Local SEO Services | Rank #1 | PixelCraftStudios",
  ogImageAlt: "Global and local SEO services by PixelCraftStudios",
});

export default function SeoServicePage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Global & Local SEO Services", path: "/seo-service" },
  ];

  const schema = buildGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/seo-service#service",
      name: "Global & Local SEO Services for Small Businesses",
      serviceType: "Search Engine Optimization",
      description:
        "Technical, local, and international SEO services for businesses worldwide: keyword strategy, on-page optimization, Core Web Vitals, schema markup, and transparent monthly ranking reports from $149/month USD.",
      path: "/seo-service",
      catalogName: "Global & Local SEO Plans",
      tiers: SEO_PRICING,
    }),
    buildWebPageNode({
      path: "/seo-service",
      name: "Global & Local SEO Services | Rank #1 | PixelCraftStudios",
      description:
        "Results-driven global & local SEO services for growing businesses worldwide. Technical SEO, keyword strategy & organic leads from $149/mo. Free SEO audit.",
      aboutId: "https://pixelcraftstudios.online/seo-service#service",
      breadcrumbs,
      faqs: SEO_FAQS,
      speakableSelectors: ["h1", ".hero-desc"],
    }),
  ]);

  return (
    <>
      <StructuredData data={schema} />

      <header className="hero">
        <div className="hero-bg-circle c1" aria-hidden="true" />
        <div className="hero-bg-circle c2" aria-hidden="true" />
        <div className="hero-bg-lines" aria-hidden="true" />
        <div className="hero-inner">
          <Breadcrumbs items={breadcrumbs} />
          <div className="hero-eyebrow">
            <div className="eyebrow-dot" aria-hidden="true" />
            <span className="eyebrow-text">Free Global SEO Audit Available</span>
          </div>
          <h1>
            Global &amp; Local <span className="accent">SEO Services</span>
            <br />
            Built to Rank #1
            <br />
            on Google Worldwide
          </h1>
          <p className="hero-desc">
            Stop being invisible online. Our technical, local, and international
            SEO service drives compounding organic traffic, top Google rankings,
            and qualified global leads — without paying for ads every month.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn-gold">
              Get a Free SEO Audit →
            </Link>
            <a href="#pricing" className="btn-ghost">
              View SEO Plans
            </a>
          </div>
          <div className="hero-stats" role="list">
            <div className="hero-stat" role="listitem">
              <div className="stat-val">3×</div>
              <div className="stat-label">Avg. Traffic Growth</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">90d</div>
              <div className="stat-label">First Results</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">100%</div>
              <div className="stat-label">Transparent Reports</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">$149</div>
              <div className="stat-label">Starting Price</div>
            </div>
          </div>
        </div>
        <SeoHeroVisual />
      </header>

      <TrustStrip
        label="Every SEO plan includes:"
        items={SEO_TRUST_HIGHLIGHTS}
        starIcon={false}
      />

      <section className="section services-bg" aria-labelledby="seo-services-heading">
        <div className="section-center">
          <div className="tag-line">What&apos;s included</div>
          <h2 className="section-heading" id="seo-services-heading">
            Complete SEO Services for
            <br />
            Small Business Growth
          </h2>
          <p className="section-sub">
            Every SEO strategy we build is tailored to your business — targeting
            the exact high-intent keywords your local or international buyers
            search for right now.
          </p>
          <div className="divider" />
          <p className="intro-para">
            Search engine optimization is the most cost-effective long-term
            acquisition channel for small businesses. Unlike paid ads that stop
            the moment you pause spending,{" "}
            <strong>SEO builds compounding traffic</strong> that grows month over
            month. SEO performs best when your{" "}
            <Link href="/">
              website is professionally designed and technically optimized
            </Link>{" "}
            — read our full{" "}
            <Link href="/blog/how-to-rank-website-globally-2026">
              Global Technical SEO Playbook
            </Link>{" "}
            to see our exact methodology.
          </p>
        </div>
        <div className="services-grid">
          {SEO_SERVICES.map((svc) => (
            <article key={svc.title} className="service-card">
              <div className="svc-icon-wrap" aria-hidden="true">
                {svc.icon}
              </div>
              <h3>{svc.title}</h3>
              <p>{svc.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section process-bg" aria-labelledby="process-heading">
        <div className="section-center">
          <div className="tag-line">How it works</div>
          <h2 className="section-heading" id="process-heading">
            Our Small Business SEO
            <br />
            Process in 4 Steps
          </h2>
          <div className="divider" />
        </div>
        <div className="process-steps-4">
          {SEO_PROCESS.map((step) => (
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

      <section className="section" aria-labelledby="why-heading">
        <div className="features-wrap">
          <div>
            <div className="tag-line">Why choose PixelCraftStudios SEO</div>
            <h2 className="section-heading" id="why-heading">
              SEO That Works for
              <br />
              Growing Businesses, Not Agencies
            </h2>
            <p className="section-sub">
              We focus on results business owners can actually measure — more
              qualified inquiries, stronger rankings, and sustainable organic
              revenue.
            </p>
            <div className="divider" />
            <div className="features-list">
              {SEO_FEATURES.map((feat) => (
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
          <div className="visual-card" aria-label="SEO performance metrics">
            <div className="metric-grid">
              <div className="metric">
                <span className="metric-val">+247%</span>
                <div className="metric-label">Organic traffic increase</div>
              </div>
              <div className="metric">
                <span className="metric-val">#1</span>
                <div className="metric-label">Google ranking achieved</div>
              </div>
              <div className="metric">
                <span className="metric-val">90d</span>
                <div className="metric-label">First visible results</div>
              </div>
              <div className="metric">
                <span className="metric-val">3.2×</span>
                <div className="metric-label">Average ROI delivered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PricingSection
        background="cream"
        tagLine="SEO plans (USD)"
        heading={
          <>
            Affordable SEO Plans for
            <br />
            Every Small Business
          </>
        }
        subtitle="Transparent monthly pricing with no hidden fees and no lock-in contracts. Start growing organic traffic today."
        tiers={SEO_PRICING}
      />

      <TestimonialsSection
        background="white"
        tagLine="Client results"
        heading={
          <>
            Real Businesses,
            <br />
            Real SEO Results
          </>
        }
        items={SEO_TESTIMONIALS}
      />

      <FaqAccordion
        heading={
          <>
            Common Questions About
            <br />
            Global &amp; Local SEO
          </>
        }
        items={SEO_FAQS}
      />

      <RelatedServicesSection
        tagLine="Complete your digital strategy"
        heading={
          <>
            Pair SEO with These
            <br />
            PixelCraftStudios Services
          </>
        }
        subtitle="SEO performs best as part of a complete digital strategy. Combine it with a fast custom website, targeted ads, and a mobile app."
        items={[
          {
            icon: "🌐",
            title: "Custom Website Design ($19+)",
            description:
              "SEO starts with a fast, technically optimized website. Launch a custom-coded Starter site from $19 USD one-time or explore unlimited-page plans.",
            href: "/affordable-website-design",
            ctaLabel: "See $19 website package →",
          },
          {
            icon: "📣",
            title: "Digital Marketing",
            description:
              "Complement your organic SEO growth with paid ads and social media to generate immediate leads while your rankings compound.",
            href: "/digital-marketing",
            ctaLabel: "Explore digital marketing →",
          },
          {
            icon: "📲",
            title: "Mobile App Development",
            description:
              "Once customers discover you through SEO, retain them with a custom iOS & Android app that puts your brand on their home screen.",
            href: "/mobile-app-development",
            ctaLabel: "Explore mobile apps →",
          },
        ]}
      />

      <CtaBanner
        heading={
          <>
            Ready to Rank Higher
            <br />
            <em>on Google?</em>
          </>
        }
        description="Get your free SEO audit today — we'll show you exactly what's holding your website back from page one locally and globally."
        primaryLabel="Get My Free SEO Audit →"
        primaryHref="/contact"
        secondaryLabel="Read Our Global SEO Guide"
        secondaryHref="/blog/how-to-rank-website-globally-2026"
      />
    </>
  );
}
