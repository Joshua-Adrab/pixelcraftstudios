import Link from "next/link";
import type { Metadata } from "next";
import {
  MOBILE_FAQS,
  MOBILE_FEATURES,
  MOBILE_PRICING,
  MOBILE_PROCESS,
  MOBILE_SERVICES,
  MOBILE_TESTIMONIALS,
  MOBILE_TRUST_HIGHLIGHTS,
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
import { MobileHeroVisual } from "@/components/sections/HeroVisuals";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { PricingSection } from "@/components/pricing/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { RelatedServicesSection } from "@/components/sections/RelatedServicesSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "iOS & Android Mobile App Development",
  description:
    "Custom iOS & Android mobile app development for businesses worldwide. Booking apps, client portals & loyalty tools from $999 with App Store launch.",
  path: "/mobile-app-development",
  ogTitle: "iOS & Android Mobile App Development | PixelCraftStudios",
  ogImageAlt: "Custom iOS and Android mobile app development by PixelCraftStudios",
});

export default function MobileAppDevelopmentPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Mobile App Development", path: "/mobile-app-development" },
  ];

  const schema = buildGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/mobile-app-development#service",
      name: "Custom iOS & Android Mobile App Development",
      serviceType: "Mobile App Development",
      description:
        "Custom cross-platform iOS and Android mobile app development for growing businesses worldwide: booking apps, client portals, loyalty programs, and custom workflows starting at $999 USD.",
      path: "/mobile-app-development",
      catalogName: "Mobile App Development Packages",
      tiers: MOBILE_PRICING,
    }),
    buildWebPageNode({
      path: "/mobile-app-development",
      name: "iOS & Android Mobile App Development | PixelCraftStudios",
      description:
        "Custom iOS & Android mobile app development for businesses worldwide. Booking apps, client portals & loyalty tools from $999 with App Store launch.",
      aboutId: "https://pixelcraftstudios.online/mobile-app-development#service",
      breadcrumbs,
      faqs: MOBILE_FAQS,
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
            <span className="eyebrow-text">Global iOS &amp; Android App Agency</span>
          </div>
          <h1>
            Mobile App Development
            <br />
            for <span className="accent">Growing Businesses</span>
            <br />
            iOS &amp; Android
          </h1>
          <p className="hero-desc">
            Take your business global with a custom cross-platform mobile app.
            Booking systems, client portals, loyalty programs, and operational
            tools — built fast, published worldwide on the App Store &amp; Google
            Play.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn-gold">
              Get a Free App Consultation →
            </Link>
            <a href="#pricing" className="btn-ghost">
              View App Packages
            </a>
          </div>
          <div className="hero-stats" role="list">
            <div className="hero-stat" role="listitem">
              <div className="stat-val">iOS</div>
              <div className="stat-label">&amp; Android</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">6–8w</div>
              <div className="stat-label">Avg. Delivery</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">50+</div>
              <div className="stat-label">Apps Launched</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">$999</div>
              <div className="stat-label">Starting Price</div>
            </div>
          </div>
        </div>
        <MobileHeroVisual />
      </header>

      <TrustStrip
        label="Every app includes:"
        items={MOBILE_TRUST_HIGHLIGHTS}
        starIcon={false}
      />

      <section className="section services-bg" aria-labelledby="app-services-heading">
        <div className="section-center">
          <div className="tag-line">What we build</div>
          <h2 className="section-heading" id="app-services-heading">
            Custom Mobile App Types for
            <br />
            Growing Businesses
          </h2>
          <p className="section-sub">
            From focused booking apps to full client management platforms — we
            build the exact mobile app your business needs to retain customers
            and stand out globally.
          </p>
          <div className="divider" />
          <p className="intro-para">
            A mobile app gives your business a direct, always-on channel to your
            customers. Unlike websites, apps live on your customers&apos; home
            screens — meaning <strong>your brand is always one tap away</strong>.
            A mobile app works best alongside a{" "}
            <Link href="/">professionally designed, conversion-ready website</Link>{" "}
            and a strong{" "}
            <Link href="/digital-marketing">digital marketing strategy</Link>.
          </p>
        </div>
        <div className="services-grid">
          {MOBILE_SERVICES.map((svc) => (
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
          <div className="tag-line">Development process</div>
          <h2 className="section-heading" id="process-heading">
            How We Build Your
            <br />
            Custom Mobile App
          </h2>
          <div className="divider" />
        </div>
        <div className="process-steps-4">
          {MOBILE_PROCESS.map((step) => (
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
              Affordable Mobile Apps Built
              <br />
              for Small Business Budgets
            </h2>
            <p className="section-sub">
              Enterprise-quality cross-platform mobile apps at transparent prices
              — keeping you informed and in control from prototype to store launch.
            </p>
            <div className="divider" />
            <div className="features-list">
              {MOBILE_FEATURES.map((feat) => (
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
          <div className="visual-card" aria-label="Mobile app preview">
            <div
              style={{
                background: "#111827",
                borderRadius: "28px",
                border: "1px solid rgba(255,255,255,.08)",
                padding: "1.5rem",
                width: "220px",
                margin: "0 auto",
                position: "relative",
                zIndex: 1,
              }}
              aria-hidden="true"
            >
              <div
                style={{
                  width: "60px",
                  height: "8px",
                  background: "rgba(255,255,255,.1)",
                  borderRadius: "4px",
                  margin: "0 auto 1.25rem",
                }}
              />
              <div className="b-line w-gold" style={{ width: "50%" }} />
              <div className="b-line" style={{ width: "80%" }} />
              <div className="b-line" style={{ width: "60%" }} />
              <div className="b-cards">
                <div className="b-card" />
                <div className="b-card" />
              </div>
              <div className="b-line sm" style={{ width: "70%" }} />
              <div className="b-line xs" style={{ width: "80%" }} />
              <div
                style={{
                  background: "rgba(201,168,76,.22)",
                  border: "1px solid rgba(201,168,76,.35)",
                  borderRadius: "8px",
                  height: "36px",
                  marginTop: "1rem",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <PricingSection
        background="cream"
        tagLine="App packages (USD)"
        heading={
          <>
            Mobile App Development Packages
            <br />
            for Small Businesses
          </>
        }
        subtitle="Transparent pricing with no hidden costs. Every package includes iOS and Android development, custom design, and App Store submission."
        tiers={MOBILE_PRICING}
      />

      <TestimonialsSection
        background="white"
        tagLine="Client stories"
        heading={
          <>
            Businesses Worldwide Winning
            <br />
            with Custom Mobile Apps
          </>
        }
        items={MOBILE_TESTIMONIALS}
      />

      <FaqAccordion
        heading={
          <>
            Mobile App Development
            <br />
            Questions Answered
          </>
        }
        items={MOBILE_FAQS}
      />

      <RelatedServicesSection
        tagLine="Complete your digital presence"
        heading="Related Services from PixelCraftStudios"
        subtitle="Combine your mobile app with a fast conversion-ready website, organic SEO, and targeted paid marketing."
        items={[
          {
            icon: "🖥️",
            title: "$19 Starter Custom Website",
            description:
              "Every app needs a high-speed marketing site to back it up. Launch a custom-coded, SEO-ready business website starting at $19 USD one-time.",
            href: "/affordable-website-design",
            ctaLabel: "See $19 Website Package →",
          },
          {
            icon: "🔍",
            title: "Global & Local SEO",
            description:
              "Get your business discovered before customers even open the app. Our SEO service drives organic traffic and qualified leads month after month.",
            href: "/seo-service",
            ctaLabel: "Explore SEO Service →",
          },
          {
            icon: "📣",
            title: "Digital Marketing",
            description:
              "Promote your app with paid ads, social media, and email campaigns that drive installs and keep users engaged long-term.",
            href: "/digital-marketing",
            ctaLabel: "Explore Digital Marketing →",
          },
        ]}
      />

      <CtaBanner
        heading={
          <>
            Ready to Build Your
            <br />
            <em>Custom Business App?</em>
          </>
        }
        description="Book a free 30-minute consultation. We'll help you scope the right iOS & Android app for your business, budget, and timeline."
        primaryLabel="Book My Free App Consultation →"
        primaryHref="/contact"
        secondaryLabel="Also Need a Website?"
        secondaryHref="/"
      />
    </>
  );
}
