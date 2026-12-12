import Link from "next/link";

interface CtaBannerProps {
  heading: React.ReactNode;
  description: string;
  primaryLabel: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  heading,
  description,
  primaryLabel,
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: CtaBannerProps) {
  return (
    <div className="cta-wrap">
      <div className="cta-inner" role="complementary" aria-labelledby="cta-heading">
        <h2 id="cta-heading">{heading}</h2>
        <p>{description}</p>
        <div className="cta-btns">
          <Link href={primaryHref} className="btn-gold">
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link href={secondaryHref} className="btn-ghost">
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
