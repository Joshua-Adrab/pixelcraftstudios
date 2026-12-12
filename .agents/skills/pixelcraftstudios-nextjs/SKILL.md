---
name: pixelcraftstudios-nextjs
description: >-
  Production-grade Next.js migration, UI preservation, technical SEO,
  international SEO, conversion optimization, and organic growth system for
  PixelCraftStudios.online. Use when migrating, building, or optimizing
  PixelCraftStudios.online in Next.js.
version: 1.0.0
---

# PixelCraftStudios — Next.js Website Development Skill

> **Verified Current Site Baseline:** Before implementing, review [current-site-baseline.md](./references/current-site-baseline.md) for the exact extracted CSS design tokens, live canonical URLs, existing redirects, assets, and integrations from the current repository.

## 1. Project Overview

Transform the existing https://pixelcraftstudios.online/ website into a production-ready, SEO-focused Next.js application.

The website represents PixelCraftStudios, a global web design and digital growth agency serving small businesses, startups, entrepreneurs, and service providers.

### Primary objectives

1. Migrate the entire existing website to Next.js.
2. Preserve the original UI, brand identity, color palette, typography, and visual hierarchy.
3. Improve technical SEO and search engine crawlability.
4. Build a scalable SEO-friendly website architecture.
5. Improve Core Web Vitals and loading performance.
6. Improve lead generation and conversion rates.
7. Build a scalable blog and content marketing system.
8. Optimize for Google Search, Bing, and AI-powered search discovery.
9. Maintain existing URLs and search equity throughout migration.

**Critical instruction:** This is a migration and optimization project, NOT a complete visual redesign.

---

## 2. Technology Stack

Use modern, stable production technologies.

- Next.js 16+ (App Router)
- React 19+
- TypeScript
- Tailwind CSS v4
- Server Components by default
- Client Components only when interactivity requires them
- Lucide React for icons
- Zod for form validation
- React Hook Form for complex forms
- Next.js Metadata API
- Next.js Image Optimization
- MDX or a structured CMS-compatible content system for articles
- ESLint and TypeScript strict mode

### Architecture principles

- Use Server Components for SEO-critical content.
- Minimize client-side JavaScript.
- Avoid unnecessary third-party libraries.
- Avoid rendering SEO-critical content exclusively through JavaScript.
- Use reusable components.
- Keep business information and content separate from UI components.
- Implement accessible, semantic HTML.
- Ensure all important content is available in the initial server-rendered HTML.

---

## 3. UI Preservation — Extremely Important

Before changing any code, inspect the existing website and repository (`index.html` and all inner HTML pages, plus [current-site-baseline.md](./references/current-site-baseline.md)).

Website:
https://pixelcraftstudios.online/

Study:

- Homepage layout
- Header and navigation
- Hero section
- Typography
- Brand colors
- Background colors
- Buttons and hover effects
- Cards and pricing tables
- Section spacing
- Border radius
- Shadows
- Animations
- Footer
- Mobile and tablet layouts

### Design preservation rules

1. Keep the existing PixelCraftStudios brand identity.
2. Preserve the existing color palette.
3. Preserve the original typography style and visual hierarchy.
4. Maintain the existing homepage section order.
5. Preserve pricing card designs and highlighted pricing plans.
6. Keep the existing CTA placement.
7. Preserve existing icons and decorative illustrations where possible.
8. Improve responsiveness without changing the design language.
9. Improve spacing and accessibility without introducing an unrelated design system.
10. Do not replace the existing UI with a generic SaaS template.

### Design system

Create centralized CSS variables for the existing design tokens (extracted directly from the current codebase; see [current-site-baseline.md](./references/current-site-baseline.md) for the complete verified token sheet):

