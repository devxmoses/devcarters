import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { partnerSchema } from "@/lib/validations";
import { siteConfig } from "@/lib/data";

export const runtime = "nodejs";

// Same in-memory rate limit approach as /api/contact, kept as its own
// module-scoped map so partner traffic can't exhaust the contact form's
// allowance (or vice versa).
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

  const parsed = partnerSchema.safeParse(body);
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

  const { name, contact, referralSource, message } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.CONTACT_EMAIL ?? siteConfig.formNotifyEmail;

  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL ?? "DevCarters <onboarding@resend.dev>",
        to: notifyEmail,
        subject: `New partner application: ${name} (${referralSource})`,
        text: [
          `Name: ${name}`,
          `Contact: ${contact}`,
          `Referral source: ${referralSource}`,
          "",
          message,
        ].join("\n"),
      });
    } catch (error) {
      console.error("[partner] Resend send failed:", error);
      return NextResponse.json(
        { error: "Could not send your application right now. Please try again shortly." },
        { status: 502 }
      );
    }
  } else {
    // No email provider configured yet — log so the submission isn't lost
    // during local development or before RESEND_API_KEY is set.
    console.info("[partner] New application (no RESEND_API_KEY set):", {
      name,
      contact,
      referralSource,
      message,
    });
  }

  return NextResponse.json({ ok: true });
}
