import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations";
import { siteConfig } from "@/lib/data";

export const runtime = "nodejs";

// Simple in-memory rate limit — resets on redeploy/cold start, which is an
// acceptable tradeoff for a low-traffic contact form. Swap for a durable
// store (Upstash, etc.) if volume grows.
const submissions = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function isRateLimited(key: string) {
  const now = Date.now();
  const timestamps = (submissions.get(key) ?? []).filter(
    (t) => now - t < WINDOW_MS
  );
  timestamps.push(now);
  submissions.set(key, timestamps);
  return timestamps.length > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid submission.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Honeypot tripped — pretend success so bots move on, drop the message.
  if (parsed.data.company_website) {
    return NextResponse.json({ ok: true });
  }

  const { name, projectType, budget, message } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.CONTACT_EMAIL ?? siteConfig.formNotifyEmail;

  // No email address is collected on this form (WhatsApp is the primary
  // channel), so this is a one-way notification: there's nothing to set
  // replyTo to. If the visitor wants a reply, they need to have left
  // contact info in the message itself.
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL ?? "DevCarters <onboarding@resend.dev>",
        to: notifyEmail,
        subject: `New inquiry: ${projectType} (${name})`,
        text: [
          `Name: ${name}`,
          `Project type: ${projectType}`,
          `Budget: ${budget}`,
          "",
          message,
        ].join("\n"),
      });
    } catch (error) {
      console.error("[contact] Resend send failed:", error);
      return NextResponse.json(
        { error: "Could not send your message right now. Please try again shortly." },
        { status: 502 }
      );
    }
  } else {
    // No email provider configured yet — log so the submission isn't lost
    // during local development or before RESEND_API_KEY is set.
    console.info("[contact] New submission (no RESEND_API_KEY set):", {
      name,
      projectType,
      budget,
      message,
    });
  }

  return NextResponse.json({ ok: true });
}
