import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Website Design",
  "SEO Service",
  "Digital Marketing",
  "Mobile App Development",
  "Multiple Services",
  "Not Sure Yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under $100",
  "$100 – $500",
  "$500 – $1,000",
  "$1,000 – $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];
export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export interface PlanPreset {
  label: string;
  service: ServiceOption;
  budget: BudgetOption;
  ctaLabel?: string;
  placeholder?: string;
}

export const PLAN_PRESETS: Record<string, PlanPreset> = {
  "starter-19": {
    label: "$19 USD Starter Website (Up to 3 pages · One-time)",
    service: "Website Design",
    budget: "Under $100",
    ctaLabel: "Claim My $19 Starter Website →",
    placeholder:
      "Tell us your business name, what you sell, preferred colors, and the 3 pages you'd like in your $19 Starter website…",
  },
  "premium-249": {
    label: "$249 USD Premium Website (Unlimited pages + SEO + Blog)",
    service: "Website Design",
    budget: "$100 – $500",
    placeholder:
      "Share your business goals, desired pages, blog/SEO requirements, and target launch timeline…",
  },
  enterprise: {
    label: "Enterprise Custom Website (Multi-Region / Custom Scope)",
    service: "Website Design",
    budget: "$1,000 – $5,000",
  },
  "seo-local": {
    label: "Local SEO Plan ($149/month USD)",
    service: "SEO Service",
    budget: "$100 – $500",
  },
  "seo-growth": {
    label: "Growth SEO Plan ($299/month USD)",
    service: "SEO Service",
    budget: "$100 – $500",
  },
  "seo-authority": {
    label: "Authority SEO Plan (Custom Global SEO)",
    service: "SEO Service",
    budget: "$1,000 – $5,000",
  },
  "marketing-starter": {
    label: "Digital Marketing Starter ($199/month USD)",
    service: "Digital Marketing",
    budget: "$100 – $500",
  },
  "marketing-growth": {
    label: "Digital Marketing Growth ($449/month USD)",
    service: "Digital Marketing",
    budget: "$100 – $500",
  },
  "marketing-pro": {
    label: "Digital Marketing Pro (Custom Full-Funnel)",
    service: "Digital Marketing",
    budget: "$1,000 – $5,000",
  },
  "app-starter": {
    label: "Starter Mobile App ($999 USD · iOS & Android)",
    service: "Mobile App Development",
    budget: "$500 – $1,000",
  },
  "app-business": {
    label: "Business Mobile App ($2,499 USD · iOS & Android)",
    service: "Mobile App Development",
    budget: "$1,000 – $5,000",
  },
  "app-enterprise": {
    label: "Enterprise Mobile App (Custom Scope)",
    service: "Mobile App Development",
    budget: "$5,000+",
  },
};

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  businessName: z
    .string()
    .trim()
    .max(120, "Business name is too long.")
    .optional()
    .or(z.literal("")),
  service: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: "Please select the service you are interested in." }),
  }),
  budget: z
    .enum(BUDGET_OPTIONS)
    .optional()
    .or(z.literal("")),
  plan: z.string().trim().max(120).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters).")
    .max(4000, "Message is too long (maximum 4,000 characters)."),
  hCaptchaResponse: z
    .string({ required_error: "Please complete the hCaptcha verification." })
    .trim()
    .min(1, "Please complete the hCaptcha verification."),
  botcheck: z.string().max(200).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
