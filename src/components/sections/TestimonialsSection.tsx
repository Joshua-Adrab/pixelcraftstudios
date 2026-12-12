import type { TestimonialItem } from "@/types/content";

interface TestimonialsSectionProps {
  background?: "cream" | "white";
  tagLine: string;
  heading: React.ReactNode;
  items: TestimonialItem[];
}

export function TestimonialsSection({
  background = "cream",
  tagLine,
  heading,
  items,
}: TestimonialsSectionProps) {
  return (
    <section
      className={`section ${background === "cream" ? "test-bg-cream" : "test-bg-white"}`}
      aria-labelledby="test-heading"
    >
      <div className="section-center">
        <div className="tag-line">{tagLine}</div>
        <h2 className="section-heading" id="test-heading">
          {heading}
        </h2>
        <div className="divider" />
      </div>
      <div className="test-grid">
        {items.map((item) => (
          <article key={item.name} className="test-card">
            <div className="test-stars" aria-label="5 out of 5 stars">
              ★★★★★
            </div>
            <blockquote className="test-quote">&ldquo;{item.quote}&rdquo;</blockquote>
            <div className="test-footer">
              <div
                className="test-av"
                style={{ background: item.avatarBg }}
                aria-hidden="true"
              >
                {item.initials}
              </div>
              <div>
                <div className="test-name">{item.name}</div>
                <div className="test-role">{item.role}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
