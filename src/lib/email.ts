import "server-only";
import type { ContactInput } from "./contact-schema";

export type SendResult = { ok: true; id?: string } | { ok: false; reason: "not_configured" | "provider_error" };

/** Strip characters that could break or inject into an email header. */
export function sanitizeHeader(value: string): string {
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 200);
}

export function formatPlainText(input: ContactInput, meta: { ip: string; userAgent: string }): string {
  return [
    `Name:    ${input.name}`,
    `Email:   ${input.email}`,
    `Company: ${input.company || "-"}`,
    `Topic:   ${input.topic}`,
    "",
    input.message,
    "",
    "---",
    `Sent from the portfolio contact form. IP: ${meta.ip}. UA: ${meta.userAgent.slice(0, 160)}`,
  ].join("\n");
}

/**
 * Sends the message through Resend's REST API. Plain text only: no HTML is
 * built from user input, so there is nothing to escape or inject.
 */
export async function sendContactEmail(
  input: ContactInput,
  meta: { ip: string; userAgent: string },
): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  // Explicit dry-run (end-to-end tests, preview deployments): validate everything, send nothing.
  if (process.env.CONTACT_DRY_RUN === "true") {
    console.info("[contact] CONTACT_DRY_RUN=true; message not sent.");
    return { ok: true };
  }

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without credentials: log instead of sending.
      console.info(
        "[contact] RESEND_API_KEY/CONTACT_TO_EMAIL not set; message logged instead of sent:\n" +
          formatPlainText(input, meta),
      );
      return { ok: true };
    }
    console.error("[contact] Email is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return { ok: false, reason: "not_configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: sanitizeHeader(`Portfolio: ${input.topic} from ${input.name}`),
        text: formatPlainText(input, meta),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      // Log status only, never the API key or full provider payload.
      console.error(`[contact] Resend responded ${res.status}`);
      return { ok: false, reason: "provider_error" };
    }
    const data = (await res.json().catch(() => ({}))) as { id?: string };
    return { ok: true, id: data.id };
  } catch (err) {
    console.error("[contact] Failed to reach Resend:", err instanceof Error ? err.name : "unknown");
    return { ok: false, reason: "provider_error" };
  }
}