```css
:root {
  --brand-primary: #0b1628;     /* --navy */
  --brand-secondary: #162040;   /* --navy-mid */
  --brand-accent: #c9a84c;      /* --gold */
  --brand-accent-light: #e8c97a;/* --gold-light */
  --brand-accent-pale: #f5e9c8; /* --gold-pale */

  --background: #faf8f4;        /* --cream */
  --surface: #ffffff;           /* --white */
  --foreground: #0b1628;        /* --navy */
  --muted: #4a5578;             /* --slate */
  --muted-light: #8492b4;       /* --slate-light */

  --radius-card: 22px;          /* --r-lg (also 14px --r-md, 32px --r-xl) */
  --radius-button: 100px;

  --container-width: 1200px;
}
```

Do not guess the original color values. Always cross-check against the live repository files and extracted tokens.

---

## 4. Website Structure and Routing

Build a scalable multi-page architecture.

### Main pages

Preserve existing indexed URLs whenever possible.

Current live indexed routes (see [current-site-baseline.md](./references/current-site-baseline.md)):

```text
/                              # Homepage (Custom Website Design)
├── /seo-service               # Global & Local SEO Services
├── /digital-marketing         # Digital Marketing Services
├── /mobile-app-development    # iOS & Android Mobile App Development
├── /blog                      # Guides & Blog Hub (expandable to /blog/[slug])
├── /about                     # About PixelCraftStudios
├── /contact                   # Free Consultation & Contact Form
└── /privacy-policy            # Privacy Policy
```

Optional future expansion routes (add only with unique, non-duplicate content and proper redirects if renaming):

```text
├── /pricing
├── /free-consultation
├── /guides (currently 301 → /blog)
│   └── /guides/[slug]
└── /terms
```

Important:

- Inspect the live navigation and all existing internal links.
- Identify existing URL paths before implementation.
- Preserve current URLs if they differ from proposed routes (e.g., keep `/mobile-app-development` rather than breaking it with `/mobile-apps`; keep `/mobile-apps` as a 301 redirect).
- Do not create duplicate pages simply to match a suggested structure.
- Maintain existing page content and functionality.
- Add 301 permanent redirects only when a URL genuinely changes.

### Homepage sections

Maintain the current homepage experience:

1. Announcement bar / hero status eyebrow
2. Navigation (desktop + responsive mobile drawer)
3. Hero section (with browser preview visual and trust stats)
4. Trust strip & service highlights
5. Website design and development services
6. Industries served ("Who we help")
7. Three-step development process
8. Why choose PixelCraftStudios (Core Web Vitals visual card)
9. Educational content section
10. Pricing packages (`$49` Starter, `$249` Premium, Custom Enterprise)
11. Client testimonials
12. Frequently asked questions
13. Related digital growth services
14. Final CTA & Footer

Each section must remain visually consistent with the original website.

---

## 5. Aggressive SEO Strategy

The main objective is to build topical authority around website design, website development, and digital growth services.

Target the United States and major English-speaking international markets while maintaining strong worldwide search visibility.

### Primary keyword cluster

Prioritize these search intents:

- small business website design
- website design for small businesses
- affordable website design
- custom website design
- small business web development
- professional website design services
- affordable web design services
- custom website development
- small business website redesign
- professional website development

### Secondary keyword cluster

- responsive website design
- mobile-friendly website development
- SEO optimized website design
- website design packages
- affordable web development
- business website development
- website design agency
- professional business website
- website redesign services
- website design for startups

### Commercial keyword cluster

- affordable small business website design
- custom website design pricing
- small business website design packages
- website design services for startups
- professional website design company
- website design with SEO included
- hire a small business web designer

### Service-specific keywords

Create separate keyword clusters for:

#### Web Design (`/`)
- custom website design
- small business website design
- website redesign services
- responsive website design
- affordable web design

#### SEO (`/seo-service`)
- SEO services for small businesses
- local SEO services
- technical SEO services
- global & international SEO services
- small business SEO agency

#### Digital Marketing (`/digital-marketing`)
- digital marketing for small businesses
- online marketing services
- small business marketing agency
- Google Ads management
- social media marketing services

#### Mobile Apps (`/mobile-app-development`)
- custom mobile app development
- small business mobile apps
- iOS app development services
- Android app development services
- cross-platform business app development

