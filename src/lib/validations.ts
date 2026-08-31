import { z } from "zod";

export const projectTypes = [
  "Business Website",
  "E-commerce Store",
  "Marketing / Landing Page",
  "Web Application",
  "SaaS Product",
  "Booking / Scheduling System",
  "Restaurant / Food Ordering",
  "Hotel & Hospitality",
  "Real Estate Platform",
  "Healthcare / Clinic Website",
  "Finance & Fintech",
  "Education / Course Platform",
  "Portfolio / Personal Site",
  "Nonprofit / Community Site",
  "Something else",
] as const;

export const budgetRanges = [
  "Under ₦500,000",
  "₦500,000 – ₦1,500,000",
  "₦1,500,000 – ₦5,000,000",
  "₦5,000,000+",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  projectType: z.enum(projectTypes),
  budget: z.enum(budgetRanges),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more about the project (20 characters min)")
    .max(4000),
  // Honeypot field — must stay empty. Bots tend to fill every input.
  company_website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
