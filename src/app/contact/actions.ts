"use server";

import { headers } from "next/headers";
import { contactSchema, firstErrors, MAX_FILL_MS, MIN_FILL_MS, type ContactState } from "@/lib/contact-schema";
import { sendContactEmail } from "@/lib/email";
import { createRateLimiter } from "@/lib/rate-limit";

// Per-visitor: 5 messages per 10 minutes. Global: 40 per hour (protects the email quota).
const perIp = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });
const global = createRateLimiter({ limit: 40, windowMs: 60 * 60 * 1000 });

const GENERIC_ERROR = "Something went wrong sending your message. Please try again, or email me directly.";

function getString(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === "string" ? v : "";
}

export async function submitContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  try {
    // 1. Honeypot: hidden from humans, often filled in by bots. Pretend success.
    if (getString(form, "website").length > 0) {
      return { status: "success", message: "Thanks, your message has been sent." };
    }

    // 2. Timing: reject forms submitted implausibly fast, or long-stale ones.
    const startedAt = Number(getString(form, "startedAt"));
    const elapsed = Date.now() - startedAt;
    if (!Number.isFinite(startedAt) || startedAt <= 0 || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
      return {
        status: "error",
        message: "That was quicker than expected. Please wait a moment and submit again.",
      };
    }

    // 3. Rate limiting by client IP, plus a global ceiling.
    const h = await headers();
    const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "unknown").trim();
    const userAgent = h.get("user-agent") ?? "unknown";

    const ipCheck = perIp(ip);
    if (!ipCheck.ok) {
      const minutes = Math.ceil(ipCheck.retryAfterSeconds / 60);
      return {
        status: "error",
        message: `You've sent several messages in a short time. Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`,
      };
    }
    if (!global("all").ok) {
      return { status: "error", message: "The contact form is busy right now. Please email me directly instead." };
    }

    // 4. Authoritative validation.
    const parsed = contactSchema.safeParse({
      name: getString(form, "name"),
      email: getString(form, "email"),
      company: getString(form, "company"),
      topic: getString(form, "topic"),
      message: getString(form, "message"),
    });
    if (!parsed.success) {
      return {
        status: "error",
        message: "Please check the highlighted fields.",
        fieldErrors: firstErrors(parsed.error),
      };
    }

    // 5. Deliver.
    const result = await sendContactEmail(parsed.data, { ip, userAgent });
    if (!result.ok) {
      return { status: "error", message: GENERIC_ERROR };
    }

    return {
      status: "success",
      message: `Thanks, ${parsed.data.name.split(" ")[0]}. Your message has been sent and I'll reply to ${parsed.data.email}.`,
    };
  } catch (err) {
    // Never leak internals to the client.
    console.error("[contact] Unexpected error:", err instanceof Error ? err.message : "unknown");
    return { status: "error", message: GENERIC_ERROR };
  }
}
