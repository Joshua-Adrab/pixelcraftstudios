import Link from "next/link";
import type { Metadata } from "next";
import {
  MARKETING_FAQS,
  MARKETING_FEATURES,
  MARKETING_PRICING,
  MARKETING_PROCESS,
  MARKETING_SERVICES,
  MARKETING_TESTIMONIALS,
  MARKETING_TRUST_HIGHLIGHTS,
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
import { MarketingHeroVisual } from "@/components/sections/HeroVisuals";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { PricingSection } from "@/components/pricing/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { RelatedServicesSection } from "@/components/sections/RelatedServicesSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing Services Worldwide",
  description:
    "ROI-driven digital marketing services for businesses worldwide. Social media, Google & Meta ads, email automation & growth strategy from $199/mo.",
  path: "/digital-marketing",
  ogTitle: "Digital Marketing Services Worldwide | PixelCraftStudios",
  ogImageAlt: "Global digital marketing services by PixelCraftStudios",
});

export default function DigitalMarketingPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Digital Marketing", path: "/digital-marketing" },
  ];

  const schema = buildGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/digital-marketing#service",
      name: "Global Digital Marketing Services for Small Businesses",
      serviceType: "Digital Marketing",
      description:
        "Full-service omnichannel digital marketing for growing businesses worldwide: social media management, Google & Meta Ads, email automation, retargeting, and content strategy from $199/month USD.",
      path: "/digital-marketing",
      catalogName: "Digital Marketing Plans",
      tiers: MARKETING_PRICING,
    }),
    buildWebPageNode({
      path: "/digital-marketing",
      name: "Digital Marketing Services Worldwide | PixelCraftStudios",
      description:
        "ROI-driven digital marketing services for businesses worldwide. Social media, Google & Meta ads, email automation & growth strategy from $199/mo.",
      aboutId: "https://pixelcraftstudios.online/digital-marketing#service",
      breadcrumbs,
      faqs: MARKETING_FAQS,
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
            <span className="eyebrow-text">Free Global Strategy Call Available</span>
          </div>
          <h1>
            Digital Marketing That
            <br />
            Scales Your <span className="accent">Business</span>
            <br />
            Worldwide, Fast
          </h1>
          <p className="hero-desc">
            Reach more customers across local and global markets, build brand
            authority, and generate consistent leads with omnichannel digital
            marketing — social media, Google &amp; Meta ads, email automation,
            and content working together.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn-gold">
              Book a Free Strategy Call →
            </Link>
            <a href="#pricing" className="btn-ghost">
              View Marketing Plans
            </a>
          </div>
          <div className="hero-stats" role="list">
            <div className="hero-stat" role="listitem">
              <div className="stat-val">5×</div>
              <div className="stat-label">Avg. ROAS Delivered</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">30d</div>
              <div className="stat-label">To First Leads</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">100+</div>
              <div className="stat-label">Businesses Grown</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">$199</div>
              <div className="stat-label">Starting Price</div>
            </div>
          </div>
        </div>
        <MarketingHeroVisual />
      </header>

      <TrustStrip
        label="Channels we manage:"
        items={MARKETING_TRUST_HIGHLIGHTS}
        starIcon={false}
      />

      <section className="section services-bg" aria-labelledby="dm-services-heading">
        <div className="section-center">
          <div className="tag-line">What we do</div>
          <h2 className="section-heading" id="dm-services-heading">
            Complete Digital Marketing Services
            <br />
            for Small Businesses
          </h2>
          <p className="section-sub">
            A full-funnel digital marketing approach — attracting, engaging, and
            converting your ideal customers across every channel that matters.
          </p>
          <div className="divider" />
          <p className="intro-para">
            Most small businesses waste money on digital marketing because they
            use disconnected tactics without a clear strategy. At
            PixelCraftStudios, we build a{" "}
            <strong>cohesive digital marketing system</strong> where social
            media, paid ads, email campaigns, and content reinforce one another.
            Every campaign converts stronger when it sends traffic to a{" "}
            <Link href="/">professionally designed, conversion-ready website</Link>{" "}
            paired with our <Link href="/seo-service">global &amp; local SEO service</Link>.
          </p>
        </div>
        <div className="services-grid">
          {MARKETING_SERVICES.map((svc) => (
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
          <div className="tag-line">Our approach</div>
          <h2 className="section-heading" id="process-heading">
            How We Grow Your Small Business
            <br />
            with Digital Marketing
          </h2>
          <div className="divider" />
        </div>
        <div className="process-steps-4">
          {MARKETING_PROCESS.map((step) => (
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
            <div className="tag-line">Why PixelCraftStudios</div>
            <h2 className="section-heading" id="why-heading">
              Digital Marketing Built
              <br />
              Around Your Business Goals
            </h2>
            <p className="section-sub">
              We don&apos;t use cookie-cutter campaigns. Every strategy is
              custom-built around your margins, budget, and ideal global or local
              customers.
            </p>
            <div className="divider" />
            <div className="features-list">
              {MARKETING_FEATURES.map((feat) => (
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
          <div className="visual-card" aria-label="Marketing performance metrics">
            <div className="metric-grid">
              <div className="metric">
                <span className="metric-val">5×</span>
                <div className="metric-label">Average ROAS</div>
              </div>
              <div className="metric">
                <span className="metric-val">–42%</span>
                <div className="metric-label">Cost per lead reduction</div>
              </div>
              <div className="metric">
                <span className="metric-val">+180%</span>
                <div className="metric-label">Social engagement growth</div>
              </div>
              <div className="metric">
                <span className="metric-val">30d</span>
                <div className="metric-label">First leads generated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PricingSection
        background="cream"
        tagLine="Marketing plans (USD)"
        heading={
          <>
            Digital Marketing Plans for
            <br />
            Every Small Business Budget
          </>
        }
        subtitle="Flexible monthly plans with transparent pricing. No long contracts — stay because you see measurable ROI."
        tiers={MARKETING_PRICING}
      />

      <TestimonialsSection
        background="white"
        tagLine="Client wins"
        heading={
          <>
            Businesses Growing Worldwide
            <br />
            with Digital Marketing
          </>
        }
        items={MARKETING_TESTIMONIALS}
      />

      <FaqAccordion
        heading={
          <>
            Digital Marketing Questions
            <br />
            Business Owners Ask
          </>
        }
        items={MARKETING_FAQS}
      />

      <RelatedServicesSection
        tagLine="Build a complete digital presence"
        heading={
          <>
            Maximize Your Results with
            <br />
            These PixelCraftStudios Services
          </>
        }
        subtitle="Digital marketing campaigns convert more customers when paired with a fast website, organic SEO, and a direct mobile channel."
        items={[
          {
            icon: "🌐",
            title: "$19 Starter Custom Website",
            description:
              "Your ad traffic lands on your website — make sure it converts. Launch a fast, custom-coded 3-page website from $19 USD one-time.",
            href: "/affordable-website-design",
            ctaLabel: "See $19 Starter package →",
          },
          {
            icon: "🔍",
            title: "Global & Local SEO",
            description:
              "Combine paid ads with compounding organic growth. Our SEO service builds rankings that generate free search traffic alongside your ads.",
            href: "/seo-service",
            ctaLabel: "Explore SEO →",
          },
          {
            icon: "📲",
            title: "Mobile App Development",
            description:
              "Turn your marketing leads into loyal repeat customers with a custom mobile app — push notifications, loyalty programs, and direct booking.",
            href: "/mobile-app-development",
            ctaLabel: "Explore mobile apps →",
          },
        ]}
      />

      <CtaBanner
        heading={
          <>
            Ready to Grow Your
            <br />
            <em>Business Worldwide?</em>
          </>
        }
        description="Book a free 30-minute strategy call. We'll audit your current marketing funnel and show you where your biggest ROI opportunities are."
        primaryLabel="Book My Free Strategy Call →"
        primaryHref="/contact"
        secondaryLabel="Also Need Global SEO?"
        secondaryHref="/seo-service"
      />
    </>
  );
}
