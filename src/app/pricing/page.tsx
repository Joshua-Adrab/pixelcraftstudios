import Link from "next/link";
import type { Metadata } from "next";
import {
  HOME_PRICING,
  MARKETING_PRICING,
  MOBILE_PRICING,
  PRICING_HUB_FAQS,
  SEO_PRICING,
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
import { TrustStrip } from "@/components/sections/TrustStrip";
import { PricingSection } from "@/components/pricing/PricingSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Website & SEO Pricing — From $19 USD",
  description:
    "Transparent USD pricing for small businesses worldwide: custom websites from $19 one-time, SEO from $149/mo, marketing from $199/mo & apps from $999.",
  path: "/pricing",
  ogTitle: "PixelCraftStudios Pricing — Websites From $19 USD, SEO & Apps",
  ogDescription:
    "No hidden retainers or surprise fees. Compare our $19 Starter Website, $249 Premium Website, SEO ($149/mo), Digital Marketing ($199/mo), and Mobile Apps ($999).",
  ogImageAlt:
    "PixelCraftStudios transparent USD pricing for websites starting at $19, SEO, marketing, and mobile apps",
});

const PRICING_TRUST_ITEMS = [
  "Websites From $19 USD",
  "SEO From $149/mo",
  "Marketing From $199/mo",
  "Apps From $999",
  "Zero Hidden Fees",
] as const;

