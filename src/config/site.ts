export const SITE_CONFIG = {
  name: "PixelCraftStudios",
  shortName: "PixelCraft",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pixelcraftstudios.online",
  email: "hello@pixelcraftstudios.online",
  twitterHandle: "@PixelCraftStudios",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "G-QQPMQE9PFB",
  web3formsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    "c6d0d027-e73b-47f0-9eab-e8cd62d6d0a1",
  hcaptchaSitekey:
    process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY ||
    "50b2fe65-b00b-4b9e-ad62-3ba471098be2",
  locale: "en_US",
  alternateLocales: ["en_GB", "en_CA", "en_AU"],
  language: "en",
  description:
    "Remote global digital agency specializing in custom small business website design, technical and local SEO, digital marketing, and iOS & Android mobile app development worldwide.",
  areaServed: [
    "Worldwide",
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Europe",
  ],
  ogImage: {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "PixelCraftStudios custom website design, global SEO, and digital growth agency",
  },
  logo: {
    url: "/logo.png",
    width: 512,
    height: 512,
    caption: "PixelCraftStudios Logo",
  },
  lastUpdated: "2026-12-12",
} as const;
