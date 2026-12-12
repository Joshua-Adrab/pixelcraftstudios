export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PricingTier {
  name: string;
  subtitle: string;
  priceDisplay: string;
  priceNumeric?: string;
  billingCycle?: "once" | "monthly";
  featured?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  schemaDescription?: string;
}

export interface ServiceFeatureCard {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  icon: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  initials: string;
  avatarBg: string;
  name: string;
  role: string;
}

export interface RelatedServiceItem {
  icon: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}
