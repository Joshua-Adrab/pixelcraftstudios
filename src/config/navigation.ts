export interface NavItem {
  label: string;
  mobileLabel?: string;
  href: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Web Design", href: "/" },
  { label: "SEO Service", href: "/seo-service" },
  { label: "Marketing", mobileLabel: "Digital Marketing", href: "/digital-marketing" },
  { label: "Mobile Apps", href: "/mobile-app-development" },
  { label: "Guides", href: "/blog" },
  { label: "About", mobileLabel: "About Us", href: "/about" },
];

export const FOOTER_SERVICES_LINKS: NavItem[] = [
  { label: "Custom Website Design", href: "/" },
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
