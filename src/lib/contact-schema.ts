import { z } from "zod";

export const topics = [
  "Full-time role",
  "Contract or freelance",
  "Support role",
  "Business project",
  "Referral partnership",
  "Something else",
] as const;

/** Shared by the client (instant feedback) and the server action (authoritative). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Please keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  company: z.string().trim().max(120, "Please keep this under 120 characters.").optional().default(""),
  topic: z.enum(topics, { error: "Please choose a topic." }),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so I can help.")
    .max(5000, "Please keep your message under 5,000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export type ContactState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<ContactField, string>> };

/** Minimum time a human plausibly takes to fill in the form. */
export const MIN_FILL_MS = 3000;
/** Reject submissions from forms left open longer than this. */
export const MAX_FILL_MS = 1000 * 60 * 60 * 24;

export function firstErrors(error: z.ZodError): Partial<Record<ContactField, string>> {
  const out: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
