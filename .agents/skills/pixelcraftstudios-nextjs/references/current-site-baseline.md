# PixelCraftStudios Current Site Baseline (Extracted From Repo)

Use this verified ground-truth reference when migrating `pixelcraftstudios.online` from static HTML to Next.js so no design tokens, routes, redirects, or integrations are lost.

## 1. Exact Design Tokens (`index.html` & Service Pages)

```css
:root {
  --navy: #0b1628;
  --navy-mid: #162040;
  --navy-soft: #1e2d52;
  --gold: #c9a84c;
  --gold-light: #e8c97a;
  --gold-pale: #f5e9c8;
  --cream: #faf8f4;
  --white: #ffffff;
  --slate: #4a5578;
  --slate-light: #8492b4;
  --border-light: rgba(201, 168, 76, 0.18);
  --border-navy: rgba(11, 22, 40, 0.1);
  --r-sm: 8px;
  --r-md: 14px;
  --r-lg: 22px;
  --r-xl: 32px;
  --shadow-card: 0 4px 32px rgba(11, 22, 40, 0.08);
  --shadow-gold: 0 8px 32px rgba(201, 168, 76, 0.25);
}
```

### Typography
- **Display / Headings (`h1`–`h4`, logo, stats):** `Playfair Display` (weights `600`, `700`, `800`)
- **Body / UI:** `Outfit` (weights `300`, `400`, `500`, `600`)
- **Brand Emblem SVG:** Navy rounded square (`#0b1628`) with Gold (`#c9a84c`) pentagon outline + center dot (`favicon.svg`).

## 2. Live Indexed URLs to Preserve (No Broken Links)

| Live Canonical URL | Source File | Page Role |
| :--- | :--- | :--- |
| `https://pixelcraftstudios.online/` | `index.html` | Custom Website Design (`$19` / `$249` / Custom) |
| `https://pixelcraftstudios.online/seo-service` | `seo-service.html` | Global & Local SEO (`$149/mo` / `$299/mo` / Custom) |
| `https://pixelcraftstudios.online/digital-marketing` | `digital-marketing.html` | Digital Marketing (`$199/mo` / `$449/mo` / Custom) |
| `https://pixelcraftstudios.online/mobile-app-development` | `mobile-app-development.html` | iOS & Android Mobile Apps (`$999` / `$2,499` / Custom) |
| `https://pixelcraftstudios.online/blog` | `blog.html` | Global Web Design, SEO & Digital Growth Guides Hub |
| `https://pixelcraftstudios.online/about` | `about.html` | About PixelCraftStudios (Remote Global Agency) |
| `https://pixelcraftstudios.online/contact` | `contact.html` | Free Consultation & Contact Form |
| `https://pixelcraftstudios.online/privacy-policy` | `privacy-policy.html` | International Privacy Policy (GDPR/UK GDPR/CCPA/PIPEDA) |

## 3. Existing 301 Permanent Redirects (`vercel.json` → `next.config.ts`)

- `host: www.pixelcraftstudios.online` → `https://pixelcraftstudios.online/:path*` (301)
- `/web-development` & `/web-development/` → `/` (301)
- `/web-design` → `/` (301)
- `/seo` → `/seo-service` (301)
- `/digital-marketing-service` & `/digital-marketing-service/` → `/digital-marketing` (301)
- `/mobile-apps` → `/mobile-app-development` (301)
- `/guides` → `/blog` (301)
- `trailingSlash: false`

## 4. Existing Root Assets & Integrations to Preserve

- **Google Search Console verification file:** `google00a5c3d21eb1467e.html` — must be copied verbatim to `public/google00a5c3d21eb1467e.html` with exact single-line content `google-site-verification: google00a5c3d21eb1467e.html`.
- **Brand & Social Images (in `public/`):** `og-image.png` (`1200×630`), `logo.png` (`512×512`), `apple-touch-icon.png` (`180×180`), `favicon-32x32.png` (`32×32`), `favicon.svg`.
- **Manifest & AI Discovery:** `site.webmanifest`, `llms.txt`.
- **Google Analytics 4 ID:** `G-QQPMQE9PFB` (move into `NEXT_PUBLIC_GA_ID`).
- **Contact Form:** Currently submits to `https://api.web3forms.com/submit` with hCaptcha and fires GA4 `generate_lead`. During Next.js migration, move the Web3Forms access key out of client HTML into a server-only environment variable (`WEB3FORMS_ACCESS_KEY`) proxied via `src/app/api/contact/route.ts` with Zod validation.
- **Contact Email:** `hello@pixelcraftstudios.online`.
