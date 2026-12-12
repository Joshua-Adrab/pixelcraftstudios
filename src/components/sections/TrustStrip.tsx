interface TrustStripProps {
  label: string;
  items: readonly string[];
  starIcon?: boolean;
}

export function TrustStrip({ label, items, starIcon = true }: TrustStripProps) {
  return (
    <div className="trust-strip" role="complementary" aria-label="Service highlights">
      <span className="trust-strip-label">{label}</span>
      {items.map((item) => (
        <div key={item} className="trust-pill">
          {starIcon ? (
            <svg viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <path
                d="M7.5 1.5l1.5 4h4l-3.3 2.4 1.3 4L7.5 9.5l-3.5 2.4 1.3-4L2 5.5h4z"
                fill="currentColor"
              />
            </svg>
          ) : (
            <span aria-hidden="true">✦</span>
          )}
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
