import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatPlainText, sanitizeHeader, sendContactEmail } from "@/lib/email";
import type { ContactInput } from "@/lib/contact-schema";

const input: ContactInput = {
  name: "Ada",
  email: "ada@example.com",
  company: "",
  topic: "Full-time role",
  message: "Hello there, this is a test message body.",
};
const meta = { ip: "203.0.113.7", userAgent: "vitest" };

describe("sanitizeHeader", () => {
  it("removes CR/LF so a subject cannot inject headers", () => {
    expect(sanitizeHeader("Hi\r\nBcc: victim@example.com")).toBe("Hi Bcc: victim@example.com");
  });
  it("removes angle brackets and caps length", () => {
    expect(sanitizeHeader("<b>x</b>")).toBe("bx/b");
    expect(sanitizeHeader("y".repeat(500))).toHaveLength(200);
  });
});

describe("formatPlainText", () => {
  it("includes the fields and a dash for an empty company", () => {
    const text = formatPlainText(input, meta);
    expect(text).toContain("Email:   ada@example.com");
    expect(text).toContain("Company: -");
    expect(text).toContain(input.message);
  });
});

describe("sendContactEmail", () => {
  const env = { ...process.env };
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    process.env = { ...env };
    vi.unstubAllGlobals();
  });

  it("logs instead of sending in development when not configured", async () => {
    delete process.env.RESEND_API_KEY;
    vi.stubEnv("NODE_ENV", "development");
    await expect(sendContactEmail(input, meta)).resolves.toEqual({ ok: true });
  });

  it("fails safely in production when not configured", async () => {
    delete process.env.RESEND_API_KEY;
    vi.stubEnv("NODE_ENV", "production");
    await expect(sendContactEmail(input, meta)).resolves.toEqual({ ok: false, reason: "not_configured" });
  });

  it("posts a plain-text email with reply_to set to the sender", async () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.CONTACT_TO_EMAIL = "me@example.com";
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "em_1" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(sendContactEmail(input, meta)).resolves.toEqual({ ok: true, id: "em_1" });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer re_test");
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({ to: ["me@example.com"], reply_to: "ada@example.com" });
    expect(body.html).toBeUndefined();
    expect(body.subject).toBe("Portfolio: Full-time role from Ada");
  });

  it("maps provider failures to a generic error", async () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.CONTACT_TO_EMAIL = "me@example.com";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("nope", { status: 422 })));
    await expect(sendContactEmail(input, meta)).resolves.toEqual({ ok: false, reason: "provider_error" });

    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("network down")));
    await expect(sendContactEmail(input, meta)).resolves.toEqual({ ok: false, reason: "provider_error" });
  });
});
