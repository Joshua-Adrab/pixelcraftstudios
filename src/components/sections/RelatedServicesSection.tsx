import Link from "next/link";
import type { RelatedServiceItem } from "@/types/content";

interface RelatedServicesSectionProps {
  tagLine: string;
  heading: React.ReactNode;
  subtitle: string;
  items: RelatedServiceItem[];
}

export function RelatedServicesSection({
  tagLine,
  heading,
  subtitle,
  items,
}: RelatedServicesSectionProps) {
  return (
    <section className="section services-bg" aria-labelledby="related-services-heading">
      <div className="section-center">
        <div className="tag-line">{tagLine}</div>
        <h2 className="section-heading" id="related-services-heading">
          {heading}
        </h2>
        <p className="section-sub">{subtitle}</p>
        <div className="divider" />
      </div>
      <div className="related-grid">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="service-card">
            <div className="svc-icon-wrap" aria-hidden="true">
              {item.icon}
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p
              style={{
                marginTop: "1rem",
                fontSize: "0.82rem",
                color: "var(--gold)",
                fontWeight: 600,
              }}
            >
              {item.ctaLabel}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
