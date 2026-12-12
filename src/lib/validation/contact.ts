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
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters).")
    .max(4000, "Message is too long (maximum 4,000 characters)."),
  botcheck: z.string().max(200).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