Never force all keywords into one page. Each page must have a clearly defined primary search intent and supporting keyword cluster.

---

## 6. SEO Metadata System

Use the Next.js Metadata API (`generateMetadata` / `metadata` exports).

Every indexable page must have:

- Unique SEO title (50–60 characters)
- Unique meta description (145–158 characters)
- Absolute canonical URL
- Open Graph metadata (`1200×630` image, width, height, alt, locale & alternate locales)
- Twitter/X summary large image card
- Appropriate robots directives (`index: true, follow: true` with `max-snippet: -1`, `max-image-preview: "large"`)
- Descriptive page headings (`<h1>` once per page, no skipped heading levels)

Example homepage metadata:

```typescript
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://pixelcraftstudios.online"),

  title: {
    default: "Custom Website Design Agency Worldwide | PixelCraftStudios",
    template: "%s | PixelCraftStudios",
  },

  description:
    "Custom website design for small businesses worldwide. Mobile-first, Core Web Vitals & SEO-ready sites from $49 with unlimited revisions. Free consultation.",

  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "x-default": "/",
    },
  },

  openGraph: {
    type: "website",
    siteName: "PixelCraftStudios",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_CA", "en_AU"],
    title: "Custom Website Design Agency Worldwide | PixelCraftStudios",
    description:
      "Custom website design for small businesses worldwide. Mobile-first, SEO-ready sites from $49 with unlimited revisions.",
    url: "https://pixelcraftstudios.online/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PixelCraftStudios custom website design, global SEO, and digital growth agency",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};
```

Requirements:

- Never duplicate metadata across unrelated pages.
- Avoid keyword stuffing and omit deprecated `<meta name="keywords">`.
- Keep titles descriptive and compelling.
- Write unique descriptions for every important page.
- Use absolute canonical URLs matching `https://pixelcraftstudios.online`.
- Prevent staging and preview deployments (`VERCEL_ENV !== "production"`) from being indexed.

---

## 7. Structured Data and Schema Markup

Implement valid JSON-LD structured data using a unified `@graph` per page.

### Global website

- `Organization` (`#organization`, with `512×512` raster `logo.png`, `email`, global `areaServed`)
- `WebSite` (`#website`, linked to `#organization`)

### Homepage

- `Organization`
- `WebSite`
- `WebPage` (`isPartOf: { "@id": "https://pixelcraftstudios.online/#website" }`)
- `Service` + `OfferCatalog` (accurate numeric USD pricing)
- `Article` (when an embedded guide is present)

### Service pages

- `Service` + `OfferCatalog` (`UnitPriceSpecification` for recurring monthly plans)
- `BreadcrumbList` (matching visible HTML breadcrumbs)
- `Organization` and `WebSite` references

### Blog articles

- `Blog` / `CollectionPage` on index; `Article` or `BlogPosting` on article pages
- `BreadcrumbList`
- `Person` or `Organization` as the author, when accurate

### Pricing

- `Service`
- `Offer` with clean numeric `price` and `priceCurrency: "USD"`, where offer details are accurate and eligible

### FAQ

- `FAQPage` only when the Q&A content is visibly rendered on the page and meets Google's current requirements. Do not assume FAQ rich results will be displayed.

### Schema rules

1. Use valid JSON-LD (avoid conflicting inline Microdata).
2. Keep schema consistent with visible page content.
3. Never invent ratings or reviews.
4. Never add self-serving `AggregateRating` or `Review` schema on your own `Organization`/`LocalBusiness`.
5. Do not use `LocalBusiness`/`ProfessionalService` without a verified physical street address; use `Organization` for remote global service delivery.
6. Do not mark up invisible or misleading content.
7. Validate using Google's Rich Results Test and Schema.org Validator.
8. Avoid duplicate conflicting schema entities.

Create reusable schema utilities:

```text
src/lib/seo/
├── metadata.ts
├── schema.ts
├── canonical.ts
├── keywords.ts
└── structured-data.tsx
```

---

## 8. Content Architecture and Topical Authority

Build a content system that supports long-term organic growth.

