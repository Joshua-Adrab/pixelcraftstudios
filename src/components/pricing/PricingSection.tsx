import Link from "next/link";
import type { PricingTier } from "@/types/content";

interface PricingSectionProps {
  id?: string;
  headingId?: string;
  background?: "white" | "cream";
  tagLine: string;
  heading: React.ReactNode;
  subtitle: string;
  tiers: PricingTier[];
}

export function PricingSection({
  id = "pricing",
  headingId,
  background = "white",
  tagLine,
  heading,
  subtitle,
  tiers,
}: PricingSectionProps) {
  const resolvedHeadingId = headingId ?? `${id}-heading`;

  return (
    <section
      id={id}
      className={`section ${background === "white" ? "pricing-bg-white" : "pricing-bg-cream"}`}
      aria-labelledby={resolvedHeadingId}
    >
      <div className="section-center">
        <div className="tag-line">{tagLine}</div>
        <h2 className="section-heading" id={resolvedHeadingId}>
          {heading}
        </h2>
        <p className="section-sub">{subtitle}</p>
        <div className="divider" />
      </div>
      <div className="pricing-grid">
        {tiers.map((tier) => (
          <article
            key={tier.name}
            className={`p-card ${tier.featured ? "featured" : ""}`}
          >
            {tier.badge && <div className="p-badge">{tier.badge}</div>}
            <div className="p-name">{tier.name}</div>
            <div className="p-sub">{tier.subtitle}</div>
            <div className="p-price">
              {tier.priceNumeric ? (
                <>
                  <sup>$</sup>
                  {tier.priceDisplay}
                  {tier.billingCycle === "monthly" ? (
                    <span className="p-period">/mo</span>
                  ) : (
                    <span className="p-period"> USD</span>
                  )}
                </>
              ) : (
                tier.priceDisplay
              )}
            </div>
            <hr className="p-divider" />
            <ul className="p-feats">
              {tier.features.map((feat) => (
                <li key={feat} className="p-feat">
                  <span className="p-check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <Link
              href={tier.ctaHref}
              className={`p-cta ${tier.featured ? "gold-btn" : "dark"}`}
            >
              {tier.ctaLabel}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
