# PixelCraftStudios (`pixelcraftstudios.online`)

Production Next.js 16 (App Router) website for **PixelCraftStudios** — a global custom website design, technical SEO, digital marketing, and iOS & Android mobile app development agency.

## Stack

- **Next.js 16** (App Router, Server Components by default)
- **React 19** & **TypeScript** (strict mode)
- **Tailwind CSS v4** with preserved brand CSS variables (`#0b1628`, `#162040`, `#c9a84c`, `#faf8f4`)
- **next/font/google** (`Playfair Display` + `Outfit`)
- **React Hook Form + Zod** (client & server validation via `/api/contact`)
- **Metadata API**, dynamic `sitemap.ts`, `robots.ts`, and unified `@graph` JSON-LD

## Environment Variables

Copy `.env.example` to `.env.local` and configure in Vercel Project Settings:

```bash
NEXT_PUBLIC_SITE_URL=https://pixelcraftstudios.online
NEXT_PUBLIC_GA_ID=G-QQPMQE9PFB
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
NEXT_PUBLIC_HCAPTCHA_SITEKEY=50b2fe65-b00b-4b9e-ad62-3ba471098be2
```

## Scripts

```bash
npm run dev        # Start local dev server
npm run typecheck  # Run TypeScript strict typecheck
npm run lint       # Run ESLint
npm run build      # Create optimized production build
npm run start      # Start production server
```