### Main content categories

1. Website Design
2. Website Development
3. Small Business SEO
4. Digital Marketing
5. Website Optimization
6. Business Growth Guides

### Recommended article topics

Create original, useful articles such as:

- How Much Does a Small Business Website Cost in 2026?
- Why Every Small Business Needs a Professional Website
- Custom Website Design vs Website Builders
- How to Choose the Best Website Design Company
- What Makes a Website SEO Friendly?
- How to Improve Website Loading Speed
- Website Redesign Checklist for Small Businesses
- How to Get More Leads From Your Business Website
- Mobile-Friendly Website Design Best Practices
- Local & International SEO Strategies for Small Businesses
- Website Design Mistakes That Cost Businesses Customers
- How to Build a Professional Website for a Startup

### Content quality requirements

Every article must:

- Solve a specific searcher's problem.
- Match the search intent.
- Include original insights, direct-answer summary boxes, and practical examples.
- Use descriptive H2 and H3 headings.
- Include useful internal links.
- Include relevant images or diagrams where appropriate.
- Include accurate author information.
- Display published and updated dates accurately.
- Include a relevant CTA without making the article overly promotional.
- Avoid repetitive AI-generated filler.

Never publish automatically generated pages solely to target keyword variations.

---

## 9. SEO Landing Page Architecture

Create dedicated service landing pages.

Each landing page should have:

1. Visible breadcrumb navigation + search-intent-focused `<h1>`.
2. Unique introduction.
3. Clear service benefits.
4. Service explanation.
5. Target audience.
6. Process explanation.
7. Relevant pricing or consultation CTA.
8. Trust signals.
9. Genuine portfolio examples, where available.
10. Relevant testimonials, where verified.
11. Contextual FAQs.
12. Related service links.
13. Strong conversion CTA.

### Internal linking strategy

- Homepage → Main service pages (`/seo-service`, `/digital-marketing`, `/mobile-app-development`, `/blog`, `/about`, `/contact`)
- Web Design → Website Redesign → Website Development
- SEO Services → Technical SEO → Local & Global SEO
- Digital Marketing → SEO → Paid Advertising
- Mobile Apps → Cross-Platform App Development Services
- Blog Articles → Relevant Service Pages
- Pricing → Consultation / Contact

Implement contextual internal links using descriptive anchor text. Avoid excessive exact-match anchor text.

---

## 10. International SEO

PixelCraftStudios serves customers worldwide.

Build an international-ready SEO architecture.

Primary markets:

- United States
- United Kingdom
- Canada
- Australia
- Europe
- Other international markets

Requirements:

- Do not hard-lock root global pages to a single country in `<title>` or `<meta name="description">`.
- Use USD consistently where the business advertises USD pricing.
- Use accurate international service descriptions.
- Maintain `en` and `x-default` self-referencing hreflang baseline, expanding to regional hreflang clusters only when genuine localized page alternatives exist.
- Avoid generating hundreds of thin country-specific landing pages.
- Do not claim physical offices or local presence without verification.
- Do not use fake local business addresses.
- Maintain `/llms.txt` in `public/llms.txt` for AI search discovery.

Focus on global service relevance rather than misleading geographic targeting.

---

## 11. Next.js Performance Optimization

Performance is a priority.

### Requirements

- Use Server Components by default.
- Never hide above-the-fold LCP elements (`<h1>`, hero copy) at `opacity: 0` waiting for animations or hydration.
- Optimize images with `next/image` (WebP/AVIF).
- Implement lazy loading for below-the-fold images.
- Preload only genuinely critical assets.
- Optimize font loading using `next/font/google` (`Playfair_Display` and `Outfit` with `display: "swap"`).
- Avoid excessive JavaScript and unnecessary animation libraries.
- Minimize layout shifts (explicit dimensions / aspect ratios).
- Respect `@media (prefers-reduced-motion: reduce)`.
- Implement caching and revalidation appropriately.
- Use dynamic imports for heavy non-critical components.
- Load analytics scripts with `next/script` (`strategy="afterInteractive"`).
- Keep navigation, mobile drawer, and contact forms lightweight.

