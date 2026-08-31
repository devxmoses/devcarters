import { z } from "zod";

export const projectTypes = [
  "Web Application",
  "Marketing Site",
  "E-commerce",
  "Product Design",
  "Something else",
] as const;

export const budgetRanges = [
  "Under $3,000",
  "$3,000 – $8,000",
  "$8,000 – $20,000",
  "$20,000+",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(200),
  company: z.string().trim().max(150).optional().or(z.literal("")),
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
