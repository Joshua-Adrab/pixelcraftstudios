import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildGraph,
  buildOrganizationNode,
  buildWebPageNode,
  buildWebSiteNode,
} from "@/lib/seo/schema";
import { StructuredData } from "@/lib/seo/structured-data";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "PixelCraftStudios Privacy Policy — how we collect, use, and safeguard personal data worldwide under GDPR, UK GDPR, CCPA, and international privacy standards.",
  path: "/privacy-policy",
  ogTitle: "Privacy Policy | PixelCraftStudios",
  ogImageAlt: "PixelCraftStudios Privacy Policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  const schema = buildGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildWebPageNode({
      path: "/privacy-policy",
      name: "Privacy Policy | PixelCraftStudios",
      description:
        "PixelCraftStudios Privacy Policy — international data protection practices under GDPR, UK GDPR, CCPA, and PIPEDA.",
      breadcrumbs,
    }),
  ]);

  return (
    <>
      <StructuredData data={schema} />

      <header className="hero hero-compact">
        <div className="hero-bg-lines" aria-hidden="true" />
        <div className="hero-inner hero-inner-narrow">
          <Breadcrumbs items={breadcrumbs} />
          <div className="hero-eyebrow">
            <div className="eyebrow-dot" aria-hidden="true" />
            <span className="eyebrow-text">Legal &amp; Global Compliance</span>
          </div>
          <h1>Privacy Policy</h1>
          <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.72)" }}>
            Last updated: December 12, 2026
          </p>
        </div>
      </header>

      <section className="section content-section">
        <article className="content-article">
          <div className="answer-box">
            This Privacy Policy explains how PixelCraftStudios (&ldquo;we&rdquo;,
            &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, uses, and protects
            your personal information when you visit{" "}
            <strong>pixelcraftstudios.online</strong> or use our services
            worldwide.
          </div>

          <h2>1. Information We Collect</h2>
          <h3>Information You Provide</h3>
          <p>
            When you submit our consultation form or communicate with us, we may
            collect your full name, email address, business name, phone number
            (if provided), service interest, budget range, and project details.
          </p>
          <h3>Information Collected Automatically</h3>
          <p>
            When you browse our site, technical telemetry such as approximate
            country/region, browser type, pages visited, referring URL, and
            device category may be recorded in aggregated analytics.
          </p>

          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>Respond to your consultation requests and project inquiries</li>
            <li>Deliver and improve our web design, SEO, marketing, and app services</li>
            <li>Send project updates and milestone notifications</li>
            <li>Analyze website performance and improve global user experience</li>
            <li>Comply with applicable legal and security obligations</li>
          </ul>
          <p>
            We do <strong>not</strong> sell, rent, or trade your personal
            information to third parties.
          </p>

          <h2>3. Cookies &amp; Analytics</h2>
          <p>
            Our website uses essential cookies required for security and
            functionality, plus anonymized analytics cookies (Google Analytics
            4) to understand how visitors use our site. You can disable cookies
            at any time via your browser settings.
          </p>

          <h2>4. Third-Party Service Providers</h2>
          <ul>
            <li>
              <strong>Web3Forms</strong> — securely processes and delivers
              contact form submissions to our team inbox.
            </li>
            <li>
              <strong>hCaptcha (Intuition Machines)</strong> — privacy-focused
              bot and spam verification on our consultation form.
            </li>
            <li>
              <strong>Google Analytics (GA4)</strong> — anonymized global traffic
              and conversion measurement.
            </li>
            <li>
              <strong>Vercel</strong> — global edge hosting and HTTPS delivery.
            </li>
          </ul>

          <h2>5. Data Security &amp; Retention</h2>
          <p>
            All data transmitted to and from pixelcraftstudios.online is
            encrypted via HTTPS/TLS with HSTS enabled. Contact inquiries are
            retained only as long as needed to support your project or up to 12
            months unless required longer by law.
          </p>

          <h2>6. Your International Privacy Rights</h2>
          <p>
            Because PixelCraftStudios serves clients globally, we respect rights
            under the EU <strong>GDPR</strong>, <strong>UK GDPR</strong>,{" "}
            <strong>CCPA/CPRA</strong>, Canada&apos;s <strong>PIPEDA</strong>,
            and the <strong>Australian Privacy Principles</strong> — including
            rights to access, correction, deletion, portability, and objection.
            Email{" "}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> to
            exercise any right; we respond within 30 days.
          </p>

          <h2>7. Children&apos;s Privacy</h2>
          <p>
            Our website and services are intended for business users and are not
            directed to children under 13.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            Questions about this policy? Email{" "}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> or
            visit our <Link href="/contact">Contact page</Link>.
          </p>
        </article>
      </section>
    </>
  );
}