export default function PricingPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Pricing & Packages", path: "/pricing" },
  ];

  const schema = buildGraph([
    buildOrganizationNode([
      "Small Business Website Design Pricing",
      "$19 Starter Custom Website",
      "Affordable SEO Pricing",
      "Digital Marketing Packages",
      "Mobile App Development Pricing",
    ]),
    buildWebSiteNode(),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/pricing#web-design",
      name: "Custom Small Business Website Design Packages",
      serviceType: "Website Design & Development",
      description:
        "Custom small business websites starting at $19 USD one-time (Starter, up to 3 pages) and $249 USD (Premium, unlimited pages, blog, and 30-day support).",
      path: "/pricing",
      catalogName: "Custom Website Design Pricing (USD)",
      tiers: HOME_PRICING,
    }),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/pricing#seo",
      name: "Global & Local SEO Packages",
      serviceType: "Search Engine Optimization",
      description:
        "Month-to-month local and global SEO packages starting at $149/month USD with no long-term contracts.",
      path: "/seo-service",
      catalogName: "SEO Service Pricing (USD)",
      tiers: SEO_PRICING,
    }),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/pricing#digital-marketing",
      name: "Small Business Digital Marketing Packages",
      serviceType: "Digital Marketing",
      description:
        "Social media management, Google & Meta paid ads, email automation, and content strategy starting at $199/month USD.",
      path: "/digital-marketing",
      catalogName: "Digital Marketing Pricing (USD)",
      tiers: MARKETING_PRICING,
    }),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/pricing#mobile-apps",
      name: "iOS & Android Mobile App Packages",
      serviceType: "Mobile App Development",
      description:
        "Cross-platform iOS and Android business apps starting at $999 USD one-time, including App Store and Google Play submission.",
      path: "/mobile-app-development",
      catalogName: "Mobile App Development Pricing (USD)",
      tiers: MOBILE_PRICING,
    }),
    buildWebPageNode({
      path: "/pricing",
      name: "Website & SEO Pricing — From $19 USD | PixelCraftStudios",
      description:
        "Transparent USD pricing for small businesses worldwide: custom websites from $19 one-time, SEO from $149/mo, marketing from $199/mo & apps from $999.",
      breadcrumbs,
      faqs: PRICING_HUB_FAQS,
      speakableSelectors: ["h1", ".hero-desc"],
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
            <span className="eyebrow-text">
              Transparent USD Pricing · Worldwide · Zero Lock-In
            </span>
          </div>
          <h1>
            Simple, Honest Pricing
            <br />
            Starting at <span className="accent">$19 USD</span>
          </h1>
          <p className="hero-desc">
            Every PixelCraftStudios package is published upfront in US Dollars
            with zero hidden platform subscriptions or surprise agency markups.
            Start with our{" "}
            <strong style={{ color: "var(--gold-light)", fontWeight: 600 }}>
              $19 one-time Starter Website
            </strong>{" "}
            or scale with full-site SEO, digital marketing, and custom mobile
            apps.
          </p>
          <div className="hero-actions" style={{ marginBottom: "1.75rem" }}>
            <Link href="/contact?plan=starter-19" className="btn-gold">
              Claim $19 Starter Website →
            </Link>
            <Link href="/affordable-website-design" className="btn-ghost">
              See What&apos;s Inside $19
            </Link>
          </div>
          <nav
            aria-label="Jump to service pricing"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.65rem",
            }}
          >
            <a
              href="#web-design"
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "var(--gold-light)",
                border: "1px solid rgba(201,168,76,0.35)",
                borderRadius: "100px",
                padding: "0.42rem 0.95rem",
                textDecoration: "none",
              }}
            >
              Websites ($19+)
            </a>
            <a
              href="#seo"
              style={{
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.85)",
                border: "1px solid rgba(255,255,255,0.22)",
                borderRadius: "100px",
                padding: "0.42rem 0.95rem",
                textDecoration: "none",
              }}
            >
              SEO ($149/mo+)
            </a>
            <a
              href="#digital-marketing"
              style={{
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.85)",
                border: "1px solid rgba(255,255,255,0.22)",
                borderRadius: "100px",
                padding: "0.42rem 0.95rem",
                textDecoration: "none",
              }}
            >
              Marketing ($199/mo+)
            </a>
            <a
              href="#mobile-apps"
              style={{
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.85)",
                border: "1px solid rgba(255,255,255,0.22)",
                borderRadius: "100px",
                padding: "0.42rem 0.95rem",
                textDecoration: "none",
              }}
            >
              Mobile Apps ($999+)
            </a>
          </nav>
        </div>
      </header>

      <TrustStrip
        label="Transparent global pricing:"
        items={PRICING_TRUST_ITEMS}
        starIcon={false}
      />

      <PricingSection
        id="web-design"
        headingId="pricing-web-design-heading"
        background="white"
        tagLine="01 · Custom website design (one-time USD)"
        heading={
          <>
            Custom Small Business Websites
            <br />
            Starting at $19 USD
          </>
        }
        subtitle="Zero monthly website builder fees. Own your custom SEO-ready website outright with unlimited revisions and fast delivery."
        tiers={HOME_PRICING}
      />

      <section
        className="section"
        style={{ paddingTop: "0", paddingBottom: "4rem", background: "var(--white)" }}
        aria-label="Starter package breakdown"
      >
        <div
          className="answer-box"
          style={{ maxWidth: "900px", margin: "0 auto" }}
        >
          <strong>Curious how our $19 USD Starter Website works?</strong> Read
          the full side-by-side comparison vs. Wix, Squarespace, and traditional
          agencies on our{" "}
          <Link
            href="/affordable-website-design"
            style={{
              color: "var(--navy)",
              fontWeight: 700,
              textDecoration: "underline",
              textDecorationColor: "var(--gold)",
              textUnderlineOffset: "3px",
            }}
          >
            $19 Affordable Website Design breakdown page →
          </Link>
        </div>
      </section>

      <PricingSection
        id="seo"
        headingId="pricing-seo-heading"
        background="cream"
        tagLine="02 · Global & local SEO (monthly USD)"
        heading={
          <>
            Search Engine Optimization Plans
            <br />
            Built to Rank on Google
          </>
        }
        subtitle="Month-to-month technical, local, and international SEO with transparent ranking reports and zero lock-in contracts."
        tiers={SEO_PRICING}
      />

      <PricingSection
        id="digital-marketing"
        headingId="pricing-marketing-heading"
        background="white"
        tagLine="03 · Digital marketing (monthly USD)"
        heading={
          <>
            Digital Marketing Packages
            <br />
            For Consistent Lead Flow
          </>
        }
        subtitle="Social media management, Google & Meta Ads, email automation, and monthly ROI reporting built for small business budgets."
        tiers={MARKETING_PRICING}
      />

      <PricingSection
        id="mobile-apps"
        headingId="pricing-mobile-apps-heading"
        background="cream"
        tagLine="04 · Mobile app development (one-time USD)"
        heading={
          <>
            Custom iOS &amp; Android Apps
            <br />
            Built for Both Stores
          </>
        }
        subtitle="One transparent price covers both Apple App Store and Google Play design, development, submission, and 30-day support."
        tiers={MOBILE_PRICING}
      />

      <FaqAccordion
        tagLine="Pricing FAQ"
        heading={
          <>
            Common Questions About
            <br />
            Our Packages &amp; Billing
          </>
        }
        subtitle="Clear answers about USD pricing, one-time payments, domain ownership, and combining services."
        items={PRICING_HUB_FAQS}
      />

      <CtaBanner
        heading={
          <>
            Ready to Launch for <em>$19 USD</em>
            <br />
            or Need a Custom Bundle?
          </>
        }
        description="Start today with our $19 Starter Website or request a tailored proposal combining custom web design, global SEO, and marketing."
        primaryLabel="Claim $19 Starter Website →"
        primaryHref="/contact?plan=starter-19"
        secondaryLabel="Request Custom Quote"
        secondaryHref="/contact"
      />
    </>
  );
}
