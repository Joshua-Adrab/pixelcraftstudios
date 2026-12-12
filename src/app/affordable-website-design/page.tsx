import Link from "next/link";
import type { Metadata } from "next";
import {
  AFFORDABLE_FAQS,
  AFFORDABLE_IDEAL_FOR,
  AFFORDABLE_INCLUDED,
  AFFORDABLE_PROCESS,
  AFFORDABLE_TRANSPARENCY,
  AFFORDABLE_TRUST_HIGHLIGHTS,
  HOME_PRICING,
  HOME_TESTIMONIALS,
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
import { StarterHeroVisual } from "@/components/sections/HeroVisuals";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { PricingSection } from "@/components/pricing/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { RelatedServicesSection } from "@/components/sections/RelatedServicesSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Affordable Website Design From $19 USD",
  description:
    "Get a custom 3-page small business website for $19 USD one-time. SEO-ready, mobile-first, unlimited revisions & 2–3 day delivery. Zero monthly builder fees.",
  path: "/affordable-website-design",
  ogTitle: "Affordable Custom Website Design — Starting at $19 USD One-Time",
  ogDescription:
    "Launch a fast, mobile-first, SEO-optimized 3-page small business website for $19 USD one-time. Unlimited revisions and 2–3 day delivery worldwide.",
  ogImageAlt:
    "PixelCraftStudios $19 USD affordable custom website design for small businesses",
});

export default function AffordableWebsiteDesignPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Affordable Website Design ($19)", path: "/affordable-website-design" },
  ];

  const schema = buildGraph([
    buildOrganizationNode([
      "Affordable Small Business Website Design",
      "$19 Starter Custom Website Design",
      "One-Time Payment Website Development",
      "SEO-Ready Small Business Websites",
      "Responsive Mobile-First Web Design",
    ]),
    buildWebSiteNode(),
    buildServiceNode({
      id: "https://pixelcraftstudios.online/affordable-website-design#service",
      name: "Affordable Custom Website Design ($19 USD Starter Package)",
      serviceType: "Affordable Website Design",
      description:
        "Custom 3-page small business website design for $19 USD one-time — mobile-first, SEO optimized, contact form, unlimited revisions, and 2–3 day delivery worldwide with zero monthly builder fees.",
      path: "/affordable-website-design",
      catalogName: "Affordable Custom Website Design Packages (USD)",
      tiers: HOME_PRICING,
    }),
    buildWebPageNode({
      path: "/affordable-website-design",
      name: "Affordable Website Design From $19 USD | PixelCraftStudios",
      description:
        "Get a custom 3-page small business website for $19 USD one-time. SEO-ready, mobile-first, unlimited revisions & 2–3 day delivery. Zero monthly builder fees.",
      aboutId:
        "https://pixelcraftstudios.online/affordable-website-design#service",
      breadcrumbs,
      faqs: AFFORDABLE_FAQS,
      speakableSelectors: ["h1", ".hero-desc", ".answer-box"],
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
            <span className="eyebrow-text">
              Starter Website Package · $19 USD One-Time · Worldwide
            </span>
          </div>
          <h1>
            Affordable Custom
            <br />
            Website Design Starting
            <br />
            at <span className="accent">$19 USD</span>
          </h1>
          <p className="hero-desc">
            Skip $300/year drag-and-drop subscriptions and $3,000 agency quotes.
            Get a fast, custom-coded, mobile-friendly, SEO-ready 3-page small
            business website for a single{" "}
            <strong style={{ color: "var(--gold-light)", fontWeight: 600 }}>
              $19 USD one-time payment
            </strong>{" "}
            — with unlimited revisions and 2–3 day delivery worldwide.
          </p>
          <div className="hero-actions">
            <Link href="/contact?plan=starter-19" className="btn-gold">
              Claim $19 Starter Website →
            </Link>
            <a href="#comparison" className="btn-ghost">
              Compare vs. Wix &amp; Agencies
            </a>
          </div>
          <div className="hero-stats" role="list">
            <div className="hero-stat" role="listitem">
              <div className="stat-val">$19</div>
              <div className="stat-label">One-Time USD</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">3</div>
              <div className="stat-label">Custom Pages</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">2–3d</div>
              <div className="stat-label">Fast Delivery</div>
            </div>
            <div className="hero-stat" role="listitem">
              <div className="stat-val">∞</div>
              <div className="stat-label">Revisions</div>
            </div>
          </div>
        </div>
        <StarterHeroVisual />
      </header>

      <TrustStrip
        label="Included in $19 Starter:"
        items={AFFORDABLE_TRUST_HIGHLIGHTS}
        starIcon={false}
      />

      <section
        className="section services-bg"
        aria-labelledby="starter-included-heading"
      >
        <div className="section-center">
          <div className="tag-line">Everything inside $19 USD</div>
          <h2 className="section-heading" id="starter-included-heading">
            What You Get in Our
            <br />
            $19 Starter Website Package
          </h2>
          <p className="section-sub">
            Zero stripped-down &ldquo;coming soon&rdquo; placeholders. Every $19
            Starter website is built to launch your business credibly on Google
            and convert visitors into leads.
          </p>
          <div className="divider" />
          <p className="intro-para">
            Most small business owners delay launching a real website because
            agencies quote thousands and DIY builders trap them in recurring
            monthly fees. Our{" "}
            <strong>$19 USD one-time Starter package</strong> removes every
            barrier — giving you clean, fast, mobile-first custom web design in
            48–72 hours. Want to compare all services? View our{" "}
            <Link href="/pricing">full transparent pricing table</Link> or read
            our breakdown on{" "}
            <Link href="/blog/affordable-custom-website-for-19-dollars">
              how a $19 custom website compares in 2026
            </Link>
            .
          </p>
        </div>
        <div className="services-grid">
          {AFFORDABLE_INCLUDED.map((item) => (
            <article key={item.title} className="service-card">
              <div className="svc-icon-wrap" aria-hidden="true">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="how-19-works-heading">
        <div className="features-wrap">
          <div>
            <div className="tag-line">Zero catch · Full transparency</div>
            <h2 className="section-heading" id="how-19-works-heading">
              How We Deliver a Real
              <br />
              Custom Website for $19 USD
            </h2>
            <p className="section-sub">
              Skeptical about a $19 custom website? You should ask how it works.
              Here is the exact engineering and business model behind our
              Starter pricing.
            </p>
            <div className="divider" />
            <div className="features-list">
              {AFFORDABLE_TRANSPARENCY.map((feat) => (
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
            aria-label="Transparent $19 Starter website cost breakdown"
          >
            <div className="metric-grid">
              <div className="metric">
                <span className="metric-val">$19</span>
                <div className="metric-label">One-time design &amp; build</div>
              </div>
              <div className="metric">
                <span className="metric-val">$0/mo</span>
                <div className="metric-label">Platform builder fees</div>
              </div>
              <div className="metric">
                <span className="metric-val">48–72h</span>
                <div className="metric-label">First custom preview</div>
              </div>
              <div className="metric">
                <span className="metric-val">100%</span>
                <div className="metric-label">Website code ownership</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="comparison"
        className="section content-section"
        aria-labelledby="comparison-heading"
      >
        <div className="content-article">
          <div className="tag-line">Side-by-side comparison</div>
          <h2 id="comparison-heading">
            $19 Starter Website vs. DIY Builders &amp; Traditional Agencies
          </h2>

          <div className="answer-box">
            <strong>Quick Summary:</strong> For new small businesses,
            freelancers, and local service providers, a{" "}
            <strong>$19 USD one-time custom website</strong> from
            PixelCraftStudios saves $200–$600/year compared to Wix or
            Squarespace while loading significantly faster and shipping with
            clean, SEO-ready HTML instead of bloated drag-and-drop scripts.
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">PixelCraftStudios ($19)</th>
                  <th scope="col">Wix / Squarespace</th>
                  <th scope="col">Traditional Agency</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Upfront Price</strong>
                  </td>
                  <td>
                    <strong>$19 USD (one-time)</strong>
                  </td>
                  <td>$0 upfront + DIY hours</td>
                  <td>$2,500 – $8,000+</td>
                </tr>
                <tr>
                  <td>
                    <strong>Monthly Builder Fees</strong>
                  </td>
                  <td>
                    <strong>$0 / month</strong>
                  </td>
                  <td>$16 – $49 / month forever</td>
                  <td>$100 – $300 / month retainer</td>
                </tr>
                <tr>
                  <td>
                    <strong>3-Year Total Platform Cost</strong>
                  </td>
                  <td>
                    <strong>$19 USD (+ optional $12/yr domain)</strong>
                  </td>
                  <td>$576 – $1,764+</td>
                  <td>$6,100 – $18,000+</td>
                </tr>
                <tr>
                  <td>
                    <strong>Design &amp; Code Quality</strong>
                  </td>
                  <td>Custom-styled clean code</td>
                  <td>Heavy drag-and-drop template</td>
                  <td>Custom coded</td>
                </tr>
                <tr>
                  <td>
                    <strong>Core SEO Structure</strong>
                  </td>
                  <td>H1–H3, metadata, fast speed built in</td>
                  <td>Manual setup required</td>
                  <td>Usually billed as add-on</td>
                </tr>
                <tr>
                  <td>
                    <strong>Turnaround Time</strong>
                  </td>
                  <td>
                    <strong>2–3 business days</strong>
                  </td>
                  <td>Weeks of DIY trial &amp; error</td>
                  <td>6 – 12 weeks</td>
                </tr>
                <tr>
                  <td>
                    <strong>Revisions</strong>
                  </td>
                  <td>
                    <strong>Unlimited revisions</strong>
                  </td>
                  <td>Self-edited</td>
                  <td>Usually capped at 2 rounds</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Need unlimited pages, an integrated blog, local Google Maps setup,
            and 30 days of post-launch support from day one? You can step
            straight into our{" "}
            <Link href="/contact?plan=premium-249">
              $249 USD Premium Website package
            </Link>{" "}
            or explore all service tiers on our{" "}
            <Link href="/pricing">Pricing page</Link>.
          </p>
        </div>
      </section>

      <section
        className="section process-bg"
        aria-labelledby="affordable-process-heading"
      >
        <div className="section-center">
          <div className="tag-line">72-hour launch workflow</div>
          <h2 className="section-heading" id="affordable-process-heading">
            Go From Idea to Live Website
            <br />
            in 3 Simple Steps
          </h2>
          <div className="divider" />
        </div>
        <div className="process-steps-3">
          {AFFORDABLE_PROCESS.map((step) => (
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

      <section className="section who-bg" aria-labelledby="ideal-for-heading">
        <div className="section-center">
          <div className="tag-line">Who it&apos;s built for</div>
          <h2 className="section-heading" id="ideal-for-heading">
            Who Loves Our $19 Starter Website?
          </h2>
          <p className="section-sub">
            Built for founders, solo pros, and small businesses around the globe
            who want a polished online presence today — without overpaying.
          </p>
          <div className="divider" />
        </div>
        <div className="who-grid">
          {AFFORDABLE_IDEAL_FOR.map((item) => (
            <div key={item.title} className="who-card">
              <span className="who-icon" aria-hidden="true">
                {item.icon}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <PricingSection
        id="pricing"
        background="white"
        tagLine="Website packages (USD)"
        heading={
          <>
            Start at $19 — Scale
            <br />
            Whenever You&apos;re Ready
          </>
        }
        subtitle="Lock in the $19 Starter website today, or jump straight to unlimited pages and blog SEO with Premium."
        tiers={HOME_PRICING}
      />

      <TestimonialsSection
        background="cream"
        tagLine="Verified client feedback"
        heading={
          <>
            Small Businesses Growing
            <br />
            with PixelCraftStudios
          </>
        }
        items={HOME_TESTIMONIALS}
      />

      <FaqAccordion
        tagLine="$19 Starter FAQ"
        heading={
          <>
            Honest Answers About Our
            <br />
            $19 Custom Website Package
          </>
        }
        subtitle="Every detail on pricing, hosting, ownership, SEO, and turnaround — zero fine print."
        items={AFFORDABLE_FAQS}
      />

      <RelatedServicesSection
        tagLine="Grow beyond launch"
        heading={
          <>
            Pair Your $19 Website With
            <br />
            High-ROI Digital Growth
          </>
        }
        subtitle="Once your custom website is live, drive steady traffic and leads with transparent global SEO and digital marketing."
        items={[
          {
            icon: "💰",
            title: "All Pricing & Packages",
            description:
              "Compare every PixelCraftStudios website, SEO, marketing, and mobile app plan in one transparent USD price sheet.",
            href: "/pricing",
            ctaLabel: "View all pricing →",
          },
          {
            icon: "📈",
            title: "Global & Local SEO",
            description:
              "Turn your new website into a 24/7 organic lead engine on Google Search and Google Maps starting at $149/month.",
            href: "/seo-service",
            ctaLabel: "Explore SEO service →",
          },
          {
            icon: "📣",
            title: "Digital Marketing",
            description:
              "Generate immediate customers with Google Ads, Meta Ads, social media management, and email automation from $199/month.",
            href: "/digital-marketing",
            ctaLabel: "Explore marketing →",
          },
        ]}
      />

      <CtaBanner
        heading={
          <>
            Launch Your Custom Website
            <br />
            for Just <em>$19 USD</em>
          </>
        }
        description="3 custom pages, mobile-first layout, SEO-ready code, unlimited revisions, and 2–3 day delivery. Zero monthly builder fees — ever."
        primaryLabel="Claim $19 Starter Website →"
        primaryHref="/contact?plan=starter-19"
        secondaryLabel="Compare All Pricing Plans"
        secondaryHref="/pricing"
      />
    </>
  );
}