### Core Web Vitals targets

| Metric | Target |
|---|---:|
| LCP | ≤ 2.5s |
| INP | ≤ 200ms |
| CLS | ≤ 0.1 |

Targets should be evaluated using real-user field data where available, not only development Lighthouse results.

---

## 12. Conversion Rate Optimization

The website must generate qualified leads. Maintain and improve existing conversion elements.

### Main CTAs

- Get a Free Consultation
- See Pricing
- Get Started
- Request a Quote
- Contact Our Team

### Contact form

Implement:

- Name
- Email
- Phone (optional) / Business name
- Service interested in
- Budget range (matching option `value` and visible label in USD)
- Project description

Requirements:

- Client-side (`react-hook-form` + `zod`) and server-side (`zod` in Route Handler / Server Action) validation.
- Spam protection (hCaptcha / Turnstile + honeypot + rate limiting).
- Accessible error messages (`role="alert"`, `aria-live="polite"`).
- Submission loading states.
- Success and failure feedback.
- Secure server-side processing & email notification integration (e.g., Web3Forms/Resend via server env vars).
- Privacy policy consent reference.

Never expose API keys or email credentials in client-side code.

### Analytics

Support:

- Google Analytics 4 (`G-QQPMQE9PFB` via `NEXT_PUBLIC_GA_ID`)
- Google Search Console (preserve `public/google00a5c3d21eb1467e.html` unmodified!)
- Google Tag Manager, if needed
- Conversion event tracking (`generate_lead`, pricing CTA clicks, email clicks, service page conversions)

Respect applicable consent and privacy requirements (GDPR, UK GDPR, CCPA/CPRA, PIPEDA).

---

## 13. Technical SEO Checklist

Implement and verify before shipping:

- [ ] Server-rendered SEO content (visible with JS disabled)
- [ ] Single `<h1>` and sequential heading hierarchy (`H1 → H2 → H3`, zero skips)
- [ ] Unique metadata per page
- [ ] Absolute canonical URLs (`https://pixelcraftstudios.online/...`)
- [ ] Dynamic `sitemap.ts` XML sitemap
- [ ] `robots.ts` welcoming search & AI search crawlers
- [ ] Valid JSON-LD (`@graph` with `Organization`, `WebSite`, `WebPage`, `Service`, `BreadcrumbList`)
- [ ] Visible breadcrumb navigation matching `BreadcrumbList`
- [ ] Open Graph (`1200×630` PNG) & Twitter Card metadata
- [ ] Optimized images (`next/image`) with descriptive alt text
- [ ] Zero broken internal links
- [ ] Correct HTTP status codes (custom `not-found.tsx` returning 404 without canonical tag)
- [ ] No accidental `noindex` directives on production pages
- [ ] No duplicate pages (`www` → apex 301, `trailingSlash: false`)
- [ ] No redirect chains or loops
- [ ] Mobile-friendly responsive layout + WCAG AA contrast
- [ ] HTTPS + HSTS & security headers in `next.config.ts`
- [ ] `public/google00a5c3d21eb1467e.html` preserved verbatim
- [ ] `public/llms.txt` and `public/site.webmanifest` present
- [ ] Bing Webmaster Tools & IndexNow readiness

### Sitemap

Generate a dynamic sitemap using `src/app/sitemap.ts`.

Include:
- Homepage (`/`)
- Indexable service pages (`/seo-service`, `/digital-marketing`, `/mobile-app-development`)
- Guides hub (`/blog`) and published article slugs (`/blog/[slug]`)
- About page (`/about`), Contact page (`/contact`), Privacy Policy (`/privacy-policy`)

Exclude:
- Admin routes, preview pages, private pages, internal API routes, redirect-only URLs, and `noindex` pages.

---

## 14. Migration and URL Preservation

This is a critical SEO requirement.

Before replacing the existing website:

