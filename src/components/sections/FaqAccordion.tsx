"use client";

import { useState } from "react";
import type { FaqItem } from "@/types/content";

interface FaqAccordionProps {
  id?: string;
  headingId?: string;
  tagLine?: string;
  heading: React.ReactNode;
  subtitle?: string;
  items: FaqItem[];
}

export function FaqAccordion({
  id = "faq",
  headingId = "faq-heading",
  tagLine = "FAQ",
  heading,
  subtitle,
  items,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id={id} className="section faq-bg" aria-labelledby={headingId}>
      <div className="section-center">
        <div className="tag-line">{tagLine}</div>
        <h2 className="section-heading" id={headingId}>
          {heading}
        </h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
        <div className="divider" />
      </div>
      <div className="faq-inner">
        {items.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              className={`faq-item ${isOpen ? "open" : ""}`}
            >
              <button
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <h3>{faq.question}</h3>
                <span className="faq-toggle" aria-hidden="true">
                  +
                </span>
              </button>
              <div className="faq-a">
                <p>{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
