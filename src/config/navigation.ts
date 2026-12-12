export interface NavItem {
  label: string;
  mobileLabel?: string;
  href: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Web Design", href: "/" },
  { label: "$19 Starter", mobileLabel: "$19 Starter Website", href: "/affordable-website-design" },
  { label: "SEO", mobileLabel: "SEO Service", href: "/seo-service" },
  { label: "Marketing", mobileLabel: "Digital Marketing", href: "/digital-marketing" },
  { label: "Apps", mobileLabel: "Mobile Apps", href: "/mobile-app-development" },
  { label: "Pricing", href: "/pricing" },
  { label: "Guides", href: "/blog" },
];

export const FOOTER_SERVICES_LINKS: NavItem[] = [
  { label: "Custom Website Design", href: "/" },
  { label: "$19 Starter Website Package", href: "/affordable-website-design" },
  { label: "All Pricing & Packages", href: "/pricing" },
  { label: "Global & Local SEO", href: "/seo-service" },
  { label: "Digital Marketing", href: "/digital-marketing" },
  { label: "Mobile App Development", href: "/mobile-app-development" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Guides & Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];