1. Audit the current repository and domain (see [current-site-baseline.md](./references/current-site-baseline.md)).
2. Export all existing URLs, titles, meta descriptions, canonicals, and redirects.
3. Identify indexed pages and high-value landing pages.
4. Preserve all existing assets (`favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`, `logo.png`, `og-image.png`, `google00a5c3d21eb1467e.html`, `site.webmanifest`, `llms.txt`) in `public/`.
5. Map every old URL to its corresponding Next.js App Router route.

### Migration rules

- Preserve existing URL paths (`/`, `/seo-service`, `/digital-marketing`, `/mobile-app-development`, `/blog`, `/about`, `/contact`, `/privacy-policy`).
- Preserve all existing 301 redirects in `next.config.ts` (`www` → apex, `/web-development` → `/`, `/web-design` → `/`, `/seo` → `/seo-service`, `/digital-marketing-service` → `/digital-marketing`, `/mobile-apps` → `/mobile-app-development`, `/guides` → `/blog`).
- Never redirect all old URLs to the homepage.
- Maintain `trailingSlash: false` consistently.
- Prevent redirect loops and multi-hop redirect chains.
- Update internal links to final canonical destinations.
- Test every old URL and redirect before cutover.

After deployment:

- Submit the updated sitemap to Google Search Console and Bing Webmaster Tools.
- Monitor indexing, crawl errors, organic clicks, impressions, and canonical selection.

---

## 15. Recommended Project Structure

```text
pixelcraftstudios/
├── public/
│   ├── google00a5c3d21eb1467e.html
│   ├── og-image.png
│   ├── logo.png
│   ├── apple-touch-icon.png
│   ├── favicon-32x32.png
│   ├── favicon.svg
│   ├── site.webmanifest
│   ├── llms.txt
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── not-found.tsx
│   │   ├── globals.css
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   │
│   │   ├── seo-service/
│   │   ├── digital-marketing/
│   │   ├── mobile-app-development/
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── about/
│   │   ├── contact/
│   │   ├── privacy-policy/
│   │   └── api/
│   │       └── contact/route.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── navigation/
│   │   ├── pricing/
│   │   ├── forms/
│   │   ├── blog/
│   │   ├── seo/
│   │   └── ui/
│   │
│   ├── content/
│   │   └── blog/
│   │
│   ├── lib/
│   │   ├── seo/
│   │   │   ├── metadata.ts
│   │   │   ├── schema.ts
│   │   │   ├── canonical.ts
│   │   │   ├── keywords.ts
│   │   │   └── structured-data.tsx
│   │   ├── analytics/
│   │   ├── validation/
│   │   └── utils/
│   │
│   ├── config/
│   │   ├── site.ts
│   │   ├── navigation.ts
│   │   └── services.ts
│   │
│   └── types/
│
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

Adjust the structure according to actual project requirements while keeping all live indexed URLs intact.

---

## 16. Security and Code Quality

Follow production security practices:

- Validate all server inputs with Zod.
- Sanitize user-generated content.
- Protect form endpoints against spam and abuse.
- Keep environment variables server-side (never expose secrets in `NEXT_PUBLIC_*`).
- Implement security headers in `next.config.ts` (`Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`).
- Avoid unsafe HTML rendering (restrict `dangerouslySetInnerHTML` strictly to sanitized JSON-LD serialization).
- Keep dependencies minimal and updated.
- Enforce TypeScript `strict: true` and zero ESLint errors.
- Ensure `npm run build` / `pnpm build` passes cleanly without errors.

---

## 17. Development Workflow

Follow these phases in order:

### Phase 1 — Existing Website Audit
- Inspect every existing HTML page and [current-site-baseline.md](./references/current-site-baseline.md).
- Confirm brand tokens, typography, live URLs, redirects, metadata, assets, and form configuration.
- **Deliverable:** Migration map & parity checklist.

### Phase 2 — Next.js Foundation
- Initialize Next.js 16+ (App Router), React 19+, TypeScript strict mode, Tailwind CSS v4.
- Configure `next/font/google` (`Playfair Display`, `Outfit`), centralized CSS variables, `next.config.ts` redirects & headers, and environment variables.
- **Deliverable:** Working application foundation.

### Phase 3 — UI Recreation
- Rebuild the homepage with visual fidelity to the existing Navy/Gold/Cream design system: navigation, mobile drawer, hero + browser mockup, trust strip, services, industries, 3-step process, benefits + speed visual, educational guide, pricing cards, testimonials, FAQ accordion, related services, CTA, and footer.
- **Deliverable:** Responsive homepage matching the original design.

### Phase 4 — Service, Blog & Trust Pages
- Implement `/seo-service`, `/digital-marketing`, `/mobile-app-development`, `/blog` (+ `/blog/[slug]` MDX/content pipeline), `/about`, `/contact`, `/privacy-policy`, and `not-found.tsx`.
- **Deliverable:** Complete multi-page architecture with full content parity.

### Phase 5 — SEO & Structured Data Implementation
- Wire Next.js Metadata API, canonicals, global `hreflang`, `@graph` JSON-LD utilities, `sitemap.ts`, `robots.ts`, visible breadcrumbs, `public/llms.txt`, and `public/google00a5c3d21eb1467e.html`.
- **Deliverable:** Search-engine-ready application.

### Phase 6 — Performance, Security & Conversion
- Verify Server Components default, zero LCP opacity delay, `next/image`, Zod + server-side contact Route Handler with spam protection, GA4 `generate_lead` tracking, WCAG AA contrast, and security headers.
- **Deliverable:** Production-ready application.

### Phase 7 — Migration Verification & Deployment
- Run `npm run build`, typecheck, lint, automated link/schema/metadata verification, and test every old URL + 301 redirect.
- Deploy to `pixelcraftstudios.online`, resubmit `sitemap.xml`, and verify GSC, Bing Webmaster Tools, GA4, and live form delivery.
- **Deliverable:** Successfully migrated live website.

---

## 18. Final Quality Assurance & Validation

Before considering the project complete, verify every item:

### Visual quality
- [ ] Original branding and Navy/Gold/Cream color palette preserved
- [ ] Homepage layout and pricing cards match existing design
- [ ] Mobile navigation works smoothly across breakpoints
- [ ] No broken images or horizontal overflow

### SEO quality
- [ ] Every indexable page has unique title, description, canonical, OG/Twitter tags
- [ ] No unintended duplicate pages or `www` canonical leaks
- [ ] JSON-LD validates cleanly in Rich Results Test & Schema.org Validator
- [ ] `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and `/google00a5c3d21eb1467e.html` return 200 OK
- [ ] All internal links and 301 redirects verified with zero 404s or chains
- [ ] All SEO content is server-rendered in initial HTML

### Technical quality
- [ ] `next build`, `tsc --noEmit`, and `eslint` pass with zero errors
- [ ] No critical browser console errors
- [ ] Contact & consultation form submits end-to-end securely
- [ ] Security & caching headers present on production responses
- [ ] Core Web Vitals (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`) verified on mobile and desktop

---

## 19. Definition of Done

The project is complete only when:

1. PixelCraftStudios is fully migrated to Next.js.
2. The original UI and brand identity are preserved.
3. All existing important pages and functionality work.
4. The website has a structured service and content architecture.
5. Technical SEO is implemented and validated correctly.
6. All existing URLs and 301 redirects preserve search equity.
7. The website is responsive and accessible across devices.
8. Contact and consultation forms work securely end-to-end.
9. The production build succeeds with zero TypeScript or lint errors.
10. The deployment is verified on `https://pixelcraftstudios.online`.

### Final Instruction to the AI Agent

Act as a senior Next.js architect, technical SEO specialist, UI/UX engineer, and conversion optimization expert. Do not replace the site with a generic agency template.

Prioritize:

**Original UI Preservation → Next.js Architecture → Technical SEO → Content Structure → Performance → Conversion Optimization → Production Quality.**

Never promise guaranteed Google rankings. Focus on measurable technical improvements, useful content, strong search intent alignment, and long-term organic growth.
